import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createCalmModeStore } from './calmModeStore';

/** A stand-in for the device's "reduce motion" setting that tests can flip. */
function fakeMotionSetting(matches: boolean) {
  const target = new EventTarget();
  return {
    matches,
    addEventListener: target.addEventListener.bind(target) as MediaQueryList['addEventListener'],
    change(next: boolean) {
      this.matches = next;
      target.dispatchEvent(new Event('change'));
    },
  };
}

const storage = () => window.localStorage;

beforeEach(() => {
  window.localStorage.clear();
});

describe('calmModeStore', () => {
  it('starts from the device setting', () => {
    expect(createCalmModeStore(storage, fakeMotionSetting(true)).isCalm()).toBe(true);
    expect(createCalmModeStore(storage, fakeMotionSetting(false)).isCalm()).toBe(false);
  });

  it('remembers the choice on the next visit', () => {
    createCalmModeStore(storage, fakeMotionSetting(false)).toggle();
    expect(createCalmModeStore(storage, fakeMotionSetting(false)).isCalm()).toBe(true);
  });

  it('follows device changes until the visitor chooses', () => {
    const setting = fakeMotionSetting(false);
    const store = createCalmModeStore(storage, setting);
    const listener = vi.fn();
    store.subscribe(listener);

    setting.change(true);
    expect(store.isCalm()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);

    store.toggle(); // the visitor chooses "off"
    setting.change(false);
    setting.change(true);
    expect(store.isCalm()).toBe(false);
  });

  it('still works when storage is blocked', () => {
    const blocked = () => {
      throw new Error('blocked');
    };
    const store = createCalmModeStore(blocked, fakeMotionSetting(false));
    store.toggle();
    expect(store.isCalm()).toBe(true);
  });
});

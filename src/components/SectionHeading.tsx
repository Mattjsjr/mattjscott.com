interface SectionHeadingProps {
  children: string;
}

/** data-platform marks what the stick figures will be able to stand on. */
export function SectionHeading({ children }: SectionHeadingProps) {
  return <h2 data-platform="heading">{children}</h2>;
}

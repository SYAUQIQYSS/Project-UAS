type SectionHeadingProps = {
  children: string;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="font-display text-[clamp(4rem,13vw,11rem)] uppercase leading-[0.85] text-[#F5F5F5]">
      {children}
    </h2>
  );
}

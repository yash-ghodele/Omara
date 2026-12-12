interface ValueCardProps {
  title: string;
  line: string;
  className?: string;
}

export function ValueCard({ title, line, className = "" }: ValueCardProps) {
  return (
    <article
      className={`border-maroon bg-offwhite rounded-2xl border-[1.5px] p-6 ${className}`}
    >
      <h3 className="font-display text-teal text-2xl font-medium italic md:text-[28px]">
        {title}
      </h3>
      <p className="text-ink mt-3 text-sm leading-[1.65] md:text-base">
        {line}
      </p>
    </article>
  );
}

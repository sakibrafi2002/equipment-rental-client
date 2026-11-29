import { cn } from "@/lib/utils";

export default function SectionHeading({
  title,
  subtitle,
  inverted = false,
}: {
  title: string;
  subtitle?: string;
  inverted?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl",
          inverted && "text-white"
        )}
      >
        {title}
      </h2>
      <div className="mx-auto mt-3 h-1 w-16 rounded bg-primary" />
      {subtitle && (
        <p
          className={cn(
            "mt-4",
            inverted ? "text-gray-300" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
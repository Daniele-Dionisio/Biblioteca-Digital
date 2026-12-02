import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      className={cn(
        "h-9 w-full rounded-md border border-border bg-card px-3 py-1 text-sm transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none ",
        className
      )}
      {...props}
    />
  );
}

export { Input };
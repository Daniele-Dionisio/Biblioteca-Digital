export function Card({ className = "", ...props }) {
  return <div className={`rounded-xl border border-border bg-card text-foreground ${className}`} {...props} />;
}

export function CardContent({ className = "", ...props }) {
  return <div className={`p-4 ${className}`} {...props} />;
}
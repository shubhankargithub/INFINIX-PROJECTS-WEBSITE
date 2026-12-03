import { Container } from "@/components/ui/container";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse bg-ivory/10 ${className}`} aria-hidden />;
}

export default function Loading() {
  return (
    <div role="status" aria-label="Loading page">
      <Container className="pb-24 pt-44">
        <Bar className="h-3 w-40" />
        <Bar className="mt-8 h-16 w-full max-w-3xl md:h-24" />
        <Bar className="mt-8 h-4 w-full max-w-xl" />
        <Bar className="mt-3 h-4 w-2/3 max-w-lg" />
        <Bar className="mt-14 h-[40vh] w-full max-w-5xl" />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <Bar className="h-48 w-full" />
          <Bar className="h-48 w-full" />
          <Bar className="h-48 w-full" />
        </div>
        <span className="sr-only">Loading…</span>
      </Container>
    </div>
  );
}

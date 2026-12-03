import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-32">
      <Container>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-7 max-w-3xl text-display">
          That address is <span className="italic text-champagne">not on the map.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lede text-ivory-muted">
          The page you requested does not exist, or has moved. The portfolio index is the best
          place to pick up the trail.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/">Return home</ButtonLink>
          <ButtonLink href="/projects" variant="outline">
            View the portfolio
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

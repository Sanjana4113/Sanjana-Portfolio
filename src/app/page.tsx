import { Container } from "@/components/Container";
import { site } from "@/data/site";

export default function Home() {
  return (
    <div id="top">
      <Container className="flex min-h-dvh flex-col justify-center pt-16">
        <p className="font-mono text-sm text-accent">Portfolio under construction</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">{site.tagline}</p>
      </Container>
    </div>
  );
}

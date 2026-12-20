import PageBar from "./PageBar";

export type LegalSection = { heading: string; body: string };

export default function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <div className="min-h-svh bg-ivory text-ink">
      <PageBar />
      <main id="main" className="container-x max-w-3xl py-16 md:py-24">
        <p className="label text-taupe">Shaanks Studio</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.5rem)]">{title}</h1>
        <div className="mt-12 space-y-10">
          {sections.map(s => (
            <section key={s.heading}>
              <h2 className="text-xl font-semibold">{s.heading}</h2>
              <p className="mt-3 text-base text-taupe">{s.body}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

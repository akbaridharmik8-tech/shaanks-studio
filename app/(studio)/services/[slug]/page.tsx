import { notFound } from "next/navigation";
import { services } from "@/lib/site";
import ServiceStage from "@/components/sections/ServiceStage";
import Contact from "@/components/sections/Contact";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function findService({ params }: Props) {
  const { slug } = await params;
  return services.find(s => s.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await findService(props);
  return {
    title: service.title + " | Shaanks Studio",
    description: service.line,
    alternates: { canonical: "/services/" + service.slug },
  };
}

export default async function Page(props: Props) {
  const service = await findService(props);
  return <><ServiceStage slug={service.slug} /><Contact /></>;
}

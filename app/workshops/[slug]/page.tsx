import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWorkshop, workshops } from "../data";
import WorkshopExperience from "./workshop-experience";

export function generateStaticParams() {
  return workshops.map((workshop) => ({ slug: workshop.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const workshop = getWorkshop(slug);
  if (!workshop) return {};
  return {
    title: `${workshop.shortTitle} | Engineering Workshop Studio`,
    description: workshop.summary,
  };
}

export default async function WorkshopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const workshop = getWorkshop(slug);
  if (!workshop) notFound();

  return <WorkshopExperience workshop={workshop} />;
}

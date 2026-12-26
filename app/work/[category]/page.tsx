import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkCategoryView } from "@/app/components/WorkCategoryView";
import { DOOR_CATEGORIES, PORTFOLIO_PROFILE } from "@/app/data/portfolio";

export function generateStaticParams() {
  return DOOR_CATEGORIES.map((door) => ({ category: door.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const door = DOOR_CATEGORIES.find((d) => d.id === category);
  if (!door) {
    return { title: `Work — ${PORTFOLIO_PROFILE.name}` };
  }
  return {
    title: `${door.title} — ${PORTFOLIO_PROFILE.name}`,
    description: door.heroDescription,
  };
}

export default async function WorkCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const door = DOOR_CATEGORIES.find((d) => d.id === category);
  if (!door) {
    notFound();
  }
  return <WorkCategoryView door={door} />;
}

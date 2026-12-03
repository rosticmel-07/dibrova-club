import { notFound } from 'next/navigation';
import { STAYS, BRAND } from '../../client';
import StayView from './StayView';

export function generateStaticParams() {
  return STAYS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = STAYS.find((x) => x.slug === slug);
  return { title: s ? `${s.name} — ${BRAND.name}` : BRAND.name, robots: { index: false, follow: false } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const stay = STAYS.find((x) => x.slug === slug);
  if (!stay) notFound();
  return <StayView slug={slug} />;
}

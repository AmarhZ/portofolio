import type { Metadata } from 'next';
import ProjectDetailPage, { projectMetadata } from '@/components/site/ProjectDetailPage';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata((await params).slug, 'en');
}

export default async function Page({ params }: Props) {
  return <ProjectDetailPage slug={(await params).slug} lang="en" />;
}

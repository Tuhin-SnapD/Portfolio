import { Metadata } from 'next'
import { BlogList } from '@/components/blog-list'
import { getAllPosts, getCategories } from '@/lib/blog'
import { BreadcrumbJsonLd, CollectionPageJsonLd } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Engineering Notes',
  description:
    'Project notes and technical write-ups by Tuhin Chakrabarty on backend engineering, distributed systems, and full-stack development.',
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    siteName: 'Tuhin Chakrabarty',
    locale: 'en_US',
    url: '/blog',
    title: 'Engineering notes | Tuhin Chakrabarty',
    description:
      'Project notes and technical write-ups on backend engineering, distributed systems, and full-stack development.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering notes | Tuhin Chakrabarty',
    description:
      'Project notes and technical write-ups on backend engineering, distributed systems, and full-stack development.',
  },
}

export default function BlogPage() {
  const posts = getAllPosts()
  const categories = getCategories()

  return (
    <main className="min-h-screen pt-28 pb-20 sm:pt-36">
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Writing', path: '/blog' },
        ]}
      />
      <CollectionPageJsonLd
        name="Engineering notes by Tuhin Chakrabarty"
        description="Project write-ups and technical notes by Tuhin Chakrabarty on backend engineering, distributed systems and full-stack development."
        path="/blog"
        items={posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` }))}
      />
      <div className="section-shell">
        <header className="mb-12 max-w-3xl border-b border-border pb-9">
          <p className="eyebrow">Notes from the workbench</p>
          <h1 className="section-heading mt-5">Engineering notes.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Project write-ups, implementation details, and lessons from building software.
          </p>
        </header>
        <BlogList posts={posts} categories={categories} />
      </div>
    </main>
  )
}

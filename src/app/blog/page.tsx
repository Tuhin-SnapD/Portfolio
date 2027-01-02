import { Metadata } from 'next'
import Link from 'next/link'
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

        {/* The interactive list above shows six at a time, so a crawler that does
            not run the "show more" button sees six of fifty articles. This index
            is plain server-rendered HTML: every note, one link each, so all of
            them stay one hop from the blog root. */}
        <section aria-labelledby="all-notes" className="mt-16 border-t-2 border-foreground pt-10">
          <h2 id="all-notes" className="eyebrow">
            All notes
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Every write-up on the site, newest first.
          </p>
          <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-border py-3">
                <Link href={`/blog/${post.slug}`} className="group flex items-baseline justify-between gap-4">
                  <span className="text-[0.95rem] leading-6 transition-colors group-hover:text-primary">
                    {post.title}
                  </span>
                  <span className="shrink-0 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                    {new Date(post.date).getFullYear()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}

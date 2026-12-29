import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { postBySlug, postDate, posts } from "@/lib/blog";
import { company } from "@/lib/content";
import { blogPosting, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return { title: "Blog" };
  return pageMeta({ title: post.seoTitle, description: post.description, path: `/blog/${post.slug}` });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  return (
    <article>
      <JsonLd
        data={pageGraph({
          path,
          title: post.seoTitle,
          description: post.description,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ],
          extra: [blogPosting(post)],
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">
            <Link href="/blog">Blog</Link>
          </p>
          <h1>{post.title}</h1>
          <p className="lede">{post.subtitle}</p>
          <p className="lede" style={{ marginTop: 12, fontSize: 14 }}>
            {company.shortName} · <time dateTime={post.published}>{postDate(post)}</time>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 36, maxWidth: 820 }}>
          {post.sections.map((section) => (
            <section className="prose" key={section.heading}>
              <h2 style={{ fontSize: 28 }}>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.points ? (
                <ul style={{ margin: 0, paddingLeft: 20, color: "var(--muted)" }}>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          {post.note ? (
            <div className="point">
              <p>
                <strong>Important note:</strong> {post.note}
              </p>
            </div>
          ) : null}
          <div className="actions">
            <Link className="btn" href="/projects">
              See our projects
            </Link>
            <Link className="btn btn-line" href="/contact">
              Ask to see the papers
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

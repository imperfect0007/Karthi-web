import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { blogPage, postDate, posts } from "@/lib/blog";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const { path, title, description } = blogPage;

export const metadata: Metadata = pageMeta({ title, description, path });

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          title,
          description,
          type: "CollectionPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path },
          ],
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Blog</p>
          <h1>Before you buy a plot.</h1>
          <p className="lede">Plain guides to approvals, documents and the checks worth making.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap points" style={{ maxWidth: 820 }}>
          {posts.map((post) => (
            <article className="point" key={post.slug}>
              <h2 style={{ fontSize: 28 }}>
                <Link href={`${path}/${post.slug}`}>{post.title}</Link>
              </h2>
              <p style={{ marginTop: 8 }}>{post.subtitle}</p>
              <p className="fine" style={{ marginTop: 8 }}>
                <time dateTime={post.published}>{postDate(post)}</time>
              </p>
              <Link className="text-link" href={`${path}/${post.slug}`} aria-label={`Read: ${post.title}`}>
                Read the guide
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

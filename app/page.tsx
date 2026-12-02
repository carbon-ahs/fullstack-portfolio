import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const posts = [
    {
      id: 1,
      slug: "my-first-post",
      title: "My First Post",
      content: `
      # My First Post
      This is the content of my first post. It can include **Markdown** formatting, such as headings, lists, and links.
      ## Subheading
      - Item 1
      - Item 2
      - Item 3
      You can also include code snippets:
      \`\`\`javascript
      function greet(name) {
        return \`Hello, \${name}!\`;
      }
      \`\`\`
      And don't forget to add links, like [this one](https://example.com).
      `,
    },
    {
      id: 2,
      slug: "my-second-post",
      title: "My Second Post",
      content: `
      # My Second Post
      This is the content of my second post. It can include **Markdown** formatting, such as headings, lists, and links.
      ## Subheading
      - Item 1
      - Item 2
      - Item 3
      You can also include code snippets:
      \`\`\`javascript
      function greet(name) {
        return \`Hello, \${name}!\`;
      }
      \`\`\`
      And don't forget to add links, like [this one](https://example.com).
      `,
    },
  ];
  return (
    <main className="min-h-screen ">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Hi, I&apos;m John Doe</h1>
        <p className="text-muted-foreground text-lg max-w-md mb-6">
          A full-stack developer passionate about building great web
          experiences.
        </p>
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/blog">Read Blog</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/comments">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Me
            </Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-muted-foreground">
          I specialize in React, Next.js, and TypeScript. With years of
          experience building scalable applications, I love turning ideas into
          reality.
        </p>
      </section>

      {/* Recent Posts Section */}

      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Recent Posts</h2>

        {posts.length > 0 ? (
          <div className="space-y-8">
            {posts.map((post) => (
              <Card
                key={post.id}
                className="p-6 hover:bg-accent transition-colors"
              >
                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  <p className="text-muted-foreground">{post.content}</p>
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No posts available.</p>
        )}
      </section>
    </main>
  );
}

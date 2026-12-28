export interface Post {
  id: string;
  title: string;
  content: string;
  publishedAt: Date;
  excerpt?: string;
  tags?: string[];
  categories?: string[];
}

/** Shape of the YAML front matter in post markdown files (parsed by gray-matter). */
export interface PostFrontMatter {
  title?: string;
  date?: string;
  publishedAt?: string;
  excerpt?: string;
  tags?: string | string[];
  categories?: string | string[];
}

function toStringList(value: string | string[] | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value.split(',').map((item) => item.trim());
}

export function postFromMarkdown(id: string, frontMatter: PostFrontMatter, content: string): Post {
  const dateValue = frontMatter.date || frontMatter.publishedAt;

  return {
    id,
    title: frontMatter.title || 'Untitled',
    content,
    publishedAt: dateValue ? new Date(dateValue) : new Date(),
    excerpt: frontMatter.excerpt,
    tags: toStringList(frontMatter.tags),
    categories: toStringList(frontMatter.categories),
  };
}

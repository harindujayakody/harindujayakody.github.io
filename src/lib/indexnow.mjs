// Which pages to tell IndexNow about after a deploy: each changed blog post or /imagine/ item, plus the pages that list it.
export function urlsFor(files, host) {
  const ids = (dir) => files.map((f) => new RegExp(`^src/content/${dir}/([^/]+)\\.md$`).exec(f)?.[1]).filter(Boolean);
  const posts = ids("blog");
  const images = ids("imagine");
  const u = (path) => `https://${host}${path}`;
  return [
    ...(posts.length ? [u("/"), u("/blog/"), ...posts.map((id) => u(`/blog/${id}/`))] : []),
    ...(images.length ? [u("/imagine/"), ...images.map((id) => u(`/imagine/${id}/`))] : []),
  ];
}

export function ProjectLink({ label, slug }: { label: string; slug: string }) {
  return <a className="button-link" href={`#/projects/${slug}`}>{label}</a>;
}

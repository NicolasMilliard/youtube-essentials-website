export function SkipLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="skip-link fixed top-4 inset-s-4 z-50 -translate-y-[calc(100%+2rem)] rounded-xl bg-ink px-4 py-3 text-white focus:translate-y-0"
    >
      {children}
    </a>
  )
}

export const Badge = ({ children }) => (
  <span className="meta inline-flex items-center gap-2">
    <span className="rounded-full w-2 h-2 bg-[var(--accent)]" />
    {children}
  </span>
);

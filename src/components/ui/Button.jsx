export const Button = ({
  children,
  variant = "primary",
  href,
  download,
  target = href?.startsWith("http") ? "_blank" : undefined,
  onClick,
  className = "",
  size = "md",
}) => {
  const base = `action inline-flex items-center justify-center gap-2 rounded-md font-semibold text-sm
    ${size === "sm" ? "px-4 min-h-10" : "px-5 min-h-11"}
    ${variant === "primary" ? "bg-[var(--accent)] text-black hover:bg-[#c4f4da] hover:text-black" : "border border-white/25 hover:border-white/60 hover:text-white"}
    ${className}`;
  const Component = href ? "a" : "button";

  return (
    <Component
      href={href}
      onClick={onClick}
      download={download}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={base}
    >
      {children}
    </Component>
  );
};

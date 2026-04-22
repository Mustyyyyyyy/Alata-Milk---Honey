export default function Button({ children, href = "#", className = "" }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-black transition hover:opacity-90 ${className}`}
    >
      {children}
    </a>
  );
}
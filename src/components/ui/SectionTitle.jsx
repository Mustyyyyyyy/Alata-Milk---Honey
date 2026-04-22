export default function SectionTitle({ label, title, text }) {
  return (
    <div className="max-w-2xl mb-10">
      <p className="text-sm uppercase tracking-[0.35em] text-brand/80">{label}</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-bold">{title}</h2>
      {text && <p className="mt-4 text-white/70 leading-7">{text}</p>}
    </div>
  );
}
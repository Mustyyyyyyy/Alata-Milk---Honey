import SectionTitle from "../ui/SectionTitle";
import galleryData from "../data/galleryData";

export default function Gallery() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionTitle
        label="Gallery"
        title="Show the experience before people arrive"
        text="A restaurant gallery should feel warm, appetizing, and premium."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {galleryData.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-[24px] border border-white/10 bg-softCard">
            <img src={item.image} alt={item.title} className="h-[340px] w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
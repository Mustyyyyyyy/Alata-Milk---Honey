import SectionTitle from "../ui/SectionTitle";
import galleryData from "../data/galleryData";

export default function GalleryPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionTitle
        label="Gallery"
        title="A visual experience that sells the brand"
        text="Good food photos and interior visuals make the restaurant feel premium before customers even arrive."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {galleryData.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-[24px] border border-white/10">
            <img src={item.image} alt={item.title} className="h-[320px] w-full object-cover" />
            <div className="bg-softCard p-4">
              <h3 className="font-semibold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
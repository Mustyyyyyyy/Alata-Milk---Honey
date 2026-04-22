import SectionTitle from "../ui/SectionTitle";
import menuData from "../data/menuData";

export default function Menu() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionTitle
        label="Menu"
        title="A simple menu page for customer attraction"
        text="You can expand this later into categories like grills, cocktails, platters, and specials."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {menuData.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-[24px] border border-white/10 bg-softCard">
            <img src={item.image} alt={item.name} className="h-64 w-full object-cover" />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <span className="text-brand font-semibold">{item.price}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
import { UtensilsCrossed, Wine, MapPin, Star } from "lucide-react";

const items = [
  {
    icon: UtensilsCrossed,
    title: "All You Can Eat",
    text: "Generous portions and filling meals for customers who want value.",
  },
  {
    icon: Wine,
    title: "Great Cocktails",
    text: "A lively drink selection that makes evening visits more exciting.",
  },
  {
    icon: Star,
    title: "Trusted by Many",
    text: "A visible rating and review count help build trust quickly.",
  },
  {
    icon: MapPin,
    title: "Easy to Locate",
    text: "Olusegun Obasanjo Way, Under G Rd, Ogbomoso 212102.",
  },
  ];

export default function Highlights() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-[24px] border border-white/10 bg-softCard p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
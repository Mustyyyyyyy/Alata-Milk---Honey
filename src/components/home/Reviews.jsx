import { Star } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import reviewsData from "../data/reviewsData";
export default function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <SectionTitle
        label="Reviews"
        title="Social proof that helps convert visitors"
        text="A visible review section reassures first-time customers and boosts credibility."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {reviewsData.map((review) => (
          <div key={review.id} className="rounded-[24px] border border-white/10 bg-softCard p-6">
            <div className="mb-4 flex gap-1 text-brand">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-sm leading-7 text-white/75">“{review.text}”</p>
            <p className="mt-4 text-sm font-semibold text-white/85">{review.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
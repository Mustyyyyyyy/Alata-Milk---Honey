import SectionTitle from "../ui/SectionTitle";

export default function About() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
      <SectionTitle
        label="About"
        title="A restaurant brand customers can connect with"
        text="This page tells the story of the restaurant in a warm and inviting way."
      />

      <div className="rounded-[28px] border border-white/10 bg-softCard p-8 leading-8 text-white/75">
        <p>
          Alata Milk & Honey is a restaurant experience designed around tasty meals,
          relaxed evenings, and memorable customer moments. With a blend of satisfying
          food options, cocktails, and a social atmosphere, it is positioned as a place
          where people can eat well, unwind, and return often.
        </p>

        <p className="mt-6">
          The goal of this website is to make the brand look more polished online,
          attract new customers, and improve trust through visuals, menu highlights,
          reviews, and location clarity.
        </p>
      </div>
    </main>
  );
}
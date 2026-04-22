import SectionTitle from "../ui/SectionTitle";

export default function Contact() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
      <SectionTitle
        label="Contact"
        title="Let customers reach you quickly"
        text="You can later replace these with the client’s real phone number, email, and WhatsApp."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-softCard p-8">
          <h3 className="text-xl font-semibold">Contact details</h3>
          <p className="mt-4 text-white/70 leading-8">
            Address: Olusegun Obasanjo Way, Under G Rd, Ogbomoso 212102
            <br />
            Hours:Opens 8 am - 10 pm daily
            <br />
            Phone: +2348038283946
            <br />
            Email: info@alatamilkandhoney.com
            <br />
            Price Range: ₦1–10,000
          </p>
        </div>
        <form className="rounded-[28px] border border-white/10 bg-softCard p-8 space-y-4">
          <input
            type="text"
            placeholder="Your name"
            className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 outline-none"
          />
          <input
            type="email"
            placeholder="Your email"
            className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 outline-none"
          />
          <textarea
            placeholder="Your message"
            rows="5"
            className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 outline-none"
          ></textarea>
          <button className="rounded-full bg-brand px-6 py-3 font-semibold text-black transition hover:opacity-90">
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
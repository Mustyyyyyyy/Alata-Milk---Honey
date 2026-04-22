import { MapPin, Clock3 } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

export default function VisitSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionTitle
        label="Visit Us"
        title="Make it easy for people to find and choose you"
        text="This section is where customers can quickly see the address, hours, and next step."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-softCard p-7">
          <div className="space-y-5">
            <div className="flex items-start gap-4 rounded-2xl bg-white/5 p-4">
              <MapPin className="mt-1 h-5 w-5 text-brand" />
              <div>
                <p className="font-semibold">Address</p>
                <p className="mt-1 text-sm leading-7 text-white/70">
                  Olusegun Obasanjo Way, Under G Rd, Ogbomoso 212102
                </p>
              </div>
              </div>

            <div className="flex items-start gap-4 rounded-2xl bg-white/5 p-4">
              <Clock3 className="mt-1 h-5 w-5 text-brand" />
              <div>
                <p className="font-semibold">Hours</p>
                <p className="mt-1 text-sm leading-7 text-white/70">Opens 8 am - 10 pm daily</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand px-5 py-3 font-semibold text-black transition hover:opacity-90"
            >
              Open Map
            </a>
            <a
              href="tel:+2348038283946"
              className="rounded-full border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20"
            >
                Call Now
            </a>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-black/20 p-2 overflow-hidden">
          <iframe
            title="restaurant-location"
            src="https://www.google.com/maps?q=Ogbomoso&output=embed"
            className="h-[420px] w-full rounded-[24px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
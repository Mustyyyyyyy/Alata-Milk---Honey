import Hero from "../home/Hero";
import Highlights from "../home/Highlights";
import MenuPreview from "../home/MenuPreview";
import GalleryPreview from "../home/GalleryPreview";
import Reviews from "../home/Reviews";
import VisitSection from "../home/VisitSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <MenuPreview />
      <GalleryPreview />
      <Reviews />
      <VisitSection />
    </>
  );
}
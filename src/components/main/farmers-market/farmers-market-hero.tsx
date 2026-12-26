import HeroSection from "@/components/ui/hero-section";

export default function FarmersMarketHero() {
  return (
    <HeroSection
      badge="Each order is baked fresh"
      title="Freshly Baked & Locally Found"
      description="We bring the warmth of our ovens to local markets across the Twin Cities. Stop by to visit and taste the season’s best."
      image={{
        src: "/images/logo.png",
        alt: "Cozy Bakes Inc",
      }}
    />
  );
}

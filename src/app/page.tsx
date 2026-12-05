import Header from "@/components/Header";
import AtlasIntroduction from "@/components/AtlasIntroduction";
import GrowthStory from "@/components/GrowthStory";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-svh bg-[var(--bg-paper)] text-[var(--text-primary)]">
      <Header />
      <main>
        <AtlasIntroduction />
        <GrowthStory />
      </main>
      <Footer />
    </div>
  );
}

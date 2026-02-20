import FeatureCard from "../ui/FeatureCard";

export default function Features() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard icon="🚀" title="Fast Performance" desc="Built with Next.js for lightning speed." />
        <FeatureCard icon="📱" title="Responsive" desc="Looks great on phones, tablets, and desktops." />
        <FeatureCard icon="🎨" title="Custom Design" desc="Styled with Tailwind CSS for unique looks." />
      </div>
    </section>
  );
}
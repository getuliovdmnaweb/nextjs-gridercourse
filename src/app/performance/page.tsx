import performanceImage from "public/performance.jpg";
import Hero from "@/components/hero";

const PerformancePage = () => {
  return (
    <div>
      <Hero
        imageAlt="Welding"
        imageData={performanceImage}
        title="We server high performance applications."
      />
    </div>
  );
};

export default PerformancePage;

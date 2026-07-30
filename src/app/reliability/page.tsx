import Hero from "@/components/hero";
import reliabilityImage from "public/reliability.jpg";

const ReliabilityPage = () => {
  return (
    <div>
      <Hero
        imageAlt="More Welding"
        imageData={reliabilityImage}
        title="Super High Reliability Hosting"
      />
    </div>
  );
};

export default ReliabilityPage;

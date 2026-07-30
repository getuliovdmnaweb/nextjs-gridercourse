import Hero from "@/components/hero";
import scaleImage from "public/scale.jpg";

const ScalePage = () => {
  return (
    <div>
      <Hero
        imageAlt="steel factory"
        imageData={scaleImage}
        title="Scale your app to infinity"
      />
    </div>
  );
};

export default ScalePage;

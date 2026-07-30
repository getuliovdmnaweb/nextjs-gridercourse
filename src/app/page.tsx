import homeImage from "../../public/home.jpg";
import Hero from "@/components/hero";

const HomePage = () => {
  return (
    <div>
      <Hero
        imageAlt="Professional Cloud Hosting"
        imageData={homeImage}
        title="Professional Cloud Hosting"
      />
    </div>
  );
};

export default HomePage;

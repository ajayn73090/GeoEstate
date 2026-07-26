import "../styles/hero.css";
import PropertyMap from "../pages/Map";
function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>Find Properties Near You</h1>

        <p>
          Discover nearby homes, apartments and land using an
          interactive map built for fast and easy property searching.
        </p>

        <button>Explore Properties</button>

      </div>

      <div className="hero-right">
        <PropertyMap />

      </div>

    </section>
  );
}

export default Hero;
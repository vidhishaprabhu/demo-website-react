import { MdArrowRightAlt } from "react-icons/md";
function HeroSection() {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Explore the World, One Country at a time
          </h1>
          <button
            className="btn btn-dark btn-inline bg-white-box"
            style={{ fontWeight: "bold" }}
          >
            Explore Countries <MdArrowRightAlt />
          </button>
        </div>
        <div className="hero-image">
          <img src="world.png" alt="world image" className="banner-image" />
        </div>
      </div>
    </main>
  );
}
export default HeroSection
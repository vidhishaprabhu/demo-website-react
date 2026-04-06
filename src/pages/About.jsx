import CountryData from "../api/countryData.json";
function About() {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        Here are intresting facts about the world and its countries. Explore the
        world with us and discover the beauty of our planet.
      </h2>
      <div className="gradient-cards">
        {CountryData.map((country) => {
          return (
            <div className="card" key={country.id}>
              <div className="container-card bg-blue-box">
                <p className="card-title">{country.countryName}</p>
                <p>
                  <span className="card-description">Capital: {country.capital}</span>
                </p>
                <p>
                  <span className="card-description">Capital: {country.population}</span>
                </p>
                <p>
                  <span className="card-description">Capital: {country.interestingFact}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export default About;

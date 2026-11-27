const HomePage = () => {
  return (
    <section className="bg-main-bg">
      <div className="home-container">
        <img
          src="\images\static-img.png"
          alt="home"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150"
        />
        <div className="home-content">
          <div className="overflow-hidden">
            <h1 className="home-title">Freaking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0,50% 0,50% 100%,50% 100%)",
            }}
            className="home-text-scroll"
          >
            <div className="home-subtitle">
              <h1>Protein + Caffine</h1>
            </div>
          </div>
          <h2>
            Live life to the fullest with Spylt: shatter baredom and embrace
            your inner kid with every deliciously smooth chug.
          </h2>

          <div className="home-button">
            <p>Chug a Spylt</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;

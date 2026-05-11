import styles from "./about.module.scss";

const About = () => {
  return (
    <section className={styles["about"]}>
      <div className="auto__container">
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-content"]}>
            <h1 className="sm">About</h1>
            <p>
              <b>About the mission</b>
              <br /> Elon has a vision to turn X into the{" "}
              <a href="https://www.google.com/search?q=elon+musk+everything+app" aria-label="Everything App">
                everything app.
              </a>
              <br /> One app to rule them all, where you can do everything.
              <br /> He’s already working on the trading and payments side.
              <br /> We’re simply asking to help shape the crypto side.
              <br />
              <b>Why?</b> <br />
              Because we’re the ones who’ll use it. <br /> We are the market
              signal.
              <br /> <br />
              <b>
                About <a href="http://cabali.org" aria-label="Cabali AI">Cabali.org</a>
              </b>
              <br /> Cabali started as a utility project called{" "}
              <a href="http://cabali.ai" aria-label="Cabali AI">cabali.ai</a>. <br /> We used AI to
              track influencers, flag calls, and measure on-chain ROI, so users
              could know who actually makes them money. <br /> But then we
              realized: <br /> We don’t want duct-taped 3rd-party apps to trade.
              <br /> X already has all the data. It just needs to be shown
              right. <br /> <br />
              We want to trade <br className={styles["mob"]}/> where we already are. <br /> #AddTheButtonElon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;

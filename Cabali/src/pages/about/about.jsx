import styles from "./about.module.scss";

export default function About() {
  return (
    <section className={styles["about"]}>
      <div className="auto__container">
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-content"]}>
            <h1 className="sm">About</h1>
            <p className="sm">
              <b>We’re a movement</b> pushing X to connect to the blockchain and
              build in-house crypto tools for everyone. <br /> <br />
              We’ve already built them real-time ROI, scam detection, and alpha
              tracking. <br />
              Now it’s time to bring it natively into X.
              <br /> <br />
              Elon gets one step closer to his{" "}
              “<a href="https://www.google.com/search?q=everything+app+elon+musk">
                everything app
              </a>.”
              <br />
              We get smarter, safer trades. <br /> Win-win.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

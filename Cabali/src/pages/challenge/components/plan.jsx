import styles from "../challenge.module.scss";
import image from "@/assets/images/plan/tweets.webp";

export default function Plan() {
  return (
    <section className={styles["plan"]}>
      <div className="auto__container">
        <div className={styles["plan__inner"]}>
          <div className={styles["plan__inner-content"]}>
            <h2>The plan</h2>
            <p>
              We’re rallying CT to unleash 1,000,000 posts from our official
              campaign account <br /> all demanding that Elon upgrades X for
              crypto traders. <br /> <br /> <span>$1,000,000 Burn</span> <br />{" "}
              To generate a post, burn $1 of $CABALI. <br /> We’ll post for you.
              <br /> <br /> <b>No wallet connect.</b> <br />
              Just real <b>user validation</b> backed by the biggest community
              burn in crypto history.
            </p>
          </div>
        </div>
      </div>
        <div className={styles["plan__image"]}>
          <img src={image} alt="tweets" />
        </div>
    </section>
  );
}

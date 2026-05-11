import { twitterSm } from "@/constants/SVG";
import styles from "./for-x.module.scss";
import cabali from "@/assets/images/icons/cabali.svg";
import connectIcon from "@/assets/images/icons/connect.svg";
import shieldIcon from "@/assets/images/icons/shield.svg";

const ForX = () => {
  return (
    <section className={styles["about"]}>
      <div className="auto__container">
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-content"]}>
            <h1 className="sm">
              Dear<span>{twitterSm}</span>
            </h1>
            <h5>
              <span>{twitterSm}</span>
              is our home
            </h5>
            <p>
              We lock in every day to build a better future for ourselves.{" "}
              <br /> The crypto trenches are not easy, but nothing worth
              fighting for is. <br /> <br /> <b> Our only ask:</b> <br /> To
              shape the Everything App, for crypto. Together. <br /> After all,
              we’re the ones who’ll use it.
            </p>
            <ul>
              <li>
                <span>
                  <img src={cabali} alt="icon" />
                </span>
                <p>Add a crypto analysis button.</p>
              </li>
              <li>
                <span>
                  <img src={connectIcon} alt="icon" />
                </span>
                <p>Connect Grok to the blockchain.</p>
              </li>
              <li>
                <span>
                  <img src={shieldIcon} alt="icon" />
                </span>
                <p>Make {twitterSm} safer from scammers</p>
              </li>
            </ul>
            <p>
              Let’s make X the most relevant app in the world, across every
              dimension. <br /> <br /> See our proposal <a href="#" aria-label="Here">here</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForX;

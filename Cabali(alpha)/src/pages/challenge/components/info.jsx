import styles from "../challenge.module.scss";
import image from "@/assets/images/info/image.webp";
import blur1 from "@/assets/images/info/blur-1.webp";
import blur2 from "@/assets/images/info/blur-2.webp";
import { CustomButton } from "../../../components/custom-button/custom-button";
import { eyeIcon } from "../../../base/SVG";

export default function Info() {
  return (
    <section className={styles["info"]}>
      <div className={styles["info__bg"]}>
        <span className={styles["left"]}>
          <img src={blur1} alt="blur" />
        </span>
        <span className={styles["right"]}>
          <img src={blur2} alt="blur" />
        </span>
      </div>
      <div className="auto__container">
        <div className={styles["info__inner"]}>
          <div className={styles["info__inner-content"]}>
            <div className={styles["info__inner-title"]}>
              <h2>
                What’s the <br />
                challenge?
              </h2>
            </div>
            <p>
              We're uniting CT <br /> to push X to add a{" "}
              <b>built-in crypto section,</b> <br /> connected to the
              blockchain. <br />
              so we can find alpha, dodge scams and help traders win (not just
              insiders).
            </p>
            <h5>WHAT’S THE BUTTON?</h5>
            <p>
              • 1-tap ROI on any account <br /> • CA + chart in one glance
              <br /> • Scam analysis
            </p>
            <CustomButton
              title="watch demo"
              styleType="primary"
              onClick={() => navigate("/auth/")}
              icon={eyeIcon}
              iconPos="right"
            />
          </div>
          <div className={styles["info__inner-image"]}>
            <img src={image} alt="illustration" />
          </div>
        </div>
      </div>
    </section>
  );
}

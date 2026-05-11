import styles from "../challenge.module.scss";
import tweet from "@/assets/images/result/tweet.webp";
import ruler from "@/assets/images/result/ruler.webp";
import { CustomButton } from "../../../components/custom-button/custom-button";
import { fireIcon } from "../../../base/SVG";

export default function Result() {
  return (
    <section className={styles["result"]}>
      <div className="auto__container">
        <div className={styles["result__inner"]}>
          <div className={styles["result__inner-title"]}>
            <h2>No Button? No Mercy</h2>
          </div>
          <div className={styles["result__inner-row"]}>
            <div className={styles["result__inner-content"]}>
              <p className="sm">
                If post <b>#1,000,000</b> drops and still no button? <br />
                We’ll leak the results of that “contest” he started <br /> with
                Mark Zuckerberg
              </p>
              <div className={styles["result__inner-tweet"]}>
                <img src={tweet} alt="tweet" />
              </div>
            </div>
            <div className={styles["result__inner-ruler"]}>
              <img src={ruler} alt="ruler" />
            </div>
          </div>
          <div className={styles["result__inner-foot"]}>
            <CustomButton
              title="Join the challenge"
              styleType="primary"
              onClick={() => navigate("/auth/")}
              icon={fireIcon}
              iconPos="right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

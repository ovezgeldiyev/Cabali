import { telegram } from "../../../base/SVG";
import styles from "../steps.module.scss";
import successImage from "@/assets/images/steps/success.webp";
import bg from "@/assets/images/footer/bg.webp";
import Posts from "./posts";

export default function Step3() {
  return (
    <div className={styles["content"]}>
      <div className={styles["success"]}>
        <div className={styles["success__title"]}>
          <span>
            <img src={successImage} alt="success" />
          </span>
          <h2>DONE</h2>
          <span>
            <img src={successImage} alt="success" />
          </span>
        </div>
        <p>
          Your post will be shared shortly <br /> on our X account
        </p>
      </div>
      <Posts />
      <div className={styles["summary"]}>
        <h6>Order Summary</h6>
        <div className={styles["summary__row"]}>
          <p>Order #:</p>
          <p>12003</p>
        </div>
        <div className={styles["summary__row"]}>
          <p>🔥 Total Burned So Far: </p>
          <p>$124,800</p>
        </div>
        <div className={styles["summary__row"]}>
          <p>🧑‍🚀 You are burner #</p>
          <p>12,492</p>
        </div>
      </div>
      <a href="#" className={styles["join"]}>
        <p>Join the Telegram group</p>
        <div className={styles["join__icon"]}>
          <span>
            <img src={bg} alt="bg" />
            {telegram}
          </span>
        </div>
      </a>
    </div>
  );
}

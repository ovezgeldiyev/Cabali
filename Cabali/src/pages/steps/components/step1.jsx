import styles from "../steps.module.scss";
import { fireIcon } from "../../../base/SVG";
import { CustomButton } from "../../../components/custom-button/custom-button";

export default function Step1() {
  return (
    <div className={styles["content"]}>
      <div className={styles["content__title"]}>
        <h5>Step 1</h5>
        <p>Choose number posts:</p>
      </div>
      <div className={styles["content__row"]}>
        <div className={styles["contentItem"]}>
          <h6>1 Post</h6>
          <p>Dip Your Toe</p>
          <p>💧</p>
        </div>
        <div className={styles["contentItem"]}>
          <h6>5 Posts</h6>
          <p>Degen Standard</p>
          <p>🔥</p>
        </div>
        <div className={styles["contentItem"]}>
          <h6>10 Posts</h6>
          <p>Full Send</p>
          <p>💀</p>
        </div>
      </div>
      <div className={styles["content__custom"]}>
        <h6>Custom 🔥</h6>
        <div className={styles["input"]}>
          <input type="number" placeholder="Number of posts" />
        </div>
      </div>
      <div className={styles["contentTotal"]}>
        <h6>Total $cabali to burn:</h6>
        <div className={styles["contentTotal__number"]}>10,000</div>
        <p>(rate updates every 10:00 min)</p>
      </div>
      <div className={styles["content__foot"]}>
        <CustomButton
          title="Proceed to Burn and Post"
          styleType="primary"
          onClick={() => navigate("/auth/")}
          icon={fireIcon}
          iconPos="right"
        />
        <a href="#">
          I don’t have 10,000 cabali
        </a>
      </div>
    </div>
  );
}

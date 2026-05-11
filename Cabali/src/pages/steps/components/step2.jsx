import {
  arrowLightSm,
  arrowRight,
  arrowRightLight,
  arrowRightSm,
  awaitIcon,
  chevronLeft,
  copyIcon,
  fireIcon,
  timerIcon,
} from "../../../base/SVG";
import styles from "../steps.module.scss";
import border from "@/assets/images/steps/border.webp";
import borderLight from "@/assets/images/steps/border-light.webp";
import qr from "@/assets/images/steps/qr.png";
import classNames from "classnames";

export default function Step2() {
  return (
    <div className={styles["content"]}>
      <div className={styles["content__title"]}>
        <button type="button" className={styles["content__back"]}>
          <span>
            <img src={border} alt="border" />
            <img className={styles["light"]} src={borderLight} alt="border" />
          </span>
          {chevronLeft}
        </button>
        <h5>Step 2</h5>
        <p>Burn</p>
      </div>
      <div className={styles["burn"]}>
        <div className={styles["burn__content"]}>
          <p>
            Send <span>10,000</span> <b>$cabali</b> <br /> to the burning
            address
          </p>
          <div className={styles["burn__address"]}>
            <div className={styles["burn__address-value"]}>
              1nc1nerator11111111111111111111111111111111
            </div>
            <button type="button">
              <span> {copyIcon}</span>
            </button>
          </div>
        </div>
        <div className={styles["burn__qr"]}>
          <img src={qr} alt="qr" />
        </div>
      </div>
      <div className={styles["process"]}>
        <div className={styles["process__timer"]}>
          <h5>10:00</h5>
          <p>Min</p>
        </div>
        <div className={styles["process__row"]}>
          <div className={classNames(styles["processItem"], styles["active"])}>
            <div className={styles["processItem__icon"]}>{awaitIcon}</div>
            <p>Awaiting deposit</p>
          </div>
          <span>{arrowRightLight}</span>
          <span className={styles["mob"]}>{arrowLightSm}</span>
          <div className={classNames(styles["processItem"], styles["active"])}>
            <div className={styles["processItem__icon"]}>{timerIcon}</div>
            <p>Awaiting confirmations</p>
          </div>
          <span>{arrowRight}</span>
          <span className={styles["mob"]}>{arrowRightSm}</span>
          <div className={styles["processItem"]}>
            <div className={styles["processItem__icon"]}>{fireIcon}</div>
            <p>Burnt</p>
          </div>
        </div>
      </div>
    </div>
  );
}

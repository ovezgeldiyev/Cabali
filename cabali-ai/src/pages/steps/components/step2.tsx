import { useEffect, useState } from "react";
import styles from "../steps.module.scss";
import { motion } from "framer-motion";
import qr from "@/assets/images/steps/qr.png";
import classNames from "classnames";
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
} from "@/constants/SVG";

interface IStepProps {
  setSteps: (value: string | null) => void;
  steps: string | null;
}

const Step2 = ({ setSteps, steps }: IStepProps) => {
  const totalTime = 10;
  const [timeLeft, setTimeLeft] = useState<number>(totalTime);
  const [activeItems, setActiveItems] = useState<number>(1);

  useEffect(() => {
    if (steps !== "step-2") return;

    const timerInterval = 1000;
    let timer: NodeJS.Timeout;

    const startTimer = () => {
      const startTime = Date.now();
      const endTime = startTime + totalTime * 1000;

      timer = setInterval(() => {
        const now = Date.now();
        const elapsed = (now - startTime) / 1000;
        const remaining = Math.max(0, totalTime - elapsed);

        setTimeLeft(Math.floor(remaining));
        if (elapsed >= totalTime * 0.666) {
          // 66.6%
          setActiveItems(3);
        } else if (elapsed >= totalTime * 0.333) {
          // 33.3%
          setActiveItems(2);
        }

        if (now >= endTime) {
          clearInterval(timer);
          setTimeout(() => setSteps("step-3"), 1000);
        }
      }, timerInterval);
    };

    startTimer();

    return () => {
      clearInterval(timer);
    };
  }, [steps, setSteps]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0, y: 10 }}
      className={styles["content"]}
    >
      <div className={styles["content__title"]}>
        <button
          type="button"
          className={styles["content__back"]}
          onClick={() => setSteps("step-1")}
        >
          <span>
    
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
            <button type="button" aria-label="Copy">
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
          <h5>{formatTime(timeLeft)}</h5>
          <p>Min</p>
        </div>
        <div className={styles["process__row"]}>
          <div className={classNames(styles["processItem"], styles["active"])}>
            <div className={styles["processItem__icon"]}>{awaitIcon}</div>
            <p>Awaiting deposit</p>
          </div>
          <span>{activeItems >= 1 ? arrowRightLight : arrowRight}</span>
          <span className={styles["mob"]}>
            {activeItems >= 1 ? arrowLightSm : arrowRightSm}
          </span>
          <div
            className={classNames(
              styles["processItem"],
              activeItems >= 2 && styles["active"]
            )}
          >
            <div className={styles["processItem__icon"]}>{timerIcon}</div>
            <p>Awaiting confirmations</p>
          </div>
          <span>{activeItems >= 2 ? arrowRightLight : arrowRight}</span>
          <span className={styles["mob"]}>
            {activeItems >= 2 ? arrowLightSm : arrowRightSm}
          </span>
          <div
            className={classNames(
              styles["processItem"],
              activeItems >= 3 && styles["active"]
            )}
          >
            <div className={styles["processItem__icon"]}>{fireIcon}</div>
            <p>Burnt</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Step2;

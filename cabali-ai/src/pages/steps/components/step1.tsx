import { fireIcon } from "@/constants/SVG";
import styles from "../steps.module.scss";
import { CustomButton } from "@/components/custom-button";
import { useState } from "react";
import classNames from "classnames";
import { motion } from "framer-motion";
import { packageList } from "@/constants/modul";
interface IStepProps {
  setSteps: (value: string | null) => void;
}
const Step1 = ({ setSteps }: IStepProps) => {
  const [posts, setPosts] = useState<string | null>(null);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0, y: 10 }}
      className={styles["content"]}
    >
      <div className={styles["content__title"]}>
        <h5>Step 1</h5>
        <p>On-chain proof of demand</p>
      </div>
      <div className={styles["content__row"]}>
        {packageList.map((item, index) => {
          return (
            <div
              onClick={() => setPosts(item.id)}
              className={classNames(styles["contentItem"], {
                [styles.active]: posts === item.id,
              })}
              key={index}
            >
              <h6>
                {item.number} Post{item.number > 1 && "s"}
              </h6>
              <p>(${item.price})</p>
              <p>{item.title}</p>
              <p>{item.icon}</p>
            </div>
          );
        })}
      </div>
      <div className={styles["content__custom"]}>
        <h6>Custom 🔥</h6>
        <div className={styles["input"]}>
          <input type="number" placeholder="Min 1 post" />
        </div>
      </div>
      <div className={styles["contentTotal"]}>
        <h6>
          Total <span>$cabali</span> to burn:
        </h6>
        <div className={styles["contentTotal__number"]}>
          <h5>10,000</h5>
          <p>($10 USD)</p>
        </div>
      </div>
      <div className={styles["content__foot"]}>
        <CustomButton
          title="Proceed to Burn "
          styleType="primary"
          icon={fireIcon}
          iconPos="right"
          onClick={() => setSteps("step-2")}
        />
        <a href="#" aria-label="More Cabali">I need more $cabali</a>
      </div>
    </motion.div>
  );
};
export default Step1;

import styles from "../steps.module.scss";
import classNames from "classnames";
import { motion } from "framer-motion";
import oneofus from "@/assets/images/oneofus.avif";
import { CustomButton } from "@/components/custom-button";

interface Step3Props {
  setShowGrow: (show: boolean) => void;
}

const Step3: React.FC<Step3Props> = ({ setShowGrow }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0, y: 10 }}
      className={classNames(styles["content"], styles["last"])}
    >
      <div className={styles["oneofus"]}>
        <div className={styles["oneofus__inner"]}>
          <div className={styles["oneofus__title"]}>You're one <br /> <span>of us now</span> </div>
          <div className={styles["oneofus__image"]}>
            <img src={oneofus} alt="one of us" />
          </div>
        </div>
        <div className={styles["oneofus__semi"]}>
          <p>Last step</p>
          <CustomButton 
            styleType="primary" 
            titleAdd="Share." 
            title="grow the movement" 
            onClick={() => setShowGrow(true)}
          />
        </div>
      </div>
      <div className={styles["summary"]}>
        <h6>Your Impact</h6>
        <div className={styles["summary__row"]}>
          <p>👑 You're burner #12003</p>
        </div>
        <div className={styles["summary__row"]}>
          <p>📢  Contribution: 5 posts  </p>
        </div>
        <div className={styles["summary__row"]}>
          <p>🔥 $124,800 burned by investors like you</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Step3;
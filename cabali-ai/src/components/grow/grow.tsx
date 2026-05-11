import React, { useRef, useEffect } from "react";
import styles from "./grow.module.scss";
import { closeIcon } from "@/constants/SVG";
import banner from "@/assets/images/grow.avif";
import { motion } from "framer-motion";

interface GrowProps {
  show: boolean;
  setShow: (show: boolean) => void;
}

const Grow: React.FC<GrowProps> = ({ show, setShow }) => {
  const growRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (growRef.current && !growRef.current.contains(event.target as Node)) {
      setShow(false);
    }
  };

  useEffect(() => {
    if (show) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.classList.add("no-scroll");
      document.body.classList.add("active"); // ✅ Add active class
    } else {
      document.body.classList.remove("no-scroll");
      document.body.classList.remove("active"); // ✅ Remove active class
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.classList.remove("no-scroll");
      document.body.classList.remove("active");
    };
  }, [show]);

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0, y: 10 }}
      className={styles["grow"]}
    >
      <div className={styles["grow__inner"]} ref={growRef}>
        <div className={styles["grow__inner-top"]}>
          <h4>Grow the movement</h4>
          <div
            className={styles["grow__inner-close"]}
            onClick={() => setShow(false)}
          >
            <span></span> {closeIcon}
          </div>
        </div>
        <div className={styles["grow__inner-content"]}>
          <p>
            I joined $cabali to push @elonmusk <br /> to take X full crypto.{" "}
            <br /> <br /> More alpha. Less scams. Total transparency. <br />{" "}
            <br /> Discover the mission: <br /> cabali.ai
          </p>
        </div>
        <div className={styles["grow__inner-image"]}>
          <img src={banner} alt="banner" />
        </div>
      </div>
    </motion.div>
  );
};

export default Grow;

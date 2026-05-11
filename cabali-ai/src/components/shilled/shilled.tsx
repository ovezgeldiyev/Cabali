import { closeIcon } from "@/constants/SVG";
import React, { useEffect } from "react";
import styles from "./shilled.module.scss";
import { motion } from "framer-motion";
import type { IPostItem } from "@/constants/ineterface";
import Item from "./components/item";

interface ShilledProps {
  isOpen: boolean;
  onClose: () => void;
  tweets?: IPostItem[];
  title?: string;
  value?: string;
}

const Shilled: React.FC<ShilledProps> = ({
  isOpen,
  onClose,
  tweets,
  title = "Shilled",
  value = "200 times",
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("noScroll");
    } else {
      document.body.classList.remove("noScroll");
    }
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["tweets"]}
      onClick={onClose}
    >
      <div
        className={styles["tweets__inner"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["tweetsTop"]}>
          <div className={styles["tweetsTop__close"]} onClick={onClose}>
            {closeIcon}
          </div>
          <div className={styles["tweetsTop__title"]}>
            <h6>{title}</h6>
            <p>{value}</p>
          </div>
        </div>
        <div className={styles["tweets__col"]}>
          {tweets?.map((item) => (
            <Item itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Shilled;

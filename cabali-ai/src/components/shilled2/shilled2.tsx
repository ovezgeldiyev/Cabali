import { closeIcon } from "@/constants/SVG";
import React, { useEffect } from "react";
import styles from "./shilled2.module.scss";
import { motion } from "framer-motion";
import type { IPostItem } from "@/constants/ineterface";
import Item from "./components/item";

interface Shilled2Props {
  isOpen: boolean;
  onClose: () => void;
  shilledList?: IPostItem[];
  title?: string;
  value?: string;
}

const Shilled2: React.FC<Shilled2Props> = ({
  isOpen,
  onClose,
  shilledList = [],
  title = "Shilled By Apes",
  value = "400 apes (analyzed by Degen Grok)",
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
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        <div className={styles["tweetsTop"]}>
          <div className={styles["tweetsTop__close"]} onClick={onClose}>
            {closeIcon}
          </div>
          <div className={styles["tweetsTop__title"]}>
            <h6>{title}</h6>
            <div className={styles["tweetsTop__title-row"]}>
              <p>
                {value} <span>(analyzed by Degen Grok)</span>{" "}
              </p>
              <label className={styles["toggle__outer"]}>
                <p>Ignore new profiles</p>
                <div className={styles["toggle"]}>
                  <input type="checkbox" />
                  <span></span>
                </div>
              </label>
            </div>
          </div>
        </div>
        <div className={styles["tweets__col"]}>
          {shilledList.map((item) => (
            <Item itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Shilled2;

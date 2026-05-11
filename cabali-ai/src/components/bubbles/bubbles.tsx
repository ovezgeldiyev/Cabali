import React from "react";
import type { MouseEvent } from "react";
import styles from "./bubbles.module.scss";
import { closeIcon, openList } from "@/constants/SVG";
import avatar from "@/assets/images/tokens/token-16.avif";
import solana from "@/assets/images/chain/2.svg";
import image from "@/assets/images/bubbles/bubbles.avif";
import { motion } from "framer-motion";

interface BubblesProps {
  onClose: () => void;
}

const Bubbles: React.FC<BubblesProps> = ({ onClose }) => {
  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["layout"]}
      onClick={handleBackdropClick}
    >
      <div
        className={styles["layout__inner"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["layout__title"]}>
          <div className={styles["layout__close"]} onClick={onClose}>
            {closeIcon}
          </div>
          <div className={styles["layout__name"]}>
            <h4>Bubble Map</h4>
          </div>
        </div>

        <div className={styles["bubbles"]}>
          <div className={styles["bubblesHead"]}>
            <div className={styles["profile"]}>
              <div className={styles["profile__avatar"]}>
                <img src={avatar} alt="avatar" />
              </div>
              <div className={styles["profile__name"]}>
                <h6>
                 Cabali
                  <span>
                    <img src={solana} alt="solana" />
                  </span>
                  <b>$4.8</b>
                </h6>
                <p>Top 20 Holders</p>
              </div>
            </div>

            <div className={styles["bubblesHead__date"]}>
              <h6>Jul 28, 2025</h6>
              <p>28 minutes ago</p>
            </div>
          </div>

          <div className={styles["bubblesImage"]}>
            <img src={image} alt="bubble map" />
          </div>

          <div className={styles["bubblesList"]}>
            <button type="button" aria-label="Adress List">
              Address List
              {openList}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Bubbles;

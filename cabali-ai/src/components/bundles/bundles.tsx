import React, { useState } from "react";
import type { MouseEvent } from "react";
import styles from "./bundles.module.scss";
import {
  bundlesIcon1,
  bundlesIcon2,
  bundlesIcon3,
  bundlesIcon4,
  bundlesIcon5,
  closeIcon,
  copyIcon,
  searchIcon,
  sniperIcon,
  teamIcon,
  tickIcon,
  userIcon,
  walletIcon,
} from "@/constants/SVG";
import avatar from "@/assets/images/tokens/token-16.avif";
import solana from "@/assets/images/chain/2.svg";
import chart1 from "@/assets/images/bundles/chart-1.avif";
import chart2 from "@/assets/images/bundles/chart-2.avif";
import { motion } from "framer-motion";

interface BundlesProps {
  onClose: () => void;
}

const Bundles: React.FC<BundlesProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<"Hold" | "Sold">("Hold");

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
            <h4>Check for Bundles</h4>
          </div>
        </div>

        <div className={styles["bundles"]}>
          <div className={styles["bundlesHead"]}>
            <div className={styles["input"]}>
              {searchIcon}
              <input type="search" placeholder="Insert CA" />
            </div>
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
                </h6>
                <p>$CABALI</p>
              </div>
            </div>
          </div>

          {activeTab === "Hold" ? (
            <div className={styles["bundles__chart"]}>
              <img src={chart1} alt="Hold chart" />
            </div>
          ) : (
            <div className={styles["bundles__chart"]}>
              <img src={chart2} alt="Sold chart" />
            </div>
          )}

          <div className={styles["bundlesInfo"]}>
            <div className={styles["bundlesInfo__col"]}>
              <div className={styles["bundlesInfo__item"]}>
                {bundlesIcon1} <p>Total Bundles</p> <b>12</b>
              </div>
              <div className={styles["bundlesInfo__item"]}>
                {bundlesIcon2} <p>SOL Spent:</p> <b>45.49 SOL</b>
              </div>
              <div className={styles["bundlesInfo__item"]}>
                {bundlesIcon3} <p>Bundled Total</p> <b>34.28%</b>
              </div>
            </div>
            <div className={styles["bundlesInfo__col"]}>
              <div className={styles["bundlesInfo__item"]}>
                {bundlesIcon3} <p>Held Percentage:</p> <b>0.09%</b>
              </div>
              <div className={styles["bundlesInfo__item"]}>
                {bundlesIcon4} <p>Held Token:</p> <b>884.6K</b>
              </div>
              <div className={styles["bundlesInfo__item"]}>
                {bundlesIcon5} <p>Bonded</p> <b>{tickIcon}</b>
              </div>
            </div>
          </div>

          <div className={styles["bundlesSide"]}>
            <div className={styles["bundlesSide__title"]}>
              <h6>Legend</h6>
            </div>

            <div className={styles["bundlesSide__tabs"]}>
              <button
                type="button"
                aria-label="Hold"
                className={activeTab === "Hold" ? styles["active"] : ""}
                onClick={() => setActiveTab("Hold")}
              >
                Hold
              </button>
              <button
                type="button"
                aria-label="Sold"
                className={activeTab === "Sold" ? styles["active"] : ""}
                onClick={() => setActiveTab("Sold")}
              >
                Sold
              </button>
            </div>

            <div className={styles["bundlesSide__buttons"]}>
              <button type="button" aria-label="Team Bundle">
                {teamIcon}
                Team Bundle
              </button>
              <button type="button" aria-label="Regular">
                {userIcon}
                Regular
              </button>
              <button type="button" aria-label="New Wallet">
                {walletIcon}
                New Wallet
              </button>
              <button type="button" aria-label="Sniper">
                {sniperIcon}
                Sniper
              </button>
              <button type="button" aria-label="Copy">
                {copyIcon}
                Copy Trader
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Bundles;

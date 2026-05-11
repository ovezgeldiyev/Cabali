import styles from "./holders.module.scss";
import { holdersTable } from "@/constants/modul";
import { closeIcon, exportIcon, transactionsIcon } from "@/constants/SVG";
import { motion } from "framer-motion";
import React from "react";

type HoldersProps = {
  onClose: () => void;
};

type HolderItem = {
  rank: string;
  address: string;
  percentage: number;
  currentAmount: number;
  totalAmount: number;
  value: number;
  transactionsLink: string;
  exportLink: string;
};

const Holders: React.FC<HoldersProps> = ({ onClose }) => {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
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
            <h4>Holders</h4>
            <p>1,892</p>
          </div>
        </div>
        <div className={styles["holders"]}>
          <table className={styles["holdersTable"]}>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Address</th>
                <th>%</th>
                <th>Amount</th>
                <th>Value</th>
                <th>TXNS</th>
                <th>EXP</th>
              </tr>
            </thead>
            <tbody>
              {holdersTable.map((itemData: HolderItem, index: number) => {
                return (
                  <tr key={index}>
                    <td>{itemData.rank}</td>
                    <td>{itemData.address}</td>
                    <td>{itemData.percentage}%</td>
                    <td>
                      <div className={styles["progress"]}>
                        <p>{itemData.currentAmount}M</p>
                        <div className={styles["progress__bar"]}>
                          <span></span>
                          <span
                            style={{ width: `${itemData.percentage}%` }}
                          ></span>
                        </div>
                        <p>{itemData.totalAmount}M</p>
                      </div>
                    </td>
                    <td>${itemData.value}K</td>
                    <td>
                      <a href={itemData.transactionsLink}>{transactionsIcon}</a>
                    </td>
                    <td>
                      <a href={itemData.exportLink}>{exportIcon}</a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Holders;

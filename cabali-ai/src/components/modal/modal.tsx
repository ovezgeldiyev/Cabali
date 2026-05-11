import { motion } from "framer-motion";
import ReactDom from "react-dom";
import styles from "./modal.module.scss";
import { closeIcon } from "@/constants/SVG";
import type { MouseEvent } from "react";

interface ModalProps {
  title: string;
  text?: string;
  setModal: (value: null) => void;
}

const Modal = ({ title, text, setModal }: ModalProps) => {
  const closeFunc = (e: MouseEvent<HTMLDivElement | HTMLButtonElement>) => {
    if (e.currentTarget === e.target) setModal(null);
  };

  const portalTarget = document.getElementById("popups");

  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null;
  }

  return ReactDom.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["modal"]}
      onClick={closeFunc}
    >
      <motion.div
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0, x: 0 }}
        className={styles["modal__inner"]}
      >
        <div className={styles["modal__head"]}>
          <div className={styles["modal__head-title"]}>{title}</div>
          {text && <div className={styles["modal__head-text"]}>{text}</div>}
          <button
            onClick={closeFunc}
            type="button"
            className={styles["modal__head-close"]}
          >
            <span>{closeIcon}</span>
          </button>
        </div>
      </motion.div>
    </motion.div>,
    portalTarget
  );
};

export { Modal };

import styles from "./footer.module.scss";
import side from "@/assets/images/footer/side.avif";
import bg from "@/assets/images/footer/bg.avif";
import border from "@/assets/images/footer/border.avif";
import { copyIcon, eagleIcon, telegram, twitter } from "@/constants/SVG";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const address = "8CrskYSHXrSiPAwud3X1CVLD8spG8og3VCk5UX8Ypump";
  useEffect(() => {
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [copied]);

  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer__bg"]}>
        <div className={styles["footer__bg-side"]}>
          <img src={side} alt="illusion" />
        </div>
        <div className={styles["footer__bg-side"]}>
          <img src={side} alt="illusion" />
        </div>
      </div>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["input"]}>
            <div className={styles["input__semi"]}>CA:</div>
            <p>{address}</p>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(address);
                setCopied(true);
              }}
            >
              <img src={border} alt="border" />
              {copyIcon}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    exit={{ opacity: 0 }}
                    className={styles["tooltip"]}
                  >
                    Copied
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
          <div className={styles["social"]}>
            <a href="#" aria-label="Twitter">
              <span>
                <img src={bg} alt="bg" />
                {twitter}
              </span>
            </a>
            <a href="#" aria-label="Telegram">
              <span>
                <img src={bg} alt="bg" />
                {telegram}
              </span>
            </a>
            <a href="#" aria-label="Eagle">
              <span>
                <img src={bg} alt="bg" />
                {eagleIcon}
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export { Footer };

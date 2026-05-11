import { Link } from "react-router-dom";
import styles from "./footer.module.scss";
import side from "@/assets/images/footer/side.webp";
import bg from "@/assets/images/footer/bg.webp";
import border from "@/assets/images/footer/border.webp";
import { copyIcon, eagleIcon, telegram, twitter } from "../SVG";

export default function Footer() {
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
            <h6>CA:</h6>
            <p>8CrskYSHXrSiPAwud3X1CVLD8spG8og3VCk5UX8Ypump</p>
            <button type="button">
              <img src={border} alt="border" />
              {copyIcon}
            </button>
          </div>
          <div className={styles["social"]}>
            <a href="#">
              <span>
                <img src={bg} alt="bg" />
                {twitter}
              </span>
            </a>
            <a href="#">
              <span>
                <img src={bg} alt="bg" />
                {telegram}
              </span>
            </a>
            <a href="#">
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
}

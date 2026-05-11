import styles from "../milestones.module.scss";

export default function Head() {
  return (
    <div className={styles["head"]}>
      <div className={styles["progress"]}>
        <div className={styles["progress__top"]}>
          <p>Progress to Next Milestone</p>
          <p>23,117/100,000</p>
        </div>
        <div className={styles["progress__bar"]}>
          <span style={{ width: "30%" }}></span>
        </div>
      </div>
      <div className={styles["head__info"]}>
        <p>🔥 Now: 23,117 Posts Burned</p>
        <p className="ex">“Next milestone at 30,000 – just 6,883 left!”</p>
      </div>
    </div>
  );
}

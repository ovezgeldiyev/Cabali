import styles from "./steps.module.scss";
import Head from "./components/head";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";

export default function Steps() {
  return (
    <section className={styles["steps"]}>
      <div className="auto__container">
        <div className={styles["steps__inner"]}>
          <Head />
          <Step1 />
          <Step2 />
          <Step3 />
        </div>
      </div>
    </section>
  );
}

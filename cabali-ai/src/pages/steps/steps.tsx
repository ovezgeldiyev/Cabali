import { useState } from "react";
import Head from "./components/head";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";
import styles from "./steps.module.scss";
import { AnimatePresence } from "framer-motion";
import Banner from "./components/banner";
import Grow from "@/components/grow/grow";

export default function Steps() {
  const [steps, setSteps] = useState<string | null>("step-1");
  const [showGrow, setShowGrow] = useState<boolean>(false);

  return (
    <section className={styles["steps"]}>
      <div className="auto__container">
        <div className={styles["steps__inner"]}>
          <AnimatePresence>{steps === "step-1" && <Banner />}</AnimatePresence>
          <Head />
          <AnimatePresence>
            {steps === "step-1" && <Step1 setSteps={setSteps} />}
            {steps === "step-2" && <Step2 steps={steps} setSteps={setSteps} />}
            {steps === "step-3" && (
              <Step3 setShowGrow={setShowGrow} />
            )}
          </AnimatePresence>
          <Grow show={showGrow} setShow={setShowGrow} />
        </div>
      </div>
    </section>
  );
}
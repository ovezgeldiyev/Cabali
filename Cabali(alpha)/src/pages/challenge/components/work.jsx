import { fireIcon } from "../../../base/SVG";
import { CustomButton } from "../../../components/custom-button/custom-button";
import { workList } from "../../../constants/modul";
import styles from "../challenge.module.scss";
import bg from "@/assets/images/work/bg.webp";

export default function Work() {
  return (
    <section className={styles["work"]}>
      <div className="auto__container">
        <div className={styles["work__inner"]}>
          <div className={styles["work__inner-title"]}>
            <h2>How it works</h2>
          </div>
          <div className={styles["work__inner-row"]}>
            {workList.map((item, index) => {
              return <WorkItem {...item} key={index} />;
            })}
          </div>
          <div className={styles["work__inner-foot"]}>
            <CustomButton
              title="Join the challenge"
              styleType="primary"
              onClick={() => navigate("/auth/")}
              icon={fireIcon}
              iconPos="right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
const WorkItem = (props) => {
  return (
    <div className={styles["workItem"]}>
      <div className={styles["workItem__title"]}>
        <h3 className="ex">{props.id}</h3>
        <div className={styles["workItem__load"]}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div className={styles["workItem__content"]}>
        <div className={styles["workItem__bg"]}>
          <img src={bg} alt="bg" />
        </div>
        <p>{props.text}</p>
      </div>
    </div>
  );
};

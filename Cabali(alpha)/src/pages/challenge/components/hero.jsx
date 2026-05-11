import { fireIcon } from "../../../base/SVG";
import { CustomButton } from "../../../components/custom-button/custom-button";
import styles from "../challenge.module.scss";
import bg from "@/assets/images/hero/bg.webp";
import bgMob from "@/assets/images/hero/bg-mob.webp";
import blur from "@/assets/images/hero/blur.webp";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className={styles["hero"]}>
      <div className={styles["hero__blur"]}>
        <img src={blur} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-content"]}>
            <h4>Not a token - A MOVEMENT</h4>
            <h1>
              #Add the <br />
              button, <br />
              <span>Elon</span>
            </h1>
            <h4>Challenge</h4>
            <CustomButton
              title="Join the challenge"
              styleType="primary"
              onClick={() => navigate("/steps")}
              icon={fireIcon}
              iconPos="right"
            />
          </div>
        </div>
      </div>
      <div className={styles["hero__bg"]}>
        <img src={bg} alt="bg" />
        <img className={styles["mob"]} src={bgMob} alt="bg" />
      </div>
    </section>
  );
}

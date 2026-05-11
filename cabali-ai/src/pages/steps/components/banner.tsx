import { arrowSm } from "@/constants/SVG";
import styles from "../steps.module.scss";
import banner from "@/assets/images/steps/banner.avif";
import bannerMob from "@/assets/images/steps/banner-mob.avif";

const Banner = () => {
  return (
    <div className={styles["banner"]}>
      <div className={styles["banner__content"]}>
        <h6>Make X Listen</h6>
        <p>
          Burn <b>$cabali</b> {arrowSm} We auto-tag
        </p>
        <p>
          Elon flooding X with proof <br /> that users want money-making <br />
          crypto tools built in.
        </p>
        <h6>$1=1 post</h6>
      </div>
      <div className={styles["banner__image"]}>
        <img src={banner} alt="banner" />
        <img className={styles["mob"]} src={bannerMob} alt="banner" />
      </div>
    </div>
  );
};

export default Banner;

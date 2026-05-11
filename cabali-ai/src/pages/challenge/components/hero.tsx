import styles from "../challenge.module.scss";
import blur from "@/assets/images/hero/blur.avif";
import pc from "@/assets/images/hero/bg.avif";
import mobile from "@/assets/images/hero/bg-mob.avif";
import shape from "../../../assets/images/hero/shape.avif";
import cabali from "../../../assets/images/hero/cabali.avif";
import { OptimizedImage } from "@/components/optimized-image";
import { useEffect, useState } from "react";
const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const resizeFunc = () => {
      if (window.innerWidth < 541) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    resizeFunc();
    window.addEventListener("resize", resizeFunc);
    return () => window.removeEventListener("resize", resizeFunc);
  }, []);

  return (
    <section className={styles["hero"]}>
      {!isMobile && (
        <>
          <div className={styles["hero__blur"]}>
            <OptimizedImage
              src={blur}
              alt="blur"
              width={1920}
              height={1080}
              priority={true}
            />
          </div>
        </>
      )}
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-content"]}>
            <h4>
              Not a token. <br /> A movement!
            </h4>
            <h1>
              #Add the <br />
              button,
              <span> Elon</span>
            </h1>
            <div className={styles["hero__inner-semi"]}>Challenge</div>
          </div>
          {!isMobile && (
            <>
              <div className={styles["hero__inner-shape"]}>
                <OptimizedImage
                  src={shape}
                  alt="blur"
                  width={1150}
                  height={765}
                  priority={true}
                />
              </div>
              <div className={styles["hero__inner-cabali"]}>
                <img src={cabali} alt="cabali" />
              </div>
            </>
          )}
        </div>
      </div>
      <div className={styles["hero__bg"]}>
        <OptimizedImage
          src={pc}
          mobileSrc={mobile}
          alt="Hero background"
          width={1920}
          height={1046}
          mobileWidth={440}
          mobileHeight={800}
          breakpoint="540px"
          priority={true}
        />
      </div>
    </section>
  );
};
export default Hero;

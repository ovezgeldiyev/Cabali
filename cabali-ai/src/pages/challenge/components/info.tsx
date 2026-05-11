import styles from "../challenge.module.scss";
import cabali from "@/assets/images/icons/cabali.svg";
import arrow from "@/assets/images/icons/arrow-curved.svg";
import arrowMob from "@/assets/images/icons/arrow-curved-mob.svg";
import { infoIcon1, infoIcon2, infoIcon3, twitterSm } from "@/constants/SVG";
import { useNavigate } from "react-router-dom";
import Post from "@/components/post/post";
import Overlay from "@/components/overlay/overlay";
import { overlayList } from "@/constants/modul";
import { useEffect, useState } from "react";
import type { OverlayItem } from "@/constants/ineterface";

const Info = () => {
  const navigate = useNavigate();
  const [selectedOverlay, setSelectedOverlay] = useState<OverlayItem | null>(
    null
  );

  const handlePostClick = () => {
    setSelectedOverlay(overlayList[0]);
  };

  useEffect(() => {
    if (selectedOverlay) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }

    return () => {
      document.body.classList.remove("active");
    };
  }, [selectedOverlay]);
  return (
    <>
      <section className={styles["info"]}>
        <div className="auto__container">
          <div className={styles["info__inner"]}>
            <div className={styles["infoTop"]}>
              <div className={styles["infoTop__title"]}>
                <h4>WHAT'S THE BUTTON?</h4>
                <h5 className="big">
                  A button to find alpha, <br /> dodge rugs, and print like
                  crazy.
                </h5>
              </div>
              <ul className={styles["infoTop__list"]}>
                <li>{infoIcon1} 1-tap ROI</li>
                <li>{infoIcon2} Degen Grok</li>
                <li>{infoIcon3} Scam analysis</li>
              </ul>
            </div>

            <div className={styles["infoMain"]}>
              <div className={styles["infoMain__title"]}>
                <p>Try it</p>
                <p>
                  Click the{" "}
                  <span>
                    <img src={cabali} alt="icon" />
                  </span>{" "}
                  below
                </p>
              </div>

              <Post onItemClick={handlePostClick} />

              <div className={styles["infoMain__foot"]}>
                <div className={styles["infoMain__arrow"]}>
                  <img src={arrow} alt="arrow" />
                  <img className={styles["mob"]} src={arrowMob} alt="arrow" />
                </div>
                <h5>
                  Do you want <span>{twitterSm}</span> to add
                </h5>
                <h5>this button?</h5>
                <div className={styles["infoMain__buttons"]}>
                  <button type="button" aria-label="No">
                    <span>🙅‍♂️ No</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Yes"
                    onClick={() => navigate("/steps")}
                  >
                    <span>🔥 Yes</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedOverlay && (
        <Overlay
          itemData={selectedOverlay}
          onClose={() => setSelectedOverlay(null)}
        />
      )}
    </>
  );
};

export default Info;

import React, { useState, useEffect } from "react";
import styles from "./overlay.module.scss";
import {
  arrowTop,
  bearishIcon,
  bubbleIcon,
  bullishIcon,
  bundlesIcon,
  chartAnalysis,
  closeIcon,
  copyIcon,
  diamondIcon,
  eyeIcon,
  neutralIcon,
  projectOverview,
  starIcon,
  tipIcon,
  triangleTop,
  twitterSm,
  uploadMid,
} from "@/constants/SVG";
import postAvatar from "@/assets/images/avatar.avif";
import verified from "@/assets/images/home/verified.svg";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import type { OverlayItem } from "@/constants/ineterface";
import Holders from "../holders/holders";
import Bundles from "../bundles/bundles";
import Bubbles from "../bubbles/bubbles";
import Shilled from "../shilled/shilled";
import Shilled2 from "../shilled2/shilled2";

interface OverlayProps {
  itemData: OverlayItem;
  onClose: () => void;
}

const Overlay: React.FC<OverlayProps> = ({ itemData, onClose }) => {
  const [showBundles, setShowBundles] = useState(false);
  const [showBubbles, setShowBubbles] = useState(false);
  const [showHolders, setShowHolders] = useState(false);
  const [showTweets, setShowTweets] = useState(false);
  const [showApes, setShowApes] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("noScroll");
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleShilledClick = (e: React.MouseEvent<HTMLHeadingElement>) => {
    e.stopPropagation();
    if (itemData.tweets?.length) {
      setShowTweets(true);
    }
  };

  const handleApesClick = (e: React.MouseEvent<HTMLHeadingElement>) => {
    e.stopPropagation();
    setShowApes(true);
  };
  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          exit={{ opacity: 0 }}
          className={styles["overlay"]}
          onClick={handleBackdropClick}
        >
          <div
            className={styles["overlay__inner"]}
            onClick={(e: React.MouseEvent<HTMLDivElement>) =>
              e.stopPropagation()
            }
          >
            <div className={styles["overlay__close"]} onClick={onClose}>
              {closeIcon}
            </div>
            <div className={styles["overlay__title"]}>
              <h6>About this Post</h6>
            </div>
            <div className={styles["post"]}>
              <div className={styles["post__content"]}>
                <div className={styles["post__top"]}>
                  <div className={styles["post__avatar"]}>
                    <img src={postAvatar} alt="avatar" />
                  </div>
                  <div className={styles["post__title"]}>
                    <div className={styles["post__name"]}>
                      <h6>God</h6>
                      <div className={styles["post__verified"]}>
                        <img src={verified} alt="verified" />
                      </div>
                      <div className={styles["post__twitter"]}>{twitterSm}</div>
                    </div>
                    <p>@LetThereBeLight</p>
                    <span></span>
                    <p>2h</p>
                    <div className={styles["post__text"]}>
                      <p>
                        I saw y’all bags. I had to intervene. <br /> I’m
                        dropping <b>$CABALI</b> to light the path. <br /> <br />
                        #AddTheButtonElon
                      </p>
                    </div>
                  </div>
                </div>
                <div className={styles["post__list"]}>
                  {itemData.list.map((item) => (
                    <div key={item.id} className={styles["postInfo"]}>
                      <span>{item.icon}</span>
                      <div className={styles["postInfo__text"]}>
                        <h6>
                          <b>{item.number}</b>X
                        </h6>
                        <p>{item.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles["post__side"]}>
                <button
                  type="button"
                  aria-label="Button"
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                    e.currentTarget.classList.toggle(styles["active"])
                  }
                >
                  {eyeIcon} <span>Track this post</span>
                </button>
                <button
                  type="button"
                  aria-label="Button"
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                    e.currentTarget.classList.toggle(styles["active"])
                  }
                >
                  {starIcon} <span>Add to favorites</span>
                </button>
                <button type="button" aria-label="Button">
                  {uploadMid} <span>Share</span>
                </button>
              </div>
            </div>

            {itemData.chart && (
              <>
                <div className={styles["overlay__title"]}>
                  <h6>{itemData.symbol} Chart</h6>
                </div>
                <div className={styles["chart"]}>
                  <div className={styles["chart__inner"]}>
                    <div className={styles["chart__image"]}>
                      <img src={itemData.chart.image} alt="chart" />
                    </div>
                    <div className={styles["chartContent"]}>
                      <div className={styles["chartContent__title"]}>
                        <h6>Degen Grok:</h6>
                        <p>{itemData.chart.comment}</p>
                      </div>
                      <div className={styles["chartContent__row"]}>
                        <button type="button" aria-label="Button">
                          {chartAnalysis}
                          Technical Analysis
                        </button>
                        <button type="button" aria-label="Button">
                          {projectOverview}
                          Project overview
                        </button>
                      </div>
                      <div className={styles["chartContent__input"]}>
                        <input type="text" placeholder="Ask anything" />
                        <button type="button" aria-label="Button">
                          {arrowTop}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Safety</h6>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Top 20 holders</p>
                  <h6>{itemData.safety}</h6>
                </div>
                <div className={styles["itemContent__buttons"]}>
                  <button
                    type="button"
                    aria-label="Button"
                    onClick={() => setShowBundles(true)}
                  >
                    {bundlesIcon}
                    Bundles
                  </button>
                  <button
                    type="button"
                    aria-label="Button"
                    onClick={() => setShowBubbles(true)}
                  >
                    {bubbleIcon}
                    Bubble Map
                  </button>
                  <button
                    type="button"
                    aria-label="Button"
                    onClick={() => setShowHolders(true)}
                  >
                    {diamondIcon}
                    Holders <span>(1,892)</span>
                  </button>
                </div>
              </div>
            </div>

            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Call Details</h6>
                <p>Report Wrong label</p>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemDetails"]}>
                  <div className={styles["profile"]}>
                    <div className={styles["profile__icon"]}>
                      <img src={itemData.tokenIcon} alt="token" />
                    </div>
                    <div className={styles["profile__name"]}>
                      <h6>{itemData.token}</h6>
                      <p>{itemData.symbol}</p>
                    </div>
                  </div>
                  <div className={styles["itemDetails__row"]}>
                    <div className={styles["itemDetails__item"]}>
                      <h6>{itemData.details.called}</h6>
                      <p>Called at:</p>
                    </div>
                    <div className={styles["itemDetails__item"]}>
                      <h6 className={styles["plus"]}>
                        {triangleTop} {itemData.details.now}
                      </h6>
                      <p>Now at:</p>
                    </div>
                    <div className={styles["itemDetails__item"]}>
                      <h6 onClick={handleShilledClick}>
                        {itemData.details.shilled}
                      </h6>
                      <p>Shilled:</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Project Info</h6>
                <p>Report Wrong CA</p>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Contract Address (CA):</p>
                  <button type="button" aria-label="Button">
                    {itemData.project.address} {copyIcon}
                  </button>
                </div>
                <div className={styles["itemContent__row"]}>
                  <p>Chain:</p>
                  <h6>
                    <span>
                      <img src={itemData.project.icon} alt="chain" />
                    </span>{" "}
                    {itemData.project.chain}
                  </h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <p>X profile:</p>
                  <a href="#" aria-label="Profile">
                    {itemData.project.profile}
                  </a>
                </div>
              </div>
            </div>
            <div className={styles["itemContent"]}>
              <div className={styles["itemContent__title"]}>
                <h6>Community</h6>
              </div>
              <div className={styles["itemContent__inner"]}>
                <div className={styles["itemContent__row"]}>
                  <p>Tracked By:</p>
                  <h6>{itemData.community.tracked}</h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <p>Shilled By</p>
                  <h6
                    onClick={handleApesClick}
                    className={styles["itemContent__row-link"]}
                  >
                    <b>{itemData.community.shilled}</b>{" "}
                  </h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Average tracking Price:</p>
                    {tipIcon}
                    <span>
                      Displays the average price users started tracking
                    </span>
                  </div>
                  <h6>{itemData.community.price}</h6>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Sentiment Meter:</p>
                    {tipIcon}
                    <span>
                      Shows overall community sentiment (Bullish, Bearish,
                      Neutral)
                    </span>
                  </div>
                  <div className={styles["itemContent__progress"]}>
                    <b>
                      {itemData.community.meter > 66
                        ? "Bullish"
                        : itemData.community.meter > 33
                        ? "Neutral"
                        : "Bearish"}
                    </b>
                    <div className={styles["itemContent__progress-bar"]}>
                      <span
                        style={{ width: `${itemData.community.meter}%` }}
                        className={
                          itemData.community.meter > 66
                            ? styles["progress-high"]
                            : itemData.community.meter > 33
                            ? styles["progress-medium"]
                            : styles["progress-low"]
                        }
                      ></span>
                    </div>
                    <h6>{itemData.community.meter}</h6>
                  </div>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Vote</p>
                    {tipIcon}
                    <span>Vote how you feel about the project</span>
                  </div>
                  <div className={styles["itemContent__vote"]}>
                    <button type="button" aria-label="Button">
                      Bullish
                      {bullishIcon}
                    </button>
                    <button type="button" aria-label="Button">
                      Neutral
                      {neutralIcon}
                    </button>
                    <button type="button" aria-label="Button">
                      Bearish
                      {bearishIcon}
                    </button>
                  </div>
                </div>
                <div className={styles["itemContent__row"]}>
                  <div className={styles["itemContent__tip"]}>
                    <p>Follower Surge:</p>
                    {tipIcon}
                    <span>
                      Tracks how many new followers the project's X account
                      gained in the past 7 days
                    </span>
                  </div>
                  <h6>{itemData.community.follower}</h6>
                </div>
              </div>
            </div>

            <div className={styles["overlayFoot"]}>
              <h5>
                Do you want <span>{twitterSm}</span> to add
              </h5>
              <h5>this button?</h5>
              <div className={styles["overlayFoot__buttons"]}>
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
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showBundles && <Bundles onClose={() => setShowBundles(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {showBubbles && <Bubbles onClose={() => setShowBubbles(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {showHolders && <Holders onClose={() => setShowHolders(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {showTweets && (
          <Shilled
            isOpen={showTweets}
            onClose={() => setShowTweets(false)}
            tweets={itemData.tweets || []}
            title="Shilled"
            value={itemData.details.shilled}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showApes && (
          <Shilled2
            isOpen={showApes}
            onClose={() => setShowApes(false)}
            shilledList={itemData.shilled || []}
            title="Shilled By Apes"
            value={itemData.community.shilled}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Overlay;

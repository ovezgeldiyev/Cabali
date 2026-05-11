import React from "react";
import cabali from "@/assets/images/home/cabali.svg";
import verified from "@/assets/images/home/verified.svg";
import styles from "../shilled2.module.scss";
import {
  dotsIcon,
  flagIcon,
  likeIcon,
  messageIcon,
  repostIcon,
  statisticsIcon,
  tweetIcon,
  uploadIcon,
} from "@/constants/SVG";

interface ItemData {
  id: string;
  avatar: string;
  name: string;
  verified: boolean;
  username: string;
  date: string;
  text: React.ReactNode;
  comments: string | number;
  reposts: string | number;
  likes: string | number;
  views: string | number;
}

interface ItemProps {
  itemData: ItemData;
  onCabaliClick?: (item: ItemData) => void;
}

const Item: React.FC<ItemProps> = ({ itemData, onCabaliClick = () => {} }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__top"]}>
        <div className={styles["item__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["item__content"]}>
          <div className={styles["item__title"]}>
            <div className={styles["item__name"]}>
              <h6>{itemData.name}</h6>
              {itemData.verified && (
                <div className={styles["item__verified"]}>
                  <img src={verified} alt="verified" />
                </div>
              )}
            </div>
            <p className={styles["username"]}>{itemData.username}</p>
            <span></span>
            <p>{itemData.date}</p>
          </div>
          <div className={styles["item__tools"]}>
            <button type="button" aria-label="Tweet">
              {tweetIcon}
            </button>
            <button type="button" aria-label="More options">
              {dotsIcon}
            </button>
          </div>
          <div className={styles["item__text"]}>
            <p>{itemData.text}</p>
          </div>
        </div>
      </div>
      <div className={styles["item__foot"]}>
        <div className={styles["item__row"]}>
          <button type="button" aria-label="Comments">
            <span>{messageIcon}</span>
            <p>{itemData.comments}</p>
          </button>
          <button type="button" aria-label="Reposts">
            <span>{repostIcon}</span>
            <p>{itemData.reposts}</p>
          </button>
          <button type="button" aria-label="Likes">
            <span>{likeIcon}</span>
            <p>{itemData.likes}</p>
          </button>
          <button type="button" aria-label="Views">
            <span>{statisticsIcon}</span>
            <p>{itemData.views}</p>
          </button>
        </div>
        <div className={styles["item__buttons"]}>
          <div
            className={styles["item__cabali"]}
            onClick={() => onCabaliClick(itemData)}
            role="button"
            tabIndex={0}
            aria-label="Cabali action"
          >
            <img src={cabali} alt="cabali" />
          </div>
          <button type="button" aria-label="Flag">
            <span>{flagIcon}</span>
          </button>
          <button type="button" aria-label="Share">
            <span>{uploadIcon}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;
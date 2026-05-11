import styles from "./post.module.scss";
import verified from "@/assets/images/icons/verified.svg";
import cabali from "@/assets/images/icons/cabali-big.svg";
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
import { postsList } from "@/constants/modul";
import type { IPostItem } from "@/constants/ineterface";

interface PostItemProps {
  itemData: IPostItem;
  onCabaliClick: (item: IPostItem) => void;
}

const PostItem = ({ itemData, onCabaliClick }: PostItemProps) => {
  return (
    <div className={styles["postsItem"]}>
      <div className={styles["postsItem__top"]}>
        <div className={styles["postsItem__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["postsItem__content"]}>
          <div className={styles["postsItem__title"]}>
            <div className={styles["postsItem__name"]}>
              <h6>{itemData.name}</h6>
              {itemData.verified && (
                <div className={styles["postsItem__verified"]}>
                  <img src={verified} alt="verified" />
                </div>
              )}
            </div>
            <p>{itemData.username}</p>
            <span></span>
            <p>{itemData.date}</p>
          </div>
          <div className={styles["postsItem__tools"]}>
            <button type="button" aria-label="Tweet">{tweetIcon}</button>
            <button type="button" aria-label="More">{dotsIcon}</button>
          </div>
          <div className={styles["postsItem__text"]}>
            <p>{itemData.text}</p>
          </div>
        </div>
      </div>

      <div className={styles["postsItem__foot"]}>
        <div className={styles["postsItem__row"]}>
          <button type="button" aria-label="Message">
            <span>{messageIcon}</span>
            <p>{itemData.comments}</p>
          </button>
          <button type="button" aria-label="Repost">
            <span>{repostIcon}</span>
            <p>{itemData.reposts}</p>
          </button>
          <button type="button" aria-label="Like">
            <span>{likeIcon}</span>
            <p>{itemData.likes}</p>
          </button>
          <button type="button" aria-label="Statistics">
            <span>{statisticsIcon}</span>
            <p>{itemData.views}</p>
          </button>
        </div>

        <div className={styles["postsItem__buttons"]}>
          <div
            className={styles["postsItem__cabali"]}
            onClick={() => onCabaliClick(itemData)}
          >
            <img src={cabali} alt="cabali" />
          </div>
          <button type="button" aria-label="Pin">
            <span>{flagIcon}</span>
          </button>
          <button type="button" aria-label="Upload">
            <span>{uploadIcon}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface PostProps {
  onItemClick: (item: IPostItem) => void;
}

const Post = ({ onItemClick }: PostProps) => {
  return (
    <div className={styles["posts"]}>
      {postsList.map((item) => (
        <PostItem
          key={item.id}
          itemData={item}
          onCabaliClick={onItemClick}
        />
      ))}
    </div>
  );
};

export default Post;
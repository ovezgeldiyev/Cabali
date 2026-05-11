import Slider from "react-slick";
import styles from "../steps.module.scss";
import { postsList } from "../../../constants/modul";
import verified from "@/assets/images/steps/verified.svg";
import cabali from "@/assets/images/steps/cabali.svg";
import {
  dotsIcon,
  flagIcon,
  likeIcon,
  messageIcon,
  repostIcon,
  statisticsIcon,
  tweetIcon,
  twitterSm,
  uploadIcon,
} from "../../../base/SVG";
import { CustomButton } from "../../../components/custom-button/custom-button";

export default function Posts() {
  const settings = {
    dots: false,
    infinite: false,
    arrows: true,
    speed: 600,
    slidesToShow: 1.18,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 1.05,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className={styles["posts"]}>
      <div className={styles["posts__title"]}>
        <h6>Your Posts</h6>
      </div>
      <Slider {...settings} className={styles["posts__slider"]}>
        {postsList.map((item, index) => {
          return <PotsItem {...item} key={index} />;
        })}
      </Slider>
      <div className={styles["posts__foot"]}>
        <CustomButton
          title="Share youR burn post"
          styleType="primary"
          onClick={() => navigate("/auth/")}
          icon={twitterSm}
          iconPos="right"
        />
      </div>
    </div>
  );
}
const PotsItem = (props) => {
  return (
    <div className={styles["postsItem"]}>
      <div className={styles["postsItem__top"]}>
        <div className={styles["postsItem__avatar"]}>
          <img src={props.avatar} alt="avatar" />
        </div>
        <div className={styles["postsItem__content"]}>
          <div className={styles["postsItem__title"]}>
            <div className={styles["postsItem__name"]}>
              <h6>{props.name}</h6>
              {props.verified && (
                <div className={styles["postsItem__verified"]}>
                  <img src={verified} alt="verified" />
                </div>
              )}
            </div>
            <p>{props.username}</p>
            <span></span>
            <p>{props.date}</p>
          </div>
          <div className={styles["postsItem__tools"]}>
            <button type="button">{tweetIcon}</button>
            <button type="button">{dotsIcon}</button>
          </div>
          <div className={styles["postsItem__text"]}>
            <p>{props.text}</p>
          </div>
        </div>
      </div>
      <div className={styles["postsItem__foot"]}>
        <div className={styles["postsItem__row"]}>
          <button type="button">
            <span>{messageIcon}</span>
            <p>{props.comments}</p>
          </button>
          <button type="button">
            <span>{repostIcon}</span>
            <p>{props.reposts}</p>
          </button>
          <button type="button">
            <span>{likeIcon}</span>
            <p>{props.likes}</p>
          </button>
          <button type="button">
            <span>{statisticsIcon}</span>
            <p>{props.views}</p>
          </button>
        </div>
        <div className={styles["postsItem__buttons"]}>
          <div className={styles["postsItem__cabali"]}>
            <img src={cabali} alt="cabali" />
          </div>
          <button type="button">
            <span>{flagIcon}</span>
          </button>
          <button type="button">
            <span>{uploadIcon}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

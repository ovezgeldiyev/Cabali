import styles from "./milestones.module.scss";
import { milestonesList } from "../../constants/modul";
import classNames from "classnames";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { IMilestoneItem } from "@/constants/ineterface";
import Head from "./components/head";
import { checkIcon } from "@/constants/SVG";
import { Modal } from "@/components/modal/modal";

const Item = ({
  itemData,
  setModal,
}: {
  itemData: IMilestoneItem;
  setModal: (value: string | null) => void;
}) => {
  function priceFormat(num: number): string {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  const formattedPrice = priceFormat(itemData.price);
  const formattedPosts = priceFormat(itemData.posts);
  return (
    <div
      className={classNames(styles["item"], itemData.pass && styles["pass"])}
    >
      <span></span>
      <div className={styles["item__col"]}>
        <div
          className={styles["itemTitle"]}
          onClick={() => {
            if (!itemData.pass) {
              setModal("firstDrop");
            }
          }}
        >
          <div className={styles["itemTitle__inner"]}>
            <h5>{itemData.name}</h5>
          </div>
        </div>
      </div>
      <div className={styles["item__col"]}>
        <div className={styles["item__info"]}>
          {itemData.pass && checkIcon}
          <div className={styles["item__price"]}>
            <h6>{formattedPosts} posts</h6>
            <p>${formattedPrice}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Milestones() {
  const [modal, setModal] = useState<string | null>(null);

  return (
    <>
      <section className={styles["milestones"]}>
        <div className="auto__container">
          <div className={styles["milestones__inner"]}>
            <Head />
            <div className={styles["content"]}>
              {milestonesList.map((item, index) => {
                return <Item itemData={item} setModal={setModal} key={index} />;
              })}
            </div>
          </div>
        </div>
      </section>
      <AnimatePresence>
        {modal === "firstDrop" && (
          <Modal
            title="The First drop"
            text="Our AI Influencer Analyzer calculates influencer ROI based on their tweets, providing verifiable performance data."
            setModal={setModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}

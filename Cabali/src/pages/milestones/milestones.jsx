import styles from "./milestones.module.scss";
import Head from "./components/head";
import { milestonesList } from "../../constants/modul";
import { checkIcon } from "../../base/SVG";
import classNames from "classnames";
import { AnimatePresence } from "framer-motion";
import { Modal } from "../../components/modal/modal";
import { useState } from "react";

export default function Milestones() {
  const [modal, setModal] = useState(null);

  return (
    <>
      <section className={styles["milestones"]}>
        <div className="auto__container">
          <div className={styles["milestones__inner"]}>
            <Head />
            <div className={styles["content"]}>
              {milestonesList.map((item, index) => {
                return <Item {...item} key={index} />;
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
          ></Modal>
        )}
      </AnimatePresence>
    </>
  );
}
const Item = (props) => {
  return (
    <div
      className={classNames(styles["item"], props.pass && styles["pass"])}
      onClick={() => {
        setModal("firstDrop");
      }}
    >
      <span></span>
      <div className={styles["item__col"]}>
        <div className={styles["itemTitle"]}>
          <div className={styles["itemTitle__inner"]}>
            <h5>{props.name}</h5>
          </div>
        </div>
      </div>
      <div className={styles["item__col"]}>
        <div className={styles["item__info"]}>
          {props.pass && checkIcon}
          <div className={styles["item__price"]}>
            <h6>{props.posts}</h6>
            <p>{props.price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

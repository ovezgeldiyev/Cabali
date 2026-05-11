import classNames from "classnames";
import styles from "./custom-button.module.scss";

const CustomButton = ({
  styleType,
  title,
  type,
  onClick,
  disabled,
  iconPos,
  icon,
  size,
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.delete]: styleType === "delete",
        [styles.deposit]: styleType === "deposit",
        [styles.left]: iconPos === "left",
        [styles.disabled]: disabled,
      })}
      type={type}
    >
      {iconPos === "left" && icon} <span>{title}</span>{" "}
      {iconPos === "right" && icon}
    </button>
  );
};

export { CustomButton };

import classNames from "classnames";
import styles from "./custom-button.module.scss";
import type { MouseEvent, ReactNode } from "react";

interface CustomButtonProps {
  styleType?: "primary" | "secondary" | "delete" | "deposit";
  title: string;
  titleAdd?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  iconPos?: "left" | "right";
  icon?: ReactNode;
  size?: "small" | "medium" | "large";
}

const CustomButton = ({
  styleType = "primary",
  title,
  titleAdd,
  type = "button",
  onClick,
  disabled = false,
  iconPos,
  icon,
  size = "medium",
}: CustomButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.secondary]: styleType === "secondary",
        [styles.delete]: styleType === "delete",
        [styles.deposit]: styleType === "deposit",
        [styles.left]: iconPos === "left",
        [styles.disabled]: disabled,
        [styles.small]: size === "small",
        [styles.medium]: size === "medium",
        [styles.large]: size === "large",
      })}
      type={type}
      disabled={disabled}
    >
      <span>
        {iconPos === "left" && icon} {titleAdd ? <b>{titleAdd}</b> : ""} {title}{" "}
        {iconPos === "right" && icon}
      </span>{" "}
      <br />
    </button>
  );
};

export { CustomButton };

import styles from "./header.module.scss";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import classNames from "classnames";
import logo from "@/assets/images/logo.avif";
import { CustomButton } from "../custom-button";

export default function Header() {
  const [menu, setMenu] = useState<boolean>(false);
  const location = useLocation();
  const [isSticky, setIsSticky] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);

  const close = (e: React.MouseEvent<HTMLElement>) => {
    if (e.target === e.currentTarget) setMenu(false);
  };

  useEffect(() => {
    function scrollFunc() {
      if (window.scrollY >= 60) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    }

    window.addEventListener("scroll", scrollFunc);
    return () => {
      window.removeEventListener("scroll", scrollFunc);
    };
  }, []);

  return (
    <header
      className={classNames(
        styles["header"],
        isSticky && styles["sticky"],
        menu && styles["active"]
      )}
    >
      <div className="auto__container ex">
        <div className={styles["header__inner"]}>
          <Link to="/" className={styles["header__inner-logo"]}>
            <img src={logo} alt="logo" width={293} height={70} />
          </Link>
          <nav
            className={classNames(styles["nav"], menu && styles["active"])}
            onClick={close}
          >
            <div className={styles["nav__inner"]}>
              <div className={styles["nav__inner-top"]}>
                <Link to="/" className={styles["nav__inner-logo"]}>
                  <img width={293} height={70} src={logo} alt="logo" />
                </Link>
                <div
                  className={classNames(
                    styles["burger"],
                    menu && styles["active"]
                  )}
                  id="menuBtn"
                  onClick={() => {
                    setMenu(!menu);
                  }}
                >
                  <div className={styles["burger__inner"]}>
                    <span></span>
                  </div>
                </div>
              </div>
              <ul className={styles["nav__inner-links"]}>
                <li>
                  <NavLink to="/milestones">Milestones</NavLink>
                </li>
                <li>
                  <NavLink to="/for-x">For X</NavLink>
                </li>
                <li>
                  <NavLink to="/about">About</NavLink>
                </li>
              </ul>
              <div className={styles["nav__inner-buttons"]}>
                <CustomButton
                  title="Join the challenge"
                  styleType="primary"
                  onClick={() => navigate("/steps")}
                />
              </div>
            </div>
          </nav>
          <div
            className={classNames(styles["burger"], menu && styles["active"])}
            id="menuBtn"
            onClick={() => {
              setMenu(!menu);
            }}
          >
            <div className={styles["burger__inner"]}>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

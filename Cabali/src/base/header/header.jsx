import styles from "./header.module.scss";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import classNames from "classnames";
import { CustomButton } from "../../components/custom-button/custom-button";
import logo from "@/assets/images/logo.webp";
import logo2 from "@/assets/images/logo2.webp";
export default function Header({ logged }) {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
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
  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };
  useEffect(() => {
    function scrollFunc() {
      if (window.scrollY >= 60) {
        setIsSticky(true);
      } else setIsSticky(false);
    }
    window.addEventListener("scroll", function () {
      scrollFunc();
    });
    return () => {
      window.removeEventListener("scroll", function () {
        scrollFunc();
      });
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".anchor");
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute("id");

        if (scrollPosition >= sectionTop) {
          setActiveLink(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
            <img src={logo} alt="logo" />
            <img className={styles["big"]} src={logo2} alt="logo" />
          </Link>
          <nav
            className={classNames(styles["nav"], menu && styles["active"])}
            onClick={close}
          >
            <div className={styles["nav__inner"]}>
              <div className={styles["nav__inner-top"]}>
                <Link to="/" className={styles["nav__inner-logo"]}>
                  <img src={logo} alt="logo" />
                  <img className={styles["big"]} src={logo2} alt="logo" />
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
              <div className={styles["nav__inner-links"]}>
                <li>
                  <Link to="/milestones">Milestones</Link>
                </li>
                <li>
                  <Link to="/">For X</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
              </div>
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

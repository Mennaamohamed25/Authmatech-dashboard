import React, { useState } from "react";
import styles from "./Sidebar.module.sass";
import { Link, NavLink, useLocation } from "react-router-dom";
import cn from "classnames";
import Icon from "../Icon";
import Theme from "../Theme";
import Image from "../Image";

const navigation = [
  {
    title: "Overview",
    icon: "",
    url: "/",
  },
  {
    title: "Live Usage",
    headline: "Authentication",
    icon: "",
    url: "/live-usage",
  },
  {
    title: "Buy Credits",
    icon: "",
    url: "/buy-credits",
  },
  {
    title: "Campaign Stats",
    headline: "Marketing",
    icon: "",
    url: "/campaign-stats",
  },
  {
    title: "Usage Analytics",
    headline: "Analytics",
    icon: "",
    url: "/usage-analytics",
  },
  {
    title: "Billing & Invoices",
    icon: "",
    url: "/billing",
  },
  {
    title: "Settings",
    icon: "",
    url: "/settings",
  },
];

const Sidebar = ({ className, onClose }) => {
  const [visible, setVisible] = useState(false);

  const { pathname } = useLocation();

  return (
    <>
      <div
        className={cn(styles.sidebar, className, {
          [styles.active]: visible,
        })}
      >
        {/* Close Button */}
        <button className={styles.close} onClick={onClose}>
          <Icon name="close" size="24" />
        </button>

   

        {/* Sidebar Menu */}
        <div className={styles.menu}>
          {navigation.map((x, index) => (
            <React.Fragment key={index}>
              {/* Headline outside the link */}
              {x.headline && (
                <div className={styles.headline}>{x.headline}</div>
              )}

              {/* The actual link */}
              {x.url && (
                <NavLink
                  className={cn(styles.item, {
                    [styles.active]: pathname === x.url,
                  })}
                  to={x.url}
                  onClick={onClose}
                >
                  <Icon name={x.icon} size="24" />
                  <div className={styles.title}>{x.title}</div>
                </NavLink>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Toggle Button */}
        <button className={styles.toggle} onClick={() => setVisible(!visible)}>
          <Icon name="arrow-right" size="24" />
          <Icon name="close" size="24" />
        </button>

        {/* Footer Section */}
        <div>
          <Theme className={styles.theme} visibleSidebar={visible} />
        </div>
      </div>

      {/* Overlay */}
      <div
        className={cn(styles.overlay, { [styles.active]: visible })}
        onClick={() => setVisible(false)}
      ></div>
    </>
  );
};

export default Sidebar;

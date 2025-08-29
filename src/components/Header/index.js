import React, { useState } from "react";

import styles from "./Header.module.sass";


import Notification from "./Notification";
import User from "./User";

const Header = ({ onOpen }) => {
  const [visible, setVisible] = useState(false);


  return (
    <header className={styles.header}>

      <div>AuthmaTech</div>
      <div className={styles.control} onClick={() => setVisible(false)}>
   
        <Notification className={styles.notification} />
        <User className={styles.user} />
      </div>

    </header>
  );
};

export default Header;

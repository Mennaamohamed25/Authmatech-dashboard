import React from "react";
import styles from "./Notification.module.sass";
import List from "./List";



const Notification = () => {

    return (
        <div >
            <div >
                <List className={styles.card} />
            </div>
    
        </div>
    );
};

export default Notification;

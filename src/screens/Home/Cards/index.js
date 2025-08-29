import React, { useState } from "react";
import cn from "classnames";
import styles from "./Overview.module.sass";
import TooltipGlodal from "../../../components/TooltipGlodal";
import Card from "../../../components/Card";
import Dropdown from "../../../components/Dropdown";
import Tooltip from "../../../components/Tooltip";
import Balance from "../../../components/Balance";


const intervals = ["This week", "This month", "This year"];

const items = [
  {
    title: "Today's Auth Checks",
    counter: "2,483",
    icon: "activity",
    value: 12,
    background: "#edf8f2",
    chartColor: "#83BF6E",

  },
  {
    title: "Auth Success %",
    counter: "94.3%",
    icon: "shopping-bag",
    value: 2.1,
    background: "#ecf9fe",
    chartColor: "#2A85FF",
  
  },
  {
    title: "Visitors Identified",
    counter: "1,872",
    icon: "payment",
    value: -3,
    background: "#f2efff",
    chartColor: "#8E59FF",
   
  },
    {
    title: "Retarget Conversions",
    counter: "128",
    icon: "payment",
    value: 18,
    background: "#f2efff",
    chartColor: "#8E59FF",
    data: [
      {
        name: "1",
        earning: 1200,
      },
      {
        name: "2",
        earning: 800,
      },
      {
        name: "3",
        earning: 1300,
      },
      {
        name: "4",
        earning: 600,
      },
      {
        name: "5",
        earning: 1300,
      },
      {
        name: "6",
        earning: 800,
      },
      {
        name: "7",
        earning: 1000,
      },
    ],
  },
];

const Overview = ({ className }) => {
  const [sorting, setSorting] = useState(intervals[0]);

  return (
    <>
      <Card

   
      >
        <div className={styles.overview}>
          <div className={styles.list}>
            {items.map((x, index) => (
              <div
                className={styles.item}
                key={index}
                style={{ backgroundColor: x.background }}
              >
                {/* <div className={styles.icon}>
                  <Icon name={x.icon} size="24" />{" "}
                </div> */}
                <div >
                  <div className={styles.details}>
                    <div className={styles.category}>
                      {x.title}
                      <Tooltip
                        className={styles.tooltip}
                        title="Small description"
                        icon="info"
                        place="right"
                      />
                    </div>
              <div className={styles.indicatorWrapper}>
  <div className={styles.counter}>{x.counter}</div>
  <div>
    <Balance className={styles.balance} value={x.value} />
  </div>
</div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
      <TooltipGlodal />
    </>
  );
};

export default Overview;

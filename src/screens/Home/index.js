import React from "react";
import styles from "./Home.module.sass";
import TooltipGlodal from "../../components/TooltipGlodal";
import Products from "./Products";
import Cards from "./Cards";

const Home = () => {
  return (
    <>
      <div>
        <div>
          <Cards className={styles.card} />
        </div>
      </div>
      <TooltipGlodal />
      <Products />
    </>
  );
};

export default Home;

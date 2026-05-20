import styles from "../styles/Banner.module.css";

const Banner = ({ children }) => {
  return <header className={styles.banner}>{children}</header>;
};

export default Banner;

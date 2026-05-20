import styles from "../styles/StatusMessage.module.css";

const StatusMessage = ({ message }) => {
  return (
    <section className={styles.statusSection}>
      <p>{message}</p>
    </section>
  );
};

export default StatusMessage;

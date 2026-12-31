import styles from "./Brand.module.css";

function Brand() {
  return (
    <span className={styles.brand}>
      Mood<em className={styles.accent}>board</em>
    </span>
  );
}

export default Brand;

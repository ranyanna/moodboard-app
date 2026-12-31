import styles from "./Field.module.css";

function Field({ label, ...inputProps }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <input className={styles.input} {...inputProps} />
    </label>
  );
}

export default Field;

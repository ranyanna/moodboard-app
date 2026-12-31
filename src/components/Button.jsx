import styles from "./Button.module.css";

function Button({ fullWidth = false, className = "", children, ...buttonProps }) {
  const classes = `${styles.button} ${fullWidth ? styles.full : ""} ${className}`;

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

export default Button;
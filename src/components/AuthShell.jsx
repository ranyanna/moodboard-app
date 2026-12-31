import Brand from "./Brand";
import AuthImages from "./AuthImages";
import styles from "./AuthShell.module.css";

function AuthShell({
  page,
  titleTop,
  lead,
  error,
  switchText,
  switchLabel,
  onSwitch,
  onSubmit,
  children,
}) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Brand />
        <p className={styles.pageLabel}>{page}</p>
      </header>

      <main className={styles.main}>
        <AuthImages />

        <section className={styles.sheet}>
          <p className={styles.eyebrow}>Seu arquivo visual</p>
          <h1 className={styles.title}>
            {titleTop}
            <br />
            <span className={styles.titleAccent}>Moodboard</span>
          </h1>
          <p className={styles.lead}>{lead}</p>

          <form className={styles.form} onSubmit={onSubmit} noValidate>
            {children}
          </form>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <p className={styles.switchText}>
            {switchText}{" "}
            <button type="button" className={styles.switchLink} onClick={onSwitch}>
              {switchLabel}
            </button>
          </p>
        </section>
      </main>
    </div>
  );
}

export default AuthShell;

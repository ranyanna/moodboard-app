import styles from "./AuthBackground.module.css";

function Corner({ className, dark }) {
  return (
    <svg
      className={`${styles.corner} ${className}`}
      viewBox="0 0 400 400"
      aria-hidden="true"
    >
      <path
        className={styles.blobLight}
        d="M0 0H380C370 70 300 110 230 140C150 175 60 190 0 330Z"
      />
      {dark && (
        <path
          className={styles.blobDark}
          d="M0 0H260C250 60 190 90 140 130C90 170 40 200 0 260Z"
        />
      )}
      <path
        className={styles.line}
        d="M0 230C60 130 200 110 330 70C380 55 420 20 440 0"
      />
    </svg>
  );
}

function Sparkle({ className }) {
  return (
    <svg
      className={`${styles.sparkle} ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  );
}

function AuthBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <Corner className={styles.topLeft} dark />
      <Corner className={styles.topRight} />
      <Corner className={styles.bottomRight} dark />
      <Corner className={styles.bottomLeft} />

      <Sparkle className={styles.sparkleA} />
      <Sparkle className={styles.sparkleB} />
      <Sparkle className={styles.sparkleC} />
      <Sparkle className={styles.sparkleD} />

      <svg className={styles.grain} width="100%" height="100%">
        <filter id="auth-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix
            values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.35 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#auth-paper-grain)" />
      </svg>
    </div>
  );
}

export default AuthBackground;
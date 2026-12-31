import styles from "./AuthImages.module.css";
import comfyImage from "../assets/auth/comfy.webp";
import catsImage from "../assets/auth/cats.webp";
import statueImage from "../assets/auth/statue.webp";

const IMAGES = [
  { id: "tall", src: statueImage },
  { id: "top", src: catsImage },
  { id: "bottom", src: comfyImage },
];

function AuthImages() {
  return (
    <div aria-hidden="true" className={styles.images}>
      {IMAGES.map((image) => (
        <div key={image.id} className={`${styles.frame} ${styles[image.id]}`}>
          <div className={styles.slot}>
            {image.src ? (
              <img className={styles.image} src={image.src} alt="" />
            ) : (
              <span className={styles.empty}>+ foto</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AuthImages;

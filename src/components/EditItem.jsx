import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import Field from "./Field";
import Button from "./Button";
import styles from "./EditItem.module.css";
import toast from "react-hot-toast";

function EditItem({ item, onClose }) {
  const [title, setTitle] = useState(item.title);
  const [imageUrl, setImageUrl] = useState(item.imageUrl);
  const [isUpdating, setIsUpdating] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "" || imageUrl.trim() === "") {
      toast.error("Preencha o título e a URL da imagem antes de salvar.");
      return;
    }

    setIsUpdating(true);

    updateDoc(doc(db, "moodboards", item.id), {
      title: title.trim(),
      imageUrl: imageUrl.trim(),
    })
      .then(() => {
        toast.success("Referência atualizada com sucesso!");
        onClose();
      })
      .catch((err) => {
        console.error("Error updating item:", err.message);
        toast.error("Não foi possível salvar as alterações.");
      })
      .finally(() => {
        setIsUpdating(false);
      });
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="edit-title">
        <div className={styles.modalHeader}>
          <div>
            <span className={styles.eyebrow}>Editar referência</span>
            <h2 className={styles.modalTitle} id="edit-title">
              Ajustar <span className={styles.modalTitleAccent}>item</span>
            </h2>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Fechar"
            onClick={onClose}
            disabled={isUpdating}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <Field
            label="Título"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isUpdating}
          />
          <Field
            label="URL da imagem"
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            disabled={isUpdating}
          />

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={isUpdating}
            >
              Cancelar
            </button>
            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? "Salvando..." : "Salvar alterações"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditItem;

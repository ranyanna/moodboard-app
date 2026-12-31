import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import styles from "./Card.module.css";
import { optimizeImageUrl } from "../utils/optimizeImageUrl";

function Card({ item, onDelete, onEdit }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.9 : 1,
    zIndex: isDragging ? 1 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={styles.card}
    >
      <img
        className={styles.image}
        src={optimizeImageUrl(item.imageUrl)}
        loading="lazy"
        decoding="async"
        alt={item.title}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
      />
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.actionButton}
          aria-label="Editar item"
          onClick={() => onEdit(item)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>
        <button
          type="button"
          className={styles.actionButton}
          aria-label="Excluir item"
          onClick={() => onDelete(item.id)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{item.title}</p>
      </div>
    </div>
  );
}

export default Card;

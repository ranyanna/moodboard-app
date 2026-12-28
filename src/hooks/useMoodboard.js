import { useEffect, useState } from "react";
import {
    collection,
    onSnapshot,
    query,
    where,
    deleteDoc,
    doc,
    writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";
import toast from "react-hot-toast";

const NO_POSITION = Number.MAX_SAFE_INTEGER;

export function useMoodboard(user) {
    const [boardData, setBoardData] = useState({
        ownerId: null,
        images: [],
        error: "",
    });
    const [editingItem, setEditingItem] = useState(null);

    useEffect(() => {
        if (!user) return;

        const q = query(
            collection(db, "moodboards"),
            where("userId", "==", user.uid),
        );

        const unsubscribeSnapshot = onSnapshot(
            q,
            (snapshot) => {
                const data = snapshot.docs.map((docSnap) => ({
                    id: docSnap.id,
                    ...docSnap.data(),
                }));
                data.sort(
                    (a, b) => (a.position ?? NO_POSITION) - (b.position ?? NO_POSITION),
                );
                setBoardData({ ownerId: user.uid, images: data, error: "" });
            },
            (err) => {
                console.error("Error fetching images:", err.message);
                setBoardData({
                    ownerId: user.uid,
                    images: [],
                    error: "Não foi possível carregar suas imagens. Tente novamente.",
                });
            },
        );

        return () => unsubscribeSnapshot();
    }, [user]);

    const isCurrentUserData = boardData.ownerId === user?.uid;
    const images = isCurrentUserData ? boardData.images : [];
    const fetchError = isCurrentUserData ? boardData.error : "";
    const isLoadingImages = Boolean(user) && !isCurrentUserData;

    function handleDelete(id) {
        const confirmed = window.confirm(
            "Tem certeza que deseja excluir este item?",
        );

        if (!confirmed) {
            return;
        }
        deleteDoc(doc(db, "moodboards", id))
            .then(() => {
                toast.success("Item excluído com sucesso!");
            })
            .catch((err) => {
                console.error("Error deleting item:", err.message);
                toast.error("Não foi possível excluir o item.");
            });
    }

    function handleEdit(item) {
        setEditingItem(item);
    }

    function reorderImages(reorderedImages) {
        setBoardData((previous) => ({ ...previous, images: reorderedImages }));
        const batch = writeBatch(db);

        reorderedImages.forEach((image, index) => {
            batch.update(doc(db, "moodboards", image.id), { position: index });
        });

        batch.commit().catch((err) => {
            console.error("Error saving order:", err.message);
            toast.error("Não foi possível salvar a nova ordem.");
        });
    }

    return {
        images,
        isLoadingImages,
        fetchError,
        editingItem,
        setEditingItem,
        handleDelete,
        handleEdit,
        reorderImages,
    };
}
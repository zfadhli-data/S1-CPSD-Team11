// Feature: favourites hook — 2413645
// Real-time Firestore listener for a signed-in user's saved favourite items.
import { useEffect, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "../../firebase.js";
import { useAuth } from "../../hooks/useAuth.js";

export function useFavourites() {
  const { user } = useAuth();
  const [favouriteIds, setFavouriteIds] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setFavouriteIds([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const favCollection = collection(db, "users", user.uid, "favourites");

    const unsubscribe = onSnapshot(
      favCollection,
      (snapshot) => {
        const ids = snapshot.docs.map((d) => d.id);
        setFavouriteIds(ids);
        setLoading(false);
      },
      () => {
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  function isFavourite(itemId) {
    return favouriteIds.includes(itemId);
  }

  async function toggleFavourite(item) {
    if (!user?.uid || !item?.id) return;

    const itemRef = doc(db, "users", user.uid, "favourites", item.id);

    if (favouriteIds.includes(item.id)) {
      await deleteDoc(itemRef);
    } else {
      await setDoc(itemRef, {
        itemId: item.id,
        name: item.name ?? "",
        category: item.category ?? "",
        price: item.price ?? 0,
        savedAt: serverTimestamp(),
      });
    }
  }

  return { favouriteIds, loading, isFavourite, toggleFavourite };
}

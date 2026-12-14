// Feature: favourites page — 2413645
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase.js";
import { useAuth } from "../../hooks/useAuth.js";
import { useFavourites } from "./useFavourites.js";

function FavouritesPage() {
  const { user } = useAuth();
  const { toggleFavourite } = useFavourites();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const favCollection = collection(db, "users", user.uid, "favourites");
    const unsubscribe = onSnapshot(
      favCollection,
      (snapshot) => {
        const rows = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setItems(rows);
        setLoading(false);
      },
      () => {
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  if (!user) {
    return (
      <section className="page">
        <h1>Saved Favourites</h1>
        <p className="muted">
          Please sign in to view your saved favourite items.
        </p>
        <Link className="btn" to="/login">
          Go to Login
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>Saved Favourites</h1>
      {loading && <p className="muted">Loading favourites...</p>}
      {!loading && items.length === 0 && (
        <p className="muted">
          No favourite items yet. Tap Favourite ☆ on any menu item.
        </p>
      )}
      <div className="grid">
        {items.map((item) => (
          <article key={item.id} className="card">
            {item.category && <p className="tag">{item.category}</p>}
            <h3>{item.name || item.id}</h3>
            {typeof item.price === "number" && (
              <p className="price">RM {item.price.toFixed(2)}</p>
            )}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => toggleFavourite(item)}
            >
              Remove ★
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FavouritesPage;

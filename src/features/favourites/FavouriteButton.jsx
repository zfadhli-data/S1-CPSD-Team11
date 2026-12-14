// Feature: favourites button — 2413645
import { useAuth } from "../../hooks/useAuth.js";
import { useFavourites } from "./useFavourites.js";

function FavouriteButton({ item }) {
  const { user } = useAuth();
  const { isFavourite, toggleFavourite } = useFavourites();

  if (!user) {
    return (
      <span className="muted" title="Sign in to save favourites">
        Sign in to favourite
      </span>
    );
  }

  const saved = isFavourite(item.id);

  return (
    <button
      type="button"
      className="btn btn-secondary"
      aria-pressed={saved}
      onClick={() => toggleFavourite(item)}
    >
      {saved ? "Saved ★" : "Favourite ☆"}
    </button>
  );
}

export default FavouriteButton;

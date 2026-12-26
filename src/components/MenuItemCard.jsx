import { FavouriteButton } from "../features/favourites/index.js";

function MenuItemCard({ item, onAdd }) {
  return (
    <article className="card menu-card">
      <div className="thumb">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
          />
        ) : (
          <span aria-hidden="true">{item.name.charAt(0)}</span>
        )}
      </div>

      <div className="menu-card-content">
        <p className="tag">{item.category}</p>
        <h3>{item.name}</h3>
        <p className="muted">{item.description}</p>
        <p className="price">RM {item.price.toFixed(2)}</p>

        <button
          className="btn"
          disabled={!item.available}
          onClick={() => onAdd(item)}
        >
          {item.available ? "Add to cart" : "Sold out"}
        </button>

        <FavouriteButton item={item} />
      </div>
    </article>
  );
}

export default MenuItemCard;
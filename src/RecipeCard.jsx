export default function RecipeCard({
  title,
  description,
  ingredients,
  instructions,
  setFavorites,
  favorites,
  recipe,
  onDelete,
  showDelete
}) {
  const isFav = favorites.some((fav) => fav.id === recipe.id);

  function handleToggleFavorite() {
    if (isFav) {
      setFavorites((prev) => prev.filter((f) => f.id !== recipe.id));
    } else {
      setFavorites((prev) => [...prev, recipe]);
    }
  }

  function handleDeleteClick() {
    if (typeof onDelete === 'function') onDelete(recipe.id);
  }

  return (
    <article className="recipe-card">
      <header className="card-header">
        {showDelete && (
          <button
            className="trash"
            onClick={handleDeleteClick}
            aria-label="Delete recipe">
            🗑️
          </button>
        )}

        <h2>{title}</h2>
        <button
          className="heart"
          onClick={handleToggleFavorite}
          aria-label="Toggle favourite"
          title={isFav ? 'Remove from favourites' : 'Add to favourites'}>
          {isFav ? '❤️' : '🤍'}
        </button>
      </header>

      <p className="card-description">{description}</p>

      <ul className="ingredients">
        {ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <p className="instructions">{instructions}</p>
    </article>
  );
}



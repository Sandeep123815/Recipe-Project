import RecipeCard from './RecipeCard';

function Home({
  recipes,
  setRecipes,
  setFavorites,
  favorites,
  isFavoritePage
}) {
  function handleDelete(id) {
    if (setRecipes) {
      setRecipes((prev) => prev.filter((r) => r.id !== id));
    }

    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
  }

  return (
    <div className="cards">
      {!isFavoritePage && (
        <div className="filter-buttons">
          <button type="button">Veg</button>
          <button type="button">Non-Veg</button>
          <button type="button">Tiffins</button>
          <button type="button">Desserts</button>
        </div>
      )}

      {recipes.map((foodItem) => (
        <RecipeCard
          key={foodItem.id}
          title={foodItem.title}
          description={foodItem.description}
          ingredients={foodItem.ingredients}
          instructions={foodItem.instructions}
          setFavorites={setFavorites}
          favorites={favorites}
          recipe={foodItem}
          onDelete={handleDelete}
          showDelete={!isFavoritePage}
        />
      ))}
    </div>
  );
}

export default Home;
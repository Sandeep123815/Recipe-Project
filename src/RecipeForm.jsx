import { useState } from 'react';

export function RecipeForm({ setRecipes }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');

  function handleAddRecipe(e) {
    e.preventDefault();
    const recipeObj = {
      title: title,
      description: description,
      ingredients: ingredients.split(','),
      instructions: instructions
    };
    setRecipes((prev) => [...prev, recipeObj]);
    reset();
  }

  function reset() {
    setTitle('');
    setDescription('');
    setIngredients('');
    setInstructions('');
  }

  return (
    <form>
      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <input
        type="text"
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
      />
      <input
        type="text"
        placeholder="Ingredients"
        onChange={(e) => setIngredients(e.target.value)}
        value={ingredients}
      />
      <input
        type="text"
        placeholder="Instructions"
        onChange={(e) => setInstructions(e.target.value)}
        value={instructions}
      />
      <button type="submit" onClick={handleAddRecipe}>
        Add Recipe
      </button>
    </form>
  );
}



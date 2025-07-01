import { useState } from 'react';
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { RecipeForm } from './RecipeForm';
import { v4 as uuidv4 } from 'uuid';

const foodItems = [
  {
    id: uuidv4(),
    title: 'NALLI GOSHT BIRYANI',
    description:
      'A rich, aromatic biryani featuring slow-cooked lamb shanks (nalli gosht) and fragrant basmati rice.',
    ingredients: [
      '2 cups basmati rice, soaked 30 min',
      '3 lamb shanks (nalli)',
      '1 cup yogurt',
      '2 onions, thinly sliced',
      '1 tbsp ginger-garlic paste',
      '2 tsp biryani masala',
      '½ tsp turmeric',
      '¼ tsp saffron soaked in warm milk',
      'Fresh mint & coriander',
      'Ghee / oil, salt'
    ],
    instructions: `
1. Heat ghee; sauté onions until golden. Remove half for garnish.
2. Add ginger-garlic paste; cook 1 min. Add lamb shanks, sear on all sides.
3. Stir in yogurt, turmeric, biryani masala; cook 5 min.
4. Add 2 cups water, cover, simmer 45 min – until lamb is tender.
5. Par-boil soaked rice (70 % cooked). Drain.
6. Layer pot: lamb gravy → rice → fried onions → saffron milk → mint & coriander. Repeat.
7. Seal pot, dum-cook on low 20 min. Rest 10 min before gently fluffing and serving.
`
  },
  {
    id: uuidv4(),
    title: 'NATTU KODI PULUSU',
    description:
      'Rustic Andhra-style country-chicken curry simmered in tangy tamarind gravy.',
    ingredients: [
      '500 g country chicken (nattu kodi), cut',
      '2 tbsp oil',
      '1 onion, chopped',
      '2 tomatoes, chopped',
      '1 tsp ginger-garlic paste',
      '1 tsp red-chilli powder',
      '½ tsp coriander powder',
      '¾ cup tamarind extract',
      'Curry leaves, salt'
    ],
    instructions: `
1. Heat oil; add onions & curry leaves. Fry until translucent.
2. Add ginger-garlic paste; cook 30 sec. Stir in chicken pieces; sauté 5 min.
3. Add tomatoes, chilli & coriander powders; cook until tomatoes soften.
4. Pour tamarind extract + 1 cup water. Cover and simmer 25-30 min until chicken is cooked and gravy thickens.
5. Adjust salt, garnish with fresh coriander; serve hot with steamed rice.
`
  },
  {
    id: uuidv4(),
    title: 'CHITTI MUTHAYALU BIRYANI',
    description:
      'Traditional South-Indian biryani made with short-grain “chitti muthyalu” rice for a delicate texture.',
    ingredients: [
      '2 cups chitti muthyalu rice',
      '500 g chicken, marinated in yogurt & spices',
      '2 onions, fried',
      'Whole spices (bay, cinnamon, cardamom)',
      '½ tsp turmeric',
      '1 tsp garam masala',
      '½ cup coconut milk',
      'Fresh mint & coriander, ghee'
    ],
    instructions: `
1. Marinate chicken 30 min. In a heavy pot, heat ghee, add whole spices; release aroma.
2. Add chicken; sear 4-5 min. Pour coconut milk + ½ cup water; simmer 15 min.
3. Par-cook rice (65 %). Drain.
4. Layer chicken and rice; sprinkle fried onions, mint, coriander, garam masala.
5. Seal and dum-cook 20 min on low flame. Rest 10 min, fluff gently.
`
  },
  {
    id: uuidv4(),
    title: 'PANEER BUTTER MASALA',
    description:
      'Creamy, restaurant-style paneer curry in a velvety tomato-cashew gravy.',
    ingredients: [
      '200 g paneer cubes',
      '3 tomatoes, pureed',
      '10 cashews, soaked',
      '2 tbsp butter + 1 tbsp oil',
      '1 onion, finely chopped',
      '1 tsp ginger-garlic paste',
      '1 tsp Kashmiri chilli powder',
      '½ tsp garam masala',
      '2 tbsp cream, salt'
    ],
    instructions: `
1. Blend tomatoes & soaked cashews to a smooth puree.
2. Heat butter + oil; sauté onions until light golden. Add ginger-garlic paste; cook 1 min.
3. Pour tomato-cashew puree; add chilli powder, salt. Cook until fat separates.
4. Add ½ cup water; simmer 5 min. Stir in paneer cubes; cook 3 min.
5. Finish with garam masala & cream. Serve hot with naan or jeera rice.
`
  },
  {
    id: uuidv4(),
    title: 'MUSHROOM BIRYANI',
    description:
      'Aromatic vegetarian biryani loaded with marinated mushrooms and basmati rice.',
    ingredients: [
      '1 cup basmati rice',
      '250 g button mushrooms, halved',
      '1 cup yogurt',
      '1 onion, fried',
      'Whole spices (cloves, cardamom, star anise)',
      '1 tsp biryani masala',
      '¼ tsp turmeric',
      'Mint, coriander, ghee'
    ],
    instructions: `
1. Marinate mushrooms in yogurt, turmeric & biryani masala 20 min.
2. Heat ghee with whole spices; add marinated mushrooms; cook 4 min.
3. Add ½ cup water; simmer 5 min.
4. Par-boil rice (70 %), drain.
5. Layer mushrooms & gravy with rice, fried onions, mint. Dum-cook 15 min on low.
`
  },
  {
    id: uuidv4(),
    title: 'OREO MILKSHAKE',
    description: 'A thick, indulgent cookies-and-cream milkshake.',
    ingredients: [
      '6 Oreo cookies',
      '1½ cups chilled milk',
      '2 scoops vanilla ice cream',
      '1 tbsp chocolate syrup (optional)'
    ],
    instructions: `
1. Add Oreos, milk, ice-cream and chocolate syrup to blender.
2. Blend until smooth and frothy.
3. Pour into chilled glass, top with crushed Oreo crumbs. Serve immediately.
`
  },
  {
    id: uuidv4(),
    title: 'FRUIT SALAD',
    description: 'Refreshing mixed fruit salad with a citrus-honey dressing.',
    ingredients: [
      '1 apple, diced',
      '1 banana, sliced',
      '½ cup grapes',
      '½ cup pineapple chunks',
      'Juice of 1 orange',
      '1 tbsp honey',
      'Pinch of black salt'
    ],
    instructions: `
1. Combine all cut fruits in a bowl.
2. Whisk orange juice, honey and black salt; pour over fruits.
3. Toss gently and chill 15 min before serving.
`
  },
  {
    id: uuidv4(),
    title: 'BUTTERMILK',
    description: 'Light, tangy yogurt-based summer cooler.',
    ingredients: [
      '1 cup plain yogurt',
      '2 cups cold water',
      '¼ tsp roasted cumin powder',
      '2 tbsp chopped coriander',
      'Salt to taste'
    ],
    instructions: `
1. Whisk yogurt until smooth.
2. Add cold water; churn to frothy consistency.
3. Mix in cumin, salt and coriander; serve chilled.
`
  },
  {
    id: uuidv4(),
    title: 'CHITTI PUNUGULU',
    description:
      'Tiny, crispy, deep-fried fritters made from fermented idli batter.',
    ingredients: [
      '2 cups idli/dosa batter',
      '2 tbsp rice flour (extra crisp)',
      '1 onion, finely chopped',
      '2 green chillies, minced',
      'Handful of curry leaves',
      'Oil for deep frying'
    ],
    instructions: `
1. In batter, mix rice flour, onion, chillies and curry leaves.
2. Heat oil. Drop small spoonfuls of batter carefully.
3. Fry on medium heat until golden and crisp. Drain on paper towels; serve with coconut chutney.
`
  }
];

function App() {
  const [recipes, setRecipes] = useState(foodItems);
  const [favorites, setFavorites] = useState([]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              recipes={recipes}
              setFavorites={setFavorites}
              setRecipes={setRecipes}
              favorites={favorites}
            />
          }
        />
        <Route
          path="/add-recipe"
          element={<RecipeForm recipes={recipes} setRecipes={setRecipes} />}
        />
        <Route
          path="/favorite"
          element={
            <Home
              recipes={favorites}
              setFavorites={setFavorites}
              favorites={favorites}
              isFavoritePage={true}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import './App.css';
import logo from './logo.svg'
import AddIngradient from './IngredientList';
import RecipeTitle from './RecipeTitle';
import StepList from './StepsList';
function App() {
  return (
    <div className='Menu'>
    <img src={logo} className='App-logo'></img> 
    <RecipeTitle heading="Przepis na ciastko z truskawkami" rating="4.0" reviews="1089"/>
    <AddIngradient></AddIngradient>
    <StepList items={["Umyj truskawki", "Wymieszaj wode z umytymi truskawkami mąką oraz proszkiem do pieczenia wraz z cukrem","Ubijaj masę szpatułką delikatnie aby nie rozwalić owoców", "Po otrzymaniu jednolitej masy przelej do fromy", "I DO PIECA"]}/>
    </div>
  );
}
export default App;
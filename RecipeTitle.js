import './RecipeTitle.css';

export const RecipeTitle = ({ heading, rating, reviews }) => {
    return (
        <div>
            {rating>3.5 ?
            <h1 className='dobra'>{heading}</h1>:
            <h1 className='zla'>{heading}</h1>}
            {rating} Gwiazdek z {reviews} Recenzji
        </div>
    );
};
export default RecipeTitle;
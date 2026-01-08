import './IngredientList.css';

const StepList = ({heading="Przygotowanie",items}) =>{
    return(
        <div>
            <h3>{heading}</h3>
            <ol>
                {items.map((item,index)=>(<li key={index}><input type="checkbox"/>{item}</li>))}
            </ol>
        </div>
    );
}
export default StepList;
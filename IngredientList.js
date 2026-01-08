import React from "react";
import { useState} from "react";
import './IngredientList.css';

const IngradientList = ({items}) =>
{
    const defaultMessage = "Brak rzeczy na liście"
    return(
        <>
            {items.length > 0 ?(
            <ul>  
            {items.map((item,index)=>(<li key={index} className="prepared">{item}</li>))}
            </ul>) : (<p>{defaultMessage}</p>)
            }
        </>
    );
};

const AddIngradient = () => {
    return(
        <IngradientList items={['truskawki','mąka','woda','proszek do pieczenia','cukier']}/>
    )
}
export default AddIngradient
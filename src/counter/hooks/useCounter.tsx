import { useState } from "react";

export const useCounter = ( initValue:number = 10) => {

    const [counter, setCounter] = useState(initValue)

    const handleAdd = () => {
        setCounter(counter + 1);
    };

    const handleSubtract = () => {
        setCounter( prevState => prevState - 1);
    };

    const handleReset = () => {
        setCounter(initValue)
    }

    return {
        counter,
        handleAdd,
        handleSubtract,
        handleReset,
    }
}

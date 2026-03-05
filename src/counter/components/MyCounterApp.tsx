import styles from './MyCounterApp.module.css';
import { useCounter } from "../hooks/useCounter";

export const MyCounterApp = () => {
    
    const { counter,handleAdd,handleSubtract ,handleReset } = useCounter();
    return (
        
        <div style={{
                display:"flex", 
                flexDirection:"column", 
                alignItems:"center",
                gap:"1rem"
        }}>
            <h1>counter: {counter}</h1>
            <div style={{
                    display:"flex", 
                    gap:"1rem"
            }}>
                <button className={styles['btn--primary']} onClick={handleAdd}>+1</button>
                <button className={styles['btn--primary']} onClick={handleSubtract}>-1</button>
                <button className={styles['btn--primary']} onClick={handleReset}>Reset</button>

            </div>
        </div>
    )
};
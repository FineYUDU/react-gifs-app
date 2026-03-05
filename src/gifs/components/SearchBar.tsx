import { useEffect, useState } from "react";

interface Props {
    placeholder?:string;
    onQuery:(query:string)=> void;
}

export const SearchBar = ( { placeholder = 'Search', onQuery }:Props ) => {

    const [query, setQuery] = useState('');

    useEffect(()=> {
        const timeOutId = setTimeout(()=>{
            onQuery(query);
        },700)

        return () => {
            clearTimeout(timeOutId);
        }
    },[query, onQuery]);

    const handleSerach = () => {
        onQuery(query);
        // setQuery('');

    };

    const handleOnKeyDown = (event:React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key === 'Enter') {
            handleSerach();
        }
    };

    return(
        <>
        <div className="search-container">
            <input 
                type="text" 
                placeholder={placeholder}
                value={query}
                onChange={ (event) => setQuery( event.target.value ) }

                onKeyDown={ handleOnKeyDown }

            />
            <button onClick={handleSerach} >Search</button>
        </div>
        </>
    )
}
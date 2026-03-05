import { GifsList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { SearchBar } from "./gifs/components/SearchBar"

import { CustomeHeader } from "./shared/components/CustomeHeader"
import { useGifs } from "./gifs/hooks/useGifs"


export const GifsApp = () => {

    const { handleSerach, previousTerms, handleTermiClicked,gifs } = useGifs();

    return (
        <>
        {/* Header */}
        <CustomeHeader
            title="Buscador de Gifs"
            description="Descubre y comparte el gif perfecto"
        />

        {/* SearchBar */}
        <SearchBar
            placeholder="Search Gifs"
            onQuery={handleSerach}
        />

        {/* Previous Search */}
        <PreviousSearches 
            searches={previousTerms}
            onLabelClick={handleTermiClicked}
        />

        {/* Gifs */}
        <GifsList gifs={gifs}/>
        </>
    )

}
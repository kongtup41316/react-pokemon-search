import { useEffect, useState } from "react";

// receiving pokemonName as a prop from searchSection
export default function OutputSection({pokemonPhoto, pokemonName}){

    return (
        <div className="bg-white h-100 w-80 dark:text-black flex items-center justify-center rounded-md flex-col">
            
        {/* “It checks pokemonPhoto. If it’s empty → it’s falsy → so it doesn’t show the image.” */}
            {pokemonPhoto && (
                <>
                <img src={pokemonPhoto} alt="this is pokemon image" className="w-40 h-40"/>
                <p>{pokemonName}</p>
                </>
            )}
        </div>
    )
}
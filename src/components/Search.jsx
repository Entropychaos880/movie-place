import React, {useCallback} from 'react'

export default function Search({searchTerm,setSearchTerm}){
    const handleSearchInput = useCallback( (e) => setSearchTerm(e.target.value.trimStart()), [searchTerm]);
    return(
        <div className='search' >
            <div>
                <img src="/search.svg" alt="search" />

                <input type="text" 
                placeholder='search through thousands of movies'
                value={searchTerm}
                onChange={handleSearchInput}/>
              
            </div>
        </div>
    )
}
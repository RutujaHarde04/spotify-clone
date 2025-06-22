import React from 'react';
import CreatePLaylist from './CreatePlaylist.js'




function FeaturedPlaylist({children}) {
    return (
        <>
            <div className="featured-playlists">
                <CreatePLaylist />
                {children}
            </div>
        </>
    );
}


export default FeaturedPlaylist;

import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addTost, isAlreadyExist, removeCollection } from '../redux/features/collectionSlice';

const CollectionCard = ({ item }) => {

    const alreadyExists = useSelector((state) => isAlreadyExist(state, item));

    const dispatch = useDispatch()

    function removeFromCollection(item){
        if(alreadyExists){
            dispatch(addTost('Removed from collection'));
            dispatch(removeCollection(item));
        }
    }

    const isVideo = item.type === 'video';

    return (
        <div className="relative w-80 h-80 md:w-64 md:h-64 lg:w-64 lg:h-64 rounded-xl overflow-hidden flex items-center justify-center hover:scale-105 transition duration-300">

            <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-full"
            >
                {isVideo ? (
                    <video
                        src={item.src}
                        className="w-full h-full object-cover object-center"
                        autoPlay
                        muted
                        loop
                    />
                ) : (
                    <img
                        src={item.src}
                        alt={item.title || "media"}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                    />
                )}
            </a>

            {/* Overlay */}
            <div className="absolute bottom-0 w-full flex flex-col items-center gap-2 text-white px-2 py-3
        bg-gradient-to-t from-black/90 via-black/50 to-transparent">

                <h1 className="font-semibold text-sm h-12 overflow-hidden text-center capitalize">
                    {item.title}
                </h1>

                <button
                    className="bg-red-500 hover:bg-red-700 transition text-white text-sm font-semibold px-3 py-1 rounded-md cursor-pointer active:scale-95"
                    onClick={()=>{
                        removeFromCollection(item);
                    }}
                >
                    Remove
                </button>
            </div>
        </div>
    )
}

export default CollectionCard

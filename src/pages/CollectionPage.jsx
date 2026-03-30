
import { useDispatch, useSelector } from 'react-redux';
import CollectionCard from '../components/CollectionCard';
import { useEffect } from 'react';
import { addTost, clearCollection } from '../redux/features/collectionSlice';
const CollectionPage = () => {

  const dispatch = useDispatch();
  let saved = useSelector((state) => state.collection.items);

  function clearAll(){
    dispatch(clearCollection());
    dispatch(addTost('Collection Cleared'))
  }

  return (
    <div className=''>
      <div className='flex justify-between p-5 items-center'>
        {saved.length > 0 ? <><h1 className='text-xl font-bold'>Your Collection</h1>
        <button className='bg-red-600 py-2 px-4 rounded active:scale-95 border-none outline-none font-semibold'
        onClick={()=>{
          clearAll()
        }}
        >Clear Collection</button></> : 
        <h2 className='text-xl capitalize font-semibold'>collection is empty</h2>
        }
      </div>
      <div className='w-100%  flex flex-col items-center lg:flex-row md:flex-row flex-wrap justify-center gap-5 pb-15'>
        {saved.map((item, idx) => {
            return <CollectionCard key={idx} item={item} />
          })}
      </div>
    </div>

  )




}

export default CollectionPage

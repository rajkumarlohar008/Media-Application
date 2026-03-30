import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {

  const [input,setInput] = useState("")
  const { query } = useSelector((state) => state.search);

  const dispatch = useDispatch();

  const submitHandler = (dets)=>{
    dets.preventDefault();
    dispatch(setQuery(input));
    setInput('')
  }


  return (
    <div>
      <form className='flex p-5 gap-5 '
      onSubmit={submitHandler}>
        <input type="text" placeholder={`${query ? query :'Search Anything...'}`}
        value={input}
        required
        onChange={(e)=>{setInput(e.target.value)}} 
        className='w-full py-4 px-8 text-xl border-2 outline-none rounded'/>
        <button
        className='py-4 px-8 text-xl border-none active:scale-95 outline-none rounded-2xl bg-red-400 font-bold hover:bg-red-500 cursor-pointer '
        autoFocus
        >Search</button>
      </form>
    </div>
  )
}

export default SearchBar

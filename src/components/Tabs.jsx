import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice';
import { Link } from 'react-router-dom';

const Tabs = () => {

  const tabs = ['Photos', 'Videos', 'GIF']
  const dispatch = useDispatch();

  const activeTab = useSelector((state) => state.search.activeTab);

  return (
      <div className='flex items-center justify-between p-10 flex-col md:flex-row lg:flex-row gap-5'>
        <div className='flex gap-5  items-center'>
          {tabs.map((tab, index) => {
          return (
            <button
              key={index}
              className={`${(tab === activeTab ? 'bg-cyan-950' : 'bg-[#333]')} px-6 py-3 font-bold cursor-pointer rounded-2xl active:scale-95 transition-all duration-75`}
              onClick={() => dispatch(setActiveTab(tab))}
            >
              {tab}
            </button>
          )
        })}
        </div>
        
      </div>
  )
}

export default Tabs
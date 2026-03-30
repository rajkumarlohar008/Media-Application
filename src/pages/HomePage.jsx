import React from 'react'
import Tabs from '../components/Tabs'
import ResultGrid from '../components/ResultGrid'
import { useSelector } from 'react-redux'

const HomePage = () => {

  const { query } = useSelector((state) => state.search);

  return (
    <div>
      { query ? <><Tabs />
      <ResultGrid
      /></> : ''}
    </div>
  )
}

export default HomePage

import { fetchGIFs, fetchPhotos, fetchVideos } from "./api/mediaApi"
import SearchBar from "./components/SearchBar"
import CollectionPage from "./pages/collectionPage"
import { Route, Routes } from "react-router-dom"
import NavBar from './components/NavBar';
import HomePage from "./pages/HomePage"
import { ToastContainer } from 'react-toastify';
const App = () => {



  return (
    <div className='min-h-screen w-full bg-gray-950 text-white '>

      <NavBar />
      <SearchBar />
      <Routes>
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/" element={<HomePage
        />} />
      </Routes>
       <ToastContainer />
    </div>
  )
}

export default App

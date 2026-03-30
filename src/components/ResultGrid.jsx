import React, { useEffect } from 'react'
import { fetchGIFs, fetchPhotos, fetchVideos } from '../api/mediaApi'
import { setLoading, setResults, setError } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCrad.jsx'

const ResultGrid = () => {

  const dispatch = useDispatch();
  const { query, activeTab, results, error, loading } = useSelector((state) => state.search);

  const getData = async () => {
    try {
      dispatch(setLoading(true));

      let data = [];

      if (activeTab === 'Photos') {
        const response = await fetchPhotos(query);
        data = response.results.map((item) => ({
          id: item.id,
          type: 'photo',
          title: item.alt_description || 'photo',
          thumbnail: item.urls.small,
          src: item.urls.full,
          url: item.links.html
        }));
      }
      else if (activeTab === 'Videos') {
        const response = await fetchVideos(query);
        data = response.videos.map((item) => ({
          id: item.id,
          type: 'video',
          title: item.user?.name || 'video',
          thumbnail: item.image,
          src: item.video_files[0]?.link,
          url: item.url
        }));
      }
      else if (activeTab === 'GIF') {
        const response = await fetchGIFs(query);
        // console.log(response)
        data = response.data.data.map((item) => ({
          id: item.id,
          type: 'gif',
          title: item.title || 'GIF',
          thumbnail: item.images.fixed_height_small.url,
          src: item.images.original.url,
          url: item.bitly_url
        }));
      }

      dispatch(setResults(data));
    } catch (err) {
      dispatch(setError(err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (!query) return
    getData();
  }, [query, activeTab]);



  // if(error) return <h1 className='text-white bg-red-400'>Error</h1>
  // if(loading) return <h1 className='text-white bg-red-400'>Loading...</h1>
  return (

    <div className=' w-100%  flex flex-col items-center lg:flex-row md:flex-row flex-wrap justify-center gap-5 pb-15'>
      {results.map((item, idx) => {
        return <ResultCard key={idx} item={item} />
      })}
    </div>
  )
}

export default ResultGrid
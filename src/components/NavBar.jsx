import { Link } from "react-router-dom"
const NavBar = () => {
  return (
    <div className='p-5 bg-cyan-500 flex items-center justify-between  flex-col md:flex-row lg:flex-row gap-5'>
      <h1 className='font-bold text-2xl '>Media Applivation</h1>
      <div className=' flex gap-5 justify-between lg:w-fit md:w-fit items-center w-[90%]'>
          <Link className='px-6 py-3 font-bold cursor-pointer rounded-2xl active:scale-95 transition-all duration-75 bg-[#333]' to="/">Media</Link>
          <Link className='px-6 py-3 font-bold cursor-pointer rounded-2xl active:scale-95 transition-all duration-75 bg-[#333]' to="/collection">Collection</Link>
        </div>
    </div>
  )
}

export default NavBar

// import InfoBox from './InfoBox';

import { Link } from 'react-router-dom'

function InfoBox({ id, title, route }) {
  console.log(id, route)
  const backgroundColors = {
    1: 'bg-orange-300/80 hover:bg-orange-300/90',
    2: 'bg-fuchsia-400/70 hover:bg-fuchsia-400',
    3: 'bg-cyan-400/70 hover:bg-cyan-400',
    4: 'bg-blue-400/70 hover:bg-blue-400',
    5: 'bg-blue-500/60 hover:bg-blue-500',
  }
  const customBgClass = backgroundColors[id]
  return (
    <>
      <li
        className={`${customBgClass} group w-lg border-px border rounded-xl px-3 py-4 2xl:px-4 2xl:py-6 overflow-hidden text-black border-white flex justify-between items-center hover:scale-105 ease-in-out duration-200 transition-all text-sm xl:text-base`}
      >
        <h3 className="capitalize">
          <span className="bg-violet-500/90 rounded-full w-6 h-6 inline-block text-center border border-px border-white text-white  mr-2">
            {id}
          </span>
          <span className="inline-block align-bottom italic">{title}</span>
        </h3>
        {route && (
          <Link
            to={route}
            className="flex items-center gap-2 hover:scale-105 transition-transform duration-200 ease-out group-hover:text-white"
          >
            <span className="text-nowrap">enjoy the motion</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="w-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        )}
      </li>
    </>
  )
}

export default InfoBox

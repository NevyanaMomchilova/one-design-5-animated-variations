// import InfoBox from './InfoBox';

import { Link } from 'react-router-dom'

function InfoBox({ id, title, route, bgClass }) {
  console.log(bgClass)
  return (
    <>
      <li
        className={`${bgClass} group/box sm:w-lg rounded-md px-3 py-4 2xl:px-4 2xl:py-6 overflow-hidden flex justify-between items-center hover:scale-105 ease-in-out duration-200  transition-all text-sm xl:text-base hover:shadow-md hover:shadow-purple-200`}
      >
        <h3 className="capitalize">
          <span className="bg-white border border-white text-purple-600 rounded-full w-6 h-6 text-sm inline-block text-center mr-2">
            {id}
          </span>
          <span className="inline-block align-bottom italic">{title}</span>
        </h3>
        {route && (
          <Link to={route} className="group/link flex items-center gap-2 ">
            <span className="text-nowrap group-hover/link:italic">
              enjoy the motion
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="w-5 group-hover/box:text-purple-500 group-hover/link:scale-125"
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

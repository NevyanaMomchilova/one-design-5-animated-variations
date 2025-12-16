import { useParams, Link } from 'react-router-dom'

function AnimationView() {
  const { id } = useParams()
  return (
    <>
      <h1>ANIMATION - {id}</h1>
      <Link to="/">explore other animations</Link>
    </>
  )
}

export default AnimationView

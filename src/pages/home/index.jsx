import InfoBox from '@components/InfoBox'
import Navigation from './components/Navigation'

function Home() {
  const pagesLinks = [
    {
      id: 1,
      title: 'Joyful Vibe',
      route: '/animation/1',
    },
    {
      id: 2,
      title: 'Dance it',
      route: '/animation/2',
    },
    {
      id: 3,
      title: 'Be Bold',
      route: '/animation/3',
    },
    {
      id: 4,
      title: 'Breathe Deep',
      route: '/animation/4',
    },
    {
      id: 5,
      title: 'In The Flow',
      route: '/animation/5',
    },
  ]

  return (
    <div className="h-screen flex flex-col">
      {/* 
      Navigation? 
      Nevyana Momchilova
      links to github, linkedin, cv?
      
      */}
      <Navigation />
      {/* todo color bg-violet-500/80 vs bg-[#8666de] */}
      <main className="bg-violet-500 h-full px-8 pt-36 text-white">
        <div className="flex justify-center gap-20 2xl:gap-44">
          <div className="pt-20">
            <h1 className="text-5xl 2xl:text-6xl font-bold pb-5 leading-tight">
              Enjoy GSAP{' '}
              <span className="italic text-lime-400">Animations</span>
              <br />
              Come to Life
            </h1>
            <p className="2xl:text-2xl text-xl max-w-lg leading-tight">
              The same landing page, animated five different ways. Discover how
              motion{' '}
              <span className="italic bold text-lime-400">
                transforms user experience.
              </span>{' '}
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {pagesLinks.map((pageLink) => (
              <InfoBox
                key={pageLink.id}
                id={pageLink.id}
                title={pageLink.title}
                route={pageLink.route}
              />
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}

export default Home

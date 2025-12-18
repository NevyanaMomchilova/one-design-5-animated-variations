import InfoBox from '@components/InfoBox'
import Navigation from './components/Navigation'

function Home() {
  const pagesLinks = [
    {
      id: 1,
      title: 'Joyful Vibe',
      route: '/animation/1',
      bgClass: 'bg-brand-green-100/90 hover:bg-brand-green-100',
    },
    {
      id: 2,
      title: 'Dance it',
      route: '/animation/2',
      bgClass: 'bg-brand-green-200/90 hover:bg-brand-green-200',
    },
    {
      id: 3,
      title: 'Be Bold',
      route: '/animation/3',
      bgClass: 'bg-brand-green-300/90 hover:bg-brand-green-300',
    },
    {
      id: 4,
      title: 'Breathe Deep',
      route: '/animation/4',
      bgClass: 'bg-brand-green-400/90 hover:bg-brand-green-400',
    },
    {
      id: 5,
      title: 'In The Flow',
      route: '/animation/5',
      bgClass: 'bg-brand-green-500/60 hover:bg-brand-green-500/80',
    },
  ]

  return (
    <>
      <Navigation />
      <main className="bg-brand-lemon/30 px-8 xl:pt-36 pb-8 min-h-[calc(100vh-4rem)]">
        <div className="flex justify-center gap-20 2xl:gap-44 xl:flex-row flex-col">
          <div className="pt-20">
            <h1 className="text-5xl 2xl:text-6xl font-bold pb-5 leading-tight">
              Enjoy GSAP{' '}
              <span className="italic text-fuchsia-400">Animations</span>
              <br />
              Come to Life
            </h1>
            <p className="2xl:text-2xl text-xl max-w-lg leading-tight">
              The same landing page, animated{' '}
              <span className="italic font-bold text-fuchsia-400">five</span>{' '}
              different ways. Discover how motion{' '}
              <span className="italic font-bold text-fuchsia-400">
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
                bgClass={pageLink.bgClass}
              />
            ))}
          </ul>
        </div>
      </main>
    </>
  )
}

export default Home

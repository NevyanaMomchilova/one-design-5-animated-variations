function Navigation() {
  const contacts = [
    {
      id: 1,
      href: 'https://www.linkedin.com/in/nevyana-momchilova/',
      icon: 'linkedin',
    },
    {
      id: 2,
      href: 'mailto:nevyana.dm@gmail.com',
      icon: 'email',
    },
    {
      id: 3,
      href: 'https://github.com/NevyanaMomchilova',
      icon: 'github',
    },
  ]
  return (
    <nav className="flex justify-between px-8 py-4 h-16 items-center">
      <div>Nevyana Momchilova</div>
      <ul className="flex gap-6">
        {contacts.map((contact) => (
          <li key={contact.id}>
            <a href={contact.href} target="_blank">
              <img
                className="max-h-9 hover:scale-110 transition-transform duration-200 ease-in-out"
                src={`/images/${contact.icon}.svg`}
                alt={contact.icon}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation

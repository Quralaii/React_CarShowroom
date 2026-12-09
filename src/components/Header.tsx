export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="logo" href="#top">
          <span className="logo-mark" aria-hidden="true">
            ✦
          </span>
          Stern Motors
        </a>
        <nav>
          <a href="#catalog">Каталог</a>
          <a href="#contacts">Контакты</a>
        </nav>
      </div>
    </header>
  )
}

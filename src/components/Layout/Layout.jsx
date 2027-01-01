import loginIcon from '../../assets/login.svg'
import './Layout.css'

export default function Layout({ children }) {
  return (
    <div id="search">
      <header className="header">
        <div className="header__inner">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          <nav className="menu" aria-label="Основное меню">
            <a href="#search" aria-current="page" aria-label="Поиск фильмов">
              Поиск<span className="menu__details"> фильмов</span>
            </a>
            <a href="#favorites">
              Мои фильмы <span className="menu__count">2</span>
            </a>
            <a href="#login" className="menu__login" aria-label="Войти">
              <span>Войти</span>
              <img src={loginIcon} alt="" />
            </a>
          </nav>
        </div>
        <p id="favorites" className="header__notice">Избранное пока недоступно.</p>
        <p id="login" className="header__notice">Вход пока недоступен.</p>
      </header>
      <main>{children}</main>
    </div>
  )
}

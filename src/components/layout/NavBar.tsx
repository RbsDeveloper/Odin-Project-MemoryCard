
function NavBar() {

    return (
        <nav>
            <div className="nav-logo-container">
                <div className="logo-item">
                    <span className="logo">⌘</span>
                    <p className="logo-text-side">NEURAL BREACH</p>
                    <span className="logo-separator">|</span>
                    <p className="program-version">MEMORY EXPLOIT v2.077</p>
                </div>
            </div>

            <div className="nav-menu-container">
                <ul>
                    <li className="menu-item"><span className="menu-item-enumeration">01</span> JACK IN </li>
                    <li className="menu-item"><span className="menu-item-enumeration">02</span> LIVE BREACH</li>
                    <li className="menu-item"><span className="menu-item-enumeration">03</span> RUN STATUS</li>
                </ul>
            </div>

            <div className="nav-right-side">
                <div className="connection-dot"></div>
                <p>SYSTEM ONLINE</p>
            </div>
        </nav>
    )
}

export default NavBar;
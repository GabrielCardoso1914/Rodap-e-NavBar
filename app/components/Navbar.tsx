import './navBar.css';
export default function Navbar() {
    return (
        <nav className="navbar">
            <a href="/">home</a>
                <a href="/meusPlanos">Meus planos</a>
                <a href="/sobre">Sobre</a>
        </nav>  
    );
}
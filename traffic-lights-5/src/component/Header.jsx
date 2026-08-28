import { Link } from "react-router-dom";
import { useTraffic } from "../context/TrafficLightsContext";
import "./css/Header.css";

const Header = () => {
    const { setIsHorizontal } = useTraffic(); // Беремо функцію з контексту

    return (
        <header className="mainH">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/traffic-light-5" onClick={() => setIsHorizontal(true)}>Horizontal</Link>
                <Link to="/traffic-light-5" onClick={() => setIsHorizontal(false)}>Vertical</Link>
            </nav>
        </header>
    );
};

export default Header;
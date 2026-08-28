import { useTraffic } from "../context/TrafficLightsContext";
import "../component/css/StatsBar.css";

const StatsBar = () => {
    const { lights, isHorizontal, setIsHorizontal } = useTraffic();

    return (
        <div className="stats-bar">
            <div className="info">
                {lights.map(item => (
                    <span key={item.id}>
                        {item.description}: <strong>{item.count}</strong>
                    </span>
                ))}
            </div>
            <button className="toggleOrient" onClick={() => setIsHorizontal(!isHorizontal)}>
                Змінити на {isHorizontal ? "Vertical" : "Horizontal"}
            </button>
        </div>
    );
};

export default StatsBar;
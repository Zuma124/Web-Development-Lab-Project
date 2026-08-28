
import Light from "./Light.jsx";
import {useTraffic} from "../context/TrafficLightsContext.jsx";
import {motion} from "framer-motion";
import "../App.css"

const TrafficLights = () => {

    const {lights, isHorizontal, HLClick} = useTraffic();
    const orientClass = isHorizontal ? "horizontal" : "vertical";

    return (
        <motion.div
            key={isHorizontal}
            className={`TlCont ${orientClass}`}
            initial={{opacity: 0, scale: 0.8, y: 20}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.5}}
        >
            {lights.map((item) => (
                <Light
                    key={item.id}
                    tlColor={item.color}
                    count={item.count}
                    onLightClick={() => HLClick(item.id)}
                />
            ))}
        </motion.div>
    );
};

export default TrafficLights;
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import "./css/Light.css"

const Light = ({ tlColor = "red", count= 0, onLightClick }) => {
    return (
        <motion.div className="light" onClick={onLightClick} style={{ backgroundColor: tlColor }}
        whileTap={{
        opacity: [1, 0, 1, 0, 1],
            filter: ["brightness(100%)", "brightness(50%)",
                "brightness(100%)", "brightness(50%)", "brightness(100%)"],

        }}
        transition={{
            duration: 1
        }}
        >
        </motion.div>
    );
};

Light.propTypes = {
    tlColor: PropTypes.string,
    count: PropTypes.number,
    onLightClick: PropTypes.func,
};

export default Light;
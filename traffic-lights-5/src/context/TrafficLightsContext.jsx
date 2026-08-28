import {createContext, useState, useEffect, useContext} from 'react';

const TrafficLightsContext = createContext();

export const TrafficLightsProvider = ({ children }) => {
    const [allLights, setAllLights] = useState([]);
    const [isHorizontal, setIsHorizontal] = useState(false);

    const API_URL = 'https://script.google.com/macros/s/AKfycbx_fEvCvbk6LDvFzd6RtR5k3w7ak8FBLPQShGHCI1RrVSWCinOtsv5yBKv0A9FocuOMhg/exec'; //npx json-server --watch db.json --port 3001

    useEffect(() => {
        fetch(`${API_URL}`)
        .then(res => res.json())
        .then(data => setAllLights(data))
        .catch(err => console.error("Error loading data:", err));
    }, [])

    const currentLights = Array.isArray(allLights)
        ? allLights.filter(l => l.type === (isHorizontal ? "horizontal" : "vertical"))
        : [];

    const HLClick = async (id) => {
        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: {
                    "Content-Type": "text/plain",
                },
                body: JSON.stringify({ action: "updateCount", id: id })
            });

            setAllLights(prev =>
                prev.map(l =>
                    l.id.toString() === id.toString()
                        ? { ...l, count: l.count + 1 }
                        : l
                )
            );

        } catch (err) {
            console.error("Error updating count:", err);
        }
    };

    return (
        <TrafficLightsContext.Provider value={{
            lights: currentLights,
            isHorizontal,
            setIsHorizontal,
            HLClick
        }}>
            {children}
        </TrafficLightsContext.Provider>
    );
};

export const useTraffic = () => useContext(TrafficLightsContext);
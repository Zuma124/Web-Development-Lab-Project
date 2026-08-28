import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TrafficLightsProvider } from "./context/TrafficLightsContext";
import Header from "./component/Header.jsx";
import Home from "./Pages/Home.jsx";
import ErrorPage from "./Pages/ErrorPage.jsx";
import TrafficLights from "./component/TrafficLights.jsx";
import StatsBar from "./component/StatsBar.jsx";
import "./App.css";

function App() {
    return (
        <TrafficLightsProvider>
            <Router>
                <div className="appCont">
                    <Header />
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route path="/traffic-light-5" element={
                            <div className="grid">
                                <StatsBar />
                                <TrafficLights />
                            </div>
                        } />

                        <Route path="*" element={<ErrorPage />} />
                    </Routes>
                </div>
            </Router>
        </TrafficLightsProvider>
    );
}

export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './screens/Home';
import AllTopics from './screens/AllTopics';
import RawData from './screens/RawData';
import Analytics from './screens/Analytics';
import ResponseTools from './screens/ResponseTools';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/topics" element={<AllTopics />} />
                    <Route path="/raw-data" element={<RawData />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/response-tools" element={<ResponseTools />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;

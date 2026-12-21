import './App.css';
import { ChakraProvider } from '@chakra-ui/react'
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import theme from './theme';

import { NavigationBar } from './components/NavigationBar/NavigationBar'
import { Footer } from './components/Footer/Footer'
import { PageNotFound } from './components/PageNotFound'
import { AboutPage } from './components/AboutPage/AboutPage'
import { NewsPage } from './components/NewsPage/NewsPage'
import { BundleOverview } from './components/BundleOverview/BundleOverview';

function App() {
    return (
        <ChakraProvider theme={theme}>
            <HashRouter>
                <NavigationBar />
                <Routes>
                    <Route path="/" element={<Navigate to="/about" replace />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="news" element={<NewsPage />} />
                    <Route path="overview" element={<BundleOverview />} />
                    <Route path="*" element={<PageNotFound />} />
                </Routes>
                <Footer />
            </HashRouter>
        </ChakraProvider>
    );
}

export default App;

import Header from "./Components/Header/Header.jsx";
import Hero from "./Components/Hero/Hero.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import News from "./Components/News/News.jsx";
import MapSec from "./Components/MapSection/MapSec.jsx";
import Publication from "./Components/Publication/Publication.jsx";
import Products from "./Components/Products/Products.jsx";
import Gallery from "./Components/Gallery/Gallery.jsx";
import Links from "./Components/Links/Links.jsx";
import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import "./index.css";

function App() {
    return (
        <MantineProvider>
            <Header />
            <Hero />
            <News />
            <MapSec />
            <Publication />
            <Products />
            <Gallery />
            <Links />
            <Footer />
        </MantineProvider>
    );
}

export default App;

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Gallery from "./components/Gallery";
import MiniCardsLine from "./components/MiniCardsLine";
import Content from "./components/Content";

function Main() {
  return (
    <div>
      <Navbar active="1" />
      <Gallery />
      <MiniCardsLine count={6} />
      <Content count={4} />
      <Footer />
    </div>
  );
}

export default Main;

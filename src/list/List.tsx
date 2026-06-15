import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BrandsGrid from "./components/BrandsGrid";

function List() {
  return (
    <div>
      <Navbar active="2" />
      <BrandsGrid />
      <Footer />
    </div>
  );
}

export default List;

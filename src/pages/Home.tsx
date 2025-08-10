import { useState } from "react";
import Banner from "../components/Banner";
import Cart from "../components/Cart";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ModalSearch from "../components/ModalSearch";
import ProductList from "../components/ProductList";
import useProductsQuery from "../hook/product/useProductsQuery";

const Home = () => {
  const { data: menData } = useProductsQuery(0, 5);
  // const { data: woman } = useProductsQuery(0, "", undefined, "woman");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showModalSearch, setShowModalSearch] = useState(false);

  return (
    <div>
      {/* <HeroBanner /> */}
      <Header
        modalSearch={showModalSearch}
        onModalSearch={() => setShowModalSearch(true)}
        onCartOpen={() => setIsCartOpen(true)}
      />
      {showModalSearch && (
        <ModalSearch
          isOpen={showModalSearch}
          close={() => setShowModalSearch(false)}
        />
      )}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Banner />

      <ProductList
        title="Sản phẩm nổi bật"
        products={menData?.products ?? []}
      />

      <Footer />
    </div>
  );
};

export default Home;

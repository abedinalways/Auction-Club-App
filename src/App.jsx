import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRef, useState } from 'react';
import './App.css';
import Activities from './components/activities/Activities';
import Banner from './components/banner/Banner';
import Navbar from './components/navbar/Navbar';
import { FaRegHeart } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import Footer from './components/footer/Footer';

function App() {
  const auctionRef = useRef(null);
  const scrollToAuction = () => {
    auctionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  const [favorite, setFavorite] = useState([]);
  const [favoritedIds, setFavoritedIds] = useState([]);
  const [price, setPrice] = useState(0);
  const handleFavorite = item => {
    if (!favoritedIds.includes(item.id)) {
      setFavorite([...favorite, item]);
      setFavoritedIds([...favoritedIds, item.id]);

      const newPrice =
        Number(price) + Number(item.currentBidPrice.replace(/[^0-9.-]+/g, ''));
      setPrice(newPrice);
      toast.success(`${item.title} added to favorites! ❤️`, {
        position: 'top-right',
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: 'light',
      });
    }
  };

  const handleRemoveFavorite = item => {
    setFavorite(favorite.filter(fav => fav.id !== item.id));
    setFavoritedIds(favoritedIds.filter(id => id !== item.id));

    const deductedPrice =
      Number(price) - Number(item.currentBidPrice.replace(/[^0-9.-]+/g, ''));
    setPrice(deductedPrice);

    toast.info(`${item.title} removed from favorites ❌`, {
      position: 'top-right',
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'light',
    });
  };
  return (
    <>
      <div>
        <Navbar></Navbar>
        <Banner scrollToAuction={scrollToAuction}></Banner>
      </div>
      <div className="bg-blue-50 p-20" ref={auctionRef}>
        <h1 className="p-2 text-[#0E2954] mb-1">Active Auctions</h1>
        <p className="p-2 mb-2 text-[12px]">
          Discover and bid on extraordinary items
        </p>
        <div className="main-container text-left">
          <div className="inline-block left-container shadow-xl bg-white rounded-xl w-[68%] align-top">
            <Activities
              handleFavorite={handleFavorite}
              favoritedIds={favoritedIds}
            ></Activities>
          </div>
          <div className="right-container shadow-xl bg-white rounded-xl mx-auto w-[27%] inline-block align-top ml-4">
            <h2>
              <span className="flex text-xl text-[#0E2954] items-center gap-2 justify-center mt-2 mb-2">
                <FaRegHeart size={20} />
                Favorite Items
              </span>
            </h2>
            <div className="border-b border-gray-300"></div>
            {favorite.length === 0 ? (
              <div className="primary text-center">
                <h2 className="m-10">No favorites yet</h2>
                <p className="m-4 text-[12px] text-gray-400 mb-4">
                  Click the heart icon on any item to add it to your favorites
                </p>
                <div className="border-t border-gray-300 mb-4"></div>
              </div>
            ) : (
              favorite.map((fav, index) => (
                <div
                  key={index}
                  className="card card-side border-b border-gray-300"
                >
                  <figure>
                    <img
                      src={fav.image}
                      className="w-[70px] h-[70px] m-3 p-3"
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="text-[12px] text-[#0E2954]">{fav.title}</h2>
                    <div className="flex gap-4 text-[#0E2954]">
                      <h3>{fav.currentBidPrice}</h3>
                      <h3>Bids: {fav.bidsCount}</h3>
                    </div>
                  </div>
                  <div className="card-actions justify-end py-4">
                    <button
                      className="btn btn-ghost"
                      onClick={() => handleRemoveFavorite(fav)}
                    >
                      <FaXmark />
                    </button>
                  </div>
                  <div></div>
                </div>
              ))
            )}
            <p className="text-center">Total Bids Amount: ${price} </p>
          </div>
        </div>
      </div>
      <ToastContainer />
      <div>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;

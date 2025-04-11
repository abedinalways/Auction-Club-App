import React from 'react';

const Banner = ({ scrollToAuction }) => {
  return (
    <div>
      <div
        className="hero min-h-100"
        style={{
          backgroundImage: 'url(https://i.ibb.co.com/k2x8tPm8/Banner-min.jpg)',
        }}
      >
        <div className="hero-overlay">
          <div className="p-25 text-neutral-content ">
            <div className="max-w-full text-start">
              <h1 className="mb-5 text-3xl font-bold">
                Bid on Unique Items from <br />
                Around the World
              </h1>
              <p className="mb-5">
                Bid on exclusive art, antiques, and collectibles from <br />
                trusted sellers around the world. <br />
                Start your journey in the world of auctions today
              </p>
              <button
                onClick={scrollToAuction}
                className="btn btn-active rounded-4xl bg-white text-black hover:underline"
              >
                Explore Auctions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;

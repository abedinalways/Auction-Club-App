import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faHeart as faSolidHeart } from '@fortawesome/free-solid-svg-icons';

const Activities = ({ handleFavorite, favoritedIds }) => {
  const [items, setItems] = useState([]);
  // const [favoritedItems, setFavoritedItems] = useState([]);

  useEffect(() => {
    fetch('data.json')
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  // const handleFavoriteClick = item => {
  //   if (!favoritedItems.includes(item.id)) {
  //     handleFavorite(item);
  //     setFavoritedItems(prev => [...prev, item.id]);
  //   }
  // };

  return (
    <div className="allItems">
      <div className="overflow-x-auto">
        <table className="table">
          <thead className="text-md font-bold">
            <tr>
              <th>Items</th>
              <th className="text-center">Current Bid</th>
              <th className="text-center">Time Left</th>
              <th className="text-center">Bid Now</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const isFavorited = favoritedIds.includes(item.id);
              return (
                <tr className="border-solid border-gray-200" key={item.id}>
                  <td className="flex items-center p-4">
                    <img
                      src={item.image}
                      alt=""
                      className="w-[60px] h-[60px] rounded-xl"
                    />
                    <span className="m-2 text-[#0E2954]">{item.title}</span>
                  </td>
                  <td className="text-center text-[#0E2954]">
                    {item.currentBidPrice}
                  </td>
                  <td className="text-center text-[#0E2954]">
                    {item.timeLeft}
                  </td>
                  <td className="text-center">
                    <FontAwesomeIcon
                      icon={isFavorited ? faSolidHeart : faHeart}
                      onClick={() => !isFavorited && handleFavorite(item)}
                      className={`${
                        isFavorited
                          ? 'text-red-500 cursor-not-allowed'
                          : 'cursor-pointer hover:text-red-500'
                      } transition duration-200`}
                      style={{
                        pointerEvents: isFavorited ? 'not-allowed' : 'auto',
                      }}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Activities;

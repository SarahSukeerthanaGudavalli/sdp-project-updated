import React from 'react';

function ReceiveVeg() {
  const items = [
    { name: 'Veg Noodles' },
    { name: 'Fried Rice' },
    { name: 'Biryani' }
  ];

  const handleBuy = (item) => {
    alert(`You bought ${item.name}`);
  };

  return (
    <div className="container">
      <h2>Receive Veg</h2>
      <div className="food-grid">
        {items.map((item) => (
          <div className="food-card" key={item.name}>
            <h3>{item.name}</h3>
            <button onClick={() => handleBuy(item)}>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReceiveVeg;

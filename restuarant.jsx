import React from 'react';

class RestaurantList extends React.Component {
  constructor() {
    super();
    this.state = {
      restaurants: [
        {
          id: "restaurant1",
          name: "Adi's",
          menu: [
            { id: "menu1", text: "Michigan Rice" },
            { id: "menu2", text: "Aloha Pudding" },
            { id: "menu3", text: "Jenny's Special Dish" }
          ]
        },
        {
          id: "restaurant2",
          name: "Northie",
          menu: [
            { id: "menu4", text: "Laviosa" },
            { id: "menu5", text: "Spaghetti" },
            { id: "menu6", text: "Noodles" }
          ]
        }
      ]
    };
  }

  render() {
    return (
      <div style={{ textAlign: 'left', padding: '20px' }}>
        <h2>Restaurants</h2>
        <ul>
          {this.state.restaurants.map((restaurant) => (
            <li key={restaurant.id}>
              <h3>{restaurant.name}</h3>
              <ul>
                {restaurant.menu.map((item) => (
                  <li key={item.id}>{item.text}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default RestaurantList;
import { useState } from 'react';
import './App.css';
import { useCart } from './CartContext';

// NAVBAR

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">👟</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Categories</li>
        <li>About Us</li>
      </ul>

    </nav>
  );
}


// PAYMENT PAGE

function PaymentPage({ goBack }) {

  const { cart, total } = useCart();

  const handlePayment = (e) => {
    e.preventDefault();

    alert('Demo only: No real payment has been processed.');
  };

  return (
    <>
      <Navbar />

      <div className="payment-page">

        <h1>Payment Page</h1>

        {/* Cart Summary */}

        <div className="payment-summary">

          <h2>Your Order</h2>

          {cart.map((item) => (

            <div className="payment-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

            </div>

          ))}

          <h2>Total: ${total.toFixed(2)}</h2>

        </div>

        {/* Return to Shopping */}

        <button
          className="continue-shopping"
          onClick={goBack}
        >
          Continue Shopping
        </button>

        {/* Credit Card Form */}

        <div className="payment-form">

          <h2>Credit Card Details</h2>

          <form onSubmit={handlePayment}>

            <label>Cardholder Name</label>

            <input
              type="text"
              placeholder="Enter cardholder name"
              required
            />

            <label>Card Number</label>

            <input
              type="text"
              placeholder="Demo card number only"
              required
            />

            <div className="card-details">

              <div>
                <label>Expiry Date</label>

                <input
                  type="text"
                  placeholder="MM/YY"
                  required
                />
              </div>

              <div>
                <label>CVV</label>

                <input
                  type="password"
                  placeholder="Demo CVV"
                  required
                />
              </div>

            </div>

            <button type="submit">
              Pay ${total.toFixed(2)}
            </button>

          </form>

        </div>

      </div>
    </>
  );
}


// MAIN APP

function App() {

  const [showPayment, setShowPayment] = useState(false);

  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    total
  } = useCart();


  const shoes = [
    {
      id: 1,
      name: 'White Casual Sneaker',
      price: 70,
      image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/314288/01/sv01/fnd/IND/fmt/png/PUMA-Glidepacer-Pro-Lightweight-Running-Shoes'
    },
    {
      id: 2,
      name: "MAC TREE Men's Mid Top Ankle Boots",
      price: 90,
      image: 'https://contents.mediadecathlon.com/p3105875/d4abac60ff9e727f099e4e05476584e3/p3105875.jpg'
    },
    {
      id: 3,
      name: "Campus Men's OG-03 Sneakers",
      price: 75,
      image: 'https://redtape.com/cdn/shop/files/RSO5016_1.jpg?v=1790581477'
      },
    {
      id: 4,
      name: "Campus Men's Sneakers",
      price: 50,
      image: 'https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/c/d/cd7f033Nike-HJ9198-014_1.jpg?rnd=20200526195200&tr=w-1536'
    },
    {
      id: 5,
      name: "ASIAN Men's Sports Shoes",
      price: 68,
      image: 'https://contents.mediadecathlon.com/p2394159/a00e156e9a92a6a5a0888b5640ce3409/p2394159.jpg'
    },
    {
      id: 6,
      name: 'Running Shoes',
      price: 80,
      image: 'https://redtape.com/cdn/shop/files/1_32aa37bb-6210-48b8-9be8-b0181d181d1c.jpg?v=1791290828'
    },
    {
      id: 7,
      name: 'Casual Sports Shoes',
      price: 65,
      image: 'https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IB1873-001_1.jpg?rnd=20200526195200&tr=w-1536'
    },
    {
      id: 8,
      name: 'Classic Sneakers',
      price: 85,
      image: 'https://assets.adidas.com/images/w_500,f_auto,q_auto/995b6c52105042548675c5132b256c8a_9366/Aerr-Alxis_Shoes_Grey_KJ0604_01_00_standard.jpg'
    }
  ];


  // Show Payment Page

  if (showPayment) {
    return (
      <PaymentPage
        goBack={() => setShowPayment(false)}
      />
    );
  }


  return (
    <>
      <Navbar />

      <div className="main-container">

        {/* SHOES SECTION */}

        <div className="shoe-section">

          {shoes.map((shoe) => (

            <div className="shoe-product" key={shoe.id}>

              <img
                src={shoe.image}
                alt={shoe.name}
              />

              <div className="shoe-card">

                <h3>{shoe.name}</h3>

                <p>${shoe.price}</p>

                <button onClick={() => addToCart(shoe)}>
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>


        {/* SHOPPING CART */}

        <div className="cart-section">

          <h2>Cart</h2>

          <div className="cart-items">

            {cart.length === 0 ? (

              <p className="empty-cart">
                Your cart is empty
              </p>

            ) : (

              cart.map((item) => (

                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-details">

                    <h3>{item.name}</h3>

                    <p>${item.price}</p>

                  </div>

                  <div className="quantity">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

          <h2 className="cart-total">
            Total: ${total.toFixed(2)}
          </h2>

          {/* PROCEED TO PAYMENT */}

          <button
            className="payment-button"
            onClick={() => setShowPayment(true)}
            disabled={cart.length === 0}
          >
            Proceed to Payment
          </button>

        </div>

      </div>
    </>
  );
}


// APP PROVIDER

function AppProvider() {
  return <App />;
}

export default App;

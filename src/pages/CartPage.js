import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { removeFromCart, updateQuantity } from '../redux/cartSlice';

const CartContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 80px auto 0;
  min-height: calc(100vh - 80px);
`;

const Title = styled.h1`
  margin-bottom: 2rem;
  color: #2d3748;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 3rem;
  
  h2 {
    margin-bottom: 1rem;
    color: #2d3748;
  }
  
  p {
    margin-bottom: 2rem;
    color: #718096;
  }
`;

const ShopButton = styled(Link)`
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #4299e1;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #3182ce;
  }
`;

const CartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const CartItem = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;

  &:last-child {
    border-bottom: none;
  }
`;

const ItemImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;

  h3 {
    margin-bottom: 0.5rem;
    color: #2d3748;
  }

  .price {
    color: #4299e1;
    font-weight: bold;
  }
`;

const ItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  button {
    background: none;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 0.25rem 0.5rem;
    cursor: pointer;
    color: #4299e1;

    &:hover {
      background: #f7fafc;
    }
  }

  span {
    min-width: 2rem;
    text-align: center;
  }
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #e53e3e;
  cursor: pointer;
  padding: 0.5rem;
  
  &:hover {
    color: #c53030;
  }
`;

const CartSummary = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: fit-content;

  h2 {
    margin-bottom: 1.5rem;
    color: #2d3748;
  }
`;

const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  color: #4a5568;

  &.total {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid #e2e8f0;
    font-weight: bold;
    color: #2d3748;
  }
`;

const CheckoutButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #3182ce;
  }
`;

const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  if (cartItems.length === 0) {
    return (
      <CartContainer>
        <EmptyCart>
          <h2>Your Cart is Empty</h2>
          <p>Add some products to your cart and they will show up here</p>
          <ShopButton to="/products">Continue Shopping</ShopButton>
        </EmptyCart>
      </CartContainer>
    );
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <CartContainer>
      <Title>Shopping Cart</Title>
      <CartGrid>
        <CartItems>
          {cartItems.map(item => (
            <CartItem key={item.id}>
              <ItemImage src={item.image} alt={item.name} />
              <ItemInfo>
                <h3>{item.name}</h3>
                <span className="price">${item.price}</span>
              </ItemInfo>
              <ItemActions>
                <QuantityControl>
                  <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>
                    <FaPlus />
                  </button>
                </QuantityControl>
                <DeleteButton onClick={() => handleRemoveItem(item.id)}>
                  <FaTrash />
                </DeleteButton>
              </ItemActions>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <h2>Order Summary</h2>
          <SummaryItem>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </SummaryItem>
          <SummaryItem>
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </SummaryItem>
          <SummaryItem className="total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </SummaryItem>
          <CheckoutButton>Proceed to Checkout</CheckoutButton>
        </CartSummary>
      </CartGrid>
    </CartContainer>
  );
};

export default CartPage;

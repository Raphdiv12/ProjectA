import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { FaShoppingCart } from 'react-icons/fa';
import { addToCart } from '../../redux/cartSlice';

const ProductCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
`;

const ProductTitle = styled.h3`
  margin: 1rem 0;
  font-size: 1.2rem;
`;

const ProductPrice = styled.p`
  font-weight: bold;
  color: #2c5282;
  margin-bottom: 1rem;
`;

const AddToCartButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.75rem;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #3182ce;
  }

  svg {
    font-size: 1rem;
  }
`;

const Product = ({ id, name, price, image }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ id, name, price, image }));
  };

  return (
    <ProductCard>
      <ProductImage src={image} alt={name} />
      <ProductTitle>{name}</ProductTitle>
      <ProductPrice>${price}</ProductPrice>
      <AddToCartButton onClick={handleAddToCart}>
        <FaShoppingCart /> Add to Cart
      </AddToCartButton>
    </ProductCard>
  );
};

export default Product;

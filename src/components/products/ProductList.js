import React from 'react';
import styled from 'styled-components';
import Product from './Product';

const ProductListContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 80px auto 0;
  min-height: calc(100vh - 80px);
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const FilterSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const Select = styled.select`
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ddd;
`;

const sampleProducts = [
  {
    id: 1,
    name: "Professional Basketball",
    price: 29.99,
    image: "https://source.unsplash.com/400x400/?basketball"
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 89.99,
    image: "https://source.unsplash.com/400x400/?running-shoes"
  },
  {
    id: 3,
    name: "Tennis Racket",
    price: 59.99,
    image: "https://source.unsplash.com/400x400/?tennis-racket"
  },
  {
    id: 4,
    name: "Soccer Ball",
    price: 24.99,
    image: "https://source.unsplash.com/400x400/?soccer-ball"
  }
];

const ProductList = () => {
  return (
    <ProductListContainer>
      <h2>Our Products</h2>
      
      <FilterSection>
        <Select>
          <option value="">All Categories</option>
          <option value="basketball">Basketball</option>
          <option value="running">Running</option>
          <option value="tennis">Tennis</option>
          <option value="soccer">Soccer</option>
        </Select>

        <Select>
          <option value="default">Sort by</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </Select>
      </FilterSection>

      <ProductGrid>
        {sampleProducts.map(product => (
          <Product key={product.id} {...product} />
        ))}
      </ProductGrid>
    </ProductListContainer>
  );
};

export default ProductList;

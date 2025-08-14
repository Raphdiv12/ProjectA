import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaBasketballBall, FaRunning, FaFutbol, FaTableTennis } from 'react-icons/fa';

const CategoryContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 80px auto 0;
  min-height: calc(100vh - 80px);
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 3rem;
  color: #2d3748;
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  padding: 1rem;
`;

const CategoryCard = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: #4299e1;
  margin-bottom: 1rem;
`;

const CategoryName = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #2d3748;
`;

const ItemCount = styled.p`
  color: #718096;
`;

const Description = styled.p`
  text-align: center;
  color: #718096;
  margin-top: 1rem;
`;

const categories = [
  {
    id: 1,
    name: 'Basketball',
    icon: <FaBasketballBall />,
    itemCount: 24,
    description: 'Professional basketballs, hoops, and accessories'
  },
  {
    id: 2,
    name: 'Running',
    icon: <FaRunning />,
    itemCount: 36,
    description: 'Running shoes, apparel, and gear'
  },
  {
    id: 3,
    name: 'Soccer',
    icon: <FaFutbol />,
    itemCount: 28,
    description: 'Soccer balls, cleats, and training equipment'
  },
  {
    id: 4,
    name: 'Table Tennis',
    icon: <FaTableTennis />,
    itemCount: 18,
    description: 'Paddles, tables, and accessories'
  }
];

const CategoriesPage = () => {
  return (
    <CategoryContainer>
      <Title>Shop by Category</Title>
      <CategoryGrid>
        {categories.map(category => (
          <CategoryCard key={category.id} to={`/products?category=${category.name.toLowerCase()}`}>
            <IconWrapper>{category.icon}</IconWrapper>
            <CategoryName>{category.name}</CategoryName>
            <ItemCount>{category.itemCount} items</ItemCount>
            <Description>{category.description}</Description>
          </CategoryCard>
        ))}
      </CategoryGrid>
    </CategoryContainer>
  );
};

export default CategoriesPage;

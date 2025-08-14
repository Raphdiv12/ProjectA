import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Container = styled.section`
  padding: 4rem 2rem;
  background-color: #f7fafc;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: #2d3748;
  margin-bottom: 3rem;
  font-weight: 700;

  &::after {
    content: '';
    display: block;
    width: 60px;
    height: 4px;
    background-color: #4299e1;
    margin: 1rem auto 0;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const CategoryCard = styled(Link)`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.6s ease-out forwards;
  animation-delay: ${props => props.$delay}ms;
  opacity: 0;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);

    img {
      transform: scale(1.1);
    }

    .overlay {
      background-color: rgba(0, 0, 0, 0.3);
    }
  }
`;

const Image = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  transition: transform 0.5s ease;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  transition: background-color 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 2rem;
`;

const CategoryName = styled.h3`
  color: white;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const ItemCount = styled.p`
  color: #f7fafc;
  font-size: 1rem;
  margin: 0;
`;

const featuredCategories = [
  {
    id: 1,
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc',
    itemCount: 42,
  },
  {
    id: 2,
    name: 'Running',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
    itemCount: 56,
  },
  {
    id: 3,
    name: 'Training & Gym',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48',
    itemCount: 78,
  },
  {
    id: 4,
    name: 'Football',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55',
    itemCount: 35,
  },
  {
    id: 5,
    name: 'Tennis',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0',
    itemCount: 28,
  },
  {
    id: 6,
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b',
    itemCount: 93,
  },
];

const FeaturedCategories = () => {
  return (
    <Container>
      <Title>Shop by Category</Title>
      <Grid>
        {featuredCategories.map((category, index) => (
          <CategoryCard 
            to={`/category/${category.name.toLowerCase()}`} 
            key={category.id}
            $delay={index * 100}
          >
            <Image src={category.image} alt={category.name} />
            <Overlay className="overlay">
              <CategoryName>{category.name}</CategoryName>
              <ItemCount>{category.itemCount} Products</ItemCount>
            </Overlay>
          </CategoryCard>
        ))}
      </Grid>
    </Container>
  );
};

export default FeaturedCategories;

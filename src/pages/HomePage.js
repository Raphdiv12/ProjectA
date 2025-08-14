import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaShippingFast, FaUndo, FaHeadset } from 'react-icons/fa';
import Product from '../components/products/Product';
import FeaturedCategories from '../components/home/FeaturedCategories';
import Newsletter from '../components/home/Newsletter';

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

const HomeContainer = styled.div`
  margin-top: 80px;
`;

const HeroSection = styled.div`
  height: 80vh;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
              url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 800px;
  padding: 2rem;
  animation: ${fadeIn} 1s ease-out;
`;

const MainTitle = styled.h1`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  font-weight: 800;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const SubTitle = styled.p`
  font-size: 1.4rem;
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const Button = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.2rem 2.5rem;
  background-color: #4299e1;
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(66, 153, 225, 0.2);

  &:hover {
    background-color: #3182ce;
    transform: translateY(-2px);
    box-shadow: 0 6px 8px rgba(66, 153, 225, 0.3);

    svg {
      transform: translateX(4px);
    }
  }

  svg {
    transition: transform 0.3s ease;
  }
`;

const Section = styled.section`
  max-width: 1200px;
  margin: 6rem auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  text-align: center;
  color: #2d3748;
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

const SectionSubtitle = styled.p`
  text-align: center;
  color: #718096;
  font-size: 1.1rem;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 4rem 2rem;
  background-color: #f7fafc;
`;

const Feature = styled.div`
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  svg {
    font-size: 2rem;
    color: #4299e1;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.2rem;
    color: #2d3748;
    margin-bottom: 0.5rem;
  }

  p {
    color: #718096;
    font-size: 0.9rem;
  }
`;

const TestimonialSection = styled.section`
  background-color: #2c5282;
  color: white;
  padding: 6rem 2rem;
  text-align: center;
`;

const TestimonialContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const TestimonialText = styled.p`
  font-size: 1.5rem;
  font-style: italic;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const TestimonialAuthor = styled.div`
  h4 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
  }
`;

const StarRating = styled.div`
  color: #f6e05e;
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const HomePage = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Pro Elite Basketball",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1519861531473-9200262188bf"
    },
    {
      id: 2,
      name: "Ultra Boost Running Shoes",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      id: 3,
      name: "Professional Tennis Racket",
      price: 189.99,
      image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0"
    },
    {
      id: 4,
      name: "Official Match Football",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62"
    }
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <MainTitle>Elevate Your Game</MainTitle>
          <SubTitle>
            Premium sports equipment for athletes who demand excellence
          </SubTitle>
          <Button to="/products">
            Shop Collection <FaArrowRight />
          </Button>
        </HeroContent>
      </HeroSection>

      <Features>
        <Feature>
          <FaShippingFast />
          <h3>Free Premium Shipping</h3>
          <p>On orders over $50</p>
        </Feature>
        <Feature>
          <FaUndo />
          <h3>Easy Returns</h3>
          <p>30-day money back guarantee</p>
        </Feature>
        <Feature>
          <FaHeadset />
          <h3>24/7 Support</h3>
          <p>Expert assistance anytime</p>
        </Feature>
      </Features>

      <Section>
        <SectionTitle>New Arrivals</SectionTitle>
        <SectionSubtitle>
          Discover our latest collection of premium sports equipment
        </SectionSubtitle>
        <ProductGrid>
          {featuredProducts.map(product => (
            <Product key={product.id} {...product} />
          ))}
        </ProductGrid>
      </Section>

      <FeaturedCategories />

      <TestimonialSection>
        <TestimonialContent>
          <StarRating>
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </StarRating>
          <TestimonialText>
            "The quality of equipment from SportShop has taken my game to the next level. 
            Their customer service is outstanding, and delivery was faster than expected!"
          </TestimonialText>
          <TestimonialAuthor>
            <h4>Michael Thompson</h4>
            <p>Professional Basketball Player</p>
          </TestimonialAuthor>
        </TestimonialContent>
      </TestimonialSection>

      <Newsletter />
    </HomeContainer>
  );
};

export default HomePage;

import React from 'react';
import styled from 'styled-components';
import { FaTrophy, FaUsers, FaGlobe, FaHandshake } from 'react-icons/fa';

const Container = styled.div`
  margin-top: 80px;
`;

const HeroSection = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
              url('https://images.unsplash.com/photo-1526676037777-05a232554f77?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
  background-size: cover;
  background-position: center;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
`;

const HeroContent = styled.div`
  max-width: 800px;
  padding: 2rem;

  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.2rem;
    opacity: 0.9;
  }
`;

const Section = styled.section`
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const StorySection = styled(Section)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const StoryImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
`;

const StoryContent = styled.div`
  h2 {
    font-size: 2rem;
    color: #2d3748;
    margin-bottom: 1.5rem;
  }

  p {
    color: #4a5568;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  background-color: #2c5282;
  padding: 4rem 2rem;
  text-align: center;
  color: white;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Stat = styled.div`
  h3 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1.1rem;
    opacity: 0.9;
  }
`;

const Values = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const Value = styled.div`
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  svg {
    font-size: 2.5rem;
    color: #4299e1;
    margin-bottom: 1rem;
  }

  h3 {
    color: #2d3748;
    margin-bottom: 1rem;
  }

  p {
    color: #718096;
  }
`;

const Team = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const TeamMember = styled.div`
  text-align: center;

  img {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 1.5rem;
  }

  h3 {
    color: #2d3748;
    margin-bottom: 0.5rem;
  }

  p {
    color: #718096;
  }
`;

const AboutPage = () => {
  return (
    <Container>
      <HeroSection>
        <HeroContent>
          <h1>About SportShop</h1>
          <p>Empowering athletes with premium sports equipment since 2010</p>
        </HeroContent>
      </HeroSection>

      <StorySection>
        <StoryImage src="https://images.unsplash.com/photo-1519861531473-9200262188bf" alt="Our Story" />
        <StoryContent>
          <h2>Our Story</h2>
          <p>
            Founded in 2010, SportShop began with a simple mission: to provide athletes with the highest quality sports equipment at competitive prices. What started as a small local store has grown into a nationwide brand trusted by professional athletes and sports enthusiasts alike.
          </p>
          <p>
            Our commitment to quality, innovation, and customer satisfaction has made us one of the leading sports equipment retailers in the country. We work directly with manufacturers to ensure every product meets our strict quality standards.
          </p>
        </StoryContent>
      </StorySection>

      <Stats>
        <Stat>
          <h3>15+</h3>
          <p>Years of Excellence</p>
        </Stat>
        <Stat>
          <h3>500K+</h3>
          <p>Happy Customers</p>
        </Stat>
        <Stat>
          <h3>1000+</h3>
          <p>Products</p>
        </Stat>
        <Stat>
          <h3>50+</h3>
          <p>Store Locations</p>
        </Stat>
      </Stats>

      <Section>
        <h2>Our Values</h2>
        <Values>
          <Value>
            <FaTrophy />
            <h3>Excellence</h3>
            <p>We strive for excellence in everything we do, from product selection to customer service.</p>
          </Value>
          <Value>
            <FaUsers />
            <h3>Community</h3>
            <p>Building and supporting the sports community through events and partnerships.</p>
          </Value>
          <Value>
            <FaGlobe />
            <h3>Sustainability</h3>
            <p>Committed to environmentally responsible practices and sustainable products.</p>
          </Value>
          <Value>
            <FaHandshake />
            <h3>Integrity</h3>
            <p>Operating with honesty, transparency, and respect in all our dealings.</p>
          </Value>
        </Values>
      </Section>

      <Section>
        <h2>Our Leadership Team</h2>
        <Team>
          <TeamMember>
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a" alt="CEO" />
            <h3>John Davidson</h3>
            <p>CEO & Founder</p>
          </TeamMember>
          <TeamMember>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2" alt="COO" />
            <h3>Sarah Chen</h3>
            <p>Chief Operating Officer</p>
          </TeamMember>
          <TeamMember>
            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7" alt="CTO" />
            <h3>Michael Roberts</h3>
            <p>Chief Technology Officer</p>
          </TeamMember>
        </Team>
      </Section>
    </Container>
  );
};

export default AboutPage;

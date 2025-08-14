import React, { useState } from 'react';
import styled from 'styled-components';
import { FaShoppingCart, FaStar, FaTruck, FaUndo, FaShieldAlt } from 'react-icons/fa';

const Container = styled.div`
  max-width: 1200px;
  margin: 120px auto 60px;
  padding: 0 2rem;
`;

const ProductLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ImageGallery = styled.div`
  position: sticky;
  top: 100px;
`;

const MainImage = styled.img`
  width: 100%;
  height: 500px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const ThumbnailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  border: 2px solid ${props => props.$active ? '#4299e1' : 'transparent'};
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const ProductInfo = styled.div`
  padding: 1rem 0;
`;

const Category = styled.span`
  color: #4299e1;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
  display: block;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin: 1rem 0;
  color: #2d3748;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Stars = styled.div`
  color: #f6e05e;
  display: flex;
  gap: 0.2rem;
`;

const ReviewCount = styled.span`
  color: #718096;
`;

const Price = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #2d3748;
  margin: 1.5rem 0;
`;

const Description = styled.p`
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const SizeSelector = styled.div`
  margin-bottom: 2rem;

  h3 {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`;

const SizeGrid = styled.div`
  display: flex;
  gap: 1rem;
`;

const SizeButton = styled.button`
  padding: 0.5rem 1rem;
  border: 2px solid ${props => props.$active ? '#4299e1' : '#e2e8f0'};
  background: ${props => props.$active ? '#4299e1' : 'white'};
  color: ${props => props.$active ? 'white' : '#2d3748'};
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #4299e1;
  }
`;

const AddToCartButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #3182ce;
    transform: translateY(-2px);
  }
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin: 3rem 0;
  padding: 2rem 0;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
`;

const Feature = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  svg {
    color: #4299e1;
    font-size: 1.5rem;
  }

  h4 {
    font-size: 1rem;
    color: #2d3748;
    margin: 0;
  }

  p {
    font-size: 0.9rem;
    color: #718096;
    margin: 0;
  }
`;

const Tabs = styled.div`
  margin: 4rem 0;
`;

const TabButtons = styled.div`
  display: flex;
  gap: 2rem;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 2rem;
`;

const TabButton = styled.button`
  padding: 1rem 0;
  background: none;
  border: none;
  border-bottom: 2px solid ${props => props.$active ? '#4299e1' : 'transparent'};
  color: ${props => props.$active ? '#2d3748' : '#718096'};
  font-weight: ${props => props.$active ? '600' : '400'};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: #2d3748;
  }
`;

const TabContent = styled.div`
  color: #4a5568;
  line-height: 1.8;
`;

const ProductDetail = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeTab, setActiveTab] = useState('description');

  const product = {
    category: "Basketball",
    name: "Pro Elite Basketball - Official Size",
    price: 59.99,
    rating: 4.8,
    reviewCount: 128,
    description: "Experience professional-grade performance with our Pro Elite Basketball. Featuring advanced grip technology and premium composite leather, this basketball is designed for optimal control and durability. Perfect for both indoor and outdoor play.",
    images: [
      "https://images.unsplash.com/photo-1519861531473-9200262188bf",
      "https://images.unsplash.com/photo-1546519638-68e109498ffc",
      "https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4",
      "https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4"
    ],
    sizes: ["Size 5", "Size 6", "Size 7"],
    specs: {
      material: "Premium composite leather",
      size: "Official size and weight",
      surface: "Indoor/Outdoor",
      inflation: "8-10 PSI",
      construction: "Advanced grip technology"
    }
  };

  return (
    <Container>
      <ProductLayout>
        <ImageGallery>
          <MainImage src={product.images[activeImage]} alt={product.name} />
          <ThumbnailGrid>
            {product.images.map((image, index) => (
              <Thumbnail
                key={index}
                src={image}
                alt={`${product.name} view ${index + 1}`}
                $active={activeImage === index}
                onClick={() => setActiveImage(index)}
              />
            ))}
          </ThumbnailGrid>
        </ImageGallery>

        <ProductInfo>
          <Category>{product.category}</Category>
          <Title>{product.name}</Title>
          
          <Rating>
            <Stars>
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} color={i < Math.floor(product.rating) ? '#f6e05e' : '#e2e8f0'} />
              ))}
            </Stars>
            <ReviewCount>{product.reviewCount} reviews</ReviewCount>
          </Rating>

          <Price>${product.price}</Price>
          <Description>{product.description}</Description>

          <SizeSelector>
            <h3>Select Size</h3>
            <SizeGrid>
              {product.sizes.map(size => (
                <SizeButton
                  key={size}
                  $active={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </SizeButton>
              ))}
            </SizeGrid>
          </SizeSelector>

          <AddToCartButton>
            <FaShoppingCart /> Add to Cart
          </AddToCartButton>

          <Features>
            <Feature>
              <FaTruck />
              <div>
                <h4>Free Shipping</h4>
                <p>On orders over $50</p>
              </div>
            </Feature>
            <Feature>
              <FaUndo />
              <div>
                <h4>Easy Returns</h4>
                <p>30-day returns</p>
              </div>
            </Feature>
            <Feature>
              <FaShieldAlt />
              <div>
                <h4>Warranty</h4>
                <p>1-year warranty</p>
              </div>
            </Feature>
          </Features>
        </ProductInfo>
      </ProductLayout>

      <Tabs>
        <TabButtons>
          <TabButton
            $active={activeTab === 'description'}
            onClick={() => setActiveTab('description')}
          >
            Description
          </TabButton>
          <TabButton
            $active={activeTab === 'specifications'}
            onClick={() => setActiveTab('specifications')}
          >
            Specifications
          </TabButton>
          <TabButton
            $active={activeTab === 'shipping'}
            onClick={() => setActiveTab('shipping')}
          >
            Shipping & Returns
          </TabButton>
        </TabButtons>

        <TabContent>
          {activeTab === 'description' && (
            <div>
              <p>The Pro Elite Basketball is crafted for serious players who demand the best in performance and durability. This professional-grade basketball features:</p>
              <ul>
                <li>Advanced grip technology for superior ball control</li>
                <li>Premium composite leather construction</li>
                <li>Official size and weight specifications</li>
                <li>Suitable for both indoor and outdoor courts</li>
                <li>Deep channel design for accurate ball handling</li>
              </ul>
            </div>
          )}
          {activeTab === 'specifications' && (
            <div>
              {Object.entries(product.specs).map(([key, value]) => (
                <p key={key}><strong>{key}:</strong> {value}</p>
              ))}
            </div>
          )}
          {activeTab === 'shipping' && (
            <div>
              <h4>Shipping Information</h4>
              <p>Free standard shipping on orders over $50. Delivery typically takes 3-5 business days.</p>
              <h4>Returns Policy</h4>
              <p>We offer a 30-day return policy on unused items in original packaging. Return shipping is free for defective items.</p>
            </div>
          )}
        </TabContent>
      </Tabs>
    </Container>
  );
};

export default ProductDetail;

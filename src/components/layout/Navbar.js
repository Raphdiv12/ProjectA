import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';

const NavContainer = styled.nav`
  background-color: #1a1a1a;
  padding: 1rem 2rem;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
`;

const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled(Link)`
  color: #fff;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  color: #fff;
  text-decoration: none;
  &:hover {
    color: #f0c14b;
  }
`;

const CartIcon = styled(FaShoppingCart)`
  font-size: 1.2rem;
`;

const CartContainer = styled.div`
  position: relative;
`;

const CartCount = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: #f6ad55;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  background: #fff;
  padding: 0.5rem;
  border-radius: 4px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  padding: 0 0.5rem;
`;

const SearchIcon = styled(FaSearch)`
  color: #1a1a1a;
`;

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <NavContainer>
      <NavContent>
        <Logo to="/">SportShop</Logo>
        <SearchContainer>
          <SearchInput placeholder="Search products..." />
          <SearchIcon />
        </SearchContainer>
        <NavLinks>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/cart">
            <CartContainer>
              <CartIcon />
              {cartItemsCount > 0 && <CartCount>{cartItemsCount}</CartCount>}
            </CartContainer>
          </NavLink>
        </NavLinks>
      </NavContent>
    </NavContainer>
  );
};

export default Navbar;

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

jest.mock('./navbar', () => {
  const React = require('react');
  return () => <nav data-testid="navbar">Navbar</nav>;
});

jest.mock('./Footer', () => {
  const React = require('react');
  return () => <footer data-testid="footer">Footer</footer>;
});

jest.mock('./popularsearches', () => {
  const React = require('react');
  return () => <div data-testid="popular-searches">Popular Searches</div>;
});

jest.mock('./WeddingCategories', () => {
  const React = require('react');
  return () => <div data-testid="wedding-categories">Wedding Categories</div>;
});

jest.mock('./VendorListingPage', () => {
  const React = require('react');
  return ({ initialFilters }) => (
    <div data-testid="vendor-listing-page">Vendor Listing {initialFilters?.category || 'default'}</div>
  );
});

jest.mock('./ChatbotWidget', () => {
  const React = require('react');
  return () => null;
});

jest.mock('./venue', () => {
  const React = require('react');
  return () => <div data-testid="vendor-listing">Vendor Listing</div>;
});

describe('App', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  test('renders hero content by default', () => {
    render(<App />);
    expect(screen.getByText('Your Wedding, Your Way')).toBeInTheDocument();
    expect(screen.getByTestId('navbar')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  test('navigates to vendor listing when Get Started is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /get started/i }));
    expect(await screen.findByTestId('vendor-listing-page')).toBeInTheDocument();
  });

  test('hides navbar and footer when login page is active from URL', async () => {
    window.history.replaceState({}, '', '/?page=login');
    render(<App />);
    await waitFor(() => {
      expect(screen.queryByTestId('navbar')).not.toBeInTheDocument();
    });
    expect(screen.queryByTestId('footer')).not.toBeInTheDocument();
  });
});

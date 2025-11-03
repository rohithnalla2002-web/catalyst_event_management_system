import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VendorListingPage from './VendorListingPage';
import { vendorCategories } from './vendorData';

describe('VendorListingPage', () => {
  const baseVendors = vendorCategories.photographers.vendors;

  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      json: () => Promise.resolve({ services: [] })
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders default vendor cards', async () => {
    render(<VendorListingPage onNavigate={jest.fn()} />);
    expect(await screen.findByText(baseVendors[0].name)).toBeInTheDocument();
    expect(screen.getByText(baseVendors[1].name)).toBeInTheDocument();
  });

  test('filters vendors by city selection', async () => {
    const user = userEvent.setup();
    render(<VendorListingPage onNavigate={jest.fn()} />);
    await screen.findByText('Foto Cruise');
    await user.click(screen.getByLabelText('Mumbai'));
    await waitFor(() => {
      expect(screen.getByText('That Big Day')).toBeInTheDocument();
    });
    expect(screen.queryByText('Foto Cruise')).not.toBeInTheDocument();
  });

  test('search input filters vendor list', async () => {
    const user = userEvent.setup();
    render(<VendorListingPage onNavigate={jest.fn()} />);
    const searchInput = screen.getByPlaceholderText(/search wedding photographers/i);
    await user.type(searchInput, 'snap');
    await waitFor(() => {
      expect(screen.getByText('Snaplenser')).toBeInTheDocument();
    });
    expect(screen.queryByText('Foto Cruise')).not.toBeInTheDocument();
  });

  test('clear all resets applied filters', async () => {
    const user = userEvent.setup();
    render(<VendorListingPage onNavigate={jest.fn()} />);
    await screen.findByText('Foto Cruise');
    await user.click(screen.getByLabelText('Mumbai'));
    await waitFor(() => {
      expect(screen.getByText('That Big Day')).toBeInTheDocument();
    });
    await user.click(screen.getByRole('button', { name: /clear all/i }));
    await waitFor(() => {
      expect(screen.getByText('Foto Cruise')).toBeInTheDocument();
    });
  });
});

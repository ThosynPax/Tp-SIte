import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Main from './Main';
import Header from './Header';

describe('Homepage hero and header', () => {
  test('renders announcement strip, wordmark, and menu links in Header', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByText(/New book:/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Your Role as a Business Analyst' })).toHaveAttribute(
      'href',
      'https://afriheals.selar.com/216225981e'
    );
    expect(screen.getByRole('link', { name: 'Thosyn Pax' })).toHaveAttribute('href', '/');
  });

  test('renders /tp-black.png portrait, headline, Start here scroll button, and quiet contact links', () => {
    const scrollIntoViewMock = jest.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    render(
      <MemoryRouter>
        <Main theme="light" />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'I build tech products and teach people how to build their own.',
      })
    ).toBeInTheDocument();

    const startBtn = screen.getByRole('button', { name: 'Start here' });
    fireEvent.click(startBtn);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' });

    const portraits = screen.getAllByAltText('Thosyn Pax');
    expect(portraits[0]).toHaveAttribute('src', '/tp-black.png');

    expect(screen.getByText(/Fastest way to reach me is/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://instagram.com/thosynpax'
    );
    expect(screen.getByRole('link', { name: 'email' })).toHaveAttribute(
      'href',
      'mailto:me@thosynpax.com'
    );
  });
});

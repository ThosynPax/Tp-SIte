import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Main from './Main';

describe('Main split homepage hero', () => {
  test('renders exact headline, Start here scroll button, and portrait without extra hero links', () => {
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
    expect(portraits[0]).toHaveAttribute('src', expect.stringContaining('thosyn-pax'));

    expect(screen.queryByText(/Open for new projects/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/resume/i)).not.toBeInTheDocument();
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Main from './Main';
import Header from './Header';
import About from './About';
import Writing from './Writing';
import Contact from './Contact';

describe('Homepage hero, header, and standalone pages', () => {
  test('renders announcement strip, wordmark, and 6-link page nav in Header', () => {
    render(
      <MemoryRouter initialEntries={['/work']}>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByText(/New book:/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Your Role as a Business Analyst' })).toHaveAttribute(
      'href',
      'https://afriheals.selar.com/216225981e'
    );
    expect(screen.getByRole('link', { name: 'Thosyn Pax' })).toHaveAttribute('href', '/');

    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    const links = Array.from(nav.querySelectorAll('a'));
    expect(links.map((a) => a.textContent)).toEqual([
      'Build',
      'Learn',
      'Product Lab',
      'Writing',
      'About',
      'Contact',
    ]);

    expect(screen.getByRole('link', { name: 'Build' })).toHaveAttribute('href', '/work');
    expect(screen.getByRole('link', { name: 'Build' })).toHaveAttribute('aria-current', 'page');

    const learnLink = screen.getByRole('link', { name: 'Learn' });
    expect(learnLink).toHaveAttribute('href', 'https://www.withpaste.com/');
    expect(learnLink).toHaveAttribute('target', '_blank');

    expect(screen.getByRole('link', { name: 'Product Lab' })).toHaveAttribute('href', '/lab');
    expect(screen.getByRole('link', { name: 'Writing' })).toHaveAttribute('href', '/writing');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
  });

  test('opens and closes mobile hamburger menu on toggle and link click', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const toggleBtn = screen.getByRole('button', { name: 'Toggle Menu' });
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();

    fireEvent.click(toggleBtn);
    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' });
    expect(mobileNav).toBeInTheDocument();
    expect(Array.from(mobileNav.querySelectorAll('a')).map((a) => a.textContent)).toEqual([
      'Build',
      'Learn',
      'Product Lab',
      'Writing',
      'About',
      'Contact',
    ]);

    // Tapping X closes it
    fireEvent.click(screen.getByRole('button', { name: 'Close Menu' }));
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();

    // Tapping a link closes it
    fireEvent.click(screen.getByRole('button', { name: 'Toggle Menu' }));
    const mobileAbout = screen.getByRole('navigation', { name: 'Mobile navigation' }).querySelector('a[href="/about"]');
    fireEvent.click(mobileAbout);
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });

  test('renders /about, /writing, and /contact standalone pages', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/about']}>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Thosyn Pax \| Product Architect/i })).toBeInTheDocument();
    unmount();

    const writingView = render(
      <MemoryRouter initialEntries={['/writing']}>
        <Routes>
          <Route path="/writing" element={<Writing />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Pax Trail' })).toBeInTheDocument();
    writingView.unmount();

    render(
      <MemoryRouter initialEntries={['/contact']}>
        <Routes>
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByLabelText(/What's your name/i)).toBeInTheDocument();
  });

  test('renders /tp-black.png portrait, headline, Start here scroll button, and quiet contact links on Main', () => {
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

    expect(
      screen.getByText(
        'I build digital products, teach people technical skills, and help them grow careers in technology. I also work with businesses and founders to turn ideas into practical products.'
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Learn more' })).toHaveAttribute('href', '/about');
    expect(
      screen.queryByRole('heading', {
        name: /Thosyn Pax \| Product Architect, Tech Educator, and Founder/i,
      })
    ).not.toBeInTheDocument();

    // Three-card section directly below intro
    expect(screen.getByRole('link', { name: /Build with me/i })).toHaveAttribute('href', '/work');
    expect(
      screen.getByText('I help founders and small teams turn ideas into working products.')
    ).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('GitHub')).toBeInTheDocument();
    expect(screen.getByText('Vercel')).toBeInTheDocument();
    expect(screen.getByText('Android')).toBeInTheDocument();
    expect(screen.getByText('iOS')).toBeInTheDocument();
    expect(screen.getByText('Figma')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
    expect(screen.getByText('Antigravity')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: "Products I've built" })).toBeInTheDocument();
    expect(screen.getByText('Save and find what you copy.')).toBeInTheDocument();
    expect(screen.getByText('Funding and free resources for builders.')).toBeInTheDocument();
    expect(screen.getByText('Practical tech training.')).toBeInTheDocument();

    const karptureRow = screen.getByRole('link', { name: /Karpture/i });
    expect(karptureRow).toHaveAttribute('href', 'https://trykarpture.com/');
    expect(karptureRow).toHaveAttribute('target', '_blank');

    const remakeRow = screen.getByRole('link', { name: /ReMake/i });
    expect(remakeRow).toHaveAttribute('href', 'https://remake.thosynpax.com/');
    expect(remakeRow).toHaveAttribute('target', '_blank');

    const pasteRow = screen.getByRole('link', { name: /PASTE Practical tech training\./i });
    expect(pasteRow).toHaveAttribute('href', 'https://www.withpaste.com/');
    expect(pasteRow).toHaveAttribute('target', '_blank');

    const learnWithMe = screen.getByRole('link', { name: /Learn with me/i });
    expect(learnWithMe).toHaveAttribute('href', 'https://www.withpaste.com/');
    expect(learnWithMe).toHaveAttribute('target', '_blank');
    expect(screen.getByText('Practice real tech skills at PASTE.')).toBeInTheDocument();
    expect(screen.getByAltText('Karpture')).toHaveAttribute('src', 'https://trykarpture.com/icons/icon128.png');
    expect(screen.getByAltText('ReMake')).toHaveAttribute('src', '/leaf/logo-remake.png');
    expect(screen.getByAltText('PASTE')).toHaveAttribute('src', '/paste-logo-black-1ce179e3.png');
  });
});

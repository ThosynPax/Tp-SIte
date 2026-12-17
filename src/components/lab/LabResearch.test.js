import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LabResearch from './LabResearch';
import LabResearchArticle from './LabResearchArticle';

const renderResearch = (initialRoute = '/lab/research') =>
  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="/lab/research" element={<LabResearch />} />
        <Route path="/lab/research/:slug" element={<LabResearchArticle />} />
      </Routes>
    </MemoryRouter>
  );

describe('LabResearch blog, video cards, and reactive Spotlight', () => {
  test('Spotlight updates to newest item of selected track and links to Markdown article / YouTube video', () => {
    renderResearch();

    // All selected initially -> Spotlight shows newest overall (Dec 12, 2026 VC note)
    expect(screen.getAllByText('[Placeholder] Customer Evidence Before the Raise')).toHaveLength(2);

    // Click AR and VR -> Spotlight updates to Dec 5, 2026 video
    const arTab = screen.getByRole('tab', { name: /AR and VR\s*·\s*1/i });
    fireEvent.click(arTab);
    expect(screen.getByText('AR and VR · 1')).toBeInTheDocument();
    expect(screen.getAllByText('[Placeholder] Spatial Interfaces & Lightweight AR/VR')).toHaveLength(2);
    expect(screen.queryByText('[Placeholder] Customer Evidence Before the Raise')).not.toBeInTheDocument();

    // Video card links to YouTube
    const watchLinks = screen.getAllByRole('link', { name: /Watch/i });
    expect(watchLinks[0]).toHaveAttribute('href', 'https://www.youtube.com/@thosynpaxlab');

    // Click Holograms -> Spotlight updates to Nov 28, 2026 note
    const holoTab = screen.getByRole('tab', { name: /Holograms\s*·\s*1/i });
    fireEvent.click(holoTab);
    expect(screen.getByText('Holograms · 1')).toBeInTheDocument();
    expect(screen.getAllByText('[Placeholder] Notes on Volumetric Displays & Holograms')).toHaveLength(2);
  });

  test('renders Markdown article page with featured image at top', () => {
    renderResearch('/lab/research/customer-evidence-before-the-raise');

    expect(screen.getByRole('heading', { name: '[Placeholder] Customer Evidence Before the Raise' })).toBeInTheDocument();
    expect(screen.getByAltText('[Placeholder] Customer Evidence Before the Raise')).toHaveAttribute('src', '/studio/studio-1.jpg');
    expect(screen.getByText(/Why Customer Evidence Comes First/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to Research/i })).toHaveAttribute('href', '/lab/research');
  });
});

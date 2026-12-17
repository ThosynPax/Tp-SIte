import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LabResearch from './LabResearch';

const renderResearch = (initialRoute = '/lab/research') =>
  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="/lab/research" element={<LabResearch />} />
      </Routes>
    </MemoryRouter>
  );

describe('LabResearch empty state (no demo content)', () => {
  test('hides Spotlight and track counts gracefully when there are no entries', () => {
    renderResearch();

    // Spotlight is hidden when library is empty
    expect(screen.queryByText('Spotlight')).not.toBeInTheDocument();

    // Track tabs render without counts
    const allTab = screen.getByRole('tab', { name: 'All' });
    const vcTab = screen.getByRole('tab', { name: 'VC' });
    const arTab = screen.getByRole('tab', { name: 'AR and VR' });
    const holoTab = screen.getByRole('tab', { name: 'Holograms' });

    expect(allTab).toHaveAttribute('aria-selected', 'true');
    expect(vcTab).toBeInTheDocument();
    expect(arTab).toBeInTheDocument();
    expect(holoTab).toBeInTheDocument();

    // Heading shows without count
    expect(screen.getByText('All Research')).toBeInTheDocument();
    expect(screen.getByText(/Research notes and videos are coming soon/i)).toBeInTheDocument();

    // Clicking and keyboard navigation still work cleanly
    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowDown' });
    expect(vcTab).toHaveFocus();
    expect(vcTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: 'VC' })).toBeInTheDocument();
  });
});

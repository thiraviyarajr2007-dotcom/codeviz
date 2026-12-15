import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { LandingPage } from '../pages/LandingPage';

describe('Reference landing layout', () => {
  it('keeps trace controls and the displayed execution state synchronized', () => {
    render(<AppProvider><MemoryRouter><LandingPage/></MemoryRouter></AppProvider>);
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name:'Next Step'}));
    expect(screen.getByText('Step 2 of 4')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name:'Jump to step 4'}));
    expect(screen.getByText(/Match! arr\[5\] == 23. Return index 5/)).toBeInTheDocument();
    expect(screen.getByRole('button', {name:'Next Step'})).toBeDisabled();
    fireEvent.click(screen.getByRole('button', {name:'Reset'}));
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
  });

  it('links course and lab cards to existing routes', () => {
    render(<AppProvider><MemoryRouter><LandingPage/></MemoryRouter></AppProvider>);
    expect(screen.getAllByRole('link',{name:/open course/i}).map(a=>a.getAttribute('href'))).toEqual([
      '/courses/python','/courses/dsa','/courses/c-pointers','/courses/sql-postgresql'
    ]);
    expect(screen.getByRole('link',{name:/PostgreSQL Transactions & Indexes/i})).toHaveAttribute('href','/visualize/postgresql');
  });
});

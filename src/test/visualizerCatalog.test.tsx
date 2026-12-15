import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { VisualizerCatalogPage } from '../pages/VisualizerCatalogPage';
import { CourseDetailsPage } from '../pages/CourseDetailsPage';
import { Route, Routes } from 'react-router-dom';

describe('Visualizer catalog', () => {
  it('filters labs, preserves destination links and clears empty searches', () => {
    render(<AppProvider><MemoryRouter><VisualizerCatalogPage/></MemoryRouter></AppProvider>);
    expect(screen.getByRole('status')).toHaveTextContent('8 labs found');
    fireEvent.change(screen.getByRole('searchbox', {name:'Search labs'}), {target:{value:'PostgreSQL'}});
    expect(screen.getByRole('link', {name:/PostgreSQL Transactions/})).toHaveAttribute('href','/visualize/postgresql');
    fireEvent.change(screen.getByRole('searchbox', {name:'Search labs'}), {target:{value:'no match'}});
    expect(screen.getByText('No matching labs')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name:'Clear filters'}));
    expect(screen.getByRole('status')).toHaveTextContent('8 labs found');
    fireEvent.click(screen.getByRole('button', {name:'Python'}));
    expect(screen.getByRole('status')).toHaveTextContent('1 lab found');
  });

  it('shows a not-found page for an unknown course', () => {
    render(<AppProvider><MemoryRouter initialEntries={['/courses/missing']}><Routes>
      <Route path="/courses/:slug" element={<CourseDetailsPage/>}/>
    </Routes></MemoryRouter></AppProvider>);
    expect(screen.getByRole('heading', {name:'Page not found'})).toBeInTheDocument();
  });
});

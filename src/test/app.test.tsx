import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';

function renderRoute(initialRoute: string) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>
  );
}

describe('CodeViz Functional Prototype', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const allRoutes = [
    '/',
    '/courses',
    '/courses/python',
    '/login',
    '/signup',
    '/forgot-password',
    '/dashboard',
    '/my-learning',
    '/profile',
    '/workspace',
    '/workspace/mobile',
    '/practice',
    '/visualize/bubble-sort',
    '/visualize/stack-queue-linked-list',
    '/visualize/binary-trees-graph-traversal',
    '/visualize/python-tracing',
    '/visualize/c-pointers',
    '/visualize/sql-joins',
    '/visualize/postgresql',
    '/internships',
    '/internships/applications',
    '/notifications',
    '/support',
    '/admin',
    '/admin/courses',
    '/admin/settings',
    '/admin/internships',
    '/pricing',
    '/checkout',
  ];

  it.each(allRoutes)('renders route %s without crashing', (route) => {
    renderRoute(route);
    expect(document.body.textContent?.trim().length).toBeGreaterThan(20);
  });

  it('steps through the Landing Page Binary Search preview', () => {
    renderRoute('/');
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    expect(screen.getByText('Step 2 of 4')).toBeInTheDocument();
  });

  it('filters courses in the catalog', () => {
    renderRoute('/courses');
    const search = screen.getByLabelText('Search courses');
    fireEvent.change(search, { target: { value: 'PostgreSQL' } });
    expect(screen.getByText('SQL Joins & PostgreSQL Internals')).toBeInTheDocument();
    expect(screen.queryByText('C Pointers & Memory Allocation')).not.toBeInTheDocument();
  });

  it('evaluates quiz answers and shows explanation', () => {
    renderRoute('/practice');
    fireEvent.click(screen.getByRole('radio', { name: /Index 3 \(value 18\)/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Check Answer' }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();
  });

  it('steps through Bubble Sort visualizer deterministically', () => {
    renderRoute('/visualize/bubble-sort');
    expect(screen.getByText(/Step 1 \//)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    expect(screen.getByText(/Step 2 \//)).toBeInTheDocument();
    expect(screen.getByText(/Comparisons: 1/)).toBeInTheDocument();
  });

  it('keeps future revenue checkout disabled and inactive', () => {
    renderRoute('/checkout');
    const payBtn = screen.getByRole('button', { name: /Payment Disabled/i });
    expect(payBtn).toBeDisabled();
  });

  it('does not store passwords in localStorage on demo login', () => {
    renderRoute('/login');
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'student@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret1234' } });
    fireEvent.click(screen.getByRole('button', { name: /Log in/i }));
    const stored = localStorage.getItem('codeviz_prototype_state_v1') || '';
    expect(stored).not.toContain('secret1234');
  });
});

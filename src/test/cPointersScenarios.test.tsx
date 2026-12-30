import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { CPointersPage } from '../pages/visualizers/CPointersPage';

function renderCPointers(initialRoute = '/visualize/c-pointers') {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <CPointersPage />
      </MemoryRouter>
    </AppProvider>
  );
}

describe('CPointersPage 5 interactive scenarios', () => {
  it('renders default stack-heap scenario with Input-Driven Simulation label', () => {
    renderCPointers();
    expect(screen.getByText('pointers_heap.c')).toBeInTheDocument();
    expect(screen.getByText('Input-Driven Simulation')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /Select C pointer scenario/i })).toHaveValue('stack-heap');
  });

  it('switches across all 5 scenarios and updates filename and code trace', () => {
    renderCPointers();
    const select = screen.getByRole('combobox', { name: /Select C pointer scenario/i });

    fireEvent.change(select, { target: { value: 'aliasing' } });
    expect(screen.getByText('aliasing.c')).toBeInTheDocument();
    expect(screen.getByText(/int \*q = p;/i)).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'null-guard' } });
    expect(screen.getByText('null_guard.c')).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'dangling' } });
    expect(screen.getByText('dangling_hazard.c')).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'array-arith' } });
    expect(screen.getByText('array_arith.c')).toBeInTheDocument();
  });

  it('updates traced values when a valid custom integer is applied and rejects invalid input', () => {
    renderCPointers('/visualize/c-pointers?scenario=aliasing');
    const input = screen.getByRole('textbox', { name: /Pointer target value/i });
    const apply = screen.getByRole('button', { name: 'Apply' });

    fireEvent.change(input, { target: { value: '42' } });
    fireEvent.click(apply);
    expect(screen.getByText(/\*q = 42;/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '0' } });
    fireEvent.click(apply);
    expect(screen.getByRole('alert')).toHaveTextContent(/1 to 99/i);
  });
});

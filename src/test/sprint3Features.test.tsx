import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { PostgresqlPage } from '../pages/visualizers/PostgresqlPage';
import { SqlJoinsPage } from '../pages/visualizers/SqlJoinsPage';
import { BinaryTreesGraphPage } from '../pages/visualizers/BinaryTreesGraphPage';
import { StudentProfileProgressPage } from '../pages/StudentProfileProgressPage';

function renderWithApp(ui: React.ReactElement, route = '/') {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AppProvider>
  );
}

describe('Sprint 3 Interactive Labs, Portability & Accessibility', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.contrast;
    delete document.documentElement.dataset.reading;
  });

  it('PostgresqlPage preserves default mvcc Step 1 / 3 and supports isolation & explain modes', () => {
    renderWithApp(<PostgresqlPage />, '/visualize/postgresql');
    expect(screen.getByText(/Step 1 \/ 3/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Isolation Levels' }));
    expect(screen.getByText('isolation_levels.sql')).toBeInTheDocument();
    const isoSelect = screen.getByRole('combobox', { name: /Select PostgreSQL isolation level/i });
    fireEvent.change(isoSelect, { target: { value: 'SERIALIZABLE' } });
    fireEvent.click(screen.getByRole('button', { name: /Next Step/i }));
    fireEvent.click(screen.getByRole('button', { name: /Next Step/i }));
    expect(screen.getAllByText(/SQLSTATE 40001/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'EXPLAIN ANALYZE' }));
    expect(screen.getByText('explain_analyze.sql')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Seq Scan' }));
    expect(screen.getByText(/Seq Scan on enrollments/i)).toBeInTheDocument();
  });

  it('SqlJoinsPage edits sandbox rows, updates result count, and resets to default dataset', () => {
    renderWithApp(<SqlJoinsPage />, '/visualize/sql-joins');
    fireEvent.click(screen.getByRole('button', { name: 'Edit Sandbox Rows' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add Student' }));

    // Step to the end under INNER JOIN (new student id 4 matches C Memory enrollment id 4)
    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getByRole('button', { name: /Next Step/i }));
    }
    expect(screen.getByText(/Result Set \(4 rows\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset Dataset' }));
    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getByRole('button', { name: /Next Step/i }));
    }
    expect(screen.getByText(/Result Set \(3 rows\)/i)).toBeInTheDocument();
  });

  it('BinaryTreesGraphPage switches presets and updates traversal output', () => {
    renderWithApp(<BinaryTreesGraphPage />, '/visualize/binary-trees-graph-traversal');
    const presetSelect = screen.getByRole('combobox', { name: 'Tree Preset' });
    fireEvent.change(presetSelect, { target: { value: 'mirror' } });
    fireEvent.click(screen.getByRole('button', { name: /Next Step/i }));
    expect(screen.getByText('[50]')).toBeInTheDocument();
  });

  it('StudentProfileProgressPage toggles reading preferences on <html> and rejects invalid JSON import', async () => {
    renderWithApp(<StudentProfileProgressPage />, '/profile');

    const contrastToggle = screen.getByRole('checkbox', { name: 'High Contrast Mode' });
    fireEvent.click(contrastToggle);
    expect(document.documentElement.dataset.contrast).toBe('high');

    const dyslexiaToggle = screen.getByRole('checkbox', { name: 'Dyslexia-Friendly Reading' });
    fireEvent.click(dyslexiaToggle);
    expect(document.documentElement.dataset.reading).toBe('dyslexia');

    const fileInput = screen.getByLabelText('Import Progress (JSON)');
    const badFile = { text: async () => '{invalid json' } as unknown as File;
    Object.defineProperty(fileInput, 'files', { value: [badFile], configurable: true });
    fireEvent.change(fileInput);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Invalid progress JSON file/i);
    });
  });
});

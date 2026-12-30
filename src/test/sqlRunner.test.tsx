import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SqlCodeRunnerPanel } from '../components/SqlCodeRunnerPanel';
import type { SqlRunOptions, SqlRunResult } from '../lib/sqlRunner';

describe('SqlCodeRunnerPanel', () => {
  it('renders idle SQL sandbox controls and toggles Tables Schema preview', () => {
    render(<SqlCodeRunnerPanel sql="SELECT * FROM students;" />);
    expect(screen.getByRole('button', { name: 'Run SQL' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reset DB' })).toBeInTheDocument();
    expect(screen.getByText(/Browser SQL Sandbox · SQLite WASM/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Tables Schema' }));
    expect(screen.getByText('Pre-seeded Practice Tables')).toBeInTheDocument();
    expect(screen.getByText('students')).toBeInTheDocument();
    expect(screen.getByText('enrollments')).toBeInTheDocument();
  });

  it('renders query result tables including NULL cells', async () => {
    const mockRunner = vi.fn(async (_sql: string, opts?: SqlRunOptions): Promise<SqlRunResult> => {
      opts?.onStatusChange?.('running');
      return {
        status: 'success',
        tables: [
          {
            columns: ['id', 'student_id'],
            rows: [
              [1, 1],
              [6, null],
            ],
          },
        ],
        rowsAffected: 0,
        durationMs: 7,
      };
    });

    render(<SqlCodeRunnerPanel sql="SELECT id, student_id FROM enrollments;" runner={mockRunner} />);
    fireEvent.click(screen.getByRole('button', { name: 'Run SQL' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('2 rows in 7ms');
    });
    expect(screen.getByText('student_id')).toBeInTheDocument();
    expect(screen.getByText('NULL')).toBeInTheDocument();
  });

  it('displays SQL error alert when query fails', async () => {
    const mockRunner = vi.fn(async (): Promise<SqlRunResult> => ({
      status: 'error',
      tables: [],
      rowsAffected: 0,
      durationMs: 0,
      error: 'no such table: missing_table',
    }));

    render(<SqlCodeRunnerPanel sql="SELECT * FROM missing_table;" runner={mockRunner} />);
    fireEvent.click(screen.getByRole('button', { name: 'Run SQL' }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('no such table: missing_table');
    });
    expect(screen.getByRole('status')).toHaveTextContent('SQL Error');
  });

  it('displays Timed out status when query exceeds 3s limit', async () => {
    const mockRunner = vi.fn(async (): Promise<SqlRunResult> => ({
      status: 'timeout',
      tables: [],
      rowsAffected: 0,
      durationMs: 3000,
      error: 'Query timed out after 3s.',
    }));

    render(<SqlCodeRunnerPanel sql="WITH RECURSIVE r(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM r) SELECT * FROM r;" runner={mockRunner} />);
    fireEvent.click(screen.getByRole('button', { name: 'Run SQL' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Timed out');
    });
    expect(screen.getByRole('alert')).toHaveTextContent(/timed out/i);
  });
});

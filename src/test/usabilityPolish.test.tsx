import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import { SqlCodeRunnerPanel } from '../components/SqlCodeRunnerPanel';
import { PracticeQuizPage } from '../pages/PracticeQuizPage';
import { FaqSupportPage } from '../pages/FaqSupportPage';
import { AppProvider } from '../state/AppContext';
import type { PythonRunResult } from '../lib/pythonRunner';
import type { SqlRunResult } from '../lib/sqlRunner';

describe('Usability Study Final Polish', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows stale badge when Python code is edited after running or verifying', async () => {
    const runner = vi.fn(async (): Promise<PythonRunResult> => ({
      status: 'success',
      stdout: 'ok\n',
      stderr: '',
      durationMs: 18,
    }));

    const { rerender } = render(
      <PythonCodeRunnerPanel
        code={'print("ok")'}
        samples={[{ input: '(none)', output: 'ok', explanation: 'Prints ok' }]}
        runner={runner}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Run Python' }));
    await waitFor(() => expect(screen.getByText(/Completed in 18ms/)).toBeInTheDocument());
    expect(screen.queryByText(/Code changed — run or verify again/)).not.toBeInTheDocument();

    rerender(
      <PythonCodeRunnerPanel
        code={'print("edited")'}
        samples={[{ input: '(none)', output: 'ok', explanation: 'Prints ok' }]}
        runner={runner}
      />
    );

    expect(screen.getByText(/Code changed — run or verify again/)).toBeInTheDocument();
  });

  it('shows stale badge when SQL query changes after running', async () => {
    const runner = vi.fn(async (): Promise<SqlRunResult> => ({
      status: 'success',
      tables: [{ columns: ['id'], rows: [[1]] }],
      rowsAffected: 0,
      durationMs: 9,
    }));
    const resetter = vi.fn(async (): Promise<SqlRunResult> => ({
      status: 'success',
      tables: [],
      rowsAffected: 0,
      durationMs: 5,
    }));

    const { rerender } = render(
      <SqlCodeRunnerPanel
        sql="SELECT id FROM students;"
        runner={runner}
        resetter={resetter}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Run SQL' }));
    await waitFor(() => expect(screen.getByText(/1 row in 9ms/)).toBeInTheDocument());
    expect(screen.queryByText(/Code changed — run or verify again/)).not.toBeInTheDocument();

    rerender(
      <SqlCodeRunnerPanel
        sql="SELECT name FROM students;"
        runner={runner}
        resetter={resetter}
      />
    );

    expect(screen.getByText(/Code changed — run or verify again/)).toBeInTheDocument();
  });

  it('PracticeQuizPage shows pending-selection hint before checking and keeps feedback after revisiting', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/practice?course=python']}>
          <PracticeQuizPage />
        </MemoryRouter>
      </AppProvider>
    );

    const radios = screen.getAllByRole('radio');
    expect(screen.queryByText(/Selected — click Check Answer to see feedback/)).not.toBeInTheDocument();

    fireEvent.click(radios[0]);
    expect(screen.getByText(/Selected — click Check Answer to see feedback/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Check Answer' }));
    expect(screen.getByText(/Explore in Visualizer →/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(screen.getByText(/Explore in Visualizer →/)).toBeInTheDocument();
  });

  it('FaqSupportPage displays Preview Mode notice above support form fields', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/support']}>
          <FaqSupportPage />
        </MemoryRouter>
      </AppProvider>
    );

    const notice = screen.getByText(/This demo form validates locally and does not send tickets to a server/i);
    const subjectInput = screen.getByLabelText('Subject');
    expect(notice).toBeInTheDocument();
    expect(notice.compareDocumentPosition(subjectInput) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

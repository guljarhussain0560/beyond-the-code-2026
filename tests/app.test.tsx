import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from '../src/App';

describe('Beyond the Code — 2026 Wrapped', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('renders opening hero, all 7 memory chapters, summary, and closing section', () => {
    render(<App />);

    expect(screen.getByText(/GULJAR HUSSAIN PRESENTS/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore My Year/i })).toBeInTheDocument();

    // All 7 chapters
    expect(screen.getByText('Turning Data into Discovery.')).toBeInTheDocument();
    expect(screen.getByText('From Ideas to Intelligent Systems.')).toBeInTheDocument();
    expect(screen.getByText('Stepping Into the Real World.')).toBeInTheDocument();
    expect(
      screen.getByText('The End of a Chapter. The Beginning of Another.')
    ).toBeInTheDocument();
    expect(screen.getByText('Beyond Traditional Software.')).toBeInTheDocument();
    expect(screen.getByText('Learning Beyond Geographical Boundaries.')).toBeInTheDocument();
    expect(screen.getByText('Progress Is Not Always a Straight Line.')).toBeInTheDocument();

    // Year at a Glance & Closing
    expect(screen.getByText('A Year in Perspective.')).toBeInTheDocument();
    expect(screen.getByText(/2026 WAS NOT THE FINISH LINE\./i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub: @guljarhussain0560/i })).toHaveAttribute(
      'href',
      'https://github.com/guljarhussain0560'
    );
  });

  it('displays exact supplied research R² values when selecting stations', () => {
    render(<App />);

    // Default Lengpui 0.9868
    expect(screen.getAllByText('0.9868').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /Silchar/i }));
    expect(screen.getByText('Silchar — Barak Valley, Assam')).toBeInTheDocument();
    expect(screen.getAllByText('0.9836').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /Imphal/i }));
    expect(screen.getByText('Imphal — Manipur Valley')).toBeInTheDocument();
    expect(screen.getAllByText('0.9728').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /Shillong/i }));
    expect(screen.getByText('Shillong — Khasi Hills, Meghalaya')).toBeInTheDocument();
    expect(screen.getAllByText('0.9740').length).toBeGreaterThan(0);
  });

  it('opens and closes expandable sections and interactive reveals', () => {
    render(<App />);

    const whatILearnedBtn = screen.getByRole('button', { name: /What I Learned/i });
    expect(whatILearnedBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(whatILearnedBtn);
    expect(whatILearnedBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Machine learning experimentation')).toBeInTheDocument();

    const lessonBtn = screen.getByRole('button', { name: /Reveal the Lesson/i });
    fireEvent.click(lessonBtn);
    expect(
      screen.getByText(/Technical knowledge opens the door, but communication/i)
    ).toBeInTheDocument();

    const beyondBtn = screen.getByRole('button', { name: /Beyond the Classroom/i });
    fireEvent.click(beyondBtn);
    expect(screen.getByText('Independent learning')).toBeInTheDocument();

    const nextBtn = screen.getByRole('button', { name: /What Comes Next\?/i });
    fireEvent.click(nextBtn);
    expect(
      screen.getByText(/Begin a professional software engineering career\./i)
    ).toBeInTheDocument();
  });

  it('runs, completes, and allows replaying the agent workflow demo', () => {
    render(<App />);

    const runBtn = screen.getByRole('button', { name: /Run Demo/i });
    fireEvent.click(runBtn);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(
      screen.getByText(/High-priority staging ticket created for Redis timeout on port 6379/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Replay Demo/i })).toBeInTheDocument();
  });

  it('evaluates the Python edge-case challenge and identifies B as correct', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /An empty list causes division by zero\./i }));
    expect(screen.getByText(/Correct — Option B!/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Retry/i }));
    expect(screen.queryByText(/Correct — Option B!/i)).not.toBeInTheDocument();
  });

  it('copies the page link to clipboard', async () => {
    vi.useRealTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(<App />);
    const copyBtn = screen.getByRole('button', { name: /Copy Link/i });
    await act(async () => {
      fireEvent.click(copyBtn);
    });

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Link copied to clipboard\./i)).toBeInTheDocument();
  });
});

import {act, cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {NewYearCelebration} from '@/components/NewYearCelebration';

describe('Visitors receive a New Year greeting on January 1', () => {
 beforeEach(() => {vi.useFakeTimers();});
 afterEach(() => {cleanup(); vi.useRealTimers();});
 it('A visitor sees no greeting before their local midnight on January 1, 2027', () => {
  vi.setSystemTime(new Date(2026, 11, 31, 23, 59, 59));
  render(<NewYearCelebration />);
  expect(screen.queryByRole('heading', {name:'Synergy Labs congratulates your new year!'})).not.toBeInTheDocument();
 });
 it('A visitor already on the site receives the greeting at their local midnight', () => {
  vi.setSystemTime(new Date(2026, 11, 31, 23, 59, 59));
  render(<NewYearCelebration />);
  act(() => {vi.advanceTimersByTime(1000);});
  expect(screen.getByRole('heading', {name:'Synergy Labs congratulates your new year!'})).toBeVisible();
 });
 it('A visitor arriving during January 1 sees the greeting', () => {
  vi.setSystemTime(new Date(2027, 0, 1, 12));
  render(<NewYearCelebration />);
  expect(screen.getByRole('status')).toHaveTextContent('Wishing you a joyful 2027');
 });
 it('A visitor can dismiss the greeting without leaving the site', () => {
  vi.setSystemTime(new Date(2027, 0, 1, 12));
  render(<NewYearCelebration />);
  fireEvent.click(screen.getByRole('button', {name:'Dismiss New Year greeting'}));
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
 });
 it('A visitor already on the site stops seeing the greeting when January 1 ends', () => {
  vi.setSystemTime(new Date(2027, 0, 1, 23, 59, 59));
  render(<NewYearCelebration />);
  act(() => {vi.advanceTimersByTime(1000);});
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
 });
 it('A visitor arriving after January 1 does not see an expired greeting', () => {
  vi.setSystemTime(new Date(2028, 0, 1));
  render(<NewYearCelebration />);
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
 });
});
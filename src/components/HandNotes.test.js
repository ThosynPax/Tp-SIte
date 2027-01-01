import React from 'react';
import { render, cleanup } from '@testing-library/react';
import HandNotes, { NOTES } from './HandNotes';

afterEach(cleanup);

test('has the six approved notes', () => {
  expect(NOTES.map((n) => n.text)).toEqual([
    "hi, that's me",
    'pick your door',
    'press play',
    'the long reads',
    'start with the newest',
    "the next one's yours",
  ]);
});

test('mounts a decorative layer and cleans it up', () => {
  const { unmount } = render(<HandNotes />);
  expect(document.querySelector('.tp-hand-layer')).toHaveAttribute('aria-hidden', 'true');
  unmount();
  expect(document.querySelector('.tp-hand-layer')).toBeNull();
});

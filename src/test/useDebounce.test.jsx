import { renderHook, act } from '@testing-library/react';
import useDebounce from '../hooks/useDebounce';

test('updates the search term only after typing stops', () => {
  jest.useFakeTimers();
  try {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'wa' } });
    rerender({ value: 'water' });
    expect(result.current).toBe('wa');
    act(() => jest.advanceTimersByTime(299));
    expect(result.current).toBe('wa');
    act(() => jest.advanceTimersByTime(1));
    expect(result.current).toBe('water');
  } finally {
    jest.useRealTimers();
  }
});

import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { config } from '../../../src/config';
import { UnlockProvider } from '../../../src/context/UnlockProvider';
import { useUnlock } from '../../../src/context/unlock-context';
import { logout } from '../../../src/services/session.service';

vi.mock('../../../src/services/session.service', () => ({
  logout: vi.fn().mockResolvedValue(undefined),
}));

const logoutMock = vi.mocked(logout);

afterEach(() => {
  vi.useRealTimers();
  logoutMock.mockClear();
});

const Probe = () => {
  const { isUnlocked, displayName, unlock, lock } = useUnlock();

  return (
    <div>
      <span data-testid="isUnlocked">{String(isUnlocked)}</span>
      <span data-testid="displayName">{displayName ?? ''}</span>
      <button
        type="button"
        onClick={() => unlock({ vaultId: 'v', displayName: 'Max Muster', masterKey: 'k' })}
      >
        unlock
      </button>
      <button type="button" onClick={lock}>
        lock
      </button>
    </div>
  );
};

describe('UnlockProvider', () => {
  it('starts locked, unlocks, and locks again', () => {
    render(
      <UnlockProvider>
        <Probe />
      </UnlockProvider>,
    );

    expect(screen.getByTestId('isUnlocked')).toHaveTextContent('false');

    act(() => screen.getByText('unlock').click());
    expect(screen.getByTestId('isUnlocked')).toHaveTextContent('true');
    expect(screen.getByTestId('displayName')).toHaveTextContent('Max Muster');

    act(() => screen.getByText('lock').click());
    expect(screen.getByTestId('isUnlocked')).toHaveTextContent('false');
    expect(screen.getByTestId('displayName')).toHaveTextContent('');
  });

  it('auto-locks after the idle timeout', () => {
    vi.useFakeTimers();

    render(
      <UnlockProvider>
        <Probe />
      </UnlockProvider>,
    );

    act(() => screen.getByText('unlock').click());
    expect(screen.getByTestId('isUnlocked')).toHaveTextContent('true');

    act(() => {
      vi.advanceTimersByTime(config.idleLockTimeoutMs + 1);
    });
    expect(screen.getByTestId('isUnlocked')).toHaveTextContent('false');
    expect(screen.getByTestId('displayName')).toHaveTextContent('');
  });

  it('logs out of the server session when locking', () => {
    render(
      <UnlockProvider>
        <Probe />
      </UnlockProvider>,
    );

    act(() => screen.getByText('unlock').click());
    expect(logoutMock).not.toHaveBeenCalled();

    act(() => screen.getByText('lock').click());
    expect(logoutMock).toHaveBeenCalledTimes(1);
  });
});

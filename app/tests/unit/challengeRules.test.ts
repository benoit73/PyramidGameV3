import { resolveChallenge } from '../../src/services/game/challenge';

describe('challenge resolution', () => {
  it('returns challenger_wins when revealed cards match', () => {
    expect(resolveChallenge({ revealedMatches: true })).toBe('challenger_wins');
  });

  it('returns distributor_wins when revealed cards do not match', () => {
    expect(resolveChallenge({ revealedMatches: false })).toBe('distributor_wins');
  });
});

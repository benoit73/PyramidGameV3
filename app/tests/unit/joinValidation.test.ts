import { validateJoinInput } from '../../src/services/game/joinValidation';

describe('join room validation', () => {
  it('rejects short name', () => {
    const result = validateJoinInput({ displayName: 'A', code: 'ABCD' });
    expect(result.valid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('rejects invalid code', () => {
    const result = validateJoinInput({ displayName: 'Alex', code: 'ab' });
    expect(result.valid).toBe(false);
  });

  it('accepts valid input', () => {
    const result = validateJoinInput({ displayName: 'Alex', code: 'ABCD' });
    expect(result.valid).toBe(true);
  });
});

import { generateRoomCode, isValidRoomCode } from '../../src/services/game/roomCode';

describe('room code generator', () => {
  it('generates a 4-6 char alphanumeric code', () => {
    const code = generateRoomCode();
    expect(code.length).toBeGreaterThanOrEqual(4);
    expect(code.length).toBeLessThanOrEqual(6);
    expect(isValidRoomCode(code)).toBe(true);
  });

  it('generates different codes across calls', () => {
    const codes = new Set([generateRoomCode(), generateRoomCode(), generateRoomCode()]);
    expect(codes.size).toBeGreaterThan(1);
  });
});

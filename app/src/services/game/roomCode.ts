const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const generateRoomCode = (length = 6): string => {
  const size = Math.min(Math.max(length, 4), 6);
  let code = '';
  for (let i = 0; i < size; i += 1) {
    const index = Math.floor(Math.random() * CODE_CHARS.length);
    code += CODE_CHARS[index];
  }
  return code;
};

export const isValidRoomCode = (code: string): boolean => {
  if (!code || code.length < 4 || code.length > 6) {
    return false;
  }
  return /^[A-Z0-9]+$/.test(code);
};

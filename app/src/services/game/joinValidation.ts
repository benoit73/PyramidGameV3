import { isValidRoomCode } from './roomCode';

export interface JoinInput {
  displayName: string;
  code: string;
}

export interface JoinValidationResult {
  valid: boolean;
  error?: string;
}

export const validateJoinInput = ({ displayName, code }: JoinInput): JoinValidationResult => {
  if (displayName.trim().length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }
  if (!isValidRoomCode(code.trim().toUpperCase())) {
    return { valid: false, error: 'Invalid room code' };
  }
  return { valid: true };
};

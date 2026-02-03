export type ChallengeOutcome = 'challenger_wins' | 'distributor_wins';

export interface ChallengeResolutionInput {
  revealedMatches: boolean;
}

export const resolveChallenge = ({ revealedMatches }: ChallengeResolutionInput): ChallengeOutcome =>
  revealedMatches ? 'challenger_wins' : 'distributor_wins';

import { getPhase1Question, nextQuestionIndex, PHASE1_QUESTIONS } from '../../src/services/game/phase1';

describe('phase1 questions', () => {
  it('returns questions in the expected order', () => {
    PHASE1_QUESTIONS.forEach((question, index) => {
      expect(getPhase1Question(index)).toBe(question);
    });
  });

  it('cycles question index', () => {
    expect(nextQuestionIndex(0)).toBe(1);
    expect(nextQuestionIndex(4)).toBe(0);
  });
});

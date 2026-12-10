import type { ParticleKind, Piece } from '../content-types';

export const N = (
  text: string,
  gloss: string,
  why = 'This is the word itself. Look for it again when a little grammar piece is attached.',
): Piece => ({ text, kind: 'noun', gloss, why });

export const V = (
  text: string,
  gloss: string,
  why = 'This tells us what is happening. Korean normally puts this part at the end of the sentence.',
): Piece => ({ text, kind: 'verb', gloss, why });

const particleGloss: Record<ParticleKind, string> = {
  subject: 'Marks the subject',
  object: 'Marks the object',
  topic: 'Marks the topic',
  place: 'Marks a place',
};

export const P = (text: string, kind: ParticleKind, why: string): Piece =>
  ({ text, kind, gloss: particleGloss[kind], why });

export const Num = (text: string, gloss: string, why: string): Piece =>
  ({ text, kind: 'number', gloss, why });

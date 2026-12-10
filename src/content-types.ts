import type { examples } from './lessons';

export type ExampleId = keyof typeof examples;

export type ParticleKind = 'subject' | 'object' | 'topic' | 'place';

export interface Piece {
  text: string;
  kind: ParticleKind | 'noun' | 'verb' | 'number';
  gloss: string;
  why: string;
}

export interface Example {
  translation: string;
  groups: Piece[][];
}

interface SpotQuestion {
  sid: ExampleId;
  prompt: string;
  answer: string;
  why: string;
  hint?: string;
}

interface LessonDetails {
  id: string;
  createdAt: string;
  title: string;
  sub: string;
  why: string;
  examples: [ExampleId, ...ExampleId[]];
}

export type Lesson = LessonDetails & (
  | { kind: 'sentences'; questions: [SpotQuestion, ...SpotQuestion[]] }
  | { kind: 'numbers'; questions: [SpotQuestion & { hint: string }, ...(SpotQuestion & { hint: string })[]] }
);

interface ActivityDetails {
  title: string;
  prompt: string;
  why: string;
}

export type CourseActivity = ActivityDetails & (
  | { type: 'explore'; sid: ExampleId }
  | { type: 'spot'; sid: ExampleId; answer: string }
  | { type: 'choice'; options: string[]; answer: number; hint: string }
  | { type: 'build'; tiles: string[]; expected: string[]; translation: string }
  | { type: 'recall'; term: string; hints: [string, string]; answer: string }
);

export interface CourseDay {
  title: string;
  focus: string;
  tasks: [CourseActivity, ...CourseActivity[]];
}

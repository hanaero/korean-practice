import * as roles from './who-does-what/lesson';
import * as topics from './topics/lesson';
import * as places from './places/lesson';
import * as everyday from './everyday-life/lesson';
import * as endings from './particle-endings/lesson';
import * as stories from './mini-stories/lesson';
import * as mixed from './mixed-practice/lesson';
import * as sinoNumbers from './sino-korean-numbers/lesson';
import * as connectingIdeas from './connecting-ideas/lesson';
import type { Lesson } from '../content-types';

export const examples = {
  ...roles.examples,
  ...topics.examples,
  ...places.examples,
  ...everyday.examples,
  ...endings.examples,
  ...stories.examples,
  ...mixed.examples,
  ...sinoNumbers.examples,
  ...connectingIdeas.examples,
};

export const lessons: readonly Lesson[] = [
  roles.lesson,
  topics.lesson,
  places.lesson,
  everyday.lesson,
  endings.lesson,
  stories.lesson,
  mixed.lesson,
  sinoNumbers.lesson,
  connectingIdeas.lesson,
];

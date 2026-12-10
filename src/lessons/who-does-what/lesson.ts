import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  catWater: { translation:'The cat drinks water.',groups:[
    [N('고양이','cat'),P('가','subject','Here, the cat is the one doing the drinking.')],
    [N('물','water'),P('을','object','Water is the thing the cat drinks.')],
    [V('마셔요','drinks')]
  ]},
  friendBook: { translation:'The friend reads a book.',groups:[
    [N('친구','friend'),P('가','subject','The friend is the one doing the reading.')],
    [N('책','book'),P('을','object','The book is what the friend reads.')],
    [V('읽어요','reads')]
  ]},
  dogBall: { translation:'The dog sees a ball.',groups:[
    [N('강아지','dog'),P('가','subject','The dog is the one seeing something.')],
    [N('공','ball'),P('을','object','The ball is what the dog sees.')],
    [V('봐요','sees')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'roles',
  createdAt: '2026-11-17T16:57:52Z',
  title: 'Who does what?',
  sub: 'Start with the doer and the thing an action is aimed at.',
  why: 'Forget grammar names for a second: who does something, and what do they do it to? Korean uses a small piece after a word to signal each job.',
  examples: ['catWater','friendBook','dogBall'],
  questions: [
    {sid:'catWater',prompt:'Tap the word that means “water”.',answer:'물',why:'물 means water. Even with 을 attached, 물 stays the same.'},
    {sid:'catWater',prompt:'Tap the little piece that tells us what is being drunk.',answer:'을',why:'을 marks water as the object: the thing being drunk.'},
    {sid:'catWater',prompt:'Tap the little piece that marks the cat as the doer.',answer:'가',why:'가 marks the subject. In this sentence the cat is doing the drinking.'},
    {sid:'friendBook',prompt:'Tap the word that means “book”.',answer:'책',why:'책 means book. 을 is attached because the book is what gets read.'},
    {sid:'dogBall',prompt:'Tap the little piece that marks what the dog sees.',answer:'을',why:'을 comes after 공, meaning ball. The ball is what gets seen.'}
  ],
} satisfies Lesson;

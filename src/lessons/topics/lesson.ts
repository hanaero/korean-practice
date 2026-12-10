import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  catMilk: { translation:'As for the cat, it drinks milk.',groups:[
    [N('고양이','cat'),P('는','topic','We are making the cat our topic: “As for the cat ...” It also happens to be the drinker.')],
    [N('우유','milk'),P('를','object','Milk is the thing being drunk.')],
    [V('마셔요','drinks')]
  ]},
  meCoffee: { translation:'As for me, I drink coffee.',groups:[
    [N('저','I / me (polite)'),P('는','topic','We are talking about me: “As for me ...”')],
    [N('커피','coffee'),P('를','object','Coffee is the thing being drunk.')],
    [V('마셔요','drink')]
  ]},
  waterTopic: { translation:'As for the water, the cat drinks it.',groups:[
    [N('물','water'),P('은','topic','Water is what we are talking about. It is still what gets drunk, even though it is marked as the topic.')],
    [N('고양이','cat'),P('가','subject','The cat is the subject: the one doing the drinking.')],
    [V('마셔요','drinks')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'topic',
  createdAt: '2026-11-17T16:57:52Z',
  title: 'What are we talking about?',
  sub: 'Learn why a topic and a doer are not always the same.',
  why: 'A topic sets up the conversation: “As for the cat ...”. The subject tells us who or what is doing something or being described. Sometimes they are the same, but not always.',
  examples: ['catMilk','meCoffee','waterTopic'],
  questions: [
    {sid:'catMilk',prompt:'Tap the little piece meaning “as for the cat ...”.',answer:'는',why:'는 makes the cat the topic of the sentence.'},
    {sid:'meCoffee',prompt:'Tap the word that means “coffee”.',answer:'커피',why:'커피 is coffee, and 를 is attached to show it is the thing being drunk.'},
    {sid:'meCoffee',prompt:'Tap the object marker attached to coffee.',answer:'를',why:'를 marks coffee as the thing the action is directed at.'},
    {sid:'waterTopic',prompt:'Tap the piece that marks “water” as the topic.',answer:'은',why:'은 introduces water as what we are talking about.'},
    {sid:'waterTopic',prompt:'Tap the piece that marks the cat as the doer.',answer:'가',why:'가 is on 고양이 (cat). The cat is the one drinking.'}
  ],
} satisfies Lesson;

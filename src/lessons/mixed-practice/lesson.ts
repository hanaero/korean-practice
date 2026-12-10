import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  eatRice: { translation:'As for me, I eat rice/a meal.',groups:[
    [N('저','I / me (polite)'),P('는','topic','We are talking about what I do.')],
    [N('밥','rice / meal'),P('을','object','Rice or a meal is what gets eaten.')],
    [V('먹어요','eat')]
  ]},
  friendApple: { translation:'The friend eats an apple.',groups:[
    [N('친구','friend'),P('가','subject','The friend is the one eating.')],
    [N('사과','apple'),P('를','object','The apple is the thing being eaten.')],
    [V('먹어요','eats')]
  ]},
  dogTopic: { translation:'As for the dog, it sleeps at home.',groups:[
    [N('강아지','dog'),P('는','topic','We are making the dog the thing we are talking about.')],
    [N('집','home'),P('에서','place','Home is where the sleeping happens.')],
    [V('자요','sleeps')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'mixed',
  createdAt: '2026-11-17T16:57:52Z',
  title: 'Put the pieces together',
  sub: 'Recognise the same little pieces in new sentences.',
  why: 'The same patterns appear again and again. You are not learning a brand-new rule every time the noun changes.',
  examples: ['eatRice','friendApple','dogTopic'],
  questions: [
    {sid:'eatRice',prompt:'Tap the word meaning “rice / meal”.',answer:'밥',why:'밥 means rice or a meal. 을 is the separate object marker.'},
    {sid:'eatRice',prompt:'Tap the piece meaning “as for me ...”.',answer:'는',why:'는 marks 저 (I / me) as the topic.'},
    {sid:'friendApple',prompt:'Tap the object marker attached to “apple”.',answer:'를',why:'를 attaches after 사과 to mark it as the thing eaten.'},
    {sid:'friendApple',prompt:'Tap the piece that marks the friend as the doer.',answer:'가',why:'가 marks 친구 as the subject.'},
    {sid:'dogTopic',prompt:'Tap the piece introducing the dog as the topic.',answer:'는',why:'는 marks 강아지 as the topic — what we are talking about.'}
  ],
} satisfies Lesson;

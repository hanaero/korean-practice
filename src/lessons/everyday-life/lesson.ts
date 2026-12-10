import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  teacherReads: { translation:'The teacher reads a book.',groups:[
    [N('선생님','teacher'),P('이','subject','The teacher is doing the reading. 선생님 ends in a consonant, so the subject marker is 이.')],
    [N('책','book'),P('을','object','The book is what is being read.')],
    [V('읽어요','reads')]
  ]},
  dogBread: { translation:'The dog eats bread.',groups:[
    [N('강아지','dog'),P('가','subject','The dog does the eating. 강아지 ends in a vowel, so 가 is used.')],
    [N('빵','bread'),P('을','object','Bread is being eaten. 빵 ends in a consonant, so 을 is used.')],
    [V('먹어요','eats')]
  ]},
  chickenWater: { translation:'The chicken drinks water.',groups:[
    [N('닭','chicken'),P('이','subject','The chicken does the drinking. The final consonant means 이 is used.')],
    [N('물','water'),P('을','object','Water is what the chicken drinks.')],
    [V('마셔요','drinks')]
  ]},
  catCute: { translation:'The cat is cute.',groups:[
    [N('고양이','cat'),P('가','subject','Here the cat is the subject because it is what we are describing. A subject is not always a “doer”.')],
    [V('귀여워요','is cute','This describes the cat. Not every sentence has an action like eating or drinking.')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'everyday',
  createdAt: '2026-11-17T17:14:06Z',
  title: 'Cats, dogs & everyday life',
  sub: 'See familiar particles with pets, people and food.',
  why: 'Changing the noun does not change the particle’s job. 고양이, 닭 and 선생님 look different, but the same small grammar rules apply.',
  examples: ['teacherReads','dogBread','chickenWater','catCute'],
  questions: [
    {sid:'teacherReads',prompt:'Tap the subject marker attached to “teacher”.',answer:'이',why:'선생님 ends in a consonant, so the subject marker is 이.'},
    {sid:'dogBread',prompt:'Tap the word meaning “bread”.',answer:'빵',why:'빵 is bread. 을 is added because the bread gets eaten.'},
    {sid:'chickenWater',prompt:'Tap the word meaning “chicken”.',answer:'닭',why:'닭 means chicken. 이 tells us that chicken is the subject.'},
    {sid:'catCute',prompt:'Tap the subject marker even though there is no action.',answer:'가',why:'The cat is what is being described as cute. A subject is not always a doer.'},
    {sid:'catMilk2',prompt:'Tap the object marker attached to “milk”.',answer:'를',why:'우유 ends in a vowel, so the object marker is 를.'}
  ],
} satisfies Lesson;

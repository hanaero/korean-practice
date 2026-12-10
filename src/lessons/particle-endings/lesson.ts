import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  waterCold: { translation:'The water is cold.',groups:[
    [N('물','water'),P('이','subject','Water is the subject: the thing being described, not someone doing an action.')],
    [V('차가워요','is cold','This describes a state. It helps show why subject is not always the same as “doer”.')]
  ]},
  dogPark: { translation:'The dog plays in the park.',groups:[
    [N('강아지','dog'),P('가','subject','The dog is the one playing.')],
    [N('공원','park'),P('에서','place','에서 marks where the playing happens: in the park.')],
    [V('놀아요','plays')]
  ]},
  friendSchool: { translation:'As for the friend, they go to school.',groups:[
    [N('친구','friend'),P('는','topic','This makes the friend the topic of our sentence.')],
    [N('학교','school'),P('에','place','에 marks school as the destination.')],
    [V('가요','goes')]
  ]},
  catMilk2: { translation:'The cat drinks milk.',groups:[
    [N('고양이','cat'),P('가','subject','The cat is drinking.')],
    [N('우유','milk'),P('를','object','Milk is what is being drunk. 우유 ends in a vowel, so 를 is used.')],
    [V('마셔요','drinks')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'endings',
  createdAt: '2026-11-17T17:14:06Z',
  title: 'Why 이, not 가?',
  sub: 'Choose the version that fits the word before it.',
  why: 'After a final consonant use 이, 을 or 은. After a vowel use 가, 를 or 는. The meaning of the particle stays the same.',
  examples: ['waterCold','catMilk2','dogPark','friendSchool'],
  questions: [
    {sid:'waterCold',prompt:'Tap the subject marker after “water”.',answer:'이',why:'물 ends with a consonant, so 이 is used.'},
    {sid:'catMilk2',prompt:'Tap the object marker after “milk”.',answer:'를',why:'우유 ends in a vowel, so 를 is used.'},
    {sid:'dogPark',prompt:'Tap the part meaning “park”.',answer:'공원',why:'공원 is park. 에서 shows it is where the action happens.'},
    {sid:'friendSchool',prompt:'Tap the particle showing the destination.',answer:'에',why:'학교에 tells us school is where the friend is going.'},
    {sid:'dogPark',prompt:'Tap the particle marking where the dog plays.',answer:'에서',why:'에서 shows where an action takes place.'}
  ],
} satisfies Lesson;

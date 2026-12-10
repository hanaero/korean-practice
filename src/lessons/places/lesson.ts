import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  school: { translation:'As for me, I go to school.',groups:[
    [N('저','I / me (polite)'),P('는','topic','We are talking about me.')],
    [N('학교','school'),P('에','place','에 shows the destination here: school is where I am going.')],
    [V('가요','go')]
  ]},
  catHome: { translation:'The cat sleeps at home.',groups:[
    [N('고양이','cat'),P('가','subject','The cat is the one sleeping.')],
    [N('집','home'),P('에서','place','에서 shows where the sleeping happens: at home.')],
    [V('자요','sleeps')]
  ]},
  friendAtHome: { translation:'The friend reads a book at home.',groups:[
    [N('친구','friend'),P('가','subject','The friend is the one reading.')],
    [N('집','home'),P('에서','place','This shows where the reading happens.')],
    [N('책','book'),P('을','object','The book is the thing being read.')],
    [V('읽어요','reads')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'places',
  createdAt: '2026-11-17T16:57:52Z',
  title: 'Where does it happen?',
  sub: 'Understand 에 and 에서 through everyday actions.',
  why: '에 can mark a destination, as in going to school. 에서 marks the place where an action happens, as in reading at home.',
  examples: ['school','catHome','friendAtHome'],
  questions: [
    {sid:'school',prompt:'Tap the piece meaning “to” in “go to school”.',answer:'에',why:'에 shows the destination of the going.'},
    {sid:'school',prompt:'Tap the word meaning “school”.',answer:'학교',why:'학교 means school. 에 attaches to show that school is the destination.'},
    {sid:'catHome',prompt:'Tap the piece marking where the sleeping happens.',answer:'에서',why:'에서 marks home as the location of the action.'},
    {sid:'catHome',prompt:'Tap the word meaning “home”.',answer:'집',why:'집 means home. 에서 is attached to show that an action happens there.'},
    {sid:'friendAtHome',prompt:'Tap the piece marking the book as the object.',answer:'을',why:'을 attaches to 책 because the book is what gets read.'}
  ],
} satisfies Lesson;

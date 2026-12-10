import type { Example, Lesson } from '../../content-types';
import { N, V, P } from '../pieces';

export const examples = {
  meBook: { translation:'As for me, I read a book at home.',groups:[
    [N('저','I / me (polite)'),P('는','topic','The sentence is about me.')],
    [N('집','home'),P('에서','place','The reading happens at home.')],
    [N('책','book'),P('을','object','The book is the thing being read.')],
    [V('읽어요','read')]
  ]},
  appleTopic: { translation:'As for the apple, the friend eats it.',groups:[
    [N('사과','apple'),P('는','topic','The apple is the thing we are talking about. It is still what gets eaten.')],
    [N('친구','friend'),P('가','subject','The friend is the subject: the one who eats.')],
    [V('먹어요','eats')]
  ]},
  catSleeps: { translation:'As for the cat, it sleeps at home.',groups:[
    [N('고양이','cat'),P('는','topic','The cat is the topic of this sentence.')],
    [N('집','home'),P('에서','place','The sleeping happens at home.')],
    [V('자요','sleeps')]
  ]},
  schoolBig: { translation:'The school is big.',groups:[
    [N('학교','school'),P('가','subject','The school is the subject: it is what we are describing.')],
    [V('커요','is big','This describes the school. There is no action being performed.')]
  ]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'sentences',
  id: 'stories',
  createdAt: '2026-11-17T17:14:06Z',
  title: 'Mini stories',
  sub: 'Read a little more naturally in several connected situations.',
  why: 'A subject is not always a doer: in “The school is big”, the school is the subject because it is the thing being described.',
  examples: ['meBook','appleTopic','catSleeps','schoolBig'],
  questions: [
    {sid:'meBook',prompt:'Tap the particle showing where the reading happens.',answer:'에서',why:'집에서 means the action happens at home.'},
    {sid:'appleTopic',prompt:'Tap the marker making the apple the topic.',answer:'는',why:'사과는 makes the apple what the sentence is about.'},
    {sid:'appleTopic',prompt:'Tap the marker identifying who eats.',answer:'가',why:'친구가 identifies the friend as the subject.'},
    {sid:'catSleeps',prompt:'Tap the word for “home”.',answer:'집',why:'집 is home. 에서 marks the location of sleeping.'},
    {sid:'schoolBig',prompt:'Tap the subject marker, even though nobody is doing anything.',answer:'가',why:'학교 is what is being described as big.'}
  ],
} satisfies Lesson;

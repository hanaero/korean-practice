import type { Example, Lesson, Piece } from '../../content-types';

const however: Piece = {
  text: '하지만',
  kind: 'connector',
  gloss: 'but / however',
  why: 'Use 하지만 when the next sentence contrasts with the first or goes against what you might expect.',
};

const then: Piece = {
  text: '그다음에',
  kind: 'connector',
  gloss: 'then / after that',
  why: 'Use 그다음에 to tell what happened next or give the next step in a set of instructions.',
};

const therefore: Piece = {
  text: '그래서',
  kind: 'connector',
  gloss: 'so / therefore',
  why: 'Use 그래서 when the first sentence gives the reason for what happens in the second. 따라서 is a more formal “therefore”, often used in writing.',
};

const clause = (text: string, gloss: string, why: string): Piece =>
  ({ text, kind: 'clause', gloss, why });

export const examples = {
  connectorContrast: {
    translation: 'It rained. However, I went for a walk.',
    groups: [
      [clause('비가 왔어요.', 'It rained.', 'Rain sets up the expectation that I might stay inside.')],
      [however],
      [clause('산책했어요.', 'I went for a walk.', 'Going for a walk despite the rain is the contrast.')],
    ],
  },
  connectorSequence: {
    translation: 'Wash the apples. Then slice them.',
    groups: [
      [clause('사과를 씻어요.', 'Wash the apples.', 'This is the first step.')],
      [then],
      [clause('사과를 썰어요.', 'Slice the apples.', 'This is the next step in the sequence.')],
    ],
  },
  connectorResult: {
    translation: 'It rained. So I bought an umbrella.',
    groups: [
      [clause('비가 왔어요.', 'It rained.', 'Here the rain is the reason for the next action.')],
      [therefore],
      [clause('우산을 샀어요.', 'I bought an umbrella.', 'Buying an umbrella is the result of the rain.')],
    ],
  },
  connectorOptions: {
    translation: 'However · then · so',
    groups: [[however], [then], [therefore]],
  },
} satisfies Record<string, Example>;

const question = (
  korean: string,
  translation: string,
  answer: Piece,
  hint: string,
  why: string,
) => ({
  sid: 'connectorOptions' as const,
  prompt: 'Choose the connector that best fits the blank.',
  context: { korean, translation },
  answer: answer.text,
  hint,
  why,
});

export const lesson = {
  kind: 'connectors',
  id: 'connecting-ideas',
  createdAt: '2026-12-10T18:14:11Z',
  title: 'However, then, or therefore?',
  sub: 'Connect two ideas and distinguish contrast, sequence, and cause and effect.',
  why: 'Ask what the second sentence does. Does it go against an expectation (하지만), tell what happened next (그다음에), or give a result of the first sentence (그래서)? This lesson uses “then” for sequence. For “if so, then…”, Korean often uses 그러면.',
  examples: ['connectorContrast', 'connectorSequence', 'connectorResult'],
  questions: [
    question(
      '피곤했어요. ___ 계속 공부했어요.',
      'I was tired. ___ I kept studying.',
      however,
      'Would you normally expect someone who is tired to keep studying?',
      '하지만 fits because continuing to study goes against the expectation that a tired person would stop.',
    ),
    question(
      '먼저 물을 끓여요. ___ 면을 넣어요.',
      'First, boil the water. ___ add the noodles.',
      then,
      '먼저 means “first”. The second sentence gives step two.',
      '그다음에 fits because adding noodles is the next step in the instructions.',
    ),
    question(
      '버스를 놓쳤어요. ___ 택시를 탔어요.',
      'I missed the bus. ___ I took a taxi.',
      therefore,
      'What made the speaker take a taxi?',
      '그래서 fits because missing the bus explains why the speaker took a taxi.',
    ),
    question(
      '날씨가 추웠어요. ___ 코트를 입었어요.',
      'It was cold. ___ I put on a coat.',
      therefore,
      'Read the first sentence as a reason for the second action.',
      '그래서 makes the cause and effect clear. The cold is the reason the speaker put on a coat.',
    ),
    question(
      '이 가방은 예뻐요. ___ 너무 비싸요.',
      'This bag is pretty. ___ it is too expensive.',
      however,
      'The first sentence gives a good point. What does the second sentence add?',
      '하지만 introduces a drawback that contrasts with the first sentence.',
    ),
    question(
      '먼저 이름을 써요. ___ 날짜를 써요.',
      'First, write your name. ___ write the date.',
      then,
      'The instructions tell you which thing to write first and which comes next.',
      '그다음에 links two steps in order. Writing the name comes before writing the date.',
    ),
  ],
} satisfies Lesson;

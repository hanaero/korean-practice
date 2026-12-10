import type { Example, Lesson } from '../../content-types';
import { N, Num } from '../pieces';

export const examples = {
  sinoDigitsLow: {translation:'0 · 1 · 2 · 3 · 4 · 5',groups:[
    [Num('영','0','Use 영 for zero in numbers such as scores and decimals. In phone numbers, you will usually hear 공.')],
    [Num('일','1','일 means one. Before 십, 백 or 천, leave out the leading 일 when the multiplier is one.')],
    [Num('이','2','이 means two. Put it before 십 to make 이십 (20).')],
    [Num('삼','3','삼 means three. Put it before 백 to make 삼백 (300).')],
    [Num('사','4','사 means four. Put it before 천 to make 사천 (4,000).')],
    [Num('오','5','오 means five. Put it after 십 to make 십오 (15).')]
  ]},
  sinoDigitsHigh: {translation:'6 · 7 · 8 · 9',groups:[
    [Num('육','6','육 means six. 육십 is 60.')],
    [Num('칠','7','칠 means seven. 칠십 is 70.')],
    [Num('팔','8','팔 means eight. 팔십 is 80.')],
    [Num('구','9','구 means nine. 구십 is 90.')]
  ]},
  sinoTen: {translation:'18',groups:[[
    Num('십','10','십 on its own means ten. A leading 일 is omitted.'),
    Num('팔','8','팔 comes after 십, so add eight to ten to get 18.')
  ]]},
  sinoTens: {translation:'42',groups:[[
    Num('사','4','Before 십, 사 tells you there are four tens.'),
    Num('십','10','사십 is four times ten, or 40.'),
    Num('이','2','After 사십, 이 adds two to make 42.')
  ]]},
  sinoHundreds: {translation:'305',groups:[[
    Num('삼','3','Before 백, 삼 tells you there are three hundreds.'),
    Num('백','100','삼백 is 300. Skip the empty tens place when reading 305.'),
    Num('오','5','After 삼백, 오 adds five to make 305.')
  ]]},
  sinoPrice: {translation:'₩2,500',groups:[[
    Num('이','2','Before 천, 이 tells you there are two thousands.'),
    Num('천','1,000','이천 is 2,000.'),
    Num('오','5','Before 백, 오 tells you there are five hundreds.'),
    Num('백','100','오백 is 500. Put it after 이천 to get 2,500.')
    ],[N('원','won','원 is the unit of Korean currency. Prices use Sino-Korean numbers.')]]}
} satisfies Record<string, Example>;

export const lesson = {
  kind: 'numbers',
  id: 'sino-numbers',
  createdAt: '2026-12-10T14:07:17Z',
  title: 'Sino-Korean numbers',
  sub: 'Learn the digits and read numbers up to the thousands.',
  why: 'Use Sino-Korean numbers for prices, dates and minutes. Read the places from largest to smallest: 천 (1,000), 백 (100), 십 (10), then ones. Skip empty places, and say 십, 백 or 천 on their own when there is just one of that place. For example, 305 is 삼백오.',
  examples: ['sinoDigitsLow','sinoDigitsHigh','sinoTen','sinoTens','sinoHundreds','sinoPrice'],
  questions: [
    {sid:'sinoDigitsLow',prompt:'Tap the Sino-Korean digit for 4.',answer:'사',hint:'It is the first piece in 사십 (40).',why:'사 is 4. Before 십, it makes 사십 (40).'},
    {sid:'sinoDigitsHigh',prompt:'Tap the Sino-Korean digit for 8.',answer:'팔',hint:'You also hear it at the end of 십팔 (18).',why:'팔 is 8. 십팔 means 10 + 8.'},
    {sid:'sinoTen',prompt:'In 십팔 (18), tap the piece that means 10.',answer:'십',hint:'Read from the largest place first.',why:'십 means 10. Leave out 일 when there is only one ten.'},
    {sid:'sinoTens',prompt:'In 사십이 (42), tap the digit that tells you how many tens there are.',answer:'사',hint:'The multiplier comes before 십.',why:'사 before 십 makes 사십 (40). The final 이 adds two.'},
    {sid:'sinoHundreds',prompt:'In 삼백오 (305), tap the piece that means 100.',answer:'백',hint:'Look between the digits for three and five.',why:'백 means 100. 삼백 is 300, and 오 adds five. There is no tens piece because the tens digit is zero.'},
    {sid:'sinoPrice',prompt:'In 이천오백 원 (₩2,500), tap the piece that means 1,000.',answer:'천',hint:'It comes right after 이, the digit for two.',why:'천 means 1,000. 이천오백 is 2,000 + 500, and 원 means won.'}
  ],
} satisfies Lesson;

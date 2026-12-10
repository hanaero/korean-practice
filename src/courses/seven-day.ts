import type { CourseDay } from '../content-types';

export const weekly: readonly CourseDay[] = [
  {title:'See the pieces',focus:'A Korean word can contain a noun and a tiny grammar marker. Start by separating them.',tasks:[
    {type:'explore',sid:'catWater',title:'Pull a sentence apart',prompt:'Tap 물, then tap 을. Notice that they do different jobs.',why:'물 means water. 을 tells us water is the thing being drunk.'},
    {type:'spot',sid:'catWater',title:'Find the word',prompt:'Tap the piece that means “water”.',answer:'물',why:'물 is the noun, even when 을 is attached.'},
    {type:'choice',title:'What does 을 tell you?',prompt:'When you see 물을, what is 을 doing?',options:['It means “water”','It marks water as the thing being drunk','It means “the cat”'],answer:1,why:'물 = water. 을 marks it as the object, the thing the action affects.',hint:'The meaning of 물 does not change. Think about what the cat drinks.'},
    {type:'spot',sid:'friendBook',title:'Same pattern, different noun',prompt:'Find the marker on the book — the thing being read.',answer:'을',why:'책 means book; 을 shows that the book is being read.'},
    {type:'recall',title:'Bring it back',term:'물',prompt:'What does this Korean word mean?',hints:['It is something you drink.','The English word starts with W.'],answer:'Water',why:'You have seen 물, 물을, 물은 and 물이. The noun stays 물.'}
  ]},
  {title:'Who or what?',focus:'Learn the subject without relying only on the word “doer”.',tasks:[
    {type:'explore',sid:'waterCold',title:'A subject is not always a doer',prompt:'Tap 물 and then 이. What is the sentence describing?',why:'Water is the subject because the sentence describes it as cold. Nobody is performing an action.'},
    {type:'spot',sid:'teacherReads',title:'Who is reading?',prompt:'Tap the marker attached to the teacher.',answer:'이',why:'선생님 ends in a consonant, so the subject marker is 이.'},
    {type:'choice',title:'Choose the ending',prompt:'Which is correct for “teacher” as the subject?',options:['선생님가','선생님이','선생님을'],answer:1,why:'선생님 ends in a consonant sound, so the subject marker is 이.',hint:'Look at the last sound in 선생님: ㅁ is a consonant.'},
    {type:'spot',sid:'catCute',title:'What is cute?',prompt:'Tap the subject marker attached to the cat.',answer:'가',why:'In “The cat is cute”, the cat is what is being described.'},
    {type:'recall',title:'Remember yesterday',term:'물',prompt:'What does this mean?',hints:['It is often in a glass.','The English word starts with W.'],answer:'Water',why:'Recognising 물 again tomorrow is more useful than cramming it once.'}
  ]},
  {title:'The thing affected',focus:'Object markers tell us what is eaten, drunk, seen or read.',tasks:[
    {type:'explore',sid:'friendApple',title:'Follow the action',prompt:'Tap 사과 and 를. Who eats, and what gets eaten?',why:'사과 is apple; 를 marks it as the thing being eaten.'},
    {type:'spot',sid:'dogBread',title:'Find the object marker',prompt:'Tap the marker attached to bread.',answer:'을',why:'빵 ends in a consonant, so we use 을.'},
    {type:'choice',title:'Vowel or consonant?',prompt:'Which object form attaches to “apple” (사과)?',options:['사과을','사과를','사과가'],answer:1,why:'사과 ends with a vowel sound, so the object marker is 를.',hint:'The final vowel in 사과 is ㅏ.'},
    {type:'choice',title:'Try another noun',prompt:'Which says “book” as the object?',options:['책를','책을','책는'],answer:1,why:'책 ends in a consonant (ㄱ). Use 을.',hint:'Check the final sound of 책: ㄱ is a consonant.'},
    {type:'recall',title:'Quick recall',term:'책',prompt:'What is this?',hints:['Something you can read.','English starts with B.'],answer:'Book',why:'책 + 을 = 책을; the base word does not change.'}
  ]},
  {title:'The topic is different',focus:'The topic is what we are talking about; the subject is what is doing or being described.',tasks:[
    {type:'explore',sid:'waterTopic',title:'Water is the topic, cat is the subject',prompt:'Tap 은, then 가. Notice the different jobs.',why:'물은 means “as for the water”. 고양이가 tells us the cat drinks it.'},
    {type:'choice',title:'Who is drinking?',prompt:'In 물은 고양이가 마셔요, who actually drinks?',options:['The water','The cat','Nobody'],answer:1,why:'물은 is the topic, but 고양이가 is the cat doing the drinking.',hint:'가 is attached to 고양이 (cat).'},
    {type:'spot',sid:'catMilk',title:'A new topic',prompt:'Tap the topic marker attached to the cat.',answer:'는',why:'고양이는 introduces the cat as the topic: “As for the cat ...”'},
    {type:'choice',title:'The consonant version',prompt:'Which is the topic form of “water”?',options:['물는','물은','물을'],answer:1,why:'물 ends in a consonant, so the topic particle is 은.',hint:'The noun ends in ㄹ, a consonant.'},
    {type:'recall',title:'Bring back an earlier word',term:'책',prompt:'What does it mean?',hints:['It is made of pages.','English starts with B.'],answer:'Book',why:'A few days between attempts helps you practise retrieval.'}
  ]},
  {title:'Where does it happen?',focus:'Learn one useful contrast: destination 에 versus location of an action 에서.',tasks:[
    {type:'explore',sid:'school',title:'Going somewhere',prompt:'Tap 학교, then 에. Why does the school have 에?',why:'학교에 means “to school” here: it tells us the destination of going.'},
    {type:'spot',sid:'catHome',title:'Doing something somewhere',prompt:'Find the marker on home that tells us where the cat sleeps.',answer:'에서',why:'집에서 means “at home” for an action taking place.'},
    {type:'choice',title:'Destination or action?',prompt:'Which means “I go to school” in this context?',options:['저는 학교에서 가요','저는 학교에 가요','저는 학교를 가요'],answer:1,why:'에 marks the destination of going. 에서 usually marks where an action happens.',hint:'Think: going TO somewhere.'},
    {type:'choice',title:'Choose the location marker',prompt:'Which form fits “I read a book at home”?',options:['집에 책을 읽어요','집에서 책을 읽어요','집을 책을 읽어요'],answer:1,why:'Reading takes place at home, so 에서 is used.',hint:'Reading is an action that happens AT home.'},
    {type:'recall',title:'Recall an older word',term:'물',prompt:'What does this mean?',hints:['A basic drink.','English starts with W.'],answer:'Water',why:'A familiar noun can appear with many different particles.'}
  ]},
  {title:'Build the sentence',focus:'Try producing whole Korean sentences instead of only recognising them.',tasks:[
    {type:'explore',sid:'meBook',title:'Four useful chunks',prompt:'Tap the word and particle pieces before building your own sentences.',why:'저는 (topic), 집에서 (where), 책을 (object), 읽어요 (action).'},
    {type:'build',title:'Build: the cat drinks water',prompt:'Tap the chunks in a natural Korean order.',tiles:['마셔요','고양이가','물을'],expected:['고양이가','물을','마셔요'],translation:'The cat drinks water.',why:'Here we put cat + water + drinks. The verb normally comes at the end.'},
    {type:'build',title:'Build: I drink coffee',prompt:'Put the chunks in order.',tiles:['커피를','마셔요','저는'],expected:['저는','커피를','마셔요'],translation:'As for me, I drink coffee.',why:'저는 is the topic, 커피를 is what gets drunk, 마셔요 is the action.'},
    {type:'choice',title:'Spot the right form',prompt:'Which says “milk” as the object?',options:['우유을','우유를','우유는'],answer:1,why:'우유 ends with a vowel, so its object particle is 를.',hint:'Milk is 우유; it ends with the vowel ㅠ.'},
    {type:'recall',title:'Recall a place',term:'집',prompt:'What does this word mean?',hints:['It is where someone lives.','English begins with H.'],answer:'Home / house',why:'In 집에서, the noun 집 means home and 에서 marks the location of an action.'}
  ]},
  {title:'Mix it up & remember',focus:'Bring back older patterns in a new context, without pressure or a timer.',tasks:[
    {type:'spot',sid:'appleTopic',title:'Find the topic',prompt:'Find the particle showing the apple is what we are discussing.',answer:'는',why:'사과는 puts the apple forward as the topic.'},
    {type:'choice',title:'Subject is not always a doer',prompt:'In 물이 차가워요 (The water is cold), why is water the subject?',options:['Because the water is the thing being described','Because the water performs an action','Because 이 means cold'],answer:0,why:'The subject can be the thing being described. There is no action here.',hint:'Ask what the sentence is describing as cold.'},
    {type:'build',title:'Build a longer sentence',prompt:'Tap the chunks to rebuild the sentence.',tiles:['책을','읽어요','친구가','집에서'],expected:['친구가','집에서','책을','읽어요'],translation:'The friend reads a book at home.',why:'Who: 친구가. Where: 집에서. What: 책을. Action: 읽어요.'},
    {type:'choice',title:'Explain a different topic',prompt:'What does 물은 고양이가 마셔요 tell us?',options:['The water drinks the cat','As for the water, the cat drinks it','The cat is cold'],answer:1,why:'물은 sets the topic. 고양이가 identifies the subject that drinks.',hint:'물 = water, 고양이 = cat, 마셔요 = drinks.'},
    {type:'recall',title:'End-of-week memory check',term:'학교',prompt:'What is this word?',hints:['A place where people learn.','English begins with S.'],answer:'School',why:'Nice work. Revisit this day later to see how much comes back without hints.'}
  ]}
];

import './styles.css';
import { examples, lessons } from './lessons';
import { weekly } from './courses/seven-day';

import type { CourseActivity, Example, Lesson, Piece } from './content-types';

type Tab = 'week' | 'lessons' | 'explore' | 'practice' | 'guide';
type Support = 'guided' | 'colour' | 'natural';
type Rating = 'easy' | 'hint' | 'again';

interface SavedProgress {
  tab: Tab;
  lesson: string;
  sentenceIndex: Record<string, number>;
  quizIndex: Record<string, number>;
  support: Support;
  showTranslation: boolean;
  completed: string[];
  day: number;
  taskIndex: Record<number, number>;
  weekDone: string[];
  weekReviews: Record<string, { rating: Rating; at: string }>;
}

interface Feedback {
  correct: boolean;
  tokenIdx?: number;
}

interface AppState extends Omit<SavedProgress, 'completed' | 'weekDone'> {
  completed: Set<string>;
  selected: number | null;
  feedback: (Feedback & { hint: string }) | null;
  showQuizHints: boolean;
  weekDone: Set<string>;
  weekSelected: number;
  weekHint: number;
  weekBuild: number[];
  weekFeedback: (Feedback & { chosen?: number; text?: string }) | null;
}

function isTab(value: unknown): value is Tab {
  return value === 'week' || value === 'lessons' || value === 'explore' || value === 'practice' || value === 'guide';
}

function isSupport(value: unknown): value is Support {
  return value === 'guided' || value === 'colour' || value === 'natural';
}

function isRating(value: unknown): value is Rating {
  return value === 'easy' || value === 'hint' || value === 'again';
}

const saved: Partial<SavedProgress>=(()=>{try {return JSON.parse(localStorage.getItem('jogak-v1')??'null')||{}}catch(e){return {}}})();
const state: AppState={
  tab:isTab(saved.tab)?saved.tab:'week',
  lesson:lessons.find(l=>l.id===saved.lesson)?.id??lessons[0].id,
  sentenceIndex:saved.sentenceIndex||{},quizIndex:saved.quizIndex||{},
  support:isSupport(saved.support)?saved.support:'guided',
  showTranslation:saved.showTranslation!==false,
  completed:new Set(Array.isArray(saved.completed)?saved.completed:[]),
  selected:null, feedback:null, showQuizHints:false,
  day:typeof saved.day==='number'&&Number.isInteger(saved.day)&&saved.day>=0&&saved.day<weekly.length?saved.day:0,
  taskIndex:saved.taskIndex||{},weekDone:new Set(Array.isArray(saved.weekDone)?saved.weekDone:[]),
  weekReviews:saved.weekReviews||{},weekSelected:0,weekHint:0,weekBuild:[],weekFeedback:null
};
const $app=document.getElementById('app')!, $tabs=document.getElementById('tabs')!;
function persist(){try{localStorage.setItem('jogak-v1',JSON.stringify({tab:state.tab,lesson:state.lesson,sentenceIndex:state.sentenceIndex,quizIndex:state.quizIndex,support:state.support,showTranslation:state.showTranslation,completed:[...state.completed],day:state.day,taskIndex:state.taskIndex,weekDone:[...state.weekDone],weekReviews:state.weekReviews}));}catch(e){}}
function esc(v: unknown){return String(v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m] ?? m));}
const flat=(sentence: Example)=>sentence.groups.flat();
const currentLesson=()=>lessons.find(l=>l.id===state.lesson)??lessons[0];
const currentQuiz=()=>{const bank=currentLesson().questions;const ix=(state.quizIndex[state.lesson]||0)%bank.length;return {q:bank[ix],ix,bank}};
const qKey=(lesson: string,index: number)=>lesson+':'+index;
function roleName(kind: Piece['kind']){return {noun:'Word',number:'Number',connector:'Connector',clause:'Clause',verb:'Action / description',subject:'Subject · who / what',object:'Object · what receives the action',topic:'Topic · what we are talking about',place:'Place / direction'}[kind]||kind;}
function rule(t: Piece){const rules: Record<string, string>={
  '가':'After a noun ending in a vowel, use 가. After a consonant, use 이.',
  '이':'After a noun ending in a consonant, use 이. After a vowel, use 가.',
  '을':'After a noun ending in a consonant, use 을. After a vowel, use 를.',
  '를':'After a noun ending in a vowel, use 를. After a consonant, use 을.',
  '은':'After a noun ending in a consonant, use 은. After a vowel, use 는.',
  '는':'After a noun ending in a vowel, use 는. After a consonant, use 은.',
  '에':'Think “destination” here: where someone is going.',
  '에서':'Think “location of an action” here: where something happens.'
};return rules[t.text]||'';}
function roleClass(t: Piece){return ['subject','object','topic','place'].includes(t.kind)?t.kind:'';}
function makeSentence(sentence: Example, mode: Support | 'practice', opts: { selected?: number; feedback?: Feedback | null; hinted?: boolean }={}){
  let ix=-1;
  return `<div class="sentence" data-mode="${esc(mode)}" lang="ko" aria-label="${esc(sentence.groups.map(g=>g.map(t=>t.text).join('')).join(' '))}">${sentence.groups.map(g=>`<span class="word-group">${g.map(t=>{
    ix++;
    let selected=opts.selected===ix?' selected':'';
    let extra=opts.feedback&&opts.feedback.tokenIdx===ix?(opts.feedback.correct?' correct':' wrong'):'';
    let hinted=opts.hinted?' hinted':'';
    return `<button type="button" class="k-piece ${roleClass(t)} ${roleClass(t)?'particle':''}${selected}${extra}${hinted}" data-action="piece" data-index="${ix}" aria-label="${esc(t.text)}" title="Tap to ${mode==='practice'?'choose':'explain'} ${esc(t.text)}">${esc(t.text)}</button>`;
  }).join('')}</span>`).join('')}</div>`;
}
const lessonsByCreation = [...lessons].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

function completedQuestions(lesson: Lesson) {
  return lesson.questions.filter((_, index) => state.completed.has(qKey(lesson.id, index))).length;
}

function renderLessons() {
  return `<section aria-labelledby="lessons-heading">
    <h2 id="lessons-heading" tabindex="-1">Lessons</h2>
    <p class="muted">Newest first</p>
    <ul class="lesson-index">${lessonsByCreation.map(lesson => `<li class="card lesson-index-card">
      <h3>${esc(lesson.title)}</h3>
      <p class="muted">${esc(lesson.sub)}</p>
      <p class="lesson-index-progress">${completedQuestions(lesson)} of ${lesson.questions.length} practice questions understood</p>
      <div class="lesson-index-actions">
        <button type="button" class="btn small" data-action="lesson" data-id="${esc(lesson.id)}" data-tab="explore" aria-label="Explore ${esc(lesson.title)}">Explore</button>
        <button type="button" class="btn secondary small" data-action="lesson" data-id="${esc(lesson.id)}" data-tab="practice" aria-label="Practise ${esc(lesson.title)}">Practise</button>
      </div>
    </li>`).join('')}</ul>
  </section>`;
}

function lessonPicker(){return `<div class="eyebrow" style="margin-bottom:9px">Pick a tiny lesson</div><div class="lessons">${lessons.map((l,i)=>{
  const done=completedQuestions(l);
  return `<button class="lesson-choice ${state.lesson===l.id?'active':''}" data-action="lesson" data-id="${l.id}" aria-pressed="${state.lesson===l.id}"><span class="lesson-number">LESSON ${i+1}</span><span class="lesson-label">${esc(l.title)}</span><span class="lesson-count">${done} / ${l.questions.length} practice questions understood</span></button>`;
}).join('')}</div>`;}
function renderExplore(){
  const l=currentLesson(),si=(state.sentenceIndex[l.id]||0)%l.examples.length,s=examples[l.examples[si]];
  const tokens=flat(s);let ix=state.selected!==null?state.selected:tokens.findIndex(t=>t.kind==='object'||t.kind==='connector');
  if(ix<0||ix>=tokens.length)ix=0;
  state.selected=ix;let t=tokens[ix],isParticle=['subject','object','topic','place'].includes(t.kind);
  const usesParticleColours=l.kind==='sentences';
  const mode=usesParticleColours?state.support:'natural';
  return `${lessonPicker()}<div class="lesson-intro"><h2>${esc(l.title)}</h2><p class="muted">${esc(l.sub)}</p><p class="note"><strong>Why this matters:</strong> ${esc(l.why)}</p></div>
  <div class="two-col"><section class="card" aria-label="Explore a Korean example">
    <div class="card-heading"><div class="eyebrow">Explore the pieces</div><span class="counter">${usesParticleColours?'Sentence':'Example'} ${si+1} of ${l.examples.length}</span></div>
    ${!usesParticleColours?'':`<div class="eyebrow" style="margin-bottom:8px">How much help?</div>
    <div class="support-row" role="group" aria-label="Learning support level">
      ${[['guided','1 · Guide me'],['colour','2 · Colours'],['natural','3 · Natural']].map(([k,v])=>`<button class="support-btn ${mode===k?'active':''}" data-action="support" data-value="${k}" aria-pressed="${mode===k}">${v}</button>`).join('')}
    </div>`}
    <div class="korean-panel">${makeSentence(s,mode,{selected:ix})}</div>
    <div class="translate">${state.showTranslation?esc(s.translation):'Meaning hidden — try reading it first.'}</div>
    <div style="text-align:center"><button class="link-btn" data-action="meaning">${state.showTranslation?'Hide English meaning':'Show English meaning'}</button></div>
    <p class="hint">${usesParticleColours?'Tap any Korean piece, even a little ending, to understand its job.':'Tap a piece to see what it means and how it fits.'}</p>
    <div class="controls"><button class="btn secondary" data-action="sentence-prev" ${si===0?'disabled':''}>← Previous</button><button class="btn" data-action="sentence-next">${si===l.examples.length-1?'Again ↺':usesParticleColours?'Next sentence →':'Next example →'}</button></div>
    ${!usesParticleColours?'':'<div class="legend" aria-label="Colour key"><span class="legend-item"><span class="dot subject"></span>Who / what</span><span class="legend-item"><span class="dot object"></span>Object</span><span class="legend-item"><span class="dot topic"></span>Topic</span><span class="legend-item"><span class="dot place"></span>Place</span></div>'}
  </section>
  <aside class="card aside-card" aria-label="Explanation of selected piece"><div class="eyebrow">Look inside</div><div class="detail-word" lang="ko">${esc(t.text)}</div><div class="detail-gloss">${esc(t.gloss)}</div>
  <span class="role-badge ${isParticle?roleClass(t):'plain'}">${esc(roleName(t.kind))}</span>
  <p class="detail-why">${esc(t.why)}</p>
  ${isParticle?`<div class="little-rule"><strong>Why this ending?</strong><br>${esc(rule(t))}</div>`:''}
  <button class="btn" style="margin-top:22px;width:100%" data-action="nav" data-tab="practice">Try spotting the pieces →</button>
  </aside></div>`;
}
function renderPractice(){
  const l=currentLesson(),{q,ix,bank}=currentQuiz(),s=examples[q.sid],count=completedQuestions(l);
  const feedback=state.feedback;
  const pct=Math.round(count/bank.length*100);
  const practiceSentence=makeSentence(s,'practice',{feedback,hinted:state.showQuizHints&&!q.hint});
  return `${lessonPicker()}<section class="card practice-card"><div class="card-heading"><span class="eyebrow">Gentle practice</span><span class="counter">Question ${ix+1} of ${bank.length}</span></div>
    <h2>${q.context?'Connect the ideas':'Spot a little piece'}</h2><p class="muted">No penalties. Use a hint if you need one. Try the same question again as often as you like.</p>
    <div class="progress" role="progressbar" aria-label="Questions understood" aria-valuenow="${count}" aria-valuemin="0" aria-valuemax="${bank.length}"><span style="width:${pct}%"></span></div>
    <p class="hint">${count} of ${bank.length} questions understood in this lesson</p>
    <div class="quiz-question">${esc(q.prompt)}</div>
    ${q.context?`<p class="quiz-context" lang="ko">${esc(q.context.korean)}</p>`:''}
    <div class="korean-panel">${practiceSentence}</div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><button class="link-btn" data-action="quiz-hint">${q.hint?(state.showQuizHints?'Hide hint':'Give me a hint'):(state.showQuizHints?'Hide colours':'I need a colour hint')}</button><button class="link-btn" data-action="quiz-meaning">${state.showTranslation?'Hide meaning':'Show meaning'}</button></div>
    <div class="translate">${state.showTranslation?esc(q.context?.translation??s.translation):''}</div>
    ${q.hint&&state.showQuizHints?`<p class="hint">${esc(q.hint)}</p>`:''}
    ${feedback?`<div class="quiz-feedback ${feedback.correct?'good':'try'}" role="status"><strong>${feedback.correct?'Yes — you spotted it!':'Good try. Look again.'}</strong><div style="margin-top:4px">${esc(feedback.correct?q.why:feedback.hint)}</div></div>`:q.context?'':`<div class="quiz-feedback">Tap the Korean piece you think answers the question. The thin borders show where the pieces separate.</div>`}
    <div class="quiz-actions"><button class="btn secondary" data-action="quiz-skip">Skip this one →</button><button class="btn" data-action="quiz-next" ${!feedback||!feedback.correct?'disabled':''}>Next question →</button></div>
  </section>`;
}
function referenceCard(kind: string,title: string,question: string,example: string,explanation: string){return `<section class="card"><span class="role-badge ${kind}">${esc(kind==='object'?'What receives it':kind==='subject'?'Who / what':'What it is about')}</span><h3 style="margin-top:12px">${esc(title)}</h3><p class="muted" style="font-size:13px">${esc(question)}</p><div class="sample" lang="ko">${example}</div><p style="font-size:13px">${esc(explanation)}</p></section>`;}
function renderGuide(){return `<div class="eyebrow">The plain-English guide</div><h2 style="margin-bottom:10px">Three different jobs</h2><p class="muted" style="max-width:745px">Think about a cat drinking water. You do not have to memorise grammar words first. Start with what each little piece is trying to tell you.</p>
<div class="reference-grid">
${referenceCard('subject','The subject','Who or what is doing it (in this example)?','고양이<span class="subject">가</span>','가 tells us the cat is the subject. In this sentence, it is the drinker.')}
${referenceCard('object','The object','What does the cat drink?','물<span class="object">을</span>','을 marks water as the thing the drinking is directed at.')}
${referenceCard('topic','The topic','What are we talking about?','고양이<span class="topic">는</span>','는 means we are talking about the cat: “As for the cat ...”')}
</div>
<section class="card reference-foot" style="margin-top:16px"><h3>Why are there two versions of each marker?</h3><p class="muted" style="font-size:13px">Korean chooses a different form depending on whether the word immediately before the particle ends with a vowel sound or a consonant sound.</p>
<div class="tablebox"><table><thead><tr><th>Job</th><th>After a vowel</th><th>After a consonant</th></tr></thead><tbody>
<tr><td>Subject</td><td lang="ko">고양이<b style="color:var(--subject)">가</b></td><td lang="ko">물<b style="color:var(--subject)">이</b></td></tr>
<tr><td>Object</td><td lang="ko">커피<b style="color:var(--object)">를</b></td><td lang="ko">물<b style="color:var(--object)">을</b></td></tr>
<tr><td>Topic</td><td lang="ko">고양이<b style="color:var(--topic)">는</b></td><td lang="ko">물<b style="color:var(--topic)">은</b></td></tr>
</tbody></table></div>
<p class="muted" style="font-size:13px">One important twist: a topic and a subject can refer to the same person or thing, but they describe different jobs. A topic can even be something other than the subject. We'll practise that gently in lesson 2.</p></section>
<div class="card reference-foot" style="margin-top:15px"><h3>One extra idea to keep in mind</h3><p class="muted" style="font-size:13px">“Subject = doer” is a useful starting point for action sentences, but not the whole rule. In <span lang="ko">물이 차가워요</span> (the water is cold), water is the subject because it is what the sentence describes. You can explore this in Day 2.</p></div><div class="card reference-foot" style="margin-top:15px"><h3>Your learning pace is yours</h3><p class="muted" style="font-size:13px">The app saves your practice questions, weekly activities and most recent memory ratings in this browser. It has no streaks, no timer, and no account.</p><button class="btn secondary small" data-action="reset">Reset practice progress</button></div>`;}

const weekKey=(d: number,t: number)=>d+':'+t;
function weekTask(){const d=weekly[state.day],i=Math.max(0,Math.min(d.tasks.length-1,state.taskIndex[state.day]||0));return {d,i,task:d.tasks[i]};}
function clearWeekTransient(){state.weekSelected=0;state.weekHint=0;state.weekBuild=[];state.weekFeedback=null;}
function weekStatus(d: number){return weekly[d].tasks.filter((_,i)=>state.weekDone.has(weekKey(d,i))).length;}
function renderWeek(){
  const {d,i,task}=weekTask();
  const allCount=weekly.reduce((sum,x,idx)=>sum+weekStatus(idx),0);
  const total=weekly.reduce((sum,x)=>sum+x.tasks.length,0);
  const done=state.weekDone.has(weekKey(state.day,i));
  return `<div class="week-lead"><div class="eyebrow">A gentle one-week course</div><h2>Seven days, your pace.</h2><p class="muted">About 5–10 minutes a day. Explore, spot, choose, build and recall. Hints are welcome; no streaks or deadlines. Do the days whenever you like.</p></div>
  <div class="days" aria-label="Choose a day">${weekly.map((x,j)=>`<button class="day-choice ${j===state.day?'active':''} ${weekStatus(j)===x.tasks.length?'done':''}" data-action="week-day" data-day="${j}" aria-pressed="${j===state.day}"><small>DAY ${j+1}</small><strong>${esc(x.title)}</strong><span class="day-status">${weekStatus(j)} / ${x.tasks.length} activities ${weekStatus(j)===x.tasks.length?'✓':''}</span></button>`).join('')}</div>
  <section class="card week-card"><div class="week-top"><div><div class="eyebrow">Day ${state.day+1} · ${esc(d.title)}</div><h2 style="font-size:23px;margin:8px 0 5px">${esc(d.focus)}</h2></div><div class="week-progress" aria-label="Course progress">${allCount} / ${total} activities</div></div>
  <div class="progress" role="progressbar" aria-label="Weekly activities complete" aria-valuenow="${allCount}" aria-valuemin="0" aria-valuemax="${total}"><span style="width:${Math.round(allCount/total*100)}%"></span></div>
  <div class="task-steps" aria-label="Select activity">${d.tasks.map((x,j)=>`<button class="task-step ${j===i?'active':''} ${state.weekDone.has(weekKey(state.day,j))?'done':''}" data-action="week-step" data-step="${j}" aria-label="Activity ${j+1}: ${esc(x.title)}${state.weekDone.has(weekKey(state.day,j))?', completed':''}" aria-pressed="${i===j}">${j+1}${state.weekDone.has(weekKey(state.day,j))?' ✓':''}</button>`).join('')}</div>
  <div class="task-eyebrow"><span>${esc(({explore:'UNDERSTAND',spot:'FIND THE PIECE',choice:'CHOOSE & EXPLAIN',build:'PUT IT TOGETHER',recall:'REMEMBER WITH HINTS'})[task.type])}</span><span>${i+1} of ${d.tasks.length}</span></div>
  <h3 class="task-title">${esc(task.title)}</h3><p class="task-description">${esc(task.prompt)}</p>
  <div class="task-body">${renderWeekTask(task)}</div>
  <div class="task-controls"><button class="btn secondary" data-action="week-prev" ${i===0?'disabled':''}>← Previous</button><div style="display:flex;gap:8px;flex-wrap:wrap">${task.type==='explore'?`<button class="btn" data-action="week-mark">${done?'Review complete ✓':'I understand this ✓'}</button>`:''}<button class="btn ${done?'':'secondary'}" data-action="week-next">${i===d.tasks.length-1?state.day===6?'Back to day 1 ↺':'Next day →':'Next activity →'}</button></div></div>
  ${done?'<div class="week-notice">✓ You have completed this activity before. You can repeat it any time to see what you remember.</div>':''}
  <div class="memory-summary">${weekly.filter((x,j)=>weekStatus(j)===x.tasks.length).length} of 7 days complete · Progress and recall ratings are saved in this browser. You can revisit old days whenever you want.</div>
  </section>`;
}
function weekPieceInfo(task: Extract<CourseActivity, { type: 'explore' }>){
  let tok=flat(examples[task.sid]);let ix=Math.min(state.weekSelected,tok.length-1),t=tok[ix];
  return `<div class="task-info"><strong>${esc(t.text)}</strong> — ${esc(t.gloss)}<br>${esc(t.why)}${['subject','object','topic','place'].includes(t.kind)?`<br><span class="muted">${esc(rule(t))}</span>`:''}</div>`;
}
function renderWeekTask(task: CourseActivity){
  if(task.type==='explore'){
    const s=examples[task.sid];
    return `<div class="support-row" role="group" aria-label="Sentence assistance">${[['guided','1 · Colour & label'],['colour','2 · Colour only'],['natural','3 · No hints']].map(([k,label])=>`<button class="support-btn ${state.support===k?'active':''}" data-action="support" data-value="${k}" aria-pressed="${state.support===k}">${label}</button>`).join('')}</div><div class="korean-panel">${makeSentence(s,state.support,{selected:state.weekSelected})}</div><p class="muted" style="text-align:center">${esc(s.translation)}</p>${weekPieceInfo(task)}<div class="task-info" style="background:#f8f8f5;border-color:#d4b66b"><strong>Why it works:</strong> ${esc(task.why)}</div>`;
  }
  if(task.type==='spot'){
    const s=examples[task.sid],f=state.weekFeedback;
    return `<div class="korean-panel">${makeSentence(s,'practice',{feedback:f,hinted:state.weekHint>0})}</div><div class="recall-actions"><button class="btn secondary small" data-action="week-hint">${state.weekHint?'Hide particle colours':'Show particle colours'}</button><span class="pill-tag">Tap one of the Korean pieces</span></div>${f?`<div class="task-result ${f.correct?'':'try'}" role="status"><strong>${f.correct?'Yes, you found it!':'Not quite — try another piece.'}</strong><div>${esc(f.correct?task.why:f.text)}</div></div>`:''}`;
  }
  if(task.type==='choice'){
    const f=state.weekFeedback;
    return `<div class="option-list" role="group" aria-label="Choose an answer">${task.options.map((o,j)=>`<button class="option-btn ${f&&f.chosen===j?f.correct?'picked-right':'picked-wrong':''}" data-action="week-choice" data-choice="${j}" ${f&&f.correct?'disabled':''}>${esc(o)}</button>`).join('')}</div><div class="recall-actions"><button class="btn secondary small" data-action="week-hint">${state.weekHint?'Hide hint':'Give me a hint'}</button></div>${state.weekHint?`<div class="task-info">${esc(task.hint)}</div>`:''}${f?`<div class="task-result ${f.correct?'':'try'}" role="status">${f.correct?`<strong>Yes! Here's why:</strong><div>${esc(task.why)}</div>`:`<strong>Not quite.</strong> ${esc(task.hint)}`}</div>`:''}`;
  }
  if(task.type==='build'){
    const f=state.weekFeedback;
    const picked=state.weekBuild;
    return `<div class="eyebrow">Your sentence</div><div class="build-target" aria-label="Selected chunks">${picked.length?picked.map((id,j)=>`<button class="tile" data-action="week-undo" data-index="${j}" ${f&&f.correct?'disabled':''} title="Remove this chunk">${esc(task.tiles[id])}</button>`).join(''):'<span class="build-placeholder">Tap the chunks below to build the sentence...</span>'}</div><div class="eyebrow">Available chunks</div><div class="tile-grid" lang="ko">${task.tiles.map((t,j)=>`<button class="tile ${picked.includes(j)?'used':''}" data-action="week-build" data-index="${j}" ${picked.includes(j)||f&&f.correct?'disabled':''}>${esc(t)}</button>`).join('')}</div><div class="recall-actions"><button class="btn secondary small" data-action="week-reset-build">Start again</button><span class="pill-tag">${esc(task.translation)}</span></div>${f?`<div class="task-result ${f.correct?'':'try'}" role="status">${f.correct?`<strong>You built it!</strong><div>${esc(task.why)}</div>`:`<strong>Not quite.</strong> Try putting the action at the end, then use “Start again” to rebuild it.`}</div>`:''}`;
  }
  if(task.type==='recall'){
    const rating=state.weekReviews[weekKey(state.day,(state.taskIndex[state.day]||0))];
    return `<div class="recall-box"><div class="eyebrow">What comes back without looking?</div><div class="recall-term" lang="ko">${esc(task.term)}</div>${state.weekHint===0?'<p class="muted" style="font-size:13px;margin:8px 0 0">Try to recall its meaning for a moment. It is okay if nothing comes yet.</p>':''}${state.weekHint===1?`<div class="recall-hint">Small clue: ${esc(task.hints[0])}</div>`:''}${state.weekHint===2?`<div class="recall-hint">Another clue: ${esc(task.hints[1])}</div>`:''}${state.weekHint>=3?`<div class="recall-hint"><strong>Answer: ${esc(task.answer)}</strong><div class="muted" style="margin-top:6px">${esc(task.why)}</div></div>`:''}</div>
    <div class="recall-actions">${state.weekHint<2?`<button class="btn secondary" data-action="week-hint">${state.weekHint===0?'A tiny hint, please':'Another hint'}</button>`:''}${state.weekHint<3?'<button class="btn secondary" data-action="week-reveal">Show answer</button>':''}</div>
    ${state.weekHint===3?`<p class="muted" style="margin-top:16px;font-size:13px">How did the answer come back? Choose the closest one — there are no penalties.</p><div class="rating-grid"><button class="btn secondary" data-action="week-rate" data-rating="easy">I knew it</button><button class="btn secondary" data-action="week-rate" data-rating="hint">A hint helped</button><button class="btn secondary" data-action="week-rate" data-rating="again">Didn't remember</button></div>`:''}
    ${rating?`<div class="week-notice">Last time: ${esc(({easy:'I knew it',hint:'A hint helped',again:'Didn’t remember'})[rating.rating])}. You can try again — the app keeps your latest rating.</div>`:''}`;
  }
  return '';
}
function render(){
  $tabs.innerHTML=[['week','▦ My week'],['lessons','Lessons'],['explore','◈ Explore'],['practice','✓ Practise'],['guide','? The why']].map(([k,t])=>`<button class="tab ${state.tab===k?'active':''}" data-action="nav" data-tab="${k}" aria-current="${state.tab===k?'page':'false'}">${t}</button>`).join('');
  const views = {
    week: renderWeek,
    lessons: renderLessons,
    explore: renderExplore,
    practice: renderPractice,
    guide: renderGuide,
  };
  $app.innerHTML = views[state.tab]();
  persist();
}
document.addEventListener('click',ev=>{
  if(!(ev.target instanceof Element))return;
  const btn=ev.target.closest<HTMLButtonElement>('button[data-action]');if(!btn)return;
  const act=btn.dataset.action;

  if(act==='week-day'){
    state.day=Math.max(0,Math.min(weekly.length-1,Number(btn.dataset.day)));
    if(!Number.isInteger(state.taskIndex[state.day]))state.taskIndex[state.day]=0;
    clearWeekTransient();render();return;
  }
  if(act==='week-step'||act==='week-prev'||act==='week-next'){
    const {d,i}=weekTask();
    if(act==='week-step')state.taskIndex[state.day]=Number(btn.dataset.step);
    else if(act==='week-prev')state.taskIndex[state.day]=Math.max(0,i-1);
    else if(i===d.tasks.length-1){state.day=(state.day+1)%weekly.length;state.taskIndex[state.day]=0;}
    else state.taskIndex[state.day]=i+1;
    clearWeekTransient();render();return;
  }
  if(act==='week-mark'){
    const {i}=weekTask();state.weekDone.add(weekKey(state.day,i));render();return;
  }
  if(act==='week-hint'){
    const {task}=weekTask();
    if(task.type==='recall')state.weekHint=Math.min(2,state.weekHint+1);
    else state.weekHint=state.weekHint?0:1;
    render();return;
  }
  if(act==='week-reveal'){state.weekHint=3;render();return;}
  if(act==='week-rate'){
    const {i,task}=weekTask(),rating=btn.dataset.rating;if(task.type!=='recall'||!isRating(rating))return;
    state.weekReviews[weekKey(state.day,i)]={rating,at:new Date().toISOString()};
    state.weekDone.add(weekKey(state.day,i));render();return;
  }
  if(act==='week-choice'){
    const {i,task}=weekTask();if(task.type!=='choice'||state.weekFeedback?.correct)return;
    const chosen=Number(btn.dataset.choice),correct=chosen===task.answer;
    state.weekFeedback={chosen,correct};
    if(correct)state.weekDone.add(weekKey(state.day,i));render();return;
  }
  if(act==='week-build'||act==='week-undo'||act==='week-reset-build'){
    const {i,task}=weekTask();if(task.type!=='build')return;
    if(act==='week-reset-build'){state.weekBuild=[];state.weekFeedback=null;}
    else if(act==='week-undo'){state.weekBuild.splice(Number(btn.dataset.index),1);state.weekFeedback=null;}
    else if(!state.weekBuild.includes(Number(btn.dataset.index))&&!state.weekFeedback?.correct){state.weekBuild.push(Number(btn.dataset.index));}
    if(state.weekBuild.length===task.tiles.length){
      const got=state.weekBuild.map(id=>task.tiles[id]);
      const correct=got.every((x,j)=>x===task.expected[j]);
      state.weekFeedback={correct};if(correct)state.weekDone.add(weekKey(state.day,i));
    }
    render();return;
  }
  if(act==='nav'&&isTab(btn.dataset.tab)){state.tab=btn.dataset.tab;state.feedback=null;state.showQuizHints=false;}
  else if(act==='lesson'&&btn.dataset.id){
    const { id, tab } = btn.dataset;
    if (tab === 'explore' || tab === 'practice') state.tab = tab;
    state.lesson=id;
    state.selected=null;
    state.feedback=null;
    state.showQuizHints=false;
  }
  else if(act==='support'&&isSupport(btn.dataset.value)){state.support=btn.dataset.value;}
  else if(act==='meaning'||act==='quiz-meaning'){state.showTranslation=!state.showTranslation;}
  else if(act==='sentence-next'||act==='sentence-prev'){
    const l=currentLesson(),n=l.examples.length;
    state.sentenceIndex[l.id]=((state.sentenceIndex[l.id]||0)+(act==='sentence-next'?1:-1)+n)%n;state.selected=null;
  }
  else if(act==='piece'){
    let ix=Number(btn.dataset.index);
    if(state.tab==='week'){
      const {task,i:taskIdx}=weekTask();
      if(task.type==='explore'){state.weekSelected=ix;}
      else if(task.type==='spot'&&!state.weekFeedback?.correct){
        const t=flat(examples[task.sid])[ix];
        if(!t)return;
        const correct=t.text===task.answer;
        state.weekFeedback={correct,tokenIdx:ix,text:`You tapped ${t.text} (${t.gloss}). Look for the piece that answers the question.`};
        if(correct)state.weekDone.add(weekKey(state.day,taskIdx));
      }
    }
    else if(state.tab==='explore')state.selected=ix;
    else if(state.tab==='practice'){
      const {q,ix:qIx}=currentQuiz(),t=flat(examples[q.sid])[ix];
      if(state.feedback&&state.feedback.correct)return;
      const correct=t.text===q.answer;
      state.feedback={correct,tokenIdx:ix,hint:correct?'':`You tapped ${t.text}, which means “${t.gloss}”. Try the question once more. ${q.hint?'You can ask for a hint.':'You can show the colours if that helps.'}`};
      if(correct)state.completed.add(qKey(state.lesson,qIx));
    }
  }
  else if(act==='quiz-hint')state.showQuizHints=!state.showQuizHints;
  else if(act==='quiz-next'||act==='quiz-skip'){
    const bank=currentLesson().questions;state.quizIndex[state.lesson]=((state.quizIndex[state.lesson]||0)+1)%bank.length;
    state.feedback=null;state.showQuizHints=false;
  }
  else if(act==='reset'){
    if(!window.confirm('Clear the saved progress for the regular practice lessons? (The seven-day course is kept.)'))return;
    state.completed.clear();state.quizIndex={};state.feedback=null;
  }
  else return;
  render();
  if (act === 'nav' && state.tab === 'lessons') {
    document.getElementById('lessons-heading')?.focus();
  } else if (act === 'lesson' && (btn.dataset.tab === 'explore' || btn.dataset.tab === 'practice')) {
    const heading = $app.querySelector('h2');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus();
  }
});
render();

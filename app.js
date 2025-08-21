// Minimal Teams tab demo (no backend). Uses mock data & simple marking.
function mockGenerate({subject, level, topics}){
const topicText = topics?.length ? `(${topics.join(', ')})` : '(whole course)';
const base = [
{ id: 'Q1', text: `Explain a key concept in ${subject} ${level} ${topicText}.`, marks: 2, type:'short' },
{ id: 'Q2', text: `Apply your knowledge to solve a problem in ${subject} ${level} ${topicText}.`, marks: 4, type:'long' },
{ id: 'Q3', text: `Evaluate or compare two approaches relevant to ${subject} ${level} ${topicText}.`, marks: 6, type:'essay' },
];
return base;
}


function renderPaper(title, questions){
ui.paperTitle.textContent = title;
ui.questions.innerHTML = '';
state.answers = {};
questions.forEach(q => {
const el = document.createElement('div');
el.className = 'q';
el.innerHTML = `<h4>${q.id}: ${q.text} <span class="badge">${q.marks} marks</span></h4>`+
`<textarea placeholder="Type your answer..." data-qid="${q.id}"></textarea>`;
ui.questions.appendChild(el);
});
ui.paperPanel.style.display = 'block';
ui.resultsPanel.style.display = 'none';
}


function simpleMarking(questions, answers){
let total = 0, max = 0;
const details = [];
const notes = [];
for (const q of questions){
max += q.marks;
const ans = (answers[q.id]||'').trim();
let score = 0;
if (ans.length > 0){ score = Math.min(q.marks, Math.ceil(q.marks*0.6)); }
if (ans.length > 80){ score = Math.min(q.marks, Math.ceil(q.marks*0.85)); }
if (/because|therefore|however|for example/i.test(ans)){
score = Math.min(q.marks, q.marks); // reward structure
}
total += score;
details.push(`<div class="q"><strong>${q.id}</strong>: ${score}/${q.marks}<br/><span class="muted">Tip:</span> Include definitions, examples, and reasoning words (e.g., 'because', 'however').</div>`);
if (score < q.marks) notes.push(`Review key ideas for: ${q.text.slice(0,60)}...`);
}
return { total, max, details: details.join(''), notes };
}


ui.generate.addEventListener('click', () => {
const subject = ui.subject.value;
const level = ui.level.value;
const topics = ui.wholeCourse.checked ? [] : ui.topics.value.split(',').map(s=>s.trim()).filter(Boolean);
const questions = mockGenerate({subject, level, topics});
state.questions = questions;
renderPaper(`${subject} • ${level} — Practice Set`, questions);
});


ui.mark.addEventListener('click', () => {
const textareas = ui.questions.querySelectorAll('textarea');
const answers = {};
textareas.forEach(t => { answers[t.dataset.qid] = t.value; });
const { total, max, details, notes } = simpleMarking(state.questions, answers);
ui.score.textContent = `Score: ${total} / ${max}`;
ui.details.innerHTML = details;
ui.notes.innerHTML = notes.map(n=>`<li>${n}</li>`).join('');
ui.resultsPanel.style.display = 'block';
window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
});


ui.reset.addEventListener('click', () => {
ui.paperPanel.style.display = 'none';
ui.resultsPanel.style.display = 'none';
ui.topics.value = '';
ui.wholeCourse.checked = true;
ui.topicsRow.style.display = 'none';
});
})();
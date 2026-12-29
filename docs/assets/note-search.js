const search = document.querySelector('.note-search');
const query = search.querySelector('input');
const statusLine = search.querySelector('[role="status"]');
const normalize = value => value.toLowerCase().normalize('NFKD')
  .replace(/(\d)\s*x\s*(?=\d)/g, '$1 ')
  .replace(/[^a-z0-9]+/g, ' ').trim();
const notes = [...document.querySelectorAll('.writeup-index > li')].map(item => {
  const text = normalize(item.innerText + ' ' + item.querySelector('a').href);
  return { item, text, words: new Set(text.split(' ')) };
});

function filterNotes() {
  const terms = normalize(query.value).split(' ');
  let count = 0;
  for (const { item, text, words } of notes) {
    // Match dimensions like 7 × 18 without picking up unrelated numbers like 218.
    item.hidden = !terms.every(term => /^\d+$/.test(term) ? words.has(term) : text.includes(term));
    if (!item.hidden) count++;
  }
  statusLine.textContent = count ? count + ' of ' + notes.length + ' notes' : 'No matches. Try another word.';
}

search.hidden = false;
query.addEventListener('input', filterNotes);
window.addEventListener('pageshow', filterNotes);
filterNotes();

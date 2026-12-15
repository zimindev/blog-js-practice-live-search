const articles = [
  { title: 'CSS Grid cheat sheet', topic: 'CSS' },
  { title: 'Flexbox or Grid: what to choose', topic: 'CSS' },
  { title: 'Accessible tables', topic: 'HTML' },
  { title: 'Form validation', topic: 'HTML' },
  { title: 'Array methods', topic: 'JavaScript' },
  { title: 'Form data and fetch', topic: 'JavaScript' },
];

const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

function find(query, topic) {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return articles.filter((article) => {
    const text = normalize(article.title + ' ' + article.topic);
    return (!topic || article.topic === topic) && words.every((word) => text.includes(word));
  });
}

function highlight(text, query) {
  const words = query.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [text];

  // RegExp characters such as + or ( must be escaped
  const safe = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp('(' + safe.join('|') + ')', 'gi'));

  return parts.map((part, i) => {
    if (i % 2 === 0) return part; // ordinary text
    const mark = document.createElement('mark');
    mark.textContent = part;
    return mark;
  });
}

const query = document.querySelector('#query');
const topic = document.querySelector('#topic');

function render() {
  const found = find(query.value, topic.value);

  document.querySelector('#count').textContent = found.length
    ? 'Found: ' + found.length
    : 'Nothing found. Try another word.';

  document.querySelector('#results').replaceChildren(...found.map((article) => {
    const item = document.createElement('li');
    const badge = document.createElement('small');
    badge.textContent = article.topic;
    const title = document.createElement('span');
    title.append(...highlight(article.title, query.value));
    item.append(title, badge);
    return item;
  }));
}

let timer;
query.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(render, 150);
});
topic.addEventListener('change', render);
render();

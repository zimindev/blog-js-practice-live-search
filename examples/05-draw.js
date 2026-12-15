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

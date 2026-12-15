# JavaScript Practice: Live Search with Highlighting 🔍

![JavaScript Practice: Live Search with Highlighting](cover.png)

> Filter a list while typing: debounce, several words, category filter, safe highlighting of matches and an empty state.

📖 Read on the blog: [blog.zimin.dev/javascript-practice-live-search-filter-highlight](https://blog.zimin.dev/javascript-practice-live-search-filter-highlight/)

▶️ Live demo: [zimindev.github.io/blog-js-practice-live-search](https://zimindev.github.io/blog-js-practice-live-search/)

Hi, friends! Search that answers while you are typing is pleasant both in a shop and in a FAQ. If there are up to a few hundred items, a server is not even needed.

## HTML

```html
<search class="finder">
  <label>Search
    <input type="search" id="query" placeholder="For example: css grid" autocomplete="off">
  </label>
  <label>Topic
    <select id="topic">
      <option value="">All</option>
      <option>HTML</option>
      <option>CSS</option>
      <option>JavaScript</option>
    </select>
  </label>
</search>

<p id="count" role="status"></p>
<ul id="results"></ul>
```

`<search>` is a fairly new semantic tag for a search block. `role="status"` makes a screen reader say how many items have been found.

## The data

```javascript
const articles = [
  { title: 'CSS Grid cheat sheet', topic: 'CSS' },
  { title: 'Flexbox or Grid: what to choose', topic: 'CSS' },
  { title: 'Accessible tables', topic: 'HTML' },
  { title: 'Form validation', topic: 'HTML' },
  { title: 'Array methods', topic: 'JavaScript' },
  { title: 'Form data and fetch', topic: 'JavaScript' },
];
```

## Find

We split the query into words: "grid css" and "css grid" must give the same result.

```javascript
const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

function find(query, topic) {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return articles.filter((article) => {
    const text = normalize(article.title + ' ' + article.topic);
    return (!topic || article.topic === topic) && words.every((word) => text.includes(word));
  });
}
```

`normalize` removes accents, so "cafe" will find "café". For Ukrainian texts use only `toLowerCase()`, because otherwise "й" turns into "и".

## Highlight safely

Many examples insert `<mark>` through `innerHTML`. If there is HTML in the title or in the query, it is a hole. We build the nodes ourselves:

```javascript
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
```

When `split` has a group in parentheses, the found pieces stay in the array, at odd positions.

## Draw

```javascript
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
```

The delay of 150 ms is hardly noticeable, but we do not redraw the list on every letter.

## CSS

```css
.finder { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; }
.finder label { display: grid; gap: 6px; }
.finder :is(input, select) { width: 100%; }

#results { display: grid; gap: 8px; padding: 0; list-style: none; }

#results li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: #161b22;
  border-radius: 10px;
}

#results small { color: #8b949e; }
mark { color: #0d1117; background: #ffcf5c; border-radius: 4px; }
```

## Make it better

- Save the query in the address, `?q=grid`, so that the result can be shared.
- For thousands of items search on the server and cancel the previous request with `AbortController`.

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-html.html](examples/01-html.html)
- [02-the-data.js](examples/02-the-data.js)
- [03-find.js](examples/03-find.js)
- [04-highlight-safely.js](examples/04-highlight-safely.js)
- [05-draw.js](examples/05-draw.js)
- [06-css.css](examples/06-css.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)

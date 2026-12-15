const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

function find(query, topic) {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return articles.filter((article) => {
    const text = normalize(article.title + ' ' + article.topic);
    return (!topic || article.topic === topic) && words.every((word) => text.includes(word));
  });
}

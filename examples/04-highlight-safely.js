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

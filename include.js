document.addEventListener('DOMContentLoaded', () => {
  const includes = document.querySelectorAll('[data-include]');
  includes.forEach(async (el) => {
    const name = el.getAttribute('data-include');
    if (!name) return;
    const url = `partials/${name}.html`;
    try {
      const res = await fetch(url, {cache: 'no-cache'});
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const html = await res.text();
      el.innerHTML = html;
    } catch (err) {
      // keep the element empty and log error
      console.error('Include failed:', url, err);
    }
  });
});

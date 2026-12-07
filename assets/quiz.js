(function () {
  const list = document.getElementById("quiz-list");
  const quizzes = window.QUIZZES || [];

  if (!quizzes.length) {
    list.innerHTML = '<p class="lead">No quizzes yet. Check back soon.</p>';
    return;
  }

  // Turn a normal Google Slides link into its embeddable form.
  function embedUrl(url) {
    let m = url.match(/\/presentation\/d\/e\/([^/?#]+)/); // published link
    if (m) return `https://docs.google.com/presentation/d/e/${m[1]}/embed?start=false&loop=false`;
    m = url.match(/\/presentation\/d\/([^/?#]+)/);
    if (m) return `https://docs.google.com/presentation/d/${m[1]}/embed?start=false&loop=false`;
    return null;
  }

  quizzes.forEach((qz) => {
    const card = document.createElement("article");
    card.className = "card quiz-card";
    card.innerHTML = `
      <div class="quiz-top">
        <div>
          <h3></h3>
          <p></p>
          <div class="tags"></div>
        </div>
        <div class="quiz-date"></div>
      </div>
      <div class="quiz-actions">
        <a class="btn primary" target="_blank" rel="noopener">Open slides ↗</a>
        <button class="btn" type="button">Preview</button>
      </div>`;
    card.querySelector("h3").textContent = qz.title;
    card.querySelector("p").textContent = qz.description || "";
    card.querySelector(".quiz-date").textContent = qz.date || "";
    const tags = card.querySelector(".tags");
    (qz.tags || []).forEach((t) => {
      const s = document.createElement("span");
      s.className = "tag"; s.textContent = t; tags.appendChild(s);
    });
    card.querySelector("a").href = qz.url;

    const btn = card.querySelector("button");
    const src = embedUrl(qz.url);
    if (!src) btn.remove();
    let frame = null;
    btn.addEventListener("click", () => {
      if (frame) {
        frame.remove(); frame = null; btn.textContent = "Preview"; return;
      }
      frame = document.createElement("div");
      frame.className = "embed";
      frame.innerHTML = `<iframe allowfullscreen loading="lazy" title=""></iframe>`;
      frame.firstChild.src = src;
      frame.firstChild.title = qz.title;
      card.appendChild(frame);
      btn.textContent = "Hide preview";
    });

    list.appendChild(card);
  });
})();

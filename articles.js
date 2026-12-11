const articleContainer = document.getElementById("article-container");
const writingSection = document.getElementById("writing");

async function loadArticles() {
  if (!articleContainer) return;

  try {
    const response = await fetch("https://dev.to/api/articles?username=josexs&per_page=3");
    if (!response.ok) throw new Error("Unable to load articles");

    const articles = await response.json();
    if (!Array.isArray(articles) || articles.length === 0) {
      writingSection?.classList.add("is-empty");
      articleContainer.innerHTML = '<p class="empty-note">No articles to show right now. Find me on <a href="https://dev.to/josexs" target="_blank" rel="noopener noreferrer">DEV Community ↗</a>.</p>';
      return;
    }

    articleContainer.innerHTML = articles.slice(0, 3).map((article) => {
      const date = article.published_at
        ? new Date(article.published_at).toLocaleDateString("en", { year: "numeric", month: "short" }).toUpperCase()
        : "ARTICLE";
      const title = escapeHtml(article.title || "Untitled");
      const description = escapeHtml(article.description || "");
      return `
        <a class="article-card" href="${article.url}" target="_blank" rel="noopener noreferrer">
          <span class="article-date">${date} · ${Number(article.reading_time_minutes) || 1} MIN READ</span>
          <h3>${title}</h3>
          <p>${description}</p>
          <span class="article-read">Read article <span>↗</span></span>
        </a>
      `;
    }).join("");
  } catch {
    writingSection?.classList.add("is-empty");
    articleContainer.innerHTML = '<p class="empty-note">Articles are temporarily unavailable. You can still browse them on <a href="https://dev.to/josexs" target="_blank" rel="noopener noreferrer">DEV Community ↗</a>.</p>';
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

loadArticles();


document.addEventListener("DOMContentLoaded", function () {
  const nav = document.getElementById("site-nav");
  const openButton = document.getElementById("search-open");
  const searchBox = document.getElementById("inline-search");
  const closeButton = document.getElementById("search-close");
  const input = document.getElementById("inline-search-input");

  if (!nav || !openButton || !searchBox || !closeButton || !input) return;

  let searchData = [];

  // Load search index
  fetch("/search.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Could not load search index");
      }
      return response.json();
    })
    .then(data => {
      searchData = data;
    })
    .catch(error => {
      console.error("Search index error:", error);
    });

  // Open search
  openButton.addEventListener("click", function () {
    nav.style.display = "none";
    searchBox.style.display = "flex";
    input.focus();
  });

  // Close search
  closeButton.addEventListener("click", closeSearch);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSearch();
    }
  });

  function closeSearch() {
    searchBox.style.display = "none";
    nav.style.display = "";
    input.value = "";
    removeResults();
  }

  // Search while typing
  input.addEventListener("input", function () {
    const query = input.value.trim();

    removeResults();

    if (query.length < 2 || searchData.length === 0) return;

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

    const results = searchData.filter(item => {
      const title = (item.title || "").toLowerCase();
      const content = (item.content || "").toLowerCase();

      return terms.every(term =>
        title.includes(term) || content.includes(term)
      );
    }).slice(0, 8);

    showResults(results, terms);
  });

  // Display results
  function showResults(results, terms) {
    const container = document.createElement("div");
    container.id = "search-results";
    container.className = "search-results";

    if (results.length === 0) {
      const message = document.createElement("div");
      message.className = "search-no-results";
      message.textContent = "No results found.";
      container.appendChild(message);
    } else {
      results.forEach(item => {
        const link = document.createElement("a");
        link.className = "search-result-item";

        // Find the matching term in page content
        const pageContent = item.content || "";
        const matchedTerm = terms.find(term =>
          pageContent.toLowerCase().includes(term)
        );

        // Open page with search term in URL
        if (matchedTerm) {
          link.href = item.url + "#search=" +
            encodeURIComponent(matchedTerm);
        } else {
          link.href = item.url;
        }

        // Page title
        const title = document.createElement("div");
        title.className = "search-result-title";
        highlightText(title, item.title || "Untitled", terms);
        link.appendChild(title);

        // Matching content snippet
        const description = document.createElement("div");
        description.className = "search-result-description";

        const snippet = getSnippet(pageContent, terms);
        highlightText(description, snippet, terms);

        link.appendChild(description);
        container.appendChild(link);
      });
    }

    searchBox.insertAdjacentElement("afterend", container);
  }

  // Highlight matching words safely
  function highlightText(element, text, terms) {
    const regex = new RegExp(
      "(" + terms.map(escapeRegex).join("|") + ")",
      "gi"
    );

    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      element.appendChild(
        document.createTextNode(text.slice(lastIndex, match.index))
      );

      const mark = document.createElement("mark");
      mark.textContent = match[0];
      element.appendChild(mark);

      lastIndex = regex.lastIndex;
    }

    element.appendChild(
      document.createTextNode(text.slice(lastIndex))
    );
  }

  // Get text around the matching word
  function getSnippet(content, terms) {
    const lowerContent = content.toLowerCase();
    let index = -1;

    for (const term of terms) {
      index = lowerContent.indexOf(term);
      if (index !== -1) break;
    }

    if (index === -1) {
      return content.slice(0, 140) +
        (content.length > 140 ? "..." : "");
    }

    const start = Math.max(0, index - 60);
    const end = Math.min(content.length, index + 120);

    return (start > 0 ? "..." : "") +
      content.slice(start, end) +
      (end < content.length ? "..." : "");
  }

  // Escape special regex characters
  function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Remove previous results
  function removeResults() {
    const oldResults = document.getElementById("search-results");

    if (oldResults) {
      oldResults.remove();
    }
  }
});

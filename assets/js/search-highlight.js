
document.addEventListener("DOMContentLoaded", function () {

  // Read search term from the URL
  const hash = window.location.hash;

  if (!hash.startsWith("#search=")) return;

  const term = decodeURIComponent(
    hash.substring("#search=".length)
  ).trim();

  if (!term) return;

  // Main page content
  const content =
    document.querySelector(".page__content") ||
    document.querySelector("main") ||
    document.body;

  // Find text nodes inside the page
  const walker = document.createTreeWalker(
    content,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function (node) {
        const parent = node.parentElement;

        if (!parent) return NodeFilter.FILTER_REJECT;

        if (
          parent.closest(
            "script, style, noscript, textarea, input, button, mark"
          )
        ) {
          return NodeFilter.FILTER_REJECT;
        }

        return node.nodeValue.toLowerCase().includes(term.toLowerCase())
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    }
  );

  const textNode = walker.nextNode();

  if (!textNode) {
    console.warn("Search term not found:", term);
    return;
  }

  // Find the exact matching position
  const text = textNode.nodeValue;
  const index = text.toLowerCase().indexOf(term.toLowerCase());

  // Split text around the matching term
  const before = text.slice(0, index);
  const matched = text.slice(index + term.length);
  const highlightedText = text.slice(index, index + term.length);

  const fragment = document.createDocumentFragment();

  if (before) {
    fragment.appendChild(document.createTextNode(before));
  }

  const mark = document.createElement("mark");
  mark.className = "search-page-highlight";
  mark.textContent = highlightedText;

  fragment.appendChild(mark);

  if (matched) {
    fragment.appendChild(document.createTextNode(matched));
  }

  textNode.parentNode.replaceChild(fragment, textNode);

  // Scroll to the highlighted word
  setTimeout(function () {
    mark.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 200);

});

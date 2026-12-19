// Fills the "Latest posts" section on the home page with the newest blog posts.
//
// The site is built by Zensical, which doesn't run MkDocs hooks, so this reads
// the blog's front page (already built, newest post first) and copies the title,
// date and first paragraph of each post. It updates on its own every time a post
// is published. If anything goes wrong, the plain link to the blog stays as is.
//
// Usage in a page: <div id="latest-posts" data-count="2" markdown> ...a link to the blog... </div>
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("latest-posts");
  if (!box) return;
  var blogLink = box.querySelector("a[href]");
  if (!blogLink) return;
  var blogUrl = blogLink.href;
  var count = parseInt(box.dataset.count, 10) || 2;

  function shorten(text, max) {
    text = text.replace(/\s+/g, " ").trim();
    if (text.length <= max) return text;
    var cut = text.slice(0, max);
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s.,:;!?-]+$/, "") + "…";
  }

  fetch(blogUrl)
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var posts = Array.prototype.slice.call(doc.querySelectorAll("article.md-post"), 0, count);
      if (!posts.length) return;

      var list = document.createElement("ul");
      posts.forEach(function (post) {
        var titleLink = post.querySelector(".md-post__content h2 a, .md-post__content h1 a");
        if (!titleLink) return;
        var time = post.querySelector("time");
        var summary = "";
        // The summary is the first paragraph, or the first bullet list joined
        // into one line ("Underlying: ... · Status: ...") when a post opens with a list.
        post.querySelectorAll(".md-post__content > p, .md-post__content > ul, .md-post__content > ol").forEach(function (el) {
          if (summary) return;
          var t = el.tagName === "P"
            ? el.textContent.trim()
            : Array.prototype.map.call(el.children, function (li) { return li.textContent.trim(); }).join(" · ");
          if (t && t !== "((more))") summary = t;
        });

        var li = document.createElement("li");
        var title = document.createElement("p");
        var strong = document.createElement("strong");
        var a = document.createElement("a");
        a.href = new URL(titleLink.getAttribute("href"), blogUrl).href;
        a.textContent = titleLink.textContent.trim();
        strong.appendChild(a);
        title.appendChild(strong);
        li.appendChild(title);
        if (time) {
          var date = document.createElement("p");
          date.className = "latest-posts__date";
          date.textContent = time.textContent.trim();
          li.appendChild(date);
        }
        if (summary) {
          var text = document.createElement("p");
          text.textContent = shorten(summary, 220);
          li.appendChild(text);
        }
        var more = document.createElement("p");
        var readMore = document.createElement("a");
        readMore.href = a.href;
        readMore.textContent = "Continue reading →";
        more.appendChild(readMore);
        li.appendChild(more);
        list.appendChild(li);
      });
      if (!list.children.length) return;

      var grid = document.createElement("div");
      grid.className = "grid cards";
      grid.appendChild(list);
      var footer = document.createElement("p");
      var all = document.createElement("a");
      all.href = blogUrl;
      all.textContent = "More posts →";
      footer.appendChild(all);

      box.replaceChildren(grid, footer);
    })
    .catch(function () { /* keep the plain blog link */ });
});

// 아이들 미니게임 놀이터 - 게시판 (제목/내용 입력 + 목록, 상세 페이지 없음)

const STORAGE_KEY = "playground-posts";

const form = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const listEl = document.getElementById("post-list");
const emptyStateEl = document.getElementById("empty-state");

function loadPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function formatDate(timestamp) {
  const d = new Date(timestamp);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

function renderPosts() {
  const posts = loadPosts();
  listEl.innerHTML = "";

  emptyStateEl.style.display = posts.length === 0 ? "block" : "none";

  posts
    .slice()
    .reverse()
    .forEach((post) => {
      const li = document.createElement("li");
      li.className = "post";

      const titleEl = document.createElement("p");
      titleEl.className = "post-title";
      titleEl.textContent = post.title;

      const contentEl = document.createElement("p");
      contentEl.className = "post-content";
      contentEl.textContent = post.content;

      const dateEl = document.createElement("p");
      dateEl.className = "post-date";
      dateEl.textContent = formatDate(post.createdAt);

      li.appendChild(titleEl);
      li.appendChild(contentEl);
      li.appendChild(dateEl);
      listEl.appendChild(li);
    });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (!title || !content) return;

  const posts = loadPosts();
  posts.push({ title, content, createdAt: Date.now() });
  savePosts(posts);

  form.reset();
  renderPosts();
  titleInput.focus();
});

renderPosts();

function fetchPosts(callback) {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(callback)
    .catch(err => console.error("Ошибка при получении постов:", err));
}

function sortPostsByTitleLength(posts) {
  const sorted = posts.sort((a, b) => b.title.length - a.title.length);
  console.log("Посты по длине title:", sorted);
}

fetchPosts(sortPostsByTitleLength);

function fetchComments(callback) {
  fetch("https://jsonplaceholder.typicode.com/comments")
    .then(res => res.json())
    .then(callback)
    .catch(err => console.error("Ошибка при получении комментариев:", err));
}

function sortCommentsByEmail(comments) {
  const sorted = comments.sort((a, b) => a.email.localeCompare(b.email));
  console.log("Комментарии по email:", sorted);
}

fetchComments(sortCommentsByEmail);

function getFilteredUsers() {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    })
    .then(users =>
      users.map(({ id, name, username, email, phone }) => ({
        id, name, username, email, phone
      }))
    );
}

getFilteredUsers()
  .then(users => console.log("Отфильтрованные пользователи:", users))
  .catch(err => console.error("Ошибка:", err));

function getIncompleteTodos() {
  return fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    })
    .then(todos => todos.filter(todo => !todo.completed));
}

getIncompleteTodos()
  .then(todos => {
    console.log("Невыполненные задачи:", todos);
    console.log(`Найдено ${todos.length} невыполненных задач`);
  })
  .catch(err => console.error("Ошибка:", err));

async function getSortedPostsAsync() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const posts = await res.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
  } catch (err) {
    throw new Error(`Ошибка при получении постов: ${err.message}`);
  }
}

async function showSortedPosts() {
  try {
    const sorted = await getSortedPostsAsync();
    console.log("Посты (async) по длине title:", sorted);
  } catch (err) {
    console.error("Ошибка:", err);
  }
}

showSortedPosts();

async function getSortedCommentsAsync() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments");
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const comments = await res.json();
    return comments.sort((a, b) => a.email.localeCompare(b.email));
  } catch (err) {
    throw new Error(`Ошибка при получении комментариев: ${err.message}`);
  }
}

async function showSortedComments() {
  try {
    const sorted = await getSortedCommentsAsync();
    console.log("Комментарии (async) по email:", sorted);
  } catch (err) {
    console.error("Ошибка:", err);
  }
}

showSortedComments();

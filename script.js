const input = document.getElementById('postText');
const counter = document.getElementById('counter');
const posts = document.getElementById('posts');

input.addEventListener('input', () => {
  counter.textContent = `${input.value.length} / 280`;
});

document.getElementById('publish').addEventListener('click', () => {
  const message = input.value.trim();
  if (!message) return;
  const article = document.createElement('article');
  article.className = 'post';
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = 'Y';
  const body = document.createElement('div');
  body.className = 'post-body';
  const meta = document.createElement('div');
  meta.className = 'post-meta';
  meta.innerHTML = '<b>Your Name</b> <span>@yourusername · just now</span>';
  const paragraph = document.createElement('p');
  paragraph.textContent = message;
  const actions = document.createElement('div');
  actions.className = 'actions';
  actions.innerHTML = '<button class="like">♡ <span>0</span></button><button>↻ <span>0</span></button><button>▢ <span>0</span></button><button>↗</button>';
  body.append(meta, paragraph, actions);
  article.append(avatar, body);
  posts.prepend(article);
  input.value = '';
  counter.textContent = '0 / 280';
});

posts.addEventListener('click', event => {
  const button = event.target.closest('.like');
  if (!button) return;
  const count = button.querySelector('span');
  const liked = button.classList.toggle('liked');
  button.firstChild.textContent = liked ? '♥ ' : '♡ ';
  count.textContent = Number(count.textContent) + (liked ? 1 : -1);
});

const socket = io();
const chat = document.getElementById('chat');
const nameInput = document.getElementById('name');
const messageInput = document.getElementById('message');

messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const name = nameInput.value.trim() || 'Anonymous';
    const msg = messageInput.value.trim();
    if (msg) {
      socket.emit('chat message', { name, msg });
      messageInput.value = '';
    }
  }
});

socket.on('chat message', ({ name, msg }) => {
  const msgEl = document.createElement('div');
  msgEl.textContent = `${name}: ${msg}`;
  chat.appendChild(msgEl);
  chat.scrollTop = chat.scrollHeight;
});

document.addEventListener('DOMContentLoaded', () => {
  const btnSnake = document.getElementById('btn-snake');
  const btnBack  = document.getElementById('btn-back');
  const menu     = document.getElementById('menu');
  const screen   = document.getElementById('game-screen');
  const canvas   = document.getElementById('gameCanvas');
  const scoreEl  = document.getElementById('score');

  btnSnake.addEventListener('click', () => {
    menu.classList.add('hidden');
    screen.classList.remove('hidden');
    // uruchom Snake (przekazujemy canvas i element wyniku)
    Snake.init(canvas, scoreEl);
    canvas.focus();
  });

  btnBack.addEventListener('click', () => {
    // zatrzymaj aktywną grę
    if(window.Snake) Snake.stop();
    screen.classList.add('hidden');
    menu.classList.remove('hidden');
  });
});


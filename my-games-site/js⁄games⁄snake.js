// Prosty Snake — expose init(canvas, scoreElement) i stop()
(function(){
  let canvas, ctx, cell = 20, cols, rows;
  let snake = [], dir = {x:1,y:0}, apple = null, interval = null, score = 0;
  function placeApple(){
    do {
      apple = { x: Math.floor(Math.random()*cols), y: Math.floor(Math.random()*rows) };
    } while(snake.some(s => s.x===apple.x && s.y===apple.y));
  }
  function reset(){
    snake = [{x: Math.floor(cols/2), y: Math.floor(rows/2)}];
    dir = {x:1,y:0};
    score = 0;
    placeApple();
    if(interval) clearInterval(interval);
    interval = setInterval(tick, 100); // tempo gry
    window.addEventListener('keydown', onKey);
  }
  function onKey(e){
    const k = e.key;
    if((k === 'ArrowUp' || k==='w') && dir.y!==1) dir = {x:0,y:-1};
    if((k === 'ArrowDown' || k==='s') && dir.y!==-1) dir = {x:0,y:1};
    if((k === 'ArrowLeft' || k==='a') && dir.x!==1) dir = {x:-1,y:0};
    if((k === 'ArrowRight' || k==='d') && dir.x!==-1) dir = {x:1,y:0};
  }
  function tick(){
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    // wrap around planszy
    if(head.x < 0) head.x = cols-1;
    if(head.x >= cols) head.x = 0;
    if(head.y < 0) head.y = rows-1;
    if(head.y >= rows) head.y = 0;
    // kolizja z samym sobą -> reset gry
    if(snake.some(s => s.x===head.x && s.y===head.y)){
      reset();
      return;
    }
    snake.unshift(head);
    if(head.x === apple.x && head.y === apple.y){
      score++;
      placeApple();
    } else {
      snake.pop();
    }
    draw();
    // aktualizacja wyniku (jeśli element był przekazany)
    if(window.__snake_score_el) window.__snake_score_el.textContent = 'Wynik: ' + score;
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // tło
    // ciało węża
    ctx.fillStyle = '#16a34a';
    for(const s of snake) ctx.fillRect(s.x*cell, s.y*cell, cell-1, cell-1);
    // jabłko
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(apple.x*cell, apple.y*cell, cell-1, cell-1);
  }
  function init(c, scoreElement){
    stop();
    canvas = c;
    ctx = canvas.getContext('2d');
    cols = Math.floor(canvas.width / cell);
    rows = Math.floor(canvas.height / cell);
    window.__snake_score_el = scoreElement || null;
    reset();
    draw();
  }
  function stop(){
    if(interval) clearInterval(interval);
    interval = null;
    window.removeEventListener('keydown', onKey);
  }
  window.Snake = { init, stop };
})();


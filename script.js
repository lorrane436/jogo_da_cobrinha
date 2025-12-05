// 
// =======================================================
// 🐍 JAVASCRIPT: LÓGICA DO JOGO (Velocidade Ajustada)
// =======================================================
// 

document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById('grid');
    const scoreDisplay = document.getElementById('score');
    const startBtn = document.getElementById('start');

    const width = 10;
    const gridSize = width * width;
    let squares = [];

    let snake = [2, 1, 0];
    let direction = 1;
    let appleIndex = 0;
    let score = 0;
    
    // 🐢 MODIFICAÇÃO: Velocidade inicial mais lenta (3 movimentos/segundo)
    let speed = 3; 
    
    let lastTime = 0;
    let gameOver = false;

    // ===== CRIAR GRADE =====
    function createGrid() {
        grid.innerHTML = '';
        squares = [];
        for (let i = 0; i < gridSize; i++) {
            const cell = document.createElement('div');
            grid.appendChild(cell);
            squares.push(cell);
        }
    }
    createGrid();

    // ===== INICIAR JOGO =====
    function startGame() {
        snake.forEach(i => squares[i].classList.remove('snake'));
        if (appleIndex) squares[appleIndex].classList.remove('apple');
        snake = [5,4,3,2, 1, 0];
        direction = 1;
        score = 0;
        
        // 🐢 MODIFICAÇÃO: Resetar para a velocidade lenta
        speed = 3; 
        
        scoreDisplay.innerText = score;
        gameOver = false;
        generateApple();
        snake.forEach(i => squares[i].classList.add('snake'));
        lastTime = 0;
        requestAnimationFrame(main);
    }

    // ===== LOOP PRINCIPAL =====
    function main(timestamp) {
        if (gameOver) return;

        if (!lastTime) lastTime = timestamp;
        const delta = (timestamp - lastTime) / 1000;

        if (delta > 1 / speed) {
            moveSnake();
            lastTime = timestamp;
        }

        requestAnimationFrame(main);
    }

    // ===== MOVIMENTAÇÃO =====
    function moveSnake() {
        const head = snake[0];
        const newHead = head + direction;

        // COLISÕES
        if (
            newHead < 0 || newHead >= gridSize ||
            (direction === 1 && head % width === width - 1) ||
            (direction === -1 && head % width === 0) ||
            squares[newHead].classList.contains('snake')
        ) {
            alert(`Fim de jogo! Pontuação: ${score}`);
            gameOver = true;
            return;
        }

        // REMOVER CAUDA
        const tail = snake.pop();
        squares[tail].classList.remove('snake');

        // ADICIONAR CABEÇA
        snake.unshift(newHead);

        // COMER MAÇÃ
        if (squares[newHead].classList.contains('apple')) {
            squares[newHead].classList.remove('apple');
            
            // Crescer a cobra
            squares[tail].classList.add('snake');
            snake.push(tail);

            // Aumentar Placar
            score++;
            scoreDisplay.innerText = score;

            // 🐢 MODIFICAÇÃO: Aceleração mais suave (0.1) para prolongar o jogo
            speed = Math.min(speed + 0.50, 25); 
            
            generateApple();
        }

        squares[newHead].classList.add('snake');
    }

    // ===== GERAR MAÇÃ =====
    function generateApple() {
        let newApple;
        do {
            newApple = Math.floor(Math.random() * gridSize);
        } while (squares[newApple].classList.contains('snake'));
        appleIndex = newApple;
        squares[appleIndex].classList.add('apple');
    }

    // ===== CONTROLES =====
    function control(e) {
        switch(e.key) {
            case "ArrowRight": if(direction !== -1) direction = 1; break;
            case "ArrowLeft": if(direction !== 1) direction = -1; break;
            case "ArrowUp": if(direction !== width) direction = -width; break;
            case "ArrowDown": if(direction !== -width) direction = width; break;
        }
    }

    document.addEventListener('keydown', control);
    startBtn.addEventListener('click', startGame);

});
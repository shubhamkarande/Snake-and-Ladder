// Game state
let currentPlayer = 1;
let player1Position = 1;
let player2Position = 1;
let gameOver = false;

// Snake and ladder positions
const snakes = {
    16: 6,
    47: 26,
    49: 11,
    56: 53,
    62: 19,
    64: 60,
    87: 24,
    93: 73,
    95: 75,
    98: 78
};

const ladders = {
    1: 38,
    4: 14,
    9: 21,
    21: 42,
    28: 84,
    36: 44,
    51: 67,
    71: 91,
    80: 100
};

// Initialize the game
function initGame() {
    createBoard();
    updatePlayerPositions();
    updateUI();
}

// Create the game board
function createBoard() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    
    // Create squares from 100 to 1 (top to bottom, alternating direction)
    for (let row = 9; row >= 0; row--) {
        for (let col = 0; col < 10; col++) {
            const square = document.createElement('div');
            square.className = 'square';
            
            // Calculate square number based on row and alternating direction
            let squareNumber;
            if (row % 2 === 1) {
                // Odd rows go right to left
                squareNumber = (row * 10) + (10 - col);
            } else {
                // Even rows go left to right
                squareNumber = (row * 10) + (col + 1);
            }
            
            square.id = `square-${squareNumber}`;
            square.textContent = squareNumber;
            
            // Mark snakes and ladders
            if (snakes[squareNumber]) {
                square.classList.add('snake');
                square.title = `Snake! Go to ${snakes[squareNumber]}`;
            } else if (ladders[squareNumber]) {
                square.classList.add('ladder');
                square.title = `Ladder! Go to ${ladders[squareNumber]}`;
            }
            
            board.appendChild(square);
        }
    }
}

// Roll dice
function rollDice() {
    if (gameOver) return;
    
    const diceValue = Math.floor(Math.random() * 6) + 1;
    document.getElementById('dice-value').textContent = diceValue;
    
    // Disable roll button temporarily
    const rollButton = document.getElementById('roll-dice');
    rollButton.disabled = true;
    
    // Move current player
    setTimeout(() => {
        movePlayer(diceValue);
        rollButton.disabled = false;
    }, 500);
}

// Move player
function movePlayer(steps) {
    let newPosition;
    
    if (currentPlayer === 1) {
        newPosition = Math.min(player1Position + steps, 100);
        player1Position = newPosition;
    } else {
        newPosition = Math.min(player2Position + steps, 100);
        player2Position = newPosition;
    }
    
    // Check for snakes and ladders
    if (snakes[newPosition]) {
        const snakeEnd = snakes[newPosition];
        if (currentPlayer === 1) {
            player1Position = snakeEnd;
        } else {
            player2Position = snakeEnd;
        }
        showMessage(`Oh no! Snake bite! Move to position ${snakeEnd}`);
    } else if (ladders[newPosition]) {
        const ladderEnd = ladders[newPosition];
        if (currentPlayer === 1) {
            player1Position = ladderEnd;
        } else {
            player2Position = ladderEnd;
        }
        showMessage(`Great! Ladder climb! Move to position ${ladderEnd}`);
    }
    
    // Check for win condition
    if ((currentPlayer === 1 && player1Position === 100) || 
        (currentPlayer === 2 && player2Position === 100)) {
        gameOver = true;
        showMessage(`🎉 Player ${currentPlayer} wins! 🎉`);
        document.getElementById('current-turn').textContent = `Player ${currentPlayer} Wins!`;
    } else {
        // Switch players
        currentPlayer = currentPlayer === 1 ? 2 : 1;
        updateUI();
    }
    
    updatePlayerPositions();
}

// Update player positions on board
function updatePlayerPositions() {
    // Remove existing player markers
    document.querySelectorAll('.player').forEach(player => player.remove());
    
    // Add player 1
    const player1Square = document.getElementById(`square-${player1Position}`);
    if (player1Square) {
        const player1Marker = document.createElement('div');
        player1Marker.className = 'player player1';
        player1Marker.textContent = '1';
        player1Square.appendChild(player1Marker);
    }
    
    // Add player 2
    const player2Square = document.getElementById(`square-${player2Position}`);
    if (player2Square) {
        const player2Marker = document.createElement('div');
        player2Marker.className = 'player player2';
        player2Marker.textContent = '2';
        player2Square.appendChild(player2Marker);
    }
    
    // Update position displays
    document.getElementById('player1-position').textContent = player1Position;
    document.getElementById('player2-position').textContent = player2Position;
}

// Update UI
function updateUI() {
    if (!gameOver) {
        document.getElementById('current-turn').textContent = `Player ${currentPlayer}'s Turn`;
    }
}

// Show message
function showMessage(message) {
    document.getElementById('message').textContent = message;
    setTimeout(() => {
        if (!gameOver) {
            document.getElementById('message').textContent = `Player ${currentPlayer}'s turn - Roll the dice!`;
        }
    }, 3000);
}

// Reset game
function resetGame() {
    currentPlayer = 1;
    player1Position = 1;
    player2Position = 1;
    gameOver = false;
    
    document.getElementById('dice-value').textContent = '-';
    document.getElementById('message').textContent = "Click 'Roll Dice' to start the game!";
    document.getElementById('roll-dice').disabled = false;
    
    updatePlayerPositions();
    updateUI();
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', initGame);
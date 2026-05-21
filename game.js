   let randomNumber = Math.floor(Math.random() * 100) + 1;
        let lives = 10;

        function updateLivesDisplay() {
            document.getElementById('lives').textContent = lives;
        }

        function gameOver() {
            document.getElementById('result').textContent = 'Fim de jogo! Você perdeu todas as vidas. O número era: ' + randomNumber;
            document.getElementById('guess').disabled = true;
            document.querySelector('button').disabled = true;
        }

        function resetGame() {
            randomNumber = Math.floor(Math.random() * 100) + 1;
            lives = 10;
            document.getElementById('guess').value = '';
            document.getElementById('result').textContent = '';
            document.getElementById('guess').disabled = false;
            document.querySelector('button').disabled = false;
            updateLivesDisplay();
        }

        function checkGuess() {
            const userGuess = parseInt(document.getElementById('guess').value);
            const resultElement = document.getElementById('result');

            if (isNaN(userGuess)) {
                resultElement.textContent = 'Por favor, digite um número válido!';
                return;
            }

            if (userGuess === randomNumber) {
                resultElement.textContent = 'Parabéns! Você acertou! Vidas restantes: ' + lives;
                document.getElementById('guess').disabled = true;
                document.querySelector('button').disabled = true;
            } else if (userGuess < randomNumber) {
                lives--;
                updateLivesDisplay();
                if (lives > 0) {
                    resultElement.textContent = 'Tente um número maior. Vidas: ' + lives;
                } else {
                    gameOver();
                }
            } else {
                lives--;
                updateLivesDisplay();
                if (lives > 0) {
                    resultElement.textContent = 'Tente um número menor. Vidas: ' + lives;
                } else {
                    gameOver();
                }
            }
        }

        updateLivesDisplay();
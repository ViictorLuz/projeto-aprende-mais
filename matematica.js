 function verificar(botao, acertou) {
            let botoes = document.querySelectorAll('.quiz-options button');
            let msgDiv = document.getElementById('msg-quiz');
            let btnRetry = document.getElementById('btn-retry');

            botoes.forEach(btn => {
                btn.disabled = true;
                btn.style.cursor = "not-allowed";
            });

            if (acertou) {
                botao.classList.add('correto');
                msgDiv.innerHTML = "Parabéns! Você acertou! 🎉";
                msgDiv.className = "mensagem-resultado msg-sucesso";
                msgDiv.style.display = "block";
            } else {
                botao.classList.add('incorreto');
                msgDiv.innerHTML = "Ops! Resposta errada.";
                msgDiv.className = "mensagem-resultado msg-erro";
                msgDiv.style.display = "block";
                
                btnRetry.style.display = "inline-block";
            }
        }

        function reiniciar() {
            let botoes = document.querySelectorAll('.quiz-options button');
            let msgDiv = document.getElementById('msg-quiz');
            let btnRetry = document.getElementById('btn-retry');

            botoes.forEach(btn => {
                btn.disabled = false;
                btn.style.cursor = "pointer";
                btn.classList.remove('correto', 'incorreto');
            });

            msgDiv.style.display = "none";
            btnRetry.style.display = "none";
        }
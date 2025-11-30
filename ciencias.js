function verificarCiencias(botao, acertou) {
            const container = botao.parentElement;
            const botoes = container.querySelectorAll('button');
            const msg = document.getElementById('res-ciencias');
            const btnRetry = document.getElementById('btn-retry-ciencias');

            botoes.forEach(btn => {
                btn.disabled = true;
                btn.style.cursor = 'not-allowed';
            });

            if (acertou) {
                botao.classList.add('correto');
                msg.innerText = "Isso aí! A pele é o maior órgão do corpo humano! 🧬";
                msg.className = "mensagem-resultado msg-sucesso";
                msg.style.display = "block";
            } else {
                botao.classList.add('incorreto');
                msg.innerText = "Ops! Resposta errada.";
                msg.className = "mensagem-resultado msg-erro";
                msg.style.display = "block";
                
                btnRetry.style.display = "inline-block";
            }
        }

        function reiniciarCiencias() {
            const botoes = document.querySelectorAll('.quiz-options button');
            const msg = document.getElementById('res-ciencias');
            const btnRetry = document.getElementById('btn-retry-ciencias');

            botoes.forEach(btn => {
                btn.disabled = false;
                btn.style.cursor = 'pointer';
                btn.classList.remove('correto', 'incorreto');
            });

            msg.style.display = "none";
            btnRetry.style.display = "none";
        }
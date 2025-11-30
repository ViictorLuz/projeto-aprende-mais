 const palavras = document.querySelectorAll('.drag-word');
        const dropBoxes = document.querySelectorAll('.drop-box');
        const areaOrigem = document.getElementById('origem');

        let itemArrastado = null;

        palavras.forEach(palavra => {
            palavra.addEventListener('dragstart', function() {
                itemArrastado = this; 
                setTimeout(() => this.style.display = 'none', 0); 
            });

            palavra.addEventListener('dragend', function() {
                setTimeout(() => {
                    this.style.display = 'block'; 
                    itemArrastado = null;
                }, 0);
            });
        });

        dropBoxes.forEach(box => {
            box.addEventListener('dragover', function(e) {
                e.preventDefault();
                this.style.backgroundColor = '#d1d5db'; 
            });

            box.addEventListener('dragleave', function() {
                this.style.backgroundColor = '#e5e7eb';
            });

            box.addEventListener('drop', function() {
                this.style.backgroundColor = '#e5e7eb';
                if (this.children.length > 0) {
                    areaOrigem.appendChild(this.children[0]);
                }
                this.appendChild(itemArrastado);
            });
        });

        areaOrigem.addEventListener('dragover', e => e.preventDefault());
        areaOrigem.addEventListener('drop', function() {
            this.appendChild(itemArrastado);
        });

        function verificarFrase() {
            const s1 = document.getElementById('slot1').innerText.trim();
            const s2 = document.getElementById('slot2').innerText.trim();
            const s3 = document.getElementById('slot3').innerText.trim();
            const s4 = document.getElementById('slot4').innerText.trim();
            
            const msgDiv = document.getElementById('msg-resultado');

            if (s1 === 'Eu' && s2 === 'fui' && s3 === 'à' && s4 === 'feira') {
                msgDiv.innerText = "Parabéns! A frase está correta! 🎉";
                msgDiv.className = "resultado sucesso";
                msgDiv.style.display = 'block';
            } else {
                msgDiv.innerText = "Ops! A frase ainda não está certa. Tente organizar novamente.";
                msgDiv.className = "resultado erro";
                msgDiv.style.display = 'block';
            }
        }
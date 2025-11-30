document.addEventListener('DOMContentLoaded', () => {

    const tarefaInput = document.getElementById('nova-tarefa-input');
    const addTarefaBtn = document.getElementById('add-tarefa-btn');
    const listaDeTarefas = document.getElementById('lista-de-tarefas');
    
    const STORAGE_KEY = 'minhasTarefas';

    function carregarTarefas() {
        const tarefasSalvas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        
        listaDeTarefas.innerHTML = ''; 

        tarefasSalvas.forEach(tarefaTexto => {
            criarElementoTarefa(tarefaTexto);
        });
    }

    function salvarTarefas() {
        const tarefas = [];
        document.querySelectorAll('#lista-de-tarefas li span').forEach(item => {
            tarefas.push(item.textContent);
        });
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
    }

    function criarElementoTarefa(tarefaTexto) {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = tarefaTexto;
        li.appendChild(span);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';
        deleteBtn.className = 'delete-btn'; 
        deleteBtn.addEventListener('click', () => {
            li.remove();       
            salvarTarefas();  
        });

        li.appendChild(deleteBtn);
        listaDeTarefas.appendChild(li); 
    }


    function adicionarTarefa() {
        const tarefaTexto = tarefaInput.value.trim();
        if (tarefaTexto) {
            criarElementoTarefa(tarefaTexto); 
            salvarTarefas();                 
            tarefaInput.value = '';   
        }
    }

    addTarefaBtn.addEventListener('click', adicionarTarefa);

    tarefaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            adicionarTarefa();
        }
    });

    carregarTarefas();

});
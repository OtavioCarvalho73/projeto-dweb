const btnCuriosidade = document.getElementById('btnCuriosidade');
const curiosidadeArea = document.getElementById('curiosidadeArea');

if (btnCuriosidade) {
    btnCuriosidade.addEventListener('click', function() {
        if (curiosidadeArea.style.display === 'none') {
            curiosidadeArea.style.display = 'block';
            btnCuriosidade.textContent = 'Ocultar Curiosidade';
            btnCuriosidade.classList.replace('btn-info', 'btn-secondary');
        } else {
            curiosidadeArea.style.display = 'none';
            btnCuriosidade.textContent = 'Mostrar Curiosidade Prática';
            btnCuriosidade.classList.replace('btn-secondary', 'btn-info');
        }
    });
}

const formContato = document.getElementById('formContato');

if (formContato) {
    formContato.addEventListener('submit', function(event) {
        event.preventDefault();

        const nome = document.getElementById('nome');
        const mensagem = document.getElementById('mensagem');
        let formValido = true;

        if (nome.value.trim() === '') {
            nome.classList.add('is-invalid');
            nome.classList.remove('is-valid');
            formValido = false;
        } else {
            nome.classList.remove('is-invalid');
            nome.classList.add('is-valid');
        }

        if (mensagem.value.trim() === '') {
            mensagem.classList.add('is-invalid');
            mensagem.classList.remove('is-valid');
            formValido = false;
        } else {
            mensagem.classList.remove('is-invalid');
            mensagem.classList.add('is-valid');
        }

        if (formValido) {
            document.getElementById('sucessoMsg').style.display = 'block';
            formContato.reset();
            
            nome.classList.remove('is-valid');
            mensagem.classList.remove('is-valid');
            
            setTimeout(() => {
                document.getElementById('sucessoMsg').style.display = 'none';
            }, 4000);
        }
    });
}
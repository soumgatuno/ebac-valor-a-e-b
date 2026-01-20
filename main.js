const form = document.getElementById('form-validacao');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const campoA = document.getElementById('campo-a');
    const campoB = document.getElementById('campo-b');

    const mensagemSucesso = document.querySelector('.sucess-message');
    const mensagemErro = document.querySelector('.error-message');

    const valorA = Number(campoA.value);
    const valorB = Number(campoB.value);

    if (valorB > valorA) {
        mensagemSucesso.style.display = 'block';
        mensagemErro.style.display = 'none';

        campoA.classList.remove('error');
        campoB.classList.remove('error');
    } else {
        mensagemErro.style.display = 'block';
        mensagemSucesso.style.display = 'none';

        campoA.classList.add('error');
        campoB.classList.add('error');
    }
});

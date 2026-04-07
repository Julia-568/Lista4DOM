document.getElementById('btnAdicionar').addEventListener('click', function(){
    let disciplinaDigitada = document.getElementById('novo').value;
    let novoItem = document.createElement('li');

    novoItem.textContent = disciplinaDigitada;

    document.getElementById('listaDisciplinas').appendChild(novoItem);
})
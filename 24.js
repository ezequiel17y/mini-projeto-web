// Seleciona o botão e a imagem
const botao = document.getElementById('btnInterativo');
const imagem = document.getElementById('imagemProduto');
const mensagem = document.getElementById('mensagem');

botao.addEventListener('click', () => {
    imagem.classList.toggle('hidden');

    mensagem.classList.toggle('hidden');

    if (imagem.classList.contains('hidden')) {
        botao.textContent = "Clique para ver a imagem";
    } else {
        botao.textContent = "Esconder imagem";
    }
});

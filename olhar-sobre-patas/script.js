/** tema escuro */
const botao = document.querySelector('#botao-tema');

botao.addEventListener('click', function() {
    document.body.classList.toggle('tema-escuro');

    /** muda texto do botão */
    if (document.body.classList.contains('tema-escuro')) {
        botao.textContent = 'Tema claro';
    }
    else {
        botao.textContent = 'Tema escuro';
    }
});

/** filtros da galeria */
const botaoFiltros = document.querySelectorAll('.filtros button');
const fotosGaleria = document.querySelectorAll('.galeria figure');

for (const botaoFiltro of botaoFiltros) {
    botaoFiltro.addEventListener('click', function() {
        
        const filtro = botaoFiltro.dataset.filtro;
        console.log(filtro);

        /** remove a classe '.ativo' */
        for (const botaoAtivo of botaoFiltros) {
            botaoAtivo.classList.remove('ativo');
        }
        botaoFiltro.classList.add('ativo');

        /** aplica o filtro às fotos */
        for (const foto of fotosGaleria) {
            if (filtro === 'todos' || foto.dataset.categoria === filtro) {
                foto.classList.remove('escondido');
            }
            else {
                foto.classList.add('escondido');
            }
        }
    })
}

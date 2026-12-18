const abas = document.querySelectorAll('.aba');
const menus = document.querySelectorAll('.menu');

function mostrarCategoria(categoria){
    abas.forEach(aba => {
        aba.classList.toggle('ativa', aba.dataset.filtro === categoria);
    });

    menus.forEach(menu => {
        const item = menu.querySelector('.item');
        const categoriaDoMenu = item ? item.dataset.status : null;
        menu.classList.toggle('ativo', categoriaDoMenu === categoria);
    });
}

abas.forEach(aba => {
    aba.addEventListener('click', () => mostrarCategoria(aba.dataset.filtro));
});

mostrarCategoria('entradas');
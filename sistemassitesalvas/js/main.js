function menu(){
const urlCompleta = window.location.href;

// Dividir la URL por slash
const partes = urlCompleta.split('/');

// Obtener la última parte y eliminar .html si existe
let ultimaParte = partes[partes.length - 1];
ultimaParte = ultimaParte.replace('.html', '');

let link = document.querySelector(`.link_menu.${ultimaParte}`);
console.log(link,`.link_menu.${ultimaParte}`);

link.classList.add("active");
}
menu();


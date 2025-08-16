const botaoExtrair = document.querySelector('#botao-extrair');

botaoExtrair.addEventListener('click', exibirTermos);

function exibirTermos() {
  const textoFonte = document.querySelector('#campo-texto').value;
  const caixaTermos = document.querySelector('#exibicao-termos');
  const termos = separarTermos(textoFonte);
  caixaTermos.textContent = termos.join(" | ");
}

function separarTermos(texto) {
  // Divide por qualquer caractere não alfabético e remove vazios
  let termosLista = texto.split(/\P{L}+/u).filter(t => t.length > 0);
  return termosLista;
}

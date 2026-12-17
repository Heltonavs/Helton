// Lista das páginas, na ordem em que aparecem
const paginas = ['inicio', 'sobre', 'projetos', 'contato'];
const nomes = { inicio: 'Início', sobre: 'Sobre', projetos: 'Projetos', contato: 'Contato' };

const menu = document.getElementById('menu');
const menuBtn = document.querySelector('.menu-btn');
const navegacao = document.getElementById('navegacao');

// Mostra uma página e esconde as outras
function mostrar(id) {
  if (!paginas.includes(id)) id = 'inicio';

  document.querySelectorAll('.pagina').forEach(p =>
    p.classList.toggle('ativa', p.id === id));

  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('ativo', a.dataset.pagina === id));

  atualizarBotoes(id);
  menu.classList.remove('aberto');
  menuBtn.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}

// Cria os botões "Anterior" e "Próxima"
function atualizarBotoes(id) {
  const i = paginas.indexOf(id);
  const anterior = paginas[i - 1];
  const proxima = paginas[i + 1];

  navegacao.innerHTML = `
    <button ${anterior ? '' : 'disabled'} data-ir="${anterior || ''}">← Anterior</button>
    <span>${i + 1} / ${paginas.length}</span>
    <button ${proxima ? '' : 'disabled'} data-ir="${proxima || ''}">Próxima →</button>`;
}

navegacao.addEventListener('click', e => {
  const destino = e.target.dataset.ir;
  if (destino) location.hash = destino;
});

// Troca de página quando o endereço (#sobre, #projetos...) muda
window.addEventListener('hashchange', () => mostrar(location.hash.slice(1)));

// Setas do teclado
document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
  const i = paginas.indexOf(location.hash.slice(1) || 'inicio');
  if (e.key === 'ArrowRight' && paginas[i + 1]) location.hash = paginas[i + 1];
  if (e.key === 'ArrowLeft' && paginas[i - 1]) location.hash = paginas[i - 1];
});

// Menu do celular
menuBtn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  menuBtn.setAttribute('aria-expanded', aberto);
});

// Formulário: abre o e-mail já preenchido
document.getElementById('form-contato').addEventListener('submit', e => {
  e.preventDefault();
  const dados = new FormData(e.target);
  const assunto = encodeURIComponent('Contato pelo portfólio - ' + dados.get('nome'));
  const corpo = encodeURIComponent(dados.get('mensagem'));
  location.href = `mailto:seuemail@exemplo.com?subject=${assunto}&body=${corpo}`;
  document.getElementById('aviso').textContent = 'Abrindo seu aplicativo de e-mail...';
});

mostrar(location.hash.slice(1));

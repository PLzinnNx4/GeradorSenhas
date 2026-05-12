const senhaEl = document.getElementById('senha');
const copiarBtn = document.getElementById('copiar');
const gerarBtn = document.getElementById('gerar');
const tamanhoInput = document.getElementById('tamanho');
const tamanhoValor = document.getElementById('tamanho-valor');
const maiusculas = document.getElementById('maiusculas');
const numeros = document.getElementById('numeros');
const simbolos = document.getElementById('simbolos');

const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
const letrasMailusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const simbs = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// atualiza o número do tamanho ao mover o slider
tamanhoInput.addEventListener('input', () => {
  tamanhoValor.textContent = tamanhoInput.value;
});

function gerarSenha() {
  let caracteres = letrasMinusculas;

  if (maiusculas.checked) caracteres += letrasMailusculas;
  if (numeros.checked) caracteres += nums;
  if (simbolos.checked) caracteres += simbs;

  let senha = '';
  const tamanho = parseInt(tamanhoInput.value);

  for (let i = 0; i < tamanho; i++) {
    const indice = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[indice];
  }

  senhaEl.textContent = senha;
}

// copia a senha para a área de transferência
copiarBtn.addEventListener('click', () => {
  const senha = senhaEl.textContent;

  if (senha === 'clique em gerar') return;

  navigator.clipboard.writeText(senha);
  copiarBtn.textContent = 'copiado!';

  setTimeout(() => {
    copiarBtn.textContent = 'copiar';
  }, 2000);
});

gerarBtn.addEventListener('click', gerarSenha);

// gera uma senha já ao carregar a página
gerarSenha();
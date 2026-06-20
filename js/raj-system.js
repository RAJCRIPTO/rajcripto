function getSaldo(aluno) {
  let saldo = localStorage.getItem("raj_" + aluno);
  if (saldo === null) return 0;
  return parseInt(saldo);
}

function setSaldo(aluno, valor) {
  localStorage.setItem("raj_" + aluno, valor);
}

function adicionarRAJ(aluno, valor) {
  let saldo = getSaldo(aluno);
  saldo += valor;
  setSaldo(aluno, saldo);
}
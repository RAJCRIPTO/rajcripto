// RAJCRIPTO - LocalStorage

function getSaldo(aluno) {

  let saldo = localStorage.getItem("raj_" + aluno);

  if (saldo === null) {
    return 0;
  }

  return Number(saldo);

}


export function setRAJ(aluno, valor) {

  localStorage.setItem(
    "raj_" + aluno,
    valor
  );

}



export function getRAJ(aluno) {

  return getSaldo(aluno);

}



export function addRAJ(aluno, valor) {

  let atual = getSaldo(aluno);

  setRAJ(
    aluno,
    atual + valor
  );

}
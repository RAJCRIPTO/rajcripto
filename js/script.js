// =============================
// LOGIN DOS ALUNOS RAJCRIPTO
// =============================


let alunos = [


"Marcelo Santos",

"João Pedro",

"Maria Clara",

"Ana Beatriz",

"Pedro Henrique",

"Lucas Gabriel",

"Gabriel Silva",

"Matheus Oliveira",

"Rafael Souza",

"Gustavo Lima",

"Felipe Costa",

"Arthur Martins",

"Bruno Alves",

"Carolina Mendes",

"Juliana Ferreira",

"Larissa Rodrigues",

"Beatriz Almeida",

"Isabela Rocha",

"Eduardo Santos",

"Vinicius Pereira",

"Thiago Ribeiro",

"Daniel Moreira",

"Camila Barbosa",

"Mariana Lopes",

"Henrique Carvalho",

"Raquely Sales",

"Antônio Medeiros"


];




// FUNÇÃO LOGIN ALUNO


function login(){



let usuario = document.getElementById("usuario").value;



let senha = document.getElementById("senha").value;




// todos os alunos usam senha 1234


if(alunos.includes(usuario) && senha === "1234"){



localStorage.setItem(
"alunoLogado",
usuario
);



window.location.href = "carteira.html";



}

else{



document.getElementById("mensagem").innerHTML =

"Nome ou senha incorretos!";



}



}







// =============================
// LOGIN PROFESSOR
// =============================



function loginProfessor(){



let usuario = 
document.getElementById("usuarioProfessor").value;



let senha = 
document.getElementById("senhaProfessor").value;




if(usuario === "professor" && senha === "raj2026"){



window.location.href = "professor.html";



}


else{



document.getElementById("mensagemProfessor").innerHTML =

"Login de professor incorreto!";


}


}







// =============================
// VALOR DA RAJ
// =============================


let valorRaj = 0.50;



function calcularReais(raj){


return raj * valorRaj;


}

function sairProfessor(){

  window.location.href = "index.html";

}
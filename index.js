// 1 - Um usuario tem uma lista de pessoas com suas idades e deseja verificar se existe pelo menos uma pessoa maior de 18 anos.
let pessoas = [
    {nome: "Lucas", idade: 16},
    {nome: "Maria", idade: 22},
    {nome: "Carlos", idade: 15},
    {nome: "Fernanda", idade: 30}
]

const maiorDe18 = pessoas.some((p) => p.idade > 18)
//console.log(maiorDe18)

// 1 - Um estudante tem uma lista de tarefas de estudo e deseja verificar se  todas as tarefas foram concluidas (status true).

let tarefasEstudo = [
    {descricao: "Estudar Matemática", concluido: true},
    {descricao: "Revisar Física", concluido: true},
    {descricao: "Fazer exercicios de Quimica", concluido: true},
    {descricao: "Ler capitulo de Biologia", concluido: false},
]

const tarefasConcluidas = tarefasEstudo.every((t) => t.concluido)
console.log(tarefasConcluidas)


const input = require ("prompt-sync")({sigint: true});
const produtos = [
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "Suco", quantidade: 5}
]


function buscarIndice(produtos, id) {
    for (let i=0; i<produtos.leigth; i++){
        if(produtos[i].id === id) {


        }
    }
    return -1;
}


function cadastrarProdutos(id, nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0){
        console.log("O ID deve ser um número inteiro positivo.");
    }
    if (buscarIndice(produtos, id) !== -1){
        console.log("ID já cadastrado");
        return;
    }
    const produto = {
        id: id,
        nome: nome,
        quantidade: quantidade
    };
    produtos.push(produto);
}


function listaProdutos(){
    for (let i = 0; i<produtos.length; i++) {
        console.log("ID:", produtos[i].id, "-", produtos[i].nome, "-Quantidade:", produtos[i].quantidade);
    }
}


const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
cadastrarProdutos(id, nome, quantidade);
listaProdutos();


// Set-Executionpolicy Unrestricted serve para habilitar o scripts
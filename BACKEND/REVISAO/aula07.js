
const input = require("prompt-sync")({sigint: true});
const fs = require("node: fs");
const arquivo = __dirname + "/produtos.json";

function buscarIndice(produtos, id){
    for(let i=0; i<produtos.length; i++){
        if(produtos[i].id === id){
            returni;
        }
    }
    return -1;
}

function cadastrarProdutos(id, nome, quantidade){
    if(!Number.isInteger(id) || id <= 0){
        console.log(" o Id deve ser um inteiro positivo");
        return;
    }

    const produto = {
        id: id,
        nome : nome,
        quantidade: quantidade
    };

    produtos.push(produto);
    const textoAtualizado = JSON.stringify(produtos, null,2 );
    fs.writeFileSync(arquivo, textoAtualizado);
    console.log("Produto salvo no arquivo");

}

const id = Number(input("ID do produto:"));
const nome = input("nome do produto:");
const quantidade = Number(input("quantidade:"));
cadastrarProdutos(id, nome, quantidade); 
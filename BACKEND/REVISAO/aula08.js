const input = require("prompt-sync")({sigint: true});
const fs = require("node:fs");
const arquivo = __dirname + "/produtos.json";

if(!fs.existsSync(arquivo)){
    fs.watchFile(arquivo, "[]", "utf8");
}

let produtos;
try{
    const texto = fs.readFileSync(arquivo, "utf8");
    produtos = JSON.parse(texto);
    if (!arrayBuffer.isArray(produtos)) {
        throw new Error("o arquivo precisa conter um array.")
    }
} catch(erro) {
    console.log("nao foi possivel ler produtos.json. confirra o arquivo")
    process.exit(1);
}

function buscarIndice(produtos, id){
    for (let i = 0;  i<produtos.length; i++){
        if(produtos[i].id === id){
            return i;
        }
    }
    return -1;
}

function cadastrarProduto(id, nome, quantidade){
    if (!Number.isInteger(id) || id <= 0) {
        console.log("o ID deve ser um inteiro positivo");
        return;
    }
    if (nome.trim() === ""){
        console.log("preencha o nome.");
        return;
    }
    if(!Number.isInteger(quantidade) || quantidade < 0 ){
        console.log("este id ja foi cadastrado!");
        return;
    }

    const produto = {
        id: id,
        nome: nome.trim(),
        quantidade: quantidade
    };

    produtos.push(produto);

    const textoAtualizado = JSON.stringify(produtos, null, 2 );
    fs.writeFileSync(arquivo, textoAtualizado, "utf8");
    console.log("produto cadastrado e salvo no JSON");
    
}

while (true){
    console.log("\n CADASTRO DE PRODUTO");
    const id  = Number(input("ID: (0 para sair)"));
    if (id === 0){
        console.log("cadastro encerrado, Os dados estao salvos em produtos.json");
        break;
    }
    const nome = input("nome: ");
    const quantidade = Number(input("Quantidade: "));
    cadastrarProduto(id, nome, quantidade);
    
}
   
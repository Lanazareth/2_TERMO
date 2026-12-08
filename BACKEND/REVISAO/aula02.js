
function verificar(nome,quantidade){
    if (nome.trim() !== "" && Number.isInteger
    (quantidade )&& quantidade >= 0 ){
    console.log("pode cadastrar");
    } else {
        console.log("dados Invalidos");
    }
}

verificar("Mouse", 4);
verificar("Mouse", 0);
verificar("Mouse", 4);
verificar("", -1);
verificar("     ", 4);
verificar("Mouse", 2.5);


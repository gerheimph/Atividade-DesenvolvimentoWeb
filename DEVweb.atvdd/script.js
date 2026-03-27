var count = 0;

function incrementar() {
    count = count + 1;
    document.getElementById("contador").innerHTML = count;
}

function decrementar() {
    if (count == 0) {
        alert("O contador já está em zero!");
    } else {
        count = count - 1;
        document.getElementById("contador").innerHTML = count;
    }
}

function adicionarTexto(event) {
    if (event.key == "Enter") {
        var input = document.getElementById("texto");
        var valor = input.value;

        if (valor != "") {
            var p = document.createElement("p");
            p.innerHTML = valor;

            document.getElementById("paragrafos").appendChild(p);

            input.value = "";
            contarCaracteres();
        }
    }
}

function contarCaracteres() {
    var texto = document.getElementById("texto").value;
    var semEspaco = texto.replace(/ /g, "");

    document.getElementById("charCount").innerHTML = semEspaco.length + " caracteres";
}

function adicionarLista() {
    var tipo = document.getElementById("tipoLista").value;
    var lista = document.createElement(tipo);

    var i = 1;
    while (i <= 3) {
        var li = document.createElement("li");
        li.innerHTML = "Item " + i;
        lista.appendChild(li);
        i++;
    }

    document.getElementById("listas").appendChild(lista);
}

function resetar() {
    count = 0;
    document.getElementById("contador").innerHTML = 0;
    document.getElementById("paragrafos").innerHTML = "";
    document.getElementById("listas").innerHTML = "";
    document.getElementById("texto").value = "";
    document.getElementById("charCount").innerHTML = "0 caracteres";
}
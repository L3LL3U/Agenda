let contatos = [];

// Carregar contatos ao iniciar
window.onload = function() {
    contatos = JSON.parse(localStorage.getItem("contatos")) || [];
    atualizarTabela();
};

// Adicionar contato
function adicionarContato() {
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();

    if (nome === "" || email === "" || telefone === "") {
        alert("Preencha todos os campos!");
        return;
    }

    contatos.push({ nome, email, telefone });

    salvar();
    atualizarTabela();
    limparCampos();
}

// Atualizar tabela
function atualizarTabela(lista = contatos) {
    let tabela = document.getElementById("tabelaContatos");
    tabela.innerHTML = "";

    lista.forEach((contato, index) => {
        let linha = `
            <tr>
                <td>${contato.nome}</td>
                <td>${contato.email}</td>
                <td>${contato.telefone}</td>
                <td>
                    <button class="acao-btn editar" onclick="editarContato(${index})">Editar</button>
                    <button class="acao-btn excluir" onclick="excluirContato(${index})">Excluir</button>
                </td>
            </tr>
        `;
        tabela.innerHTML += linha;
    });

    document.getElementById("total").innerText = contatos.length;
}

// Excluir contato
function excluirContato(index) {
    contatos.splice(index, 1);
    salvar();
    atualizarTabela();
}

// Editar contato
function editarContato(index) {
    let contato = contatos[index];

    let novoNome = prompt("Editar nome:", contato.nome);
    let novoEmail = prompt("Editar email:", contato.email);
    let novoTelefone = prompt("Editar telefone:", contato.telefone);

    if (novoNome && novoEmail && novoTelefone) {
        contatos[index] = {
            nome: novoNome,
            email: novoEmail,
            telefone: novoTelefone
        };

        salvar();
        atualizarTabela();
    }
}

// Filtro
document.getElementById("filtro").addEventListener("input", function() {
    let texto = this.value.toLowerCase();

    let filtrados = contatos.filter(contato =>
        contato.nome.toLowerCase().includes(texto)
    );

    atualizarTabela(filtrados);
});

// Salvar no localStorage
function salvar() {
    localStorage.setItem("contatos", JSON.stringify(contatos));
}

// Limpar campos
function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
}
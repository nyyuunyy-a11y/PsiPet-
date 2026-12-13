
// =====================================
// PSI PET! - JAVASCRIPT
// =====================================


// 1. SELECIONAR OS ELEMENTOS DO HTML

const formulario = document.getElementById("formAgendamento");

const nomeTutor = document.getElementById("nomeTutor");
const telefone = document.getElementById("telefone");
const nomePet = document.getElementById("nomePet");

const porte = document.getElementById("porte");
const servico = document.getElementById("servico");

const data = document.getElementById("data");
const horario = document.getElementById("horario");

const valorTotal = document.getElementById("valorTotal");

const listaAgendamentos = document.getElementById("listaAgendamentos");

const mensagemSucesso = document.getElementById("mensagemSucesso");


// 2. DEFINIR OS PREÇOS DOS SERVIÇOS

const precos = {
    banho: 40,
    "tosa-higienica": 30,
    "tosa-completa": 60,
    unhas: 15,
    ouvidos: 20,
    hidratacao: 35
};


// 3. DEFINIR O ACRÉSCIMO POR PORTE

const acrescimos = {
    pequeno: 0,
    medio: 15,
    grande: 30
};


// 4. CALCULAR O VALOR AUTOMATICAMENTE

function calcularValor() {

    const precoServico = precos[servico.value];
    const acrescimoPorte = acrescimos[porte.value];

    if (precoServico === undefined || acrescimoPorte === undefined) {
        valorTotal.textContent = "R$ 0,00";
        return 0;
    }

    const total = precoServico + acrescimoPorte;

    valorTotal.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    return total;
}


// 5. ATUALIZAR O PREÇO QUANDO HOUVER UMA ESCOLHA

servico.addEventListener("change", calcularValor);

porte.addEventListener("change", calcularValor);


// 6. MOSTRAR MENSAGENS DE ERRO

function mostrarErro(campo, mensagem) {

    document.getElementById("erro" + campo).textContent = mensagem;

}


// 7. LIMPAR AS MENSAGENS DE ERRO

function limparErros() {

    const erros = document.querySelectorAll(".erro");

    erros.forEach(function(erro) {
        erro.textContent = "";
    });

    mensagemSucesso.textContent = "";

}


// 8. DEFINIR A DATA MÍNIMA COMO HOJE

function obterDataLocal() {

    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

data.min = obterDataLocal();


// 9. FORMATAR O TELEFONE

telefone.addEventListener("input", function() {

    let numeros = telefone.value.replace(/\D/g, "");

    numeros = numeros.slice(0, 11);

    if (numeros.length > 10) {

        telefone.value = numeros.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            "($1) $2-$3"
        );

    } else if (numeros.length > 6) {

        telefone.value = numeros.replace(
            /^(\d{2})(\d{4})(\d{0,4})$/,
            "($1) $2-$3"
        );

    } else if (numeros.length > 2) {

        telefone.value = numeros.replace(
            /^(\d{2})(\d{0,5})$/,
            "($1) $2"
        );

    } else if (numeros.length > 0) {

        telefone.value = "(" + numeros;

    }

});


// 10. VALIDAR O FORMULÁRIO

function validarFormulario() {

    limparErros();

    let valido = true;

    // Validar nome do tutor

    if (nomeTutor.value.trim() === "") {

        mostrarErro("NomeTutor", "Digite o nome do tutor.");

        valido = false;
    }


    // Validar telefone

    const numeroTelefone = telefone.value.replace(/\D/g, "");

    if (numeroTelefone.length !== 11) {

        mostrarErro("Telefone", "O telefone deve ter 11 números.");

        valido = false;
    }


    // Validar nome do pet

    if (nomePet.value.trim() === "") {

        mostrarErro("NomePet", "Digite o nome do pet.");

        valido = false;
    }


    // Validar porte

    if (porte.value === "") {

        mostrarErro("Porte", "Selecione o porte do pet.");

        valido = false;
    }


    // Validar serviço

    if (servico.value === "") {

        mostrarErro("Servico", "Selecione um serviço.");

        valido = false;
    }


    // Validar data

    if (data.value === "") {

        mostrarErro("Data", "Escolha uma data.");

        valido = false;

    } else if (data.value < obterDataLocal()) {

        mostrarErro("Data", "A data não pode estar no passado.");

        valido = false;
    }


    // Validar horário

    if (horario.value === "") {

        mostrarErro("Horario", "Escolha um horário.");

        valido = false;

    } else if (horario.value < "08:00" || horario.value > "18:00") {

        mostrarErro("Horario", "Escolha entre 08:00 e 18:00.");

        valido = false;
    }


    return valido;

}


// 11. CRIAR A LISTA DE AGENDAMENTOS

let agendamentos = [];

function mostrarAgendamentos() {

    listaAgendamentos.innerHTML = "";

    if (agendamentos.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.className = "lista-vazia";

        mensagem.textContent = "Nenhum agendamento realizado ainda.";

        listaAgendamentos.appendChild(mensagem);

        return;
    }


    agendamentos.forEach(function(agendamento, indice) {

        const card = document.createElement("div");

        card.className = "agendamento-item";


        const titulo = document.createElement("h3");

        titulo.textContent = "Pet: " + agendamento.nomePet;


        const tutor = document.createElement("p");

        tutor.textContent = "Tutor: " + agendamento.nomeTutor;


        const telefoneTexto = document.createElement("p");

        telefoneTexto.textContent = "Telefone: " + agendamento.telefone;


        const porteTexto = document.createElement("p");

        porteTexto.textContent = "Porte: " + agendamento.porte;


        const servicoTexto = document.createElement("p");

        servicoTexto.textContent = "Serviço: " + agendamento.servico;


        const dataTexto = document.createElement("p");

        dataTexto.textContent = "Data: " + agendamento.data;


        const horarioTexto = document.createElement("p");

        horarioTexto.textContent = "Horário: " + agendamento.horario;


        const precoTexto = document.createElement("p");

        precoTexto.textContent = "Valor: " + agendamento.valor;


        const botaoRemover = document.createElement("button");

        botaoRemover.textContent = "Remover agendamento";

        botaoRemover.className = "botao-remover";

        botaoRemover.type = "button";


        botaoRemover.addEventListener("click", function() {

            agendamentos.splice(indice, 1);

            mostrarAgendamentos();

        });


        card.appendChild(titulo);
        card.appendChild(tutor);
        card.appendChild(telefoneTexto);
        card.appendChild(porteTexto);
        card.appendChild(servicoTexto);
        card.appendChild(dataTexto);
        card.appendChild(horarioTexto);
        card.appendChild(precoTexto);
        card.appendChild(botaoRemover);

        listaAgendamentos.appendChild(card);

    });

}


// 12. ENVIAR O FORMULÁRIO

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!validarFormulario()) {

        return;

    }


    const total = calcularValor();


    const novoAgendamento = {

        nomeTutor: nomeTutor.value.trim(),

        telefone: telefone.value,

        nomePet: nomePet.value.trim(),

        porte: porte.options[porte.selectedIndex].text,

        servico: servico.options[servico.selectedIndex].text,

        data: data.value.split("-").reverse().join("/"),

        horario: horario.value,

        valor: total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })

    };


    agendamentos.push(novoAgendamento);


    mostrarAgendamentos();


    mensagemSucesso.textContent = "Agendamento realizado com sucesso! 💗";


    formulario.reset();

    valorTotal.textContent = "R$ 0,00";

    data.min = obterDataLocal();

});

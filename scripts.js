//cotação de moedas do dia.
const USD = 5.34
const EUR = 6.27
const GBP = 7.19

// obtendo os elementos de HTML
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

//manipulando o input amount para receber somente números.
amount.addEventListener("input", () => {
    const hasCHaractersRegex = /\D+/g;
    amount.value = amount.value.replace(hasCHaractersRegex, "");
});

// capturando o evento do submit (enviar) do formulario
form.onsubmit = (event) => {
    event.preventDefault();

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$");
            break;
        case "EUR":
                convertCurrency(amount.value, EUR, "€");
            break;
        case "GBP":
                convertCurrency(amount.value, GBP, "£");
            break;
    }
}

// função para converter a moeda
function convertCurrency(amount, price, symbol,) {
    try {
        //exibindo a cotação da moeda selecionada.
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

        //calcula o total.
        let total = amount * price

        //verifica se o resultado não e um número.
        if(isNaN(total)) {
            return alert("por favor, digite o valor corretamente para converter.")
        }

        //formatar o valor total.
        total = formatCurrencyBRL(total).replace("R$", "")

        //exibe o resultado total.
        result.textContent = `${total} Reais`


        //aplica a classe que exibe o footer para mostrar o resultado.
        footer.classList.add("show-result")
    } catch (error) {
        //romove a classe do footer reomvendo ele da tela.
        footer.classList.romove("show-result")

        console.log(error)
        alert("Ocorreu um erro, tente novamente mais tarde.")
    }
}

// Formata a moeda em Real Brasileiro.
function formatCurrencyBRL(value) {
    //converte para número para utilizar o toLocaleString para formatar no padrão BRL(R$ 00,00).
    return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    })
}


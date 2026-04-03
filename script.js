const buttons = document.querySelectorAll(".buttons");
const display = document.querySelector(".resultado p");

let expressao = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const valor = btn.innerText;

    if (btn.id === "zerar") {
      expressao = "";
      display.innerHTML = "0";
      return;
    }

    if (btn.id === "del") {
      expressao = expressao.slice(0, -1);
      display.innerText = expressao || "0";
      return;
    }

    if (btn.id === "sinal") {
      try {
        let conta = expressao.replace(/×/g, "*").replace(/÷/g, "/");

        display.innerHTML = eval(conta);
        expressao = display.innerHTML;
      } catch {
        display.innerHTML = "Erro";
        expressao = "";
      }
      return;
    }

    if (expressao === "" && ["+", "-", "×", "÷", "✕"].includes(valor)) {
      return;
    }

    expressao += valor;
    display.innerHTML = expressao;
  });
});
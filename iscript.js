// Pedido de pizza
document.querySelectorAll(".pedir").forEach((botao) => {
    botao.addEventListener("click", function () {
      const pizza = this.parentElement.querySelector("h3").innerText;
      alert(`Pedido realizado com sucesso!\nPizza: ${pizza}\nAgradecemos por escolher a PizzaShop!`);
    });
  });
  
  // Formulário de reservas
  document.getElementById("formReserva").addEventListener("submit", function (e) {
    e.preventDefault();
    const nome = this.nome.value;
    alert(`Obrigado pela reserva, ${nome}! Entraremos em contato em breve.`);
    this.reset();
  });
  
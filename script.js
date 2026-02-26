const inputNome = document.getElementById("input-nome");
const inputCargo = document.getElementById("input-cargo");
const inputDepartamento = document.getElementById("input-departamento");

const badgeNome = document.getElementById("badge-nome");
const badgeCargo = document.getElementById("badge-cargo");
const badgeDepartamento = document.getElementById("badge-departamento");

const badge = document.getElementById("badge");

const botao = document.getElementById("btn-gerar");

botao.addEventListener("click", function() {
    
    const nome = inputNome.value;
    const cargo = inputCargo.value;
    const departamento = inputDepartamento.value;
   
    badgeNome.textContent = nome;
    badgeCargo.textContent = cargo;
    badgeDepartamento.textContent = departamento;
  
    badge.style.borderColor = "rgba(0, 0, 0, 0.3)";

    if (departamento === "Design") {
        badge.style.backgroundColor = "purple";
    } 
    else if (departamento === "Desenvolvimento") {
        badge.style.backgroundColor = " rgb(13, 61, 134)";
    } 
    else {
        badge.style.backgroundColor = "white";
    }

});
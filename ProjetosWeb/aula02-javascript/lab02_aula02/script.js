const botao = document.getElementById("calcular");
const saida = document.getElementById("resultado");

botao.addEventListener("click", function () {
  // 1. Lê os três textos dos campos
  const t1 = document.getElementById("n1").value.trim();
  const t2 = document.getElementById("n2").value.trim();
  const t3 = document.getElementById("n3").value.trim();

  // 2. Rejeita se algum campo estiver vazio
  if (t1 === "" || t2 === "" || t3 === "") {
    saida.textContent = "Erro: campo vazio";
    return;
  }

  // 3. Converte para número
  const n1 = Number(t1);
  const n2 = Number(t2);
  const n3 = Number(t3);

  // 4. Valida números finitos entre 0 e 10
  const notaInvalida =
    !Number.isFinite(n1) || n1 < 0 || n1 > 10 ||
    !Number.isFinite(n2) || n2 < 0 || n2 > 10 ||
    !Number.isFinite(n3) || n3 < 0 || n3 > 10;

  if (notaInvalida) {
    saida.textContent = "Erro: nota fora da faixa";
    return;
  }

  // 5. Calcula média e classifica (>= 6 Aprovado; senão Recuperação)
  const media = (n1 + n2 + n3) / 3;
  const situacao = media >= 6 ? "Aprovado" : "Recuperação";

  // 6. Exibe média com duas casas decimais e situação
  saida.textContent = `Média ${media.toFixed(2)} - ${situacao}`;
});

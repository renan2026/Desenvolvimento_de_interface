const nomeInput = document.querySelector("#nome");
const nota1Input = document.querySelector("#nota1");
const nota2Input = document.querySelector("#nota2");
const nota3Input = document.querySelector("#nota3");
const botao = document.querySelector("#calcular");
const resultado = document.querySelector("#resultado");

function calcularMedia(a, b, c) {
  return (a + b + c) / 3;
}

function classificar(media) {
  if (media >= 7) return "Aprovado";
  if (media >= 5) return "Recuperação";
  return "Reprovado";
}

botao.addEventListener("click", () => {
  // 1. Leitura e verificação de campos obrigatórios
  const estudante = nomeInput.value.trim();
  if (
    !estudante ||
    nota1Input.value.trim() === "" ||
    nota2Input.value.trim() === "" ||
    nota3Input.value.trim() === ""
  ) {
    resultado.textContent = "Preencha todos os campos.";
    return;
  }

  // 2. Conversão das notas para número
  const n1 = Number(nota1Input.value);
  const n2 = Number(nota2Input.value);
  const n3 = Number(nota3Input.value);

  // 3. Validação da faixa de notas (0 a 10)
  const valores = [n1, n2, n3];
  const invalida = valores.some(
    (nota) => Number.isNaN(nota) || nota < 0 || nota > 10
  );

  if (invalida) {
    resultado.textContent = "Use notas entre 0 e 10.";
    return;
  }

  // 4. Cálculo da média e classificação
  const media = calcularMedia(n1, n2, n3);
  const situacao = classificar(media);

  // 5. Exibição na página
  resultado.textContent = `${estudante}: média ${media.toFixed(1)}. Situação: ${situacao}.`;
});
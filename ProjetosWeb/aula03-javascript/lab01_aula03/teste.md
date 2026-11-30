# Registro de testes Aula 3

| Caso | Dados de entrada | Resultado esperado | Resultado obtido | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Nome vazio, notas `8, 7, 9` | Preencha todos os campos. | Preencha todos os campos. | Passou |
| 2 | Mariana, notas `8, 7, 9` | Mariana: média 8.0. Situação: Aprovado. | Mariana: média 8.0. Situação: Aprovado. | Passou |
| 3 | Estudante com notas `-1, 7, 9` (ou `11`) | Use notas entre 0 e 10. | Use notas entre 0 e 10. | Passou |
| 4 | Estudante com notas `5, 5, 5` | Média 5.0; Recuperação | Média 5.0. Situação: Recuperação. | Passou |
| 5 | Estudante com notas `7, 7, 7` | Média 7.0; Aprovado | Média 7.0. Situação: Aprovado. | Passou |
| 6 | Estudante com notas `4, 4, 4` | Média 4.0; Reprovado | Média 4.0. Situação: Reprovado. | Passou |

## Reflexão final
- **Entrada:** `const estudante = nomeInput.value.trim();` (lê e higieniza o nome informado).
- **Decisão:** `const situacao = classificar(media);` (aplica as faixas de Aprovado, Recuperação e Reprovado).
- **Saída:** `resultado.textContent = ...` (atualiza a interface sem recarregar a página).
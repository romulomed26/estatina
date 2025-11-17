
const ldlInput = document.getElementById("ldlInput");
const riscoSelect = document.getElementById("riscoSelect");
const resultado = document.getElementById("resultado");
const tratamentoTexto = document.getElementById("tratamentoTexto");
const toggleBtn = document.getElementById("toggleTheme");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});

function sugerirTratamento(r) {
  if (r < 30) return "Estatina de moderada intensidade (atorvastatina 10–20 mg; rosuvastatina 5–10 mg).";
  if (r < 50) return "Estatina de alta intensidade (~50–55%).";
  if (r < 65) return "Estatina alta + Ezetimiba (~65%).";
  if (r < 85) return "Estatina alta + Ezetimiba + anti-PCSK9 (~85%).";
  return "Estatina alta + Ezetimiba + Ácido bempedoico + anti-PCSK9 (>90%).";
}

function atualizar() {
  const ldl = parseFloat(ldlInput.value);
  const meta = parseFloat(riscoSelect.value);

  if (!(ldl > 0) || !(meta > 0)) {
    resultado.innerHTML = "";
    tratamentoTexto.innerHTML = "";
    return;
  }

  let reducao = (((ldl - meta) / ldl) * 100).toFixed(1);
  if (reducao < 0) reducao = 0;

  resultado.innerHTML = `
    Meta: <strong>${meta} mg/dL</strong><br>
    Redução necessária: <strong>${reducao}%</strong>
  `;

  tratamentoTexto.innerHTML = sugerirTratamento(parseFloat(reducao));
}

ldlInput.addEventListener("input", atualizar);
riscoSelect.addEventListener("change", atualizar);

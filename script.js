document.getElementById("encryptBtn").addEventListener("click", async () => {
  const data = document.getElementById("inputData").value;
  if (!data) {
    alert("Digite algo para criptografar!");
    return;
  }

  try {
    const response = await fetch("https://back-end-encrypt-dados.vercel.app/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data })
    });

    const result = await response.json();
    document.getElementById("result").textContent = result.encrypted || "Erro ao criptografar";
  } catch (error) {
    console.error(error);
    document.getElementById("result").textContent = "Erro ao conectar com a API";
  }
});

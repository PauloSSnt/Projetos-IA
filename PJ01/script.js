// Botão do Hero
document.getElementById("cta-btn").addEventListener("click", () => {
    document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
});

// Formulário
document.getElementById("form-contato").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    document.getElementById("msg").textContent =
        `Obrigado, ${nome}! Entraremos em contato pelo e-mail ${email}.`;

    this.reset();
});
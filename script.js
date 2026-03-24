document.addEventListener("DOMContentLoaded", () => {

    const welcome = document.getElementById("welcomePopup");
    const conteudo = document.getElementById("conteudo");
    const sucesso = document.getElementById("popupSucesso");
    const limpeza = document.getElementById("popupLimpeza");
    const feedback = document.getElementById("feedback");

    const form = document.getElementById("formulario");

    const btnLimpar = document.getElementById("btnLimpar");
    const confirmar = document.getElementById("confirmar");
    const cancelar = document.getElementById("cancelar");

    function show(el) {
        el.classList.add("visivel");
        el.classList.remove("oculto");
    }

    function hide(el) {
        el.classList.add("oculto");
        el.classList.remove("visivel");
    }

    function showFeedback(msg) {
        feedback.textContent = msg;
        feedback.style.display = "block";

        setTimeout(() => {
            feedback.style.display = "none";
        }, 2000);
    }

    // Boas-vindas
    show(welcome);
    setTimeout(() => {
        hide(welcome);
        show(conteudo);
    }, 1000);

    // Envio
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const campos = form.querySelectorAll("input, select, textarea");
        let vazio = true;

        campos.forEach(c => {
            if (c.value.trim() !== "") vazio = false;
        });

        if (vazio) {
            showFeedback("Preencha os campos!");
            return;
        }

        show(sucesso);

        setTimeout(() => {
            hide(sucesso);
            form.reset();
        }, 2000);
    });

    // Limpeza
    btnLimpar.addEventListener("click", () => show(limpeza));

    confirmar.addEventListener("click", () => {
        form.reset();
        hide(limpeza);
    });

    cancelar.addEventListener("click", () => hide(limpeza));

});
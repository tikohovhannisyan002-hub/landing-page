const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");

const popupForm = document.getElementById("popupForm");
const popupFormMessage = document.getElementById("popupFormMessage");

/* ===== MAIN FORM ===== */
if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();

        if (!name || !phone || !email) {
            formMessage.textContent = "Пожалуйста, заполните обязательные поля.";
            formMessage.className = "form-message error";
            return;
        }

        formMessage.textContent = "Заявка успешно отправлена!";
        formMessage.className = "form-message success";

        leadForm.reset();
    });
}

/* ===== POPUP FORM ===== */
if (popupForm) {
    popupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("popupName").value.trim();
        const phone = document.getElementById("popupPhone").value.trim();
        const email = document.getElementById("popupEmail").value.trim();

        if (!name || !phone || !email) {
            popupFormMessage.textContent = "Пожалуйста, заполните обязательные поля.";
            popupFormMessage.className = "form-message error";
            return;
        }

        popupFormMessage.textContent = "Заявка успешно отправлена.";
        popupFormMessage.className = "form-message success";

        popupForm.reset();
    });
}
const openPopup = document.getElementById("openPopup");
const closePopup = document.getElementById("closePopup");
const popupOverlay = document.getElementById("popupOverlay");

/* ===== OPEN POPUP ===== */
if (openPopup) {
    openPopup.addEventListener("click", function () {
        popupOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

/* ===== CLOSE POPUP ===== */
if (closePopup) {
    closePopup.addEventListener("click", function () {
        popupOverlay.classList.remove("active");
        document.body.style.overflow = "";
    });
}

/* ===== CLOSE BY CLICK OUTSIDE ===== */
if (popupOverlay) {
    popupOverlay.addEventListener("click", function (e) {
        if (e.target === popupOverlay) {
            popupOverlay.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
}
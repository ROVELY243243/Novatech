/* =========================================================
   NOVATECH
   JAVASCRIPT PRINCIPAL
========================================================= */


/* =========================================================
   1. ANNÉE AUTOMATIQUE
========================================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   2. MODE SOMBRE
========================================================= */

const themeToggle = document.getElementById("themeToggle");


if (themeToggle) {

    /*
        On vérifie si un thème a déjà été enregistré
        dans le navigateur.
    */

    const savedTheme = localStorage.getItem("novatech-theme");


    /*
        Si l'utilisateur avait choisi le mode sombre
    */

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Activer le mode clair"
        );

    }


    /*
        Quand l'utilisateur clique sur le bouton
    */

    themeToggle.addEventListener(
        "click",
        function () {

            document.body.classList.toggle("dark");


            /*
                On vérifie si le mode sombre
                est actuellement actif.
            */

            const darkModeActive =
                document.body.classList.contains("dark");


            if (darkModeActive) {

                /*
                    Enregistrer le choix
                */

                localStorage.setItem(
                    "novatech-theme",
                    "dark"
                );


                /*
                    Modifier l'icône
                */

                themeToggle.textContent = "☀️";


                /*
                    Accessibilité
                */

                themeToggle.setAttribute(
                    "aria-label",
                    "Activer le mode clair"
                );

            } else {

                /*
                    Enregistrer le mode clair
                */

                localStorage.setItem(
                    "novatech-theme",
                    "light"
                );


                /*
                    Modifier l'icône
                */

                themeToggle.textContent = "🌙";


                /*
                    Accessibilité
                */

                themeToggle.setAttribute(
                    "aria-label",
                    "Activer le mode sombre"
                );

            }

        }
    );

}


/* =========================================================
   3. MESSAGE DE DÉMARRAGE
========================================================= */

console.log(
    "🚀 NovaTech est chargé avec succès."
);


/* =========================================================
   4. VÉRIFICATION DU DOM
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "✅ DOM NovaTech prêt."
        );

    }
);
/* =========================================================
   FORMULAIRE DE CONTACT - VERSION TEST
========================================================= */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


if (contactForm && formMessage) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const message =
                document.getElementById("message").value.trim();


            if (
                name === "" ||
                email === "" ||
                message === ""
            ) {

                formMessage.textContent =
                    "Veuillez remplir tous les champs.";

                formMessage.className =
                    "form-message error";

                return;
            }


            formMessage.textContent =
                "✅ Message envoyé avec succès. Ceci est une démonstration.";

            formMessage.className =
                "form-message success";


            contactForm.reset();

        }
    );

}

/* =========================================================
   NOVATECH
   MENU MOBILE
========================================================= */


/* =========================================================
   RÉCUPÉRATION DES ÉLÉMENTS
========================================================= */

const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");


/* =========================================================
   VÉRIFICATION
========================================================= */

if (menuToggle && navbar) {


    /* =====================================================
       OUVRIR / FERMER LE MENU
    ===================================================== */

    menuToggle.addEventListener(
        "click",
        function () {

            navbar.classList.toggle("show");


            const menuIsOpen =
                navbar.classList.contains("show");


            /* =============================================
               MENU OUVERT
            ============================================= */

            if (menuIsOpen) {

                menuToggle.textContent = "✕";

                menuToggle.setAttribute(
                    "aria-label",
                    "Fermer le menu"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }


            /* =============================================
               MENU FERMÉ
            ============================================= */

            else {

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-label",
                    "Ouvrir le menu"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }
    );


    /* =====================================================
       FERMER LE MENU APRÈS UN CLIC SUR UN LIEN
    ===================================================== */

    const navigationLinks =
        navbar.querySelectorAll("a");


    navigationLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    navbar.classList.remove("show");

                    menuToggle.textContent = "☰";

                    menuToggle.setAttribute(
                        "aria-label",
                        "Ouvrir le menu"
                    );

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        }
    );


    /* =====================================================
       FERMER LE MENU SI ON CLIQUE EN DEHORS
    ===================================================== */

    document.addEventListener(
        "click",
        function (event) {

            const clickInsideMenu =
                navbar.contains(event.target);

            const clickOnButton =
                menuToggle.contains(event.target);


            if (
                !clickInsideMenu &&
                !clickOnButton &&
                navbar.classList.contains("show")
            ) {

                navbar.classList.remove("show");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-label",
                    "Ouvrir le menu"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }
    );


    /* =====================================================
       FERMER LE MENU AVEC LA TOUCHE ÉCHAP
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                navbar.classList.contains("show")
            ) {

                navbar.classList.remove("show");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-label",
                    "Ouvrir le menu"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.focus();

            }

        }
    );


    /* =====================================================
       GESTION DE L'ARIA AU DÉMARRAGE
    ===================================================== */

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

}
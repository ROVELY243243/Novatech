/* =========================================================
   NOVATECH
   FAQ INTERACTIVE
========================================================= */


/* =========================================================
   ATTENDRE LE CHARGEMENT DU DOM
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initFAQ();

    }
);


/* =========================================================
   INITIALISATION DE LA FAQ
========================================================= */

function initFAQ() {

    const faqItems =
        document.querySelectorAll(".faq-item");


    /*
        Si la page ne contient aucune FAQ,
        on arrête simplement.
    */

    if (faqItems.length === 0) {
        return;
    }


    faqItems.forEach(
        function (item) {

            const question =
                item.querySelector(".faq-question");


            if (!question) {
                return;
            }


            question.addEventListener(
                "click",
                function () {

                    const isActive =
                        item.classList.contains("active");


                    /*
                        Fermer toutes les autres questions
                        avant d'ouvrir celle sélectionnée.
                    */

                    faqItems.forEach(
                        function (otherItem) {

                            otherItem.classList.remove(
                                "active"
                            );


                            const otherQuestion =
                                otherItem.querySelector(
                                    ".faq-question"
                                );


                            if (otherQuestion) {

                                otherQuestion.setAttribute(
                                    "aria-expanded",
                                    "false"
                                );

                            }

                        }
                    );


                    /*
                        Si la question n'était pas ouverte,
                        on l'ouvre.
                    */

                    if (!isActive) {

                        item.classList.add(
                            "active"
                        );


                        question.setAttribute(
                            "aria-expanded",
                            "true"
                        );

                    }

                }
            );

        }
    );

}
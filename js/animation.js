/* =========================================================
   NOVATECH
   ANIMATIONS + COMPTEURS
========================================================= */


/* =========================================================
   1. ATTENDRE QUE LA PAGE SOIT CHARGÉE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initRevealAnimations();

        initCounters();

    }
);


/* =========================================================
   2. ANIMATION D'APPARITION
========================================================= */

function initRevealAnimations() {

    /*
        On récupère plusieurs éléments importants
        de la page.
    */

    const elements = document.querySelectorAll(
        ".section-heading, " +
        ".service-card, " +
        ".about-visual, " +
        ".about-content, " +
        ".cta-content, " +
        ".stat"
    );


    /*
        S'il n'y a aucun élément, on arrête.
    */

    if (elements.length === 0) {
        return;
    }


    /*
        On ajoute la classe reveal.
    */

    elements.forEach(
        function (element, index) {

            element.classList.add("reveal");

            /*
                Petit décalage pour que les éléments
                n'apparaissent pas exactement ensemble.
            */

            element.style.transitionDelay =
                (index * 0.06) + "s";

        }
    );


    /*
        Création de l'observateur.
    */

    const observer =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(
                    function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.15
            }
        );


    /*
        On observe tous les éléments.
    */

    elements.forEach(
        function (element) {

            observer.observe(element);

        }
    );

}


/* =========================================================
   3. COMPTEURS
========================================================= */

function initCounters() {

    /*
        Sélection des statistiques.
    */

    const counters =
        document.querySelectorAll(
            ".stat strong[data-target]"
        );


    /*
        S'il n'y a aucun compteur,
        on arrête la fonction.
    */

    if (counters.length === 0) {
        return;
    }


    /*
        Observer permettant de démarrer
        les compteurs seulement quand
        la section devient visible.
    */

    const counterObserver =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(
                    function (entry) {

                        if (entry.isIntersecting) {

                            startCounter(
                                entry.target
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.5
            }
        );


    counters.forEach(
        function (counter) {

            counterObserver.observe(counter);

        }
    );

}


/* =========================================================
   4. ANIMATION D'UN COMPTEUR
========================================================= */

function startCounter(counter) {

    /*
        Vérifie si le compteur a déjà démarré.
    */

    if (
        counter.dataset.started === "true"
    ) {

        return;

    }


    counter.dataset.started = "true";


    /*
        Valeur finale.
    */

    const target =
        Number(
            counter.getAttribute("data-target")
        );


    /*
        Protection contre les mauvaises valeurs.
    */

    if (
        Number.isNaN(target) ||
        target < 0
    ) {

        return;

    }


    /*
        Valeur de départ.
    */

    let current = 0;


    /*
        Durée approximative de l'animation.
    */

    const duration = 1600;


    /*
        Nombre d'étapes.
    */

    const steps = 60;


    /*
        Progression par étape.
    */

    const increment =
        target / steps;


    /*
        Intervalle.
    */

    const interval =
        duration / steps;


    const timer =
        setInterval(
            function () {

                current += increment;


                /*
                    Si la valeur est arrivée
                    ou dépassée.
                */

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }


                /*
                    Affichage sans décimales.
                */

                counter.textContent =
                    Math.floor(current) + "+";

            },
            interval
        );

}
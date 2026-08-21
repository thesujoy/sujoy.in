/* =====================================================
   SUJOY EMAIL POOL
===================================================== */

const SUJOY_EMAILS = [
    "torque@sujoy.in",
    "ion@sujoy.in",
    "atom@sujoy.in",
    "pH@sujoy.in",
    "mole@sujoy.in",
    "resistance@sujoy.in",
    "wave@sujoy.in",
    "proton@sujoy.in",
    "helium@sujoy.in"
];


/* Pick one email for this page load */

const SUJOY_ACTIVE_EMAIL =
    SUJOY_EMAILS[
        Math.floor(
            Math.random() * SUJOY_EMAILS.length
        )
    ];


/* Apply email everywhere */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        /* visible email text */

        document
            .querySelectorAll("[data-sujoy-email]")
            .forEach(element => {

                element.textContent =
                    SUJOY_ACTIVE_EMAIL;

            });


        /* mailto links */

        document
            .querySelectorAll("[data-sujoy-mailto]")
            .forEach(element => {

                element.href =
                    "mailto:" + SUJOY_ACTIVE_EMAIL;

            });

    }
);

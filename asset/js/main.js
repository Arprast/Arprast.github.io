$(document).ready(function () {

    const form = $("#contactForm");
    const status = $("#formStatus");

    if (form.length) {
        form.on("submit", function (e) {
            e.preventDefault();

            status
                .removeClass()
                .addClass("text-primary")
                .html("Sending...");

            setTimeout(() => {
                status
                    .removeClass()
                    .addClass("text-success")
                    .html("Your message has been sent! (Demo only)");
            }, 1000);
        });
    }

});

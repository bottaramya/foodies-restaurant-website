document.addEventListener("DOMContentLoaded", function () {

    function scrollToContact() {
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    }

    window.scrollToContact = scrollToContact;

    const form = document.getElementById("contactForm");
    const successMsg = document.getElementById("successMsg");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        // Show inline success message
        successMsg.textContent = "Message sent successfully! 🎉";

        // Remove message after 3 seconds
        setTimeout(() => {
            successMsg.textContent = "";
        }, 3000);

        form.reset();
    });

});
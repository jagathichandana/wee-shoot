// 1. Smooth Scrolling for Navigation Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        window.scrollTo({
            top: targetSection.offsetTop - 70, // Header ఎత్తుకు తగ్గట్లు అడ్జస్ట్ చేయడానికి
            behavior: 'smooth'
        });
    });
});

// 2. Contact Form Handling
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // ఫామ్ లోని వివరాలను తీసుకోవడం
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // ఇక్కడ మీరు బ్యాక్ ఎండ్ (Node.js) కి డేటా పంపవచ్చు
        // ఉదాహరణకు, ఒక అలర్ట్ మెసేజ్ చూపిస్తున్నాము
        alert(`ధన్యవాదాలు ${name}! మీ సందేశం విజయవంతంగా అందింది. త్వరలోనే మిమ్మల్ని సంప్రదిస్తాము.`);
        
        // ఫామ్ ని రీసెట్ చేయడం
        this.reset();
    });
}
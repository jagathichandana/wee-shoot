document.querySelector('.contact-form').addEventListener('submit', async function (e) {
    e.preventDefault(); // Prevent page reload

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    try {
        const response = await fetch('http://localhost:3000/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });

        if (response.ok) {
            alert('Message saved successfully!');
            this.reset(); // Clear the form
        } else {
            alert('Failed to save message.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Server connection error.');
    }
});
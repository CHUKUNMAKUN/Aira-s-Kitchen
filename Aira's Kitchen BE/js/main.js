document.getElementById('bookingForm').addEventListener('submit', async function(event) {
    event.preventDefault(); // Stop normal form from sending and refreshing page
    
    // Get form data
    const bookingData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        guests: document.getElementById('guests').value,
        table_number: document.getElementById('tableNumber').value,
        requests: document.getElementById('requests').value
    };
    
    try {
        // Send POST request to backend
        const response = await fetch('http://localhost:3000/api/book', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookingData)
        });

        if (response.ok) {
            // Show a simple success alert as confirmation
            alert("Thank you, " + bookingData.name + "! Your table at Aira's Kitchen has been reserved.");
            
            // Clear the form
            document.getElementById('bookingForm').reset();
        } else {
            // Server responded with an error status
            const errorData = await response.json();
            alert("Oops! Something went wrong: " + (errorData.error || "Please try again later."));
        }
    } catch (error) {
        console.error('Error submitting booking:', error);
        // Network or fetch error
        alert("Oops! Could not connect to the server. Please ensure the backend is running.");
    }
});

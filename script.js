// --- Core App Variables ---
const emergencyButton = document.getElementById('emergency-button');
const statusMessage = document.getElementById('status-message');
const ALARM_SOUND = new Audio('alarm.mp3'); // In a real app, you would include an alarm sound file

let isEmergencyActive = false;
let locationData = {
    latitude: null,
    longitude: null,
    accuracy: null,
};

// --- Geolocation Function ---
function getLocation() {
    if (navigator.geolocation) {
        statusMessage.textContent = 'Acquiring secure location...';
        navigator.geolocation.getCurrentPosition(
            (position) => {
                locationData.latitude = position.coords.latitude;
                locationData.longitude = position.coords.longitude;
                locationData.accuracy = position.coords.accuracy;
                sendSecureAlert();
            },
            (error) => {
                console.error("Geolocation Error: ", error.message);
                // Fallback action if location fails (e.g., send a text without location)
                statusMessage.textContent = `Location access denied/failed. Sending alert without precise location.`;
                sendSecureAlert(false); // Send without location
            },
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    } else {
        alert("Geolocation is not supported by this browser. Cannot send location.");
        sendSecureAlert(false); // Send without location
    }
}

// --- Emergency Alert Function (Simulated) ---
function sendSecureAlert(withLocation = true) {
    let message = '🚨 HerSOS Emergency Alert! ';

    if (withLocation) {
        // Create a Google Maps link for easy access
        const mapLink = `https://www.google.com/maps/search/?api=1&query=${locationData.latitude},${locationData.longitude}`;
        
        message += `I am in danger! My current location is: ${mapLink}. `;
        message += `(Accuracy: ~${Math.round(locationData.accuracy)} meters).`;
    } else {
        message += `I am in danger! Location could not be determined. Please call me immediately.`;
    }

    // --- ALARM SIMULATION ---
    // This is where a loud alarm would be triggered on the user's phone
    // ALARM_SOUND.loop = true;
    // ALARM_SOUND.play();

    // --- SECURE BACKEND API CALL SIMULATION ---
    
    // In a real application, you would send a POST request to a secure backend server.
    /* fetch('/api/trigger-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            message: message,
            contacts: ['contact1@example.com', '1234567890'], // Securely retrieved from user's profile
            timestamp: new Date().toISOString()
        })
    })
    .then(response => {
        if (response.ok) {
            statusMessage.textContent = '✅ Alert SENT to all contacts via SMS/Email and Alarm is ringing!';
        } else {
            statusMessage.textContent = '❌ Alert failed to send. Try again or call 911.';
        }
    })
    .catch(error => {
        console.error('API Error:', error);
        statusMessage.textContent = '❌ Network error. Alert might not have sent.';
    });
    */

    // --- DEMO OUTPUT ---
    const locationText = withLocation ? 
        `Latitude: ${locationData.latitude}, Longitude: ${locationData.longitude}` : 
        'Location Unknown';
    
    console.log("--- DEMO ALERT TRIGGERED ---");
    console.log(`Message to be sent: ${message}`);
    console.log(`Time: ${new Date().toLocaleTimeString()}`);
    console.log(`Location Data: ${locationText}`);
    console.log("----------------------------");
    
    statusMessage.innerHTML = `🚨 **ALERT SENT!** Check console for details. Location: **${withLocation ? 'Sent' : 'Failed'}**`;
    emergencyButton.style.backgroundColor = 'var(--red-alert)';
    emergencyButton.textContent = 'ALERT ACTIVE';
}

// --- Main Trigger Function ---
function triggerEmergency() {
    if (isEmergencyActive) {
        // Prevent double-clicking
        statusMessage.textContent = 'Alert already active. Hold on.';
        return;
    }
    
    isEmergencyActive = true;
    emergencyButton.textContent = 'SENDING...';
    
    // 1. Get the current location
    getLocation();
}
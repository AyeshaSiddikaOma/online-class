function updateClock() {
  const now = new Date();
  // Formats only the time portion (e.g., "2:30:15 PM")
  document.getElementById('clock').textContent = now.toLocaleTimeString();
}

// Run the function immediately on load
updateClock(); 

// Refresh the time every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);

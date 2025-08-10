// Load Casualty Data (Example: OHCHR CSV)
async function loadCasualties() {
    try {
        const response = await fetch("https://raw.githubusercontent.com/databrew/ohchr-ukraine-data/main/data/casualties.csv");
        const text = await response.text();
        const rows = text.split("\n").slice(1);
        const dates = [];
        const numbers = [];
        rows.forEach(row => {
            const cols = row.split(",");
            if (cols[0] && cols[1]) {
                dates.push(cols[0]);
                numbers.push(parseInt(cols[1]));
            }
        });

        document.getElementById("casualties").innerText = numbers[numbers.length - 1].toLocaleString();

        const ctx = document.getElementById("casualtyChart").getContext("2d");
        new Chart(ctx, {
            type: "line",
            data: {
                labels: dates,
                datasets: [{
                    label: "Civilian Casualties",
                    data: numbers,
                    borderColor: "red",
                    fill: false
                }]
            }
        });
    } catch (err) {
        console.error("Error loading casualty data:", err);
    }
}

// Load Equipment Loss Data (Oryx)
async function loadEquipmentLosses() {
    try {
        const response = await fetch("https://raw.githubusercontent.com/your-github/oryx-ukraine-data/main/equipment_losses.json");
        const data = await response.json();
        document.getElementById("equipment").innerText = data.total.toLocaleString();
    } catch (err) {
        console.error("Error loading equipment loss data:", err);
    }
}

// Initialize Map
function initMap() {
    const map = L.map('map').setView([48.3794, 31.1656], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    fetch("https://raw.githubusercontent.com/your-github/acled-ukraine-data/main/incidents.geojson")
        .then(res => res.json())
        .then(data => {
            L.geoJSON(data, {
                onEachFeature: (feature, layer) => {
                    if (feature.properties && feature.properties.notes) {
                        layer.bindPopup(feature.properties.notes);
                    }
                }
            }).addTo(map);
        });
}

// Run all
loadCasualties();
loadEquipmentLosses();
initMap();

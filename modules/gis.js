let gisMap = L.map('gisMap').setView([43.3500, 76.9000], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(gisMap);

L.marker([43.347, 76.905]).addTo(gisMap).bindPopup("Бурулдайские курганы");

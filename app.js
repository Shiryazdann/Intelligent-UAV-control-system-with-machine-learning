// ===================== ПЕРЕКЛЮЧЕНИЕ МОДУЛЕЙ =====================
function showModule(name) {
    document.querySelectorAll(".module").forEach(m => m.style.display = "none");
    document.getElementById(name).style.display = "block";
}

showModule("uav");

// ===================== МОДУЛЬ БПЛА =====================
let map = L.map('map').setView([43.238949, 76.889709], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

let path = [
    [43.238949, 76.889709],
    [43.239500, 76.890200],
    [43.240100, 76.891000],
    [43.240200, 76.892200],
    [43.239400, 76.893000]
];

let polyline = L.polyline(path, { color: 'blue' }).addTo(map);
let drone = L.marker(path[0]).addTo(map);

let errorChart = new Chart(document.getElementById("errorChart"), {
    type: "line",
    data: {
        labels: [],
        datasets: [
            { label: "EKF ошибка", data: [], borderColor: "red", borderWidth: 2, fill: false },
            { label: "LSTM ошибка", data: [], borderColor: "green", borderWidth: 2, fill: false }
        ]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

let step = 0;

document.getElementById("startBtn").onclick = () => {
    step = 0;
    errorChart.data.labels = [];
    errorChart.data.datasets[0].data = [];
    errorChart.data.datasets[1].data = [];
    
    let interval = setInterval(() => {
        if (step >= path.length) return clearInterval(interval);

        drone.setLatLng(path[step]);

        let ekfErr = Math.random() * 5;
        let lstmErr = Math.random() * 3;

        errorChart.data.labels.push(step);
        errorChart.data.datasets[0].data.push(ekfErr);
        errorChart.data.datasets[1].data.push(lstmErr);

        errorChart.update();

        step++;
    }, 1000);
};
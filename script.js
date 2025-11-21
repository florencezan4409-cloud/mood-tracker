const messages = {
    senang: ["Kamu terlihat bersinar hari ini ✨", "Tetap bahagia yaa 😊", "Semoga momen ini berlangsung selamanya!", "Nikmati setiap momen bahagianya ya"],
    capek: ["Istirahat dulu yaa 😴", "Kamu hebat sudah bertahan hari ini 🤍", "Tubuhmu butuh pelukan dan tidur 🛌", "Cerita dong kenapa kamu capek"],
    sedih: ["Dunia  tidak memintamu untuk selalu kuat kok", "Pelan pelan yaa… semuanya akan baik 🕊️", "Kamu nggak sendirian 🤍", "Peluk jauh dariku"],
    stres: ["Tarik napas dulu.. kamu kuat 💛", "Ambil jeda sebentar ya 🌿", "Kamu berhak tenang 🫶", "Ambil waktu yang kamu butuhkan, besok kita coba lagi"],
    kesal: ["Santai, kamu sudah berusaha sekuat tenaga", "Hadapi pelan-pelan ya, aku disini kok", "Jangan biarkan 1 hal merusak harimu 🍃"],
    ngantuk: ["Cicil tidur yuk 😴", "Minum air hangat duluu 🫖", "Matamu butuh istirahat 🌙"],
    sakit: ["Semoga cepat sembuh ya 🤒", "Jangan lupa minum air dan istirahat ☁️", "Kalau makin parah, cek dokter ya 🩺", "Jangan dipaksakan ya, kesehatanmu yang utama", "Kalau butuh bantuan just calling me😉"]
};

function saveMood() {
    let mood = document.getElementById("mood").value;
    let reason = document.getElementById("reason").value;

    if (!mood) return alert("Pilih mood dulu ya!");

    let moodData = {
        mood,
        reason,
        date: new Date().toLocaleString()
    };

    let history = JSON.parse(localStorage.getItem("moodHistory")) || [];
    history.push(moodData);
    localStorage.setItem("moodHistory", JSON.stringify(history));

    // Random message
    let randomMsg = messages[mood][Math.floor(Math.random() * messages[mood].length)];
    document.getElementById("result").innerText = `Mood: ${mood}\n${randomMsg}`;

    loadHistory();
    updateChart();
}



// ==== HISTORY ====
function loadHistory() {
    let history = JSON.parse(localStorage.getItem("moodHistory")) || [];
    let list = document.getElementById("history");
    list.innerHTML = "";

    history.forEach(item => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${item.mood}</strong> — ${item.reason} <br><small>${item.date}</small>`;
        list.appendChild(li);
    });
}



// ==== GRAFIK ====
let chart;

function updateChart() {
    let history = JSON.parse(localStorage.getItem("moodHistory")) || [];

    let counts = {
        senang: 0, capek: 0, sedih: 0, stres: 0, kesal: 0, ngantuk: 0, sakit: 0
    };

    history.forEach(h => counts[h.mood]++);

    let ctx = document.getElementById("moodChart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(counts),
            datasets: [{
                label: "Jumlah Mood",
                data: Object.values(counts)
            }]
        }
    });
}



// ==== DARK MODE ====
document.getElementById("darkToggle").onclick = () => {
    document.body.classList.toggle("dark");
};



// load on start
loadHistory();
updateChart();

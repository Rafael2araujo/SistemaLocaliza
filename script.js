const botao = document.getElementById("btnLocalizar");
const mapa = document.getElementById("mapa");

botao.addEventListener("click", () => {
    if (navigator.geolocation) {
        mapa.innerHTML = "📍 Obtendo localização...";

        navigator.geolocation.getCurrentPosition((pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            mapa.innerHTML = `
                📍 Sua localização:<br>
                Latitude: ${lat}<br>
                Longitude: ${lon}
            `;
        });

    } else {
        mapa.innerHTML = "Geolocalização não suportada.";
    }
});
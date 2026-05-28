
const map = L.map('map').setView([19.3,-99.6],8);

const baseLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const esri = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
	attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
});

const baseMaps = {
    "OSM": baseLayer,
    "Base de ESRI": esri
};

// -----------------------------
// Layers WMS
// -----------------------------
const capa1 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:areas_urbanas',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa2 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Clima_tamaulipas',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa3 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Clima_reserva',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa4 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:edafologia',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa5 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:edafología_reserva_biosfera',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa6 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:grado_degradacion_suelo',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa7 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:humedad',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});


const capa8 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Índice_peligro_sustancias_tóxicas_municipio',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa9 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Limite_estatal',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa10 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Localidades',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa11 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:División_municipal',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa12 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:uso_suelo_y_vegetación_tamaulipas',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa13 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Uso_suelo_y_vegetación_valle_Jaumave',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa14 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:Tipos_vegetación_reserva_biosfera',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});

const capa15 = L.tileLayer.wms("http://localhost:8080/geoserver/clase_ides_2026/wms", {
    layers:'clase_ides_2026:viviendas_indígenas',
    format: 'image/png',
    transparent: true,
    attribution: "MAEG A.Estrada"
});


// -----------------------------
// Función popup genérica
// -----------------------------
function popup(feature, layer) {
    if (feature.properties) {
        // Muestra solo tres atributos si existen
        const keys = Object.keys(feature.properties).slice(0, 5);
        let content = "";
        keys.forEach(k => {
            content += `<strong>${k}:</strong> ${feature.properties[k]}<br>`;
        });
        layer.bindPopup(content);
    }
}






// -----------------------------
// Capas GeoJSON locales
// -----------------------------
// Ejemplo: asegúrate de tener los archivos en la carpeta del HTML

// 1️⃣ Capa Edomex
var edomex_popup = L.geoJson(edomex, { onEachFeature: popup });





// -----------------------------
// Control de capas
// -----------------------------
const overlayers = {
    "Mapa 1: Áreas urbanas": capa1,
    "Mapa 2: Clima_tamaulipas": capa2,
    "Mapa 3: Clima_reserva": capa3,
    "Mapa 4: Edafología": capa4,
    "Mapa 5: Edafología_reserva_biosfera": capa5,
    "Mapa 6: Grado_degradacion_suelo": capa6,
    "Mapa 7: Húmedad": capa7,
    "Mapa 8: Índice_peligro_sustancias_tóxicas_municipio": capa8,
    "Mapa 9: Límite estatal": capa9,
    "Mapa 10: Localidades": capa10,
    "Mapa 11: Municipios": capa11,
    "Mapa 12: Uso_suelo_y_vegetación_tamaulipas": capa12,
    "Mapa 13: uso_suelo_y_vegetación_Valle_Jaumave": capa13,
    "Mapa 14: Tipos_vegetación_reserva": capa14,
    "Mapa 15: Viviendas índigenas": capa15,
    "Edomex (GeoJSON)": edomex_popup
};

L.control.layers(baseMaps, overlayers).addTo(map);

// -----------------------------
// Escala y Norte
// -----------------------------
L.control.scale({ position: 'bottomleft' }).addTo(map);

// símbolo norte (simple)
const north = L.control({ position: "topright" });
north.onAdd = function(map) {
    const div = L.DomUtil.create("div", "info legend");
    div.innerHTML = '<img src="file:///C:/Users/tempo/OneDrive/Documentos/clases%202026%20A/IDES/SITIO%20IDE%20METEPEC/geovis/layers/norte.png" style="width:100px;">';
    return div;
};
north.addTo(map);
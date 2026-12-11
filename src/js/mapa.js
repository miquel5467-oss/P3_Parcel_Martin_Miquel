import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import zones from '../data/zones-mallorca.json';
import { ZONES } from './zones.js';


const mapa = L.map('mapa', {
  zoomControl: false,
  attributionControl: false,
  dragging: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  keyboard: false,
  touchZoom: false,
  zoomSnap: 0.1
});

const estilBase = { color: '#f6efe3', weight: 2, fillColor: '#1d5e63', fillOpacity: 1 };
const estilActiu = { color: '#f6efe3', weight: 2.5, fillColor: '#b98d3a', fillOpacity: 1 };

const panell = {
  img: document.getElementById('panell-img'),
  nom: document.getElementById('panell-nom'),
  plats: document.getElementById('panell-plats'),
  enllac: document.getElementById('panell-enllac')
};


function mostraZona(id) {
  const zona = ZONES[id];
  panell.img.src = zona.img;
  panell.img.alt = 'Paisatge de ' + zona.nom;
  panell.nom.textContent = zona.nom;
  panell.plats.innerHTML = '';
  zona.plats.forEach(([tipus, plat]) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = tipus;
    li.append(span, plat);
    panell.plats.append(li);
  });
  panell.enllac.href = zona.pagina;
  panell.enllac.textContent = 'Veure el menú de ' + zona.nom;
}


const capa = L.geoJSON(zones, {
  style: estilBase,
  onEachFeature: (zona, layer) => {
    layer.bindTooltip(zona.properties.nom, { sticky: true, className: 'etiqueta-zona', direction: 'top', offset: [0, -8] });
    layer.on('mouseover', () => {
      capa.resetStyle();
      layer.setStyle(estilActiu);
      layer.bringToFront();
      mostraZona(zona.properties.id);
    });
    layer.on('mouseout', () => layer.setStyle(estilBase));
    layer.on('click', () => {
      window.location.href = zona.properties.pagina;
    });
  }
}).addTo(mapa);


function ajusta() {
  mapa.invalidateSize();
  mapa.fitBounds(capa.getBounds(), { padding: [12, 12] });
}

window.addEventListener('resize', ajusta);
ajusta();
mostraZona('palma');


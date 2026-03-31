import { useEffect } from "react";
import L from "leaflet";

import "leaflet/dist/leaflet.css";

import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";

import "leaflet.heat";

import "leaflet-draw/dist/leaflet.draw";
import "leaflet-draw/dist/leaflet.draw.css";

import {
    GOOGLE_HYBRID_MAP,
    GOOGLE_STREET_MAP,
    OPEN_STREET_MAP,
    SATELLITE_MAP,
    CARTO_DB_POSITRON,
    CARTO_DB_DARK_MATTER,
    CYCLOSM
} from "@/Constants/basemap";

const useMapFrontpageStatic = () => {
    useEffect(() => {

        const coorBali = [-8.198517680287658, 115.10051848149178];

        const map = L.map("maps", {
            center: coorBali,
            zoom: 10,
            layers: [GOOGLE_HYBRID_MAP]
        });

        /*
        =========================
        CUSTOM ICONS
        =========================
        */
        
        // Ikon untuk Kabupaten (Gunakan pin lokasi standar kustom)
        const iconRegency = L.icon({
            iconUrl: '/assets/icons/markers/location-pin.png', // Menggunakan aset yang tersedia
            iconSize: [32, 37],
            iconAnchor: [16, 37],
            popupAnchor: [0, -35]
        });

        // Ikon untuk Gunung (Bisa diganti dengan path gambar gunung Anda)
        const iconMountain = L.icon({
            iconUrl: '/assets/icons/markers/mountain.png', // Pastikan file ini ada
            iconSize: [35, 35],
            iconAnchor: [17, 35],
            popupAnchor: [0, -30]
        });

        // Ikon untuk Danau (Bisa diganti dengan path gambar danau/air Anda)
        const iconLake = L.icon({
            iconUrl: '/assets/icons/markers/lake.png', // Pastikan file ini ada
            iconSize: [35, 35],
            iconAnchor: [17, 35],
            popupAnchor: [0, -30]
        });

        /*
        =========================
        BASEMAP
        =========================
        */

        const baseMaps = {
            "OpenStreetMap": OPEN_STREET_MAP,
            "Google Street": GOOGLE_STREET_MAP,
            "Satellite": SATELLITE_MAP,
            "Hybrid": GOOGLE_HYBRID_MAP,
            "Carto Light": CARTO_DB_POSITRON,
            "Carto Dark": CARTO_DB_DARK_MATTER,
            "CyclOSM": CYCLOSM
        };

        /*
        =========================
        VECTOR LAYER
        =========================
        */

        // 1. Kabupaten di Bali
        const regencyLayer = L.layerGroup();
        const regencies = [
            { name: "Denpasar", coords: [-8.6705, 115.2126] },
            { name: "Badung", coords: [-8.5118, 115.1764] },
            { name: "Gianyar", coords: [-8.5395, 115.3216] },
            { name: "Buleleng", coords: [-8.1985, 115.1005] },
            { name: "Tabanan", coords: [-8.5411, 115.1252] },
            { name: "Jembrana", coords: [-8.3585, 114.6269] },
            { name: "Karangasem", coords: [-8.4448, 115.6076] },
            { name: "Bangli", coords: [-8.4552, 115.3524] },
            { name: "Klungkung", coords: [-8.5369, 115.4032] }
        ];
        regencies.forEach(r => {
            L.marker(r.coords, { icon: iconRegency })
                .bindPopup(`<b>Kabupaten:</b> ${r.name}`)
                .addTo(regencyLayer);
        });

        // 2. Gunung
        const mountainLayer = L.layerGroup();
        const mountains = [
            { name: "Gunung Agung", coords: [-8.342, 115.508] },
            { name: "Gunung Batur", coords: [-8.241, 115.375] },
            { name: "Gunung Abang", coords: [-8.278, 115.391] },
            { name: "Gunung Batukaru", coords: [-8.337, 115.086] }
        ];
        mountains.forEach(m => {
            L.marker(m.coords, { icon: iconMountain })
                .bindPopup(`<b>Gunung:</b> ${m.name}`)
                .addTo(mountainLayer);
        });

        // 3. Danau
        const lakeLayer = L.layerGroup();
        const lakes = [
            { name: "Danau Batur", coords: [-8.272, 115.401] },
            { name: "Danau Beratan", coords: [-8.275, 115.166] },
            { name: "Danau Buyan", coords: [-8.251, 115.134] },
            { name: "Danau Tamblingan", coords: [-8.254, 115.108] }
        ];
        lakes.forEach(l => {
            L.marker(l.coords, { icon: iconLake })
                .bindPopup(`<b>Danau:</b> ${l.name}`)
                .addTo(lakeLayer);
        });

        // Layer bawaan (contoh sebelumnya)
        const markerLayer = L.layerGroup();
        L.marker([-8.65, 115.21]).bindPopup("Marker Location").addTo(markerLayer);

        const circleMarkerLayer = L.layerGroup();
        L.circleMarker([-8.6, 115.3], { radius: 8 }).bindPopup("Circle Marker").addTo(circleMarkerLayer);

        const polylineLayer = L.layerGroup();
        L.polyline([[-8.55, 115.25], [-8.50, 115.30], [-8.45, 115.27]]).bindPopup("Polyline Route").addTo(polylineLayer);

        const polygonLayer = L.layerGroup();
        L.polygon([[-8.45, 115.15], [-8.40, 115.20], [-8.42, 115.25]]).bindPopup("Polygon Area").addTo(polygonLayer);

        /*
        =========================
        GEOJSON, PLUGIN & DRAW LAYERS
        =========================
        */
        const geojsonData = {
            type: "FeatureCollection",
            features: [{
                type: "Feature",
                properties: { name: "GeoJSON Point" },
                geometry: { type: "Point", coordinates: [115.3, -8.3] }
            }]
        };
        const geoJsonLayer = L.geoJSON(geojsonData, {
            onEachFeature: (feature, layer) => { layer.bindPopup(feature.properties.name); }
        });

        const markerCluster = L.markerClusterGroup();
        [[-8.65, 115.21], [-8.6, 115.3], [-8.55, 115.25]].forEach((p, i) => {
            L.marker(p).bindPopup(`Cluster ${i + 1}`).addTo(markerCluster);
        });

        const heatLayer = L.heatLayer([[-8.65, 115.21, 0.5], [-8.6, 115.3, 0.8], [-8.55, 115.25, 1]], {
            radius: 50,
            gradient: { 0.4: "red", 0.7: "red", 1.0: "darkred" }
        });

        const drawnItems = new L.FeatureGroup();
        map.addLayer(drawnItems);
        const drawControl = new L.Control.Draw({
            edit: { featureGroup: drawnItems, remove: true },
            draw: { polygon: true, polyline: true, rectangle: true, circle: true, marker: true, circlemarker: true }
        });
        map.addControl(drawControl);

        map.on("draw:created", (e) => {
            const layer = e.layer;
            layer.bindPopup("Layer baru dibuat");
            drawnItems.addLayer(layer);
        });

        /*
        =========================
        OVERLAY CONTROL
        =========================
        */
        const overlayMaps = {
            "Kabupaten Bali": regencyLayer,
            "Gunung": mountainLayer,
            "Danau": lakeLayer,
            "Marker Standar": markerLayer,
            "Circle Marker": circleMarkerLayer,
            "Polyline": polylineLayer,
            "Polygon": polygonLayer,
            "GeoJSON": geoJsonLayer,
            "Marker Cluster": markerCluster,
            "Heatmap": heatLayer
        };

        // Menambahkan kontrol layer ke peta
        L.control.layers(baseMaps, overlayMaps).addTo(map);

        // Secara default, tampilkan layer Kabupaten
        regencyLayer.addTo(map);

    }, []);
};

export default useMapFrontpageStatic;
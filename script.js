// 📍 Initialisation de la carte Leaflet 
// 🗺️ Différents fonds de carte (tile layers)
const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
});

const satellite = L.tileLayer('http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'ArcGIS Esri Imagery'
});

const dark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© CartoDB Dark Matter'
});

// 🌍 Initialisation de la carte centrée sur Strasbourg
const map = L.map('map', {
    center: [48.5734, 7.7], // Strasbourg
    zoom: 11,
    layers: [osm] // Fond de carte par défaut
});

// 🧭 Contrôle des fonds de carte
const baseMaps = {
    "OpenStreetMap": osm,
    "Image Aérienne": satellite,
    "Carte Sombre": dark
};

L.control.layers(baseMaps).addTo(map);

// 📏 Échelle cartographique
L.control.scale({ imperial: false }).addTo(map);

// 🧭 Nord (à installer en plus)
const north = L.control({ position: "topright" });
north.onAdd = function () {
    const div = L.DomUtil.create("div", "info north");
    div.innerHTML = '<img src="https://cdn.pixabay.com/photo/2020/09/08/09/49/geography-5554166_1280.png" style="width:50px;">';
    return div;
};
north.addTo(map);


const structure = {
    "ECONOMIE": {
        "Pauvreté": "Pauvreté_score",
        "Emploi": "Emploi_score",
        "Croissance": "Croissance_score"
    },
    "ENVIRONNEMENT": {
        "Eau": "Eau_score",
        "Énergie": "Énergie_score",
        "Agriculture": "Agriculture_score",
        "Déchets": "Déchets_score",
        "Air": "Air_score"
    },
    "SOCIAL": {
        "Santé": "Santé_score",
        "Éducation": "Éducation_score",
        "Égalité": "Égalité_score"
    },
    "CADRE DE VIE": {
        "Sécurité": "Sécurité_score",
        "Habitat": "Habitat_score"
    },
    "MOBILITE ET INFRASTRUCTURES": {
        "Transports collectifs": "Transports collectifs_score",
        "Transports marchandises": "Transports marchandises_score",
        "Accès numérique": "Accès numérique_score"
    }
};

const indicateursParSousThematique = {
    "Pauvreté": {
        "Revenu disponible brute par an (en euros)": "Rd",
        "Taux de pauvreté monétaire": "Tpm",
        "Taux de privation matérielle et sociale": "Tpms",
        "Intensité de la pauvreté monétaire": "Ip",
        "Taux d'effort net en logement": "Tenl"
    },
    "Emploi": {
        "Taux d'emploi": "Taux_emploi",
        "Taux de sous emploi": "Taux_sous_emploi",
        "Proportion de jeunes ne travaillant pas et ne suivant ni études, ni formation": "Pjte",
        "Intensité du travail": "It"
    },
    "Croissance": {
        "Taux de croissance annuelle du PIB réel par habitant": "TcaPIB"
    },
    "Eau": {
        "Eau distribuée non conforme pour la micro-biologie": "Ednc1",
        "Eau distribuée non conforme pour la physico-chimie": "Ednc2",
        "Taux de conformité de la performance des ouvrages d'assainissement collectif": "Tcpo",
        "Taux de conformité des dispositifs d'assainissement non collectif": "Tcda",
        "Taux de rendement des réseaux d'eau potable": "Trep"
    },
    "Énergie": {
        "Proportion de la population en incapacité de maintenir une température adéquate dans le logement": "Ppit",
        "Part des énergies renouvelables dans la consommation finale brute d’énergie": "Perc",
        "Part des énergies fossiles dans la consommation d'énergie primaire": "Pefe"
    },
    "Agriculture": {
        "Part d'agriculture biologique dans la surface agricole utilisée (SAU)": "Pab_SAU"
    },
    "Déchets": {
        "Déchets municipaux traités par habitant": "Dmh",
        "Taux de recyclage des déchets municipaux": "Trdm"
    },
    "Air": {
        "Concentrations moyennes annuelles de PM10 (À proximité du trafic routier en milieu urbain)": "CPM10_1",
        "Concentrations moyennes annuelles de PM2,5 (À proximité du trafic routier en milieu urbain)": "CPM10_2"
    },
    "Santé": {
        "Prévalence du surpoids chez les adultes": "Psa",
        "Prévalence de l'obésité chez les adultes": "Poa",
        "Prévalence du surpoids chez les adolescents en troisième selon la PCS des parents": "Psad",
        "Prévalence de l'obésité chez les adolescents en troisième selon la PCS des parents": "Poad",
        "Prévalence du surpoids chez les enfants en grande section de maternelle selon la PCS des parents": "Pse",
        "Prévalence de l'obésité chez les enfants en grande section de maternelle selon la PCS des parents": "Poe",
        "Espérance de vie en bonne santé": "Ev1",
        "Espérance de vie à la naissance": "Ev2",
        "Prévalence du tabagisme quotidien": "Pt",
        "Taux standardisé de décès pour cause de suicide": "Tds",
        "Satisfaction dans la vie (note moyenne)": "Satis"
    },
    "Éducation": {
        "Participation des jeunes et des adultes à une formation": "Pjaf",
        "Proportion de la population répartie selon le niveau de compétences numériques": "Ppr",
        "Taux de sorties précoces du système scolaire des 18-24 ans": "Tsp",
        "Taux de scolarisation": "Taux_scolarisation",
        "Part des femmes dans les disciplines scientifiques à l'université": "Pfds"
    },
    "Égalité": {
        "Femmes occupant des postes de direction": "Fodp",
        "Part des femmes parmi les cadres dirigeants dans le privé": "Fcdp",
        "Indice de Gini": "Indice_Gini",
        "Part des femmes parmi les cadres dirigeants dans la fonction publique": "Pfcdfp"
    },
    "Sécurité": {
        "Nombre d'accident de la route": "Nb_acc",
        "Proportion de personnes se déclarant victimes de violences physiques et/ou sexuelles": "T1000_viol_sex",
        "Proportion des personnes prévenues parmi les détenus": "Pppd"
    },
    "Habitat": {
        "Taux de surpeuplement des logements": "Tsl",
        "Distance moyenne aux équipements sportifs": "distance_sport",
        "Distance moyenne aux équipements sanitaires": "distance_sante",
        "Distance moyenne aux équipements administratifs": "distance_administration",
        "Distance moyenne aux équipements éducatifs": "distance_education",
        "Distance moyenne aux équipements de transport": "distance_transport",
        "Distance moyenne aux équipements sociaux": "distance_social",
        "Distance moyenne aux équipements touristiques": "distance_tourisme",
        "Distance moyenne aux commerces et services": "distance_service",
        "Taux d'espace vert par habitant": "Teh",
        "Taux d'artificialisation": "Taux_artificialisation"
    },
    "Transports collectifs": {
        "Part modale des transports collectifs de voyageurs (En bus, cars et tramways)": "Pmtc1",
        "Part modale des transports collectifs de voyageurs (En transport ferré (y compris métro))": "Pmtc2"
    },
    "Transports marchandises": {
        "Part modale des transports de marchandises (Transport routier)": "Pmtm1",
        "Part modale des transports de marchandises (Transport ferroviaire)": "Pmtm2"
    },
    "Accès numérique": {
        "Part des individus disposant du haut débit à leur domicile": "Pihd",
        "Part des individus s'étant connectés à Internet au cours des trois derniers mois": "Pici"
    }
};

// Nouvelle structure où chaque sous-thématique référence les bons champs "_score"
const structureScore = {};

for (const thematique in structure) {
    structureScore[thematique] = {};

    for (const sousThematique in structure[thematique]) {
        const indicateurs = indicateursParSousThematique[sousThematique];
        if (!indicateurs) continue;

        const champsScore = Object.values(indicateurs).map(nom => `${nom}_score`);
        structureScore[thematique][sousThematique] = champsScore;
    }
}



const indicateursScoreParSousThematique = {};

for (const sousThematique in indicateursParSousThematique) {
    indicateursScoreParSousThematique[sousThematique] = {};
    const indicateurs = indicateursParSousThematique[sousThematique];
    for (const label in indicateurs) {
        const cleBrute = indicateurs[label]; // ex: "Teh"
        const cleScore = cleBrute + "_score"; // ex: "Teh_score"
        indicateursScoreParSousThematique[sousThematique][label] = cleScore;
    }
}


const indicateurToStructure = {};

for (const thematique in structure) {
    for (const sousThematique in structure[thematique]) {
        const indicateurs = indicateursParSousThematique[sousThematique];
        for (const label in indicateurs) {
            const key = indicateurs[label];
            indicateurToStructure[key] = {
                thematique,
                sousThematique
            };
        }
    }
}


const bornesIndicateurs = {
    "distance_sante": { min: 0, max: 500 },
    "distance_service": { min: 0, max: 300 },
    "distance_sport": { min: 0, max: 1000 },
    "distance_tourisme": { min: 0, max: 3500 },
    "distance_administration": { min: 0, max: 1000 },
    "distance_social": { min: 0, max: 6000 },
    "distance_education": { min: 0, max: 1000 },
    "distance_transport": { min: 0, max: 5000 },
    "Tpms": { min: 0, max: 100 },
    "Ip": { min: 0, max: 100 },
    "Tenl": { min: 0, max: 100 },
    "Psa": { min: 0, max: 100 },
    "Poa": { min: 0, max: 100 },
    "Psad": { min: 0, max: 100 },
    "Poad": { min: 0, max: 100 },
    "Pse": { min: 0, max: 100 },
    "Poe": { min: 0, max: 100 },
    "HVE": { min: 0, max: 36225 },
    "Ev1": { min: 0, max: 100 },
    "Ev2": { min: 0, max: 100 },
    "Tds": { min: 0, max: 100 },
    "Satis": { min: 0, max: 10 },
    "Pt": { min: 0, max: 100 },
    "Pjaf": { min: 0, max: 100 },
    "Ppr": { min: 0, max: 100 },
    "Tsp": { min: 0, max: 100 },
    "Pfds": { min: 0, max: 100 },
    "Fodp": { min: 0, max: 100 },
    "Fcdp": { min: 0, max: 100 },
    "Pfcdfp": { min: 0, max: 100 },
    "Trep": { min: 0, max: 100 },
    "Ppit": { min: 0, max: 100 },
    "Perc": { min: 0, max: 100 },
    "Pefe": { min: 0, max: 100 },
    "TcaPIB": { min: 0, max: 100 },
    "Taux_sous_emploi": { min: 0, max: 100 },
    "Pjte": { min: 0, max: 100 },
    "Taux_emploi": { min: 0, max: 100 },
    "It": { min: 0, max: 100 },
    "Pmtc1": { min: 0, max: 100 },
    "Pmtc2": { min: 0, max: 100 },
    "Pmtm1": { min: 0, max: 100 },
    "Pmtm2": { min: 0, max: 100 },
    "Indice_Gini": { min: 0, max: 100 },
    "Pihd": { min: 0, max: 100 },
    "Pici": { min: 0, max: 100 },
    "Taux_scolarisation": { min: 0, max: 100 },
    "Ednc1": { min: 0, max: 100 },
    "Ednc2": { min: 0, max: 100 },
    "Tcpo": { min: 0, max: 100 },
    "Tcda": { min: 0, max: 100 },
    "Pab_SAU": { min: 0, max: 100 },
    "Tsl": { min: 0, max: 100 },
    "Teh": { min: 0, max: 100 },
    "Dmh": { min: 0, max: 501 },
    "Trdm": { min: 0, max: 100 },
    "CPM10_1": { min: 0, max: 100 },
    "CPM10_2": { min: 0, max: 100 },
    "Tpm": { min: 0, max: 100 },
    "T1000_viol_sex": { min: 0, max: 100 },
    "Pppd": { min: 0, max: 2640 },
    "Nb_acc": { min: 0, max: 243 },
    "Taux_artificialisation": { min: 0, max: 100 },
    "Rd": { min: 0, max: 30000 },
};


// Générer tous les indicateurs et leurs clés (étiquette + champ)
const getAllIndicators = () => {
    const result = [];
    for (const [sousThematique, indicateurs] of Object.entries(indicateursParSousThematique)) {
        for (const [label, key] of Object.entries(indicateurs)) {
            result.push({ label, key, sousThematique });
        }
    }
    return result;
};



// 📦 Variables globales pour les graphiques et sélection
let radarChartMain;
let radarChartSub;
let valeursInitiales = {};
let geojson;
let propsGlobaux = {}; // Valeurs initiales vides ou importées d'une commune
let selectedLayers = []; // Liste des communes sélectionnées (max 6)
let radarChart;
const COLORS = [
    "rgba(54, 162, 235, 1)",   // Bleu
    "rgba(255, 99, 132, 1)",   // Rouge
    "rgba(75, 192, 192, 1)",   // Vert turquoise
    "rgba(255, 206, 86, 1)",   // Jaune
    "rgba(153, 102, 255, 1)",  // Violet
    "rgba(255, 159, 64, 1)"    // Orange
];

// 🎯 Créer le radar principal (scores thématiques)
function createRadarChart(props) {
    const labels = [
        "ECONOMIE",
        "ENVIRONNEMENT",
        "SOCIAL",
        "CADRE DE VIE",
        "MOBILITE ET INFRASTRUCTURES"
    ];
    const data = labels.map(t => props[`${t}_score`] || 0);

    const ctx = document.getElementById("radarChart").getContext("2d");

    if (radarChartMain) radarChartMain.destroy();

    radarChartMain = new Chart(ctx, {
        type: "radar",
        data: {
            labels: labels,
            datasets: [{
                label: props.nom || "Commune",
                data: data,
                backgroundColor: "rgba(54, 162, 235, 0.2)",
                borderColor: "rgba(54, 162, 235, 1)",
                pointBackgroundColor: "rgba(54, 162, 235, 1)"
            }]
        },
        options: {
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { display: false },
                    pointLabels: {
                        font: {
                            size: 8,           // 🔠 Taille de la police
                            family: 'Cambria',    // 🆎 Police personnalisée
                            weight: 'bold'      // (optionnel) épaisseur
                        },
                        color: '#333'          // 🎨 Couleur du texte
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: {
                            size: 14, // 🔠 Taille de la police
                            family: 'Cambria', // 🆎 Police de ton choix
                            weight: 'bold' // optionnel
                        },
                        color: '#333' // 🎨 Couleur de texte
                    }
                },
                title: {
                    display: true,
                    text: "Scores par thématique",
                    font: {
                        size: 16,
                        family: 'Cambria',
                        weight: 'bold'
                    },
                    color: '#111'
                }
            },

            onClick: (evt, elements) => {
                if (elements.length > 0) {
                    const idx = elements[0].index;
                    const thematique = labels[idx];
                    showSubRadar(thematique, props);
                }
            }
        }
    });

}



// 🆕 Afficher le radar des sous-thématiques
function showSubRadar(thematique, props) {

    const sousThemes = structure[thematique];
    if (!sousThemes) return;

    const labels = Object.keys(sousThemes);
    const data = labels.map(label => props[sousThemes[label]] || 0);

    const container = document.getElementById("subRadarContainer");
    container.classList.add("visible");
    container.style.opacity = 1;



    // Attendre un petit moment que le DOM affiche le canvas (très rapide)
    setTimeout(() => {
        const ctxSub = document.getElementById("radarSubChart").getContext("2d");

        if (radarChartSub) radarChartSub.destroy();

        radarChartSub = new Chart(ctxSub, {
            type: "radar",
            data: {
                labels: labels,
                datasets: [{
                    label: `Sous-thématiques de ${thematique}`,
                    data: data,
                    backgroundColor: "rgba(255, 99, 132, 0.2)",
                    borderColor: "rgba(255, 99, 132, 1)",
                    pointBackgroundColor: "rgba(255, 99, 132, 1)"
                }]
            },
            options: {
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { display: false },
                        pointLabels: {
                            font: {
                                size: 11,           // 🔠 Taille de la police
                                family: 'Cambria',    // 🆎 Police personnalisée
                                weight: 'bold'      // (optionnel) épaisseur
                            },
                            color: '#333'          // 🎨 Couleur du texte
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            font: {
                                size: 12,         // 🔠 Taille de police visible
                                family: 'Rockwell',  // 🆎 Police personnalisée
                                weight: 'bold'    // (optionnel)
                            },
                            color: '#333'        // 🎨 Couleur du texte
                        }
                    },
                    title: {
                        display: true,
                        font: {
                            size: 11,           // 🔠 Taille de la police
                            family: 'Cambria',    // 🆎 Police personnalisée
                            weight: 'bold'      // (optionnel) épaisseur
                        }
                    }
                },
                onClick: (evt, elements) => {
                    if (elements.length > 0) {
                        const idx = elements[0].index;
                        const sousThematique = labels[idx];
                        showIndicatorsList(sousThematique, props);
                    }
                }
            }
        });
    }, 50); // Attente de 50ms pour que le canvas soit prêt


    document.getElementById("subRadarContainer").style.display = "block";
}


function showIndicatorsList(sousThematique, props) {
    const indicateurs = indicateursParSousThematique[sousThematique];
    const container = document.getElementById("indicatorList");
    const block = document.getElementById("indicatorListContainer");

    container.innerHTML = ""; // Réinitialise la liste

    if (!indicateurs) {
        block.style.display = "none";
        return;
    }

    for (const [label, key] of Object.entries(indicateurs)) {
        const value = props[key];
        const li = document.createElement("li");
        li.textContent = `${label} : ${value !== undefined ? value : "Non disponible"}`;
        container.appendChild(li);
    }

    block.style.display = "block";
}

// 🌍 Chargement GeoJSON + ajout interaction carte
fetch("base_donnees_EMS_finale.geojson")
    .then(res => res.json())
    .then(data => {
        geojson = L.geoJSON(data, {
            style: function (feature) {
                const score = feature.properties.Indicateur_Composite_score || 0;
                function getColor(score) {
                    return score > 60 ? '#1a9850' :
                        score > 54 ? '#66bd63' :
                            score > 50 ? '#fee08b' :
                                score > 48 ? '#f46d43' :
                                    '#d73027';
                }
                return {
                    fillColor: getColor(score),
                    color: "#333",
                    weight: 1,
                    fillOpacity: 0.7
                };
            },
            onEachFeature: function (feature, layer) {
                const props = feature.properties;

                if (props.codegeo) {
                    props.codegeo = String(props.codegeo);  // 🔁 Forcer string
                } else if (props.num_dept && props.num_com) {
                    props.codegeo = String(props.num_dept) + String(props.num_com); // fallback si codegeo absent
                } else {
                    console.warn("❌ Impossible de définir codegeo pour :", props);
                }

                const popupContent = `
                    <strong>${props.nom || "Commune"}</strong><br/>
                    Économie : ${props.ECONOMIE_score?.toFixed(1)}<br/>
                    Environnement : ${props.ENVIRONNEMENT_score?.toFixed(1)}<br/>
                    Social : ${props.SOCIAL_score?.toFixed(1)}<br/>
                    Cadre de vie : ${props["CADRE DE VIE_score"]?.toFixed(1)}<br/>
                    Mobilité : ${props["MOBILITE ET INFRASTRUCTURES_score"]?.toFixed(1)}<br/>
                    <em>Score global : ${props.Indicateur_Composite_score?.toFixed(1)}</em>
                `;
                layer.bindPopup(popupContent);

                layer.on("click", () => {
                    const index = selectedLayers.findIndex(entry => entry.layer === layer);

                    if (index !== -1) {
                        geojson.resetStyle(layer);
                        selectedLayers.splice(index, 1);
                    } else {
                        if (selectedLayers.length >= COLORS.length) {
                            alert("Vous ne pouvez sélectionner que 6 communes maximum.");
                            return;
                        }
                        layer.setStyle({
                            weight: 4,
                            color: COLORS[selectedLayers.length % COLORS.length],
                            fillOpacity: 0.7
                        });
                        selectedLayers.push({ layer, props: feature.properties });

                    }

                    const sidebar = document.getElementById("sidebar");
                    if (selectedLayers.length > 0) {
                        sidebar.style.display = "block";
                        setTimeout(() => {
                            updateRadarComparisonChart();
                        }, 50);
                    } else {
                        sidebar.style.display = "none";
                        if (radarChart) {
                            radarChart.destroy();
                            radarChart = null;
                        }
                    }
                });
            }
        }).addTo(map);
    })
    .catch(err => console.error("Erreur chargement GeoJSON :", err));


// 🧩 Mise à jour du radar comparatif pour les communes sélectionnées
function updateRadarComparisonChart() {
    const ctx = document.getElementById("radarChart").getContext("2d");

    const labels = [
        "ECONOMIE",
        "ENVIRONNEMENT",
        "SOCIAL",
        "CADRE DE VIE",
        "MOBILITE ET INFRASTRUCTURES"
    ];

    const datasets = selectedLayers.map((entry, i) => {
        const data = labels.map(thematique => entry.props[`${thematique}_score`] || 0);

        return {
            label: entry.props.nom || `Commune ${i + 1}`,
            data: data,
            borderColor: COLORS[i % COLORS.length],
            backgroundColor: COLORS[i % COLORS.length].replace("1)", "0.2)"),
            pointBackgroundColor: COLORS[i % COLORS.length],
            fill: true,
            borderWidth: 2
        };
    });

    if (radarChart) {
        radarChart.destroy();
    }

    radarChart = new Chart(ctx, {
        type: "radar",
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        display: false
                    },
                    pointLabels: {
                        font: {
                            size: 9,           // 🔠 Taille de la police
                            family: 'Cambria',    // 🆎 Police personnalisée
                            weight: 'bold'      // (optionnel) épaisseur
                        },
                        color: '#333'          // 🎨 Couleur du texte
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: {
                            size: 14,         // 🔠 Taille de police visible
                            family: 'Rockwell'
                        },
                        color: '#333'        // 🎨 Couleur du texte
                    }
                },
                title: {
                    display: true,
                    text: "Comparaison des communes par thématique",
                    font: {
                        size: 12,           // 🔠 Taille de la police
                        family: 'Cambria'
                    },
                    color: '#333'          // 🎨 Couleur du texte
                }
            },

            // ✅ Affichage des sous-thématiques au clic sur une thématique
            onClick: (evt, elements, chart) => {
                const points = chart.getElementsAtEventForMode(evt, 'nearest', { intersect: false }, true);
                if (points.length > 0 && selectedLayers.length > 0) {
                    const idx = points[0].index;
                    const thematique = labels[idx];
                    const firstCommune = selectedLayers[0].props;
                    showSubRadar(thematique, firstCommune);
                }
            }
        }
    });

    // 🔄 Cacher le radar 2 si rien n’est sélectionné
    if (selectedLayers.length === 0) {
        document.getElementById("subRadarContainer").classList.remove("visible");
    }
}


// 🔄 Fonction de réinitialisation des sélections
function resetSelection() {
    // Réinitialiser le style des couches sélectionnées
    selectedLayers.forEach(entry => {
        geojson.resetStyle(entry.layer);
    });

    // Vider la sélection
    selectedLayers = [];

    // Détruire le radar de comparaison (radar 1)
    if (radarChart) {
        radarChart.destroy();
        radarChart = null;
    }

    // Détruire le radar des sous-thématiques (radar 2)
    if (radarChartSub) {
        radarChartSub.destroy();
        radarChartSub = null;
    }

    // Cacher la sidebar
    document.getElementById("sidebar").style.display = "none";

    // Cacher le conteneur du radar 2
    document.getElementById("subRadarContainer").classList.remove("visible");
}

document.getElementById("resetButton").onclick = resetSelection;

// 🔐 Fermer la sidebar
document.getElementById("closeSidebar").onclick = function () {
    document.getElementById("sidebar").style.display = "none";
};



function showAllIndicatorEditor(props) {
    currentProps = props;
    propsGlobaux = { ...props };
    valeursInitiales = {};
    for (const key in bornesIndicateurs) {
        if (props.hasOwnProperty(key)) {
            valeursInitiales[key] = props[key]; // Stocke la valeur initiale
        }
    }

    const container = document.getElementById("indicatorEditorContent");
    container.innerHTML = ""; // Reset

    // Parcours de la structure thématique
    for (const thematique in structure) {
        // Créer un titre pour la thématique
        const thematiqueTitle = document.createElement("h3");
        thematiqueTitle.textContent = thematique;
        thematiqueTitle.style.marginTop = "20px";
        container.appendChild(thematiqueTitle);

        const sousThematiqueObj = structure[thematique];

        // Parcours des sous-thématiques de la thématique
        for (const sousThematique in sousThematiqueObj) {
            // Créer un sous-titre pour la sous-thématique
            const sousThematiqueTitle = document.createElement("h4");
            sousThematiqueTitle.textContent = sousThematique;
            sousThematiqueTitle.style.marginLeft = "10px";
            sousThematiqueTitle.style.marginTop = "10px";
            sousThematiqueTitle.style.color = "#444";
            container.appendChild(sousThematiqueTitle);

            // Récupérer les indicateurs correspondants à la sous-thématique
            const indicateurs = indicateursParSousThematique[sousThematique];

            if (!indicateurs) continue; // pas d'indicateurs pour cette sous-thématique

            // Parcourir chaque indicateur
            for (const label in indicateurs) {
                const key = indicateurs[label];
                const scoreKey = key + "_score";
                const scoreKeyLower = key.toLowerCase() + "_score";
                const value = props[scoreKey] ?? props[scoreKeyLower] ?? props[key] ?? 0;

                const borne = bornesIndicateurs[key] ?? { min: 0, max: 100 };
                const minVal = borne.min;
                const maxVal = borne.max;

                // Wrapper du contrôle
                const wrapper = document.createElement("div");
                wrapper.style.marginLeft = "20px";
                wrapper.style.marginBottom = "8px";

                // Label de l'indicateur
                const lbl = document.createElement("label");
                lbl.textContent = label;
                lbl.style.fontSize = "13px";
                lbl.style.fontFamily = "Cambria, Rockwell";
                lbl.style.display = "block";
                lbl.style.marginBottom = "3px";

                // Container avec labels min/max
                const rangeContainer = document.createElement("div");
                rangeContainer.style.display = "flex";
                rangeContainer.style.alignItems = "center";
                rangeContainer.style.gap = "10px";

                // Label "Min" avec valeur réelle
                const minLabel = document.createElement("span");
                minLabel.textContent = Math.round(minVal);
                minLabel.style.fontSize = "12px";
                minLabel.style.width = "40px";
                minLabel.style.textAlign = "right";
                minLabel.style.color = "#666";

                // Label "Max" avec valeur réelle
                const maxLabel = document.createElement("span");
                maxLabel.textContent = Math.round(maxVal);
                maxLabel.style.fontSize = "12px";
                maxLabel.style.width = "40px";
                maxLabel.style.textAlign = "left";
                maxLabel.style.color = "#666";

                // Jauge
                const input = document.createElement("input");
                input.type = "range";
                input.min = minVal;
                input.max = maxVal;
                input.step = 0.1;
                input.value = value;
                input.dataset.key = key;
                input.style.flexGrow = "1";

                rangeContainer.appendChild(minLabel);
                rangeContainer.appendChild(input);
                rangeContainer.appendChild(maxLabel);

                // Événement
                input.oninput = function () {
                    const entry = selectedLayers.find(e => e.props.nom === props.nom);
                    if (entry) {
                        entry.props[key] = parseFloat(this.value);
                        updateScores(entry.props);
                    } else {
                        console.warn("❌ Commune non trouvée pour", props.nom);
                    }
                };

                wrapper.appendChild(lbl);
                wrapper.appendChild(rangeContainer);
                container.appendChild(wrapper);

            }
        }
    }

    // Afficher la sidebar et masquer le bouton
    document.getElementById("indicatorEditorSidebar").style.display = "block";
    document.getElementById("openSimulationBtn").style.display = "none";
    document.getElementById("mainLegend").style.display = "none";
    document.getElementById("simulationLegend").style.display = "block";

}

document.getElementById("resetSimulation").addEventListener("click", () => {
    const entry = selectedLayers.find(e => e.props.codegeo === currentProps.codegeo);
    if (!entry) return;

    for (const key in valeursInitiales) {
        const val = valeursInitiales[key];
        entry.props[key] = val;

        // Mets à jour l'input correspondant si présent
        const input = document.querySelector(`input[data-key="${key}"]`);
        if (input) {
            input.value = val;
        }
    }

    updateScores(entry.props);
});


// 👉 Sens des indicateurs (positif ou négatif)
const sensIndicateurs = {
    "Taux_emploi": "positif", "TcaPIB": "positif", "Tcpo": "positif", "Tcda": "positif", "Trep": "positif",
    "Perc": "positif", "Pab_SAU": "positif", "Teh": "positif", "Trdm": "positif", "Pmtc1": "positif",
    "Pmtc2": "positif", "Pmtm2": "positif", "Pihd": "positif", "Pici": "positif", "Ev1": "positif",
    "Ev2": "positif", "Satis": "positif", "Pjaf": "positif", "Ppr": "positif", "Taux_scolarisation": "positif",
    "Pfds": "positif", "Fodp": "positif", "Fcdp": "positif", "Pfcdfp": "positif", "Rd": "positif",

    "Tpm": "negatif", "Tpms": "negatif", "Ip": "negatif", "Tenl": "negatif", "Taux_sous_emploi": "negatif",
    "Pjte": "negatif", "It": "negatif", "Indice_Gini": "negatif", "Ednc1": "negatif", "Ednc2": "negatif",
    "Ppit": "negatif", "Pefe": "negatif", "Tsl": "negatif", "Taux_artificialisation": "negatif",
    "Dmh": "negatif", "CPM10_1": "negatif", "CPM10_2": "negatif", "Pmtm1": "negatif", "Psa": "negatif",
    "Poa": "negatif", "Psad": "negatif", "Poad": "negatif", "Pse": "negatif", "Poe": "negatif",
    "Pt": "negatif", "Tds": "negatif", "Tsp": "negatif", "T1000_viol_sex": "negatif", "Pppd": "negatif",
    "Nb_acc": "negatif", "distance_sante": "negatif", "distance_service": "negatif", "distance_sport": "negatif",
    "distance_tourisme": "negatif", "distance_administration": "negatif", "distance_education": "negatif",
    "distance_social": "negatif", "distance_transport": "negatif"
};

function normaliser(valeur, min, max, sens) {
    if (min === max) return 50;
    if (valeur == null || isNaN(valeur)) return 0;

    let score;

    if (sens === "positif") {
        score = ((valeur - min) / (max - min)) * 100;
    } else {
        score = ((max - valeur) / (max - min)) * 100;
    }

    // Clamp entre 0 et 100
    return Math.max(0, Math.min(score, 100));
}



function updateLayerStyle(layer, props) {

    console.log("updateLayerStyle called with score:", props.Indicateur_Composite_score);
    const score = props.Indicateur_Composite_score || 0;

    // Fonction pour choisir la couleur selon le score
    function getColor(score) {
        return score > 60 ? '#344E41' :
            score > 54 ? '#3A5A40' :
                score > 50 ? '#588157' :
                    score > 48 ? '#A3B18A' :
                        '#DAD7CD';
    }

    layer.setStyle({
        fillColor: getColor(score),
        color: layer.options.color || '#333',  // garde la bordure existante
        weight: 4,                             // mettre en évidence la sélection
        fillOpacity: 0.7
    });

    layer.bringToFront(); // optionnel, pour que la sélection soit bien visible
}

// 👉 Fonction de mise à jour des scores
function updateScores(props) {
    console.log("props reçu dans updateScores:", props);
    console.log("🚨 props reçu dans updateScores:", props);
    console.log("📌 props.codegeo =", props.codegeo);
    for (const key in props) {
        if (!(key in bornesIndicateurs)) continue;
        const sens = sensIndicateurs[key] || "positif";
        const { min, max } = bornesIndicateurs[key];
        const val = props[key];
        props[`${key}_score`] = normaliser(val, min, max, sens);
    }

    // Étape 2 – Regroupement par structure
    for (const thematique in structureScore) {
        let sousScores = [];

        for (const sousThematique in structureScore[thematique]) {
            const scoreFields = structureScore[thematique][sousThematique];

            const values = (Array.isArray(scoreFields) ? scoreFields : [scoreFields])
                .map(key => props[key])
                .filter(val => val != null && !isNaN(val));

            const moyenneSous = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;

            props[`${sousThematique}_score`] = moyenneSous;
            sousScores.push(moyenneSous);
        }

        const moyenneThema = sousScores.length ? sousScores.reduce((a, b) => a + b, 0) / sousScores.length : 0;
        props[`${thematique}_score`] = moyenneThema;
    }

    // Étape 3 – Score global
    const thematiques = Object.keys(structureScore);
    const scoresThema = thematiques
        .map(t => props[`${t}_score`])
        .filter(val => val != null && !isNaN(val));

    const global = scoresThema.length ? scoresThema.reduce((a, b) => a + b, 0) / scoresThema.length : 0;
    props["Indicateur_Composite_score"] = global;

    // Étape 4 – Mise à jour visuelle de la carte
    const selected = selectedLayers.find(entry => entry.props.codegeo === String(props.codegeo));
    if (selected) {
        updateLayerStyle(selected.layer, props);

        // 🎯 Affiche score global simulé dans une bulle
        const latlng = selected.layer.getBounds().getCenter(); // Position centrale de la commune
        const point = map.latLngToContainerPoint(latlng);

        const bubble = document.getElementById("simulatedScoreBubble");
        bubble.innerText = `Score global simulé : ${props["Indicateur_Composite_score"].toFixed(1)}`;
        bubble.style.left = `${point.x + 10}px`;
        bubble.style.top = `${point.y - 10}px`;
        bubble.style.display = "block";
    } else {
        console.warn("Layer non trouvé pour codegeo:", props.codegeo);
    }


    // Mise à jour du radar principal
    updateRadarComparisonChart();
}
document.getElementById("closeIndicatorEditorSidebar").addEventListener("click", () => {
    document.getElementById("indicatorEditorSidebar").style.display = "none";
    document.getElementById("openSimulationBtn").style.display = "block";

    // ✅ Réafficher la légende principale
    document.getElementById("simulationLegend").style.display = "none";
    document.getElementById("mainLegend").style.display = "block";

    // ✅ Réinitialiser les couleurs des communes sélectionnées
    selectedLayers.forEach(entry => {
        geojson.resetStyle(entry.layer);
    });

    // ✅ Cacher la bulle du score simulé
    document.getElementById("simulatedScoreBubble").style.display = "none";
});



document.getElementById("openSimulationBtn").addEventListener("click", () => {
    if (selectedLayers.length > 0) {
        showAllIndicatorEditor(selectedLayers[0].props); // ✅ on passe l'objet original
    } else {
        alert("Veuillez sélectionner une commune sur la carte.");
    }
});

import type { UnifiedChargingStation, ParsedCsvDatasetStats } from "../utils/chargingCsvParser";

export const CSV_DATASET_STATS: ParsedCsvDatasetStats = {
  "totalRawCSM": 57,
  "totalRawChargePK": 188,
  "skippedDuplicateRows": 2,
  "crossSourceMergedCount": 13,
  "totalUniqueStations": 230
};

export const INITIAL_MERGED_CSV_STATIONS: UnifiedChargingStation[] = [
  {
    "id": "cpk-abdul-hakeem-abdul-hakeem-m3-toll-plaza-0",
    "name": "Abdul Hakeem – M3 Toll Plaza",
    "operator": "Private / Community",
    "city": "Abdul Hakeem",
    "address": "M3 Motorway Toll Plaza, Abdul Hakeem",
    "lat": 30.561563,
    "lng": 72.080819,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 170,
    "priceLabel": "Rs. 170 / kWh",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-abdul-hakeem-suraj-ev-charging-station-1",
    "name": "Suraj EV Charging Station",
    "operator": "Independent Network",
    "city": "Abdul Hakeem",
    "address": "H36M+F34 Jaladiagarh",
    "lat": 30.560556,
    "lng": 72.085823,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-abdul-hakeem-electric-vehicle-charging-station-abdul-hakim-25",
    "name": "Electric Vehicle Charging Station – Abdul Hakim",
    "operator": "Independent Network",
    "city": "Abdul Hakeem",
    "address": "M-4 Motorway, Abdul Hakim.",
    "lat": 30.5544047,
    "lng": 72.1318555,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03006170021",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-bahawalnagar-bahawalnagar-private-raza-home-ac-charger-2",
    "name": "Bahawalnagar Private Raza Home AC Charger",
    "operator": "Independent Network",
    "city": "Bahawalnagar",
    "address": "Wukal Colony, Near MC Girls High School, Bahawalnagar",
    "lat": 29.995449,
    "lng": 73.245937,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-bahawalpur-sona-chandi-ev-charger-3",
    "name": "Sona Chandi EV Charger",
    "operator": "Independent Network",
    "city": "Bahawalpur",
    "address": "Near Azam Chowk, Old Bypass",
    "lat": 29.381492,
    "lng": 71.628218,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-balakot-balakot-ev-hub-4",
    "name": "Balakot EV Hub",
    "operator": "Solar Powered",
    "city": "Balakot",
    "address": "Near Shell Pump",
    "lat": 34.544618,
    "lng": 73.348936,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2",
      "3-Pin Socket (E-Bike)"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-balakot-pine-view-hotel-restaurant-5",
    "name": "Pine View Hotel & Restaurant",
    "operator": "Pine View Hotel",
    "city": "Balakot",
    "address": "Tarrana, Balakot",
    "lat": 34.500064,
    "lng": 73.352363,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2",
      "3-Pin Socket (E-Bike)"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-balkasar-malik-petroleum-balkasar-m-2-6",
    "name": "Malik Petroleum – Balkasar (M-2)",
    "operator": "Malik Petroleum",
    "city": "Balkasar",
    "address": "11 km from Balkasar Interchange, M-2",
    "lat": 32.943838,
    "lng": 72.566568,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-bhera-pso-bhera-north-bound-7",
    "name": "PSO Bhera North Bound",
    "operator": "PSO EV",
    "city": "Bhera",
    "address": "FV3P+GCP, Lahore - Islamabad Mtwy, Bhera, 40540, Pakistan",
    "lat": 32.454615,
    "lng": 72.885684,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-bhera-bhera-service-area-m-2-south-bound-8",
    "name": "Bhera Service Area (M-2) South Bound",
    "operator": "Independent Network",
    "city": "Bhera",
    "address": "M-2 Motorway, Bhera",
    "lat": 32.454522,
    "lng": 72.88813,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-bhera-chan-ev-charging-station-bhera-9",
    "name": "Chan EV Charging Station Bhera",
    "operator": "Independent Network",
    "city": "Bhera",
    "address": "FV7M+6HW Interchange, Bhera, Pakistan",
    "lat": 32.462802,
    "lng": 72.883053,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-bhera-m-2-motorway-bhera-new-charger-28",
    "name": "M-2 Motorway Bhera New Charger",
    "operator": "Independent Network",
    "city": "Bhera",
    "address": "M-2 Motorway,Near Bhera",
    "lat": 32.4695131,
    "lng": 72.889667,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "phone": "03076559293",
    "notes": "Multiple points: 120 kW, 90 kW",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-bhera-a-charge-by-dewan-motors-bhera-north-bound-10",
    "name": "A-Charge by Dewan Motors, Bhera North Bound",
    "operator": "Independent Network",
    "city": "Bhera",
    "address": "FV3P+GCP, Lahore - Islamabad Mtwy, Bhera, 40540, Pakistan",
    "lat": 32.453581,
    "lng": 72.885863,
    "chargerType": "DC",
    "powerKW": null,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-bhera-electric-vehicle-charging-station-pso-bhera-35",
    "name": "Electric Vehicle Charging Station PSO Bhera",
    "operator": "PSO EV",
    "city": "Bhera",
    "address": "M-2 Motorway",
    "lat": 32.4820009,
    "lng": 72.9110524,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03008325438",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-bhurban-bhurban-ac-charger-11",
    "name": "Bhurban AC Charger",
    "operator": "Residential / Home",
    "city": "Bhurban",
    "address": "Behind Kundan Bazar Bhurban",
    "lat": 33.968211,
    "lng": 73.462012,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-chakri-cng-station-chakri-north-bound-m-2-12",
    "name": "CNG Station Chakri – North Bound (M-2)",
    "operator": "Private / Community",
    "city": "Chakri",
    "address": "M-2 Motorway, Chakri Service Area",
    "lat": 33.321713,
    "lng": 72.78327,
    "chargerType": "DC",
    "powerKW": 360,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-chiniot-byd-home-charger-chiniot-13",
    "name": "BYD Home Charger Chiniot",
    "operator": "BYD Mega",
    "city": "Chiniot",
    "address": "6km Faisalabad Road, Near Green Marque",
    "lat": 31.66958,
    "lng": 73.011378,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-chowk-azam-thal-rice-mill-chowk-azam-14",
    "name": "Thal Rice Mill – Chowk Azam",
    "operator": "Private / Community",
    "city": "Chowk Azam",
    "address": "Chowk Azam, Layyah District",
    "lat": 30.988339,
    "lng": 71.2165,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 70,
    "priceLabel": "Rs. 70 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-dadu-shell-indus-filling-station-15",
    "name": "Shell Indus Filling Station",
    "operator": "Shell Recharge",
    "city": "Dadu",
    "address": "Indus, Main Indus Highway, Highway",
    "lat": 26.765108,
    "lng": 67.763262,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-dadu-shell-star-filling-station-16",
    "name": "Shell Star Filling Station",
    "operator": "Shell Recharge",
    "city": "Dadu",
    "address": "PQ62+G96",
    "lat": 26.711293,
    "lng": 67.7511,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-daharki-din-mahar-ev-charger-17",
    "name": "Din Mahar EV Charger",
    "operator": "Independent Network",
    "city": "Daharki",
    "address": "8 No Din Muhammad Mahar",
    "lat": 27.893773,
    "lng": 69.755148,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-depalpur-shakir-petroleum-service-ev-charger-18",
    "name": "Shakir Petroleum Service EV Charger",
    "operator": "Independent Network",
    "city": "Depalpur",
    "address": "Rizvi Chowk, Depalpur-Kasur Road",
    "lat": 30.677014,
    "lng": 73.671484,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-dharabi-malik-petroleum-20",
    "name": "Malik Petroleum",
    "operator": "Independent Network",
    "city": "Dharabi",
    "address": "11 km away from Balkasar Interchange on M-2 motorway",
    "lat": 32.951326,
    "lng": 72.477419,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-faisalabad-mall-of-faisalabad-ev-charger-19",
    "name": "Mall of Faisalabad EV Charger",
    "operator": "Shopping Mall",
    "city": "Faisalabad",
    "address": "Chak 208 Rd, Zia Colony Nasar Ullah Khan Town",
    "lat": 31.438182,
    "lng": 73.137998,
    "chargerType": "DC",
    "powerKW": 160,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 80,
    "priceLabel": "Rs. 80 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-faisalabad-civic-ev-charging-station-20",
    "name": "Civic EV Charging Station",
    "operator": "Independent Network",
    "city": "Faisalabad",
    "address": "Lahore - Sheikhupura - Faisalabad Rd, Opposite Paradise Valley, Near Gatt Wala Pull, Civic Center",
    "lat": 31.466882,
    "lng": 73.19027,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-faisalabad-pso-rehmat-ev-charger-21",
    "name": "PSO Rehmat EV Charger",
    "operator": "PSO EV",
    "city": "Faisalabad",
    "address": "Chen One Rd, off at PSO, D Ground Block B People's Colony No 1",
    "lat": 31.409864,
    "lng": 73.108353,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-faisalabad-punjab-filling-ev-charger-22",
    "name": "Punjab Filling EV Charger",
    "operator": "Independent Network",
    "city": "Faisalabad",
    "address": "94R9+RGR, Rachna Town",
    "lat": 31.392072,
    "lng": 73.118485,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-faisalabad-shell-recharge-lyallpur-galleria-23",
    "name": "Shell Recharge – Lyallpur Galleria",
    "operator": "Shell Recharge",
    "city": "Faisalabad",
    "address": "Near Lyallpur Galleria Mall",
    "lat": 31.439873,
    "lng": 73.134405,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 160,
    "priceLabel": "Rs. 160 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-faisalabad-total-al-quraish-filling-station-24",
    "name": "Total Al Quraish Filling Station",
    "operator": "Total Parco",
    "city": "Faisalabad",
    "address": "Total Parco Petrol Pump, Expressway, FIEDMC",
    "lat": 31.648098,
    "lng": 73.224271,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-faisalabad-haval-downtown-motors-faisalabad-10",
    "name": "HAVAL DOWNTOWN MOTORS (Faisalabad)",
    "operator": "Haval",
    "city": "Faisalabad",
    "address": "Faisalabad, 22 kW AC charging",
    "lat": 31.7560784,
    "lng": 72.9079871,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03040969589",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-faisalabad-bin-rashid-ac-charger-25",
    "name": "Bin Rashid AC Charger",
    "operator": "Independent Network",
    "city": "Faisalabad",
    "address": "Park 4, Ayesha Block, Abdullah Gardens",
    "lat": 31.444649,
    "lng": 73.174552,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-faisalabad-jse-home-ac-charger-26",
    "name": "JSE Home AC Charger",
    "operator": "Independent Network",
    "city": "Faisalabad",
    "address": "JSE House, 194-A, People's Colony 1",
    "lat": 31.414473,
    "lng": 73.104019,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 50,
    "priceLabel": "Rs. 50 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-faisalabad-mg-lyallpur-motors-9",
    "name": "MG Lyallpur Motors",
    "operator": "Independent Network",
    "city": "Faisalabad",
    "address": "Faisalabad, MG dealership",
    "lat": 31.4228229,
    "lng": 73.1099962,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03042222603",
    "timings": "Close at 6 PM,",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-faisalabad-zainab-engineering-ev-station-27",
    "name": "Zainab Engineering EV Station",
    "operator": "Independent Network",
    "city": "Faisalabad",
    "address": "2-KM Jhang Road, near Gulfishan Morr, Opposite Opal One, Gulfishan Colony, Faisalabad, Pakistan",
    "lat": 31.405192,
    "lng": 73.04389,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "CCS2",
      "GB/T",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-faisalabad-shell-ev-charger-21",
    "name": "Shell EV Charger",
    "operator": "Shell Recharge",
    "city": "Faisalabad",
    "address": "Faisalabad, near Lyallpur Galleria Mall",
    "lat": 31.4563093,
    "lng": 73.1635506,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03007669818; 03098880530; 03226001118",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-gojra-centre-point-hotel-m-4-gojra-28",
    "name": "Centre Point Hotel – M-4 Gojra",
    "operator": "Centre Point Hotel",
    "city": "Gojra",
    "address": "M-4 Motorway, outside Gojra Toll Plaza",
    "lat": 31.162704,
    "lng": 72.642972,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 140,
    "priceLabel": "Rs. 140 / kWh",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-gojra-hotel-centre-point-ev-charger-jhang-47",
    "name": "Hotel Centre Point EV Charger Jhang",
    "operator": "Hotel / Resort",
    "city": "Gojra",
    "address": "M-4 motorway, outside Gojra Toll Plaza",
    "lat": 31.1830443,
    "lng": 72.5804074,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-gujar-khan-suzuki-gujar-khan-motors-29",
    "name": "Suzuki Gujar Khan Motors",
    "operator": "Suzuki Motors",
    "city": "Gujar Khan",
    "address": "Main G.T. Rd, near Majeed Morh",
    "lat": 33.286684,
    "lng": 73.278696,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-gujranwala-attock-petrol-sialkot-bypass-30",
    "name": "Attock Petrol – Sialkot Bypass",
    "operator": "Attock Petroleum",
    "city": "Gujranwala",
    "address": "Attock Pump, Jinnah Road, Sialkot Bypass",
    "lat": 32.179954,
    "lng": 74.226111,
    "chargerType": "DC",
    "powerKW": 80,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "GB/T",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-gujranwala-diamond-citizen-filling-station-hascol-petrol-pu-12",
    "name": "Diamond Citizen Filling Station (HASCOL Petrol Pump)",
    "operator": "Hascol / BMW",
    "city": "Gujranwala",
    "address": "Gujranwala, 22 kW AC charger",
    "lat": 32.4738309,
    "lng": 74.3569569,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03008511823",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-gujranwala-byd-charger-gujranwala-31",
    "name": "BYD Charger Gujranwala",
    "operator": "BYD Mega",
    "city": "Gujranwala",
    "address": "Tariq Colony, Mughal Street",
    "lat": 32.211615,
    "lng": 74.165202,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-gujranwala-sunny-star-cng-station-27",
    "name": "Sunny Star CNG Station",
    "operator": "Independent Network",
    "city": "Gujranwala",
    "address": "Gujranwala",
    "lat": 32.1585396,
    "lng": 74.1891833,
    "chargerType": "DC",
    "powerKW": null,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "GB/T",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03086462190; 03456531144",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-gujrat-hyundai-gujrat-electric-charger-32",
    "name": "Hyundai Gujrat Electric Charger",
    "operator": "Independent Network",
    "city": "Gujrat",
    "address": "Gujrat Bypass, opposite Murarian Shareef",
    "lat": 32.574072,
    "lng": 74.042546,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-gujrat-electric-vehicle-charging-station-gujrat-3",
    "name": "Electric Vehicle Charging Station Gujrat",
    "operator": "Independent Network",
    "city": "Gujrat",
    "address": "GT Road, Hardees near Gujrat",
    "lat": 32.607727,
    "lng": 74.0235705,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-gujrat-haval-baic-kaira-motors-kaira-motors-19",
    "name": "Haval | Baic Kaira Motors (Kaira Motors)",
    "operator": "Kaira Motors",
    "city": "Gujrat",
    "address": "Gujrat",
    "lat": 32.5627852,
    "lng": 74.064535,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-gujrat-haval-baic-kaira-motors-33",
    "name": "Haval BAIC Kaira Motors",
    "operator": "Kaira Motors",
    "city": "Gujrat",
    "address": "GT Rd, opposite Pace Shopping Mall",
    "lat": 32.58614,
    "lng": 74.053001,
    "chargerType": "DC",
    "powerKW": null,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 180,
    "priceLabel": "Rs. 180 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-hakla-hubco-green-limited-attock-petroleum-hakla-north-34",
    "name": "Hubco Green Limited - Attock Petroleum Hakla (North Bound)",
    "operator": "Hubco Green",
    "city": "Hakla",
    "address": "607 Street 13G",
    "lat": 33.62573,
    "lng": 72.847828,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-1 (Islamabad–Peshawar)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-hakla-hubco-green-limited-attock-petroleum-hakla-south-35",
    "name": "Hubco Green Limited - Attock Petroleum Hakla (South Bound)",
    "operator": "Hubco Green",
    "city": "Hakla",
    "address": "Islamabad-Peshawar Motorway",
    "lat": 33.631973,
    "lng": 72.841835,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-1 (Islamabad–Peshawar)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-harro-harro-rest-area-north-bound-36",
    "name": "Harro Rest Area – North Bound",
    "operator": "NHA EV Network",
    "city": "Harro",
    "address": "M-1 Motorway, Harro Rest Area",
    "lat": 33.834593,
    "lng": 72.624802,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-1 (Islamabad–Peshawar)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-harro-harro-rest-area-south-bound-37",
    "name": "Harro Rest Area – South Bound",
    "operator": "NHA EV Network",
    "city": "Harro",
    "address": "M-1 Motorway, Harro Rest Area",
    "lat": 33.834788,
    "lng": 72.626251,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-1 (Islamabad–Peshawar)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-hyderabad-hubco-green-limited-pso-al-falah-38",
    "name": "Hubco Green Limited - PSO Al Falah",
    "operator": "Hubco Green",
    "city": "Hyderabad",
    "address": "Hyderabad Bypass, Bhittai Town Gate",
    "lat": 25.416212,
    "lng": 68.338941,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-hyderabad-pso-fuel-station-al-falah-petroleum-cng-37",
    "name": "PSO Fuel Station – Al-Falah Petroleum & CNG",
    "operator": "PSO EV",
    "city": "Hyderabad",
    "address": "Hyderabad Bypass road",
    "lat": 25.4487438,
    "lng": 68.3772007,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03012528839; 03480333014; 03083534697",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-attock-petrol-new-blue-area-39",
    "name": "Attock Petrol – New Blue Area",
    "operator": "Attock Petroleum",
    "city": "Islamabad",
    "address": "M2WJ+96C New Blue Area, G 9/3 G-9",
    "lat": 33.695789,
    "lng": 73.030963,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-ev-charging-station-blue-area-40",
    "name": "EV Charging Station – Blue Area",
    "operator": "Private / Community",
    "city": "Islamabad",
    "address": "Attock Petroleum, Jinnah Avenue",
    "lat": 33.716727,
    "lng": 73.067821,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-islamabad-club-ev-station-41",
    "name": "Islamabad Club – EV Charger",
    "operator": "Islamabad Club",
    "city": "Islamabad",
    "address": "Islamabad, Islamabad Club, Murree Rd",
    "lat": 33.706161,
    "lng": 73.105698,
    "chargerType": "DC",
    "powerKW": 150,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-pso-neon-filling-station-g-13-1-42",
    "name": "PSO Neon Filling Station G-13/1",
    "operator": "PSO EV",
    "city": "Islamabad",
    "address": "St 101, G-13/1",
    "lat": 33.640397,
    "lng": 72.959854,
    "chargerType": "DC",
    "powerKW": 150,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-elite-charging-station-g-6-4-aramco-43",
    "name": "Elite Charging Station (G-6/4 Aramco)",
    "operator": "Elite Charging",
    "city": "Islamabad",
    "address": "G-6/4, Aramco",
    "lat": 33.714876,
    "lng": 73.097112,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-go-green-avenue-i-9-3-44",
    "name": "Go Green Avenue i-9/3",
    "operator": "Go Green Avenue",
    "city": "Islamabad",
    "address": "I-9/3, Islamabad",
    "lat": 33.663036,
    "lng": 73.057141,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-mall-viii-mumtaz-city-45",
    "name": "Mall VIII - Mumtaz City",
    "operator": "Shopping Mall",
    "city": "Islamabad",
    "address": "Plot #8, Mumtaz City",
    "lat": 33.582071,
    "lng": 72.854096,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-tesla-mumtaz-city-ev-charger-46",
    "name": "Tesla Mumtaz City EV Charger",
    "operator": "Tesla Industries",
    "city": "Islamabad",
    "address": "Tesla Arcade, Fatima Jinnah Rd, Mumtaz City",
    "lat": 33.586453,
    "lng": 72.859142,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-islamabad-electric-vehicle-charging-station-f-8-islamabad-55",
    "name": "Electric Vehicle Charging Station F-8 Islamabad",
    "operator": "Shopping Mall",
    "city": "Islamabad",
    "address": "Islamabad, Centaurus Mall, in the basement parking",
    "lat": 33.7040657,
    "lng": 73.0445306,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 115,
    "priceLabel": "Rs. 115 / kWh",
    "phone": "03149106531",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-ev-charging-station-i-10-3-tesla-industries-48",
    "name": "Electric Vehicle Charging Station I-10 Islamabad",
    "operator": "Tesla Industries",
    "city": "Islamabad",
    "address": "I-10/3, Tesla Industries",
    "lat": 33.654373,
    "lng": 73.036221,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "Tesla (NACS)"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-ev-charging-station-centaurus-mall-47",
    "name": "EV Charging Station – Centaurus Mall",
    "operator": "Private / Community",
    "city": "Islamabad",
    "address": "Centaurus Mall, Basement Parking",
    "lat": 33.708108,
    "lng": 73.050171,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 115,
    "priceLabel": "Rs. 115 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-hubco-green-limited-attock-petrol-pump-f11-marka-49",
    "name": "Hubco Green Limited - Attock Petrol Pump F11 Markaz",
    "operator": "Hubco Green",
    "city": "Islamabad",
    "address": "Hilal Rd, F-11 Markaz",
    "lat": 33.685294,
    "lng": 72.985694,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-hubco-green-limited-pso-marwat-50",
    "name": "Hubco Green Limited - PSO Marwat",
    "operator": "Hubco Green",
    "city": "Islamabad",
    "address": "Rehman Baba Rd, I-8/3 I 8 Markaz I-8",
    "lat": 33.668077,
    "lng": 73.077167,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-hubco-green-limited-zeta-1-mall-51",
    "name": "Hubco Green Limited - ZETA 1 Mall",
    "operator": "Hubco Green",
    "city": "Islamabad",
    "address": "Main G.T. Rd, opposite DHA 2, Zaraj Housing Society Sector A",
    "lat": 33.519748,
    "lng": 73.15844,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "phone": "03119258272",
    "timings": "Friday: 3 pm to 11 pm; Monday to Thursday: 11 am to 11 pm; Timings: Monday to Thursday: 11 am to 11 pm; Weekend: 11 am to 12 am",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-f-8-3-islamabad-home-charger-54",
    "name": "F-8/3 Islamabad Home Charger",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "H#8A, St 4, F-8/3",
    "lat": 33.717121,
    "lng": 73.040205,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-landmark-iii-ev-charging-station-55",
    "name": "Landmark III EV Charging Station",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "Landmark III Building, Opposite NUST University, Gate No. 6, Main Sirinagar Highway, Sector H13",
    "lat": 33.639043,
    "lng": 72.984596,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-ac-home-charger-56",
    "name": "AC Home Charger",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "Executive Lodge No-10, Street-1A, Executive Lodges, Phase-3, Bahria Town, Islamabad",
    "lat": 33.547787,
    "lng": 73.11519,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-cita-home-charger-57",
    "name": "CITA Home Charger",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "House 158,  Street 10, Block B, Islamabad",
    "lat": 33.692184,
    "lng": 72.833595,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-d12-home-charger-58",
    "name": "D12 Home Charger",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "1267, Street 74, D12/1",
    "lat": 33.696226,
    "lng": 72.940392,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 140,
    "priceLabel": "Rs. 140 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-g16-home-charger-59",
    "name": "G16 Home Charger",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "G-16/4,Islamabad",
    "lat": 33.625864,
    "lng": 72.916551,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-islamabad-electric-vehicle-charging-station-blue-area-33",
    "name": "Electric Vehicle Charging Station – Blue Area",
    "operator": "Attock Petroleum",
    "city": "Islamabad",
    "address": "Islamabad, Blue Area, Jinnah Avenue, Attock",
    "lat": 33.7141671,
    "lng": 73.0643912,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-islamabad-elite-charging-station-48",
    "name": "Elite Charging Station",
    "operator": "Independent Network",
    "city": "Islamabad",
    "address": "Islamabad, G-6/4, Aramco",
    "lat": 33.7199532,
    "lng": 73.0936956,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-islamabad-go-green-avenue-centaurus-mall-b2-52",
    "name": "Go Green Avenue – Centaurus Mall B2",
    "operator": "Go Green Avenue",
    "city": "Islamabad",
    "address": "Centaurus Mall, basement parking B2",
    "lat": 33.707578,
    "lng": 73.049354,
    "chargerType": "DC",
    "powerKW": null,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-islamabad-haval-experience-i-9-3-53",
    "name": "Haval Experience I-9/3",
    "operator": "Haval",
    "city": "Islamabad",
    "address": "Plot 295-296, I-9/3",
    "lat": 33.662623,
    "lng": 73.057329,
    "chargerType": "DC",
    "powerKW": null,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-islamabad-haval-experience-islamabad-sale-service-center-52",
    "name": "Haval Experience Islamabad Sale & Service Center",
    "operator": "Haval",
    "city": "Islamabad",
    "address": "Islamabad, I-9/3",
    "lat": 33.6604747,
    "lng": 73.0614947,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "phone": "03114339489",
    "timings": "9 AM to 6 PM",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-jhelum-awan-house-ev-charger-60",
    "name": "Awan House EV Charger",
    "operator": "Independent Network",
    "city": "Jhelum",
    "address": "Islampura, Jhelum",
    "lat": 32.949307,
    "lng": 73.719893,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 80,
    "priceLabel": "Rs. 80 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-kallar-kahar-kallar-kahar-service-area-north-bound-61",
    "name": "Kallar Kahar Service Area – North Bound",
    "operator": "Independent Network",
    "city": "Kallar Kahar",
    "address": "M-2 Motorway, Kallar Kahar",
    "lat": 32.769336,
    "lng": 72.719046,
    "chargerType": "DC",
    "powerKW": 360,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-kallar-kahar-kallar-kahar-service-area-south-bound-62",
    "name": "Kallar Kahar Service Area – South Bound",
    "operator": "NHA EV Network",
    "city": "Kallar Kahar",
    "address": "M-2 Motorway, Kallar Kahar",
    "lat": 32.780789,
    "lng": 72.716739,
    "chargerType": "DC",
    "powerKW": 360,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-ev-station-north-karachi-industrial-12-d-63",
    "name": "EV Station – North Karachi Industrial 12-D",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Sector 12-D, North Karachi Industrial Area",
    "lat": 24.969865,
    "lng": 67.088587,
    "chargerType": "DC",
    "powerKW": 240,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 80,
    "priceLabel": "Rs. 80 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-shell-recharge-dha-phase-5-64",
    "name": "Shell Recharge – DHA Phase 5",
    "operator": "Shell Recharge",
    "city": "Karachi",
    "address": "DHA Phase 5",
    "lat": 24.817789,
    "lng": 67.065564,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 105,
    "priceLabel": "Rs. 105 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-karachi-shell-recharge-charging-station-39",
    "name": "Shell Recharge Charging Station",
    "operator": "Shell Recharge",
    "city": "Karachi",
    "address": "Karachi, DHA Phase 5",
    "lat": 24.8093714,
    "lng": 67.0575405,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 105,
    "priceLabel": "Rs. 105 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karachi-bismillah-cng-ev-charging-station-65",
    "name": "Bismillah CNG EV Charging Station",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Sector 23 Korangi, Karachi, Pakistan",
    "lat": 24.837651,
    "lng": 67.120244,
    "chargerType": "DC",
    "powerKW": 160,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-go-petroleum-libra-autos-66",
    "name": "GO Petroleum – Libra Autos",
    "operator": "GO Petroleum",
    "city": "Karachi",
    "address": "Civil Lines",
    "lat": 24.853878,
    "lng": 67.026828,
    "chargerType": "DC",
    "powerKW": 160,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-bilal-petroleum-ev-charger-67",
    "name": "Bilal Petroleum EV Charger",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "X6P5+CVC, Karachi - Hyderabad Motorway, Malir Cantonment, Karachi, Pakistan",
    "lat": 24.986182,
    "lng": 67.209193,
    "chargerType": "DC",
    "powerKW": 150,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 109,
    "priceLabel": "Rs. 109 / kWh",
    "corridor": "M-9 (Karachi–Hyderabad)",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karachi-caltex-ev-charger-karachi-68",
    "name": "Caltex EV Charger Karachi",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "E, VXVQ+F9F, 32B, Sindh Industrial Trading Estate",
    "lat": 24.89369,
    "lng": 66.988414,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-hubco-green-limited-pso-q-star-69",
    "name": "Hubco Green Limited - PSO Q-Star",
    "operator": "Hubco Green",
    "city": "Karachi",
    "address": "Q Star, Main Korangi Rd, opposite CSD, D.H.A. Phase 1 Karachi Cantonment",
    "lat": 24.852994,
    "lng": 67.052726,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-karachi-inverex-ev-showroom-31",
    "name": "Inverex EV Showroom",
    "operator": "Inverex EV",
    "city": "Karachi",
    "address": "Karachi, Main Shahra-e-Faisal",
    "lat": 24.8838184,
    "lng": 67.1163915,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "GB/T",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 115,
    "priceLabel": "Rs. 115 / kWh",
    "timings": "10 AM to 6:30 PM",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karachi-inverex-showroom-70",
    "name": "Inverex Showroom",
    "operator": "Inverex EV",
    "city": "Karachi",
    "address": "Main Shahrah-e-Faisal, near EOBI House",
    "lat": 24.867891,
    "lng": 67.085273,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 115,
    "priceLabel": "Rs. 115 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-shell-recharge-askari-4-71",
    "name": "Electric Vehicle Charging Station – Askari IV",
    "operator": "Shell Recharge",
    "city": "Karachi",
    "address": "Karachi, Gulistan e Johar, Rashid Minhas Rd, next to McDonalds",
    "lat": 24.900389,
    "lng": 67.116811,
    "chargerType": "DC",
    "powerKW": 50,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 101,
    "priceLabel": "Rs. 101 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karachi-shell-recharge-karachi-hyderabad-motorway-m9-72",
    "name": "Shell Recharge - Karachi Hyderabad Motorway M9",
    "operator": "Shell Recharge",
    "city": "Karachi",
    "address": "Shell Station, near Karachi Toll Plaza, M-9",
    "lat": 24.985531,
    "lng": 67.215646,
    "chargerType": "DC",
    "powerKW": 50,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 109,
    "priceLabel": "Rs. 109 / kWh",
    "corridor": "M-9 (Karachi–Hyderabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-shell-recharge-creek-vista-dha-phase-8-73",
    "name": "Shell Recharge – Creek Vista, DHA Phase 8",
    "operator": "Shell Recharge",
    "city": "Karachi",
    "address": "Shell Creek Vista, DHA Phase 8",
    "lat": 24.778379,
    "lng": 67.087767,
    "chargerType": "DC",
    "powerKW": 50,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 105,
    "priceLabel": "Rs. 105 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-gwm-society-khalid-bin-waleed-74",
    "name": "GWM Society - Khalid Bin Waleed",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Plot # 154–A, 154D Block 2 P.E.C.H.S, Khalid Bin Waleed Road",
    "lat": 24.872838,
    "lng": 67.055608,
    "chargerType": "DC",
    "powerKW": 40,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-ev-charging-metro-safari-store-75",
    "name": "EV Charging – Metro Safari Store",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Metro Safari Store",
    "lat": 24.921482,
    "lng": 67.105964,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-karachi-ev-charging-station-gulshan-e-iqbal-32",
    "name": "EV Charging Station – Gulshan-e-Iqbal",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Karachi, Metro Safari Store 1x DC 30 kW",
    "lat": 24.9067294,
    "lng": 67.0986573,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karachi-haval-flagship-motors-karachi-76",
    "name": "Haval Flagship Motors Karachi",
    "operator": "Haval",
    "city": "Karachi",
    "address": "3, Sector 27 Landhi Town, Karachi, Pakistan",
    "lat": 24.843669,
    "lng": 67.147233,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-hubco-green-limited-ocean-mall-77",
    "name": "Hubco Green Limited - Ocean Mall",
    "operator": "Hubco Green",
    "city": "Karachi",
    "address": "Karachi, Ocean Mall, Basement Parking",
    "lat": 24.823823,
    "lng": 67.032966,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karachi-dolmen-mall-clifton-78",
    "name": "Dolmen Mall – Clifton",
    "operator": "Dolmen Mall",
    "city": "Karachi",
    "address": "Dolmen Mall, Clifton",
    "lat": 24.802132,
    "lng": 67.030019,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-bufferzone-15-a5-home-charger-79",
    "name": "Bufferzone 15-A5 Home Charger",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "A96 Sector 15-A/5 Bufferzone",
    "lat": 24.951135,
    "lng": 67.065849,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 55,
    "priceLabel": "Rs. 55 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-dohs-phase-1-ev-charger-80",
    "name": "DOHS Phase 1 EV Charger",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "House No. 713, St.4, Phase 1, Malir Cantt, Karachi.",
    "lat": 24.957058,
    "lng": 67.18674,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-hascol-pump-bmw-destination-81",
    "name": "Hascol Pump (BMW Destination)",
    "operator": "BMW Destination",
    "city": "Karachi",
    "address": "Shahrah-e-Faisal",
    "lat": 24.882788,
    "lng": 67.114068,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-kda-scheme-home-charger-82",
    "name": "KDA Scheme Home Charger",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "A-10, KDA Scheme No 1, Amir Khusro Road",
    "lat": 24.885607,
    "lng": 67.084596,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-saadi-town-home-charger-83",
    "name": "Saadi Town Home Charger",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Block 5, Saadi Town",
    "lat": 24.968723,
    "lng": 67.175929,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 65,
    "priceLabel": "Rs. 65 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-urban-energy-84",
    "name": "Urban Energy",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Edhi Shopping Complex X20 Malir Cantt",
    "lat": 24.930431,
    "lng": 67.203699,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-bahria-paradise-ev-charging-85",
    "name": "Bahria Paradise EV Charging",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Villa No.17, Street 24, Bahria Paradise",
    "lat": 25.052311,
    "lng": 67.352767,
    "chargerType": "AC",
    "powerKW": 4,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karachi-sdh405-home-charger-86",
    "name": "SDH405 Home Charger",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "SDH 405 Street 23, Falcon Complex, New Malir",
    "lat": 24.948406,
    "lng": 67.178999,
    "chargerType": "AC",
    "powerKW": 3,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 70,
    "priceLabel": "Rs. 70 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-karachi-al-madina-cng-station-22",
    "name": "Al-Madina CNG Station",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "M-9 Motorway, Nooriabad Manager",
    "lat": 25.1632158,
    "lng": 67.8081364,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03082996962",
    "corridor": "M-9 (Karachi–Hyderabad)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-karachi-dolmen-mall-clifton-ev-charger-56",
    "name": "Dolmen Mall – Clifton EV Charger",
    "operator": "Shopping Mall",
    "city": "Karachi",
    "address": "Karachi, Clifton",
    "lat": 24.8763451,
    "lng": 67.0626743,
    "chargerType": "AC",
    "powerKW": null,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-karachi-go-petroleum-libra-autos-6",
    "name": "GO Petroleum – Libra Autos",
    "operator": "Independent Network",
    "city": "Karachi",
    "address": "Karachi, Civil Lines",
    "lat": 24.844097,
    "lng": 67.0334903,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-karachi-pso-petrol-pump-17",
    "name": "PSO Petrol Pump",
    "operator": "PSO EV",
    "city": "Karachi",
    "address": "Karachi, DHA Phase 1 Rs 120/kWh",
    "lat": 24.8449237,
    "lng": 67.0514256,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-karor-lal-esan-hassan-shareef-home-charger-88",
    "name": "Hassan Shareef Home Charger",
    "operator": "Independent Network",
    "city": "Karor Lal Esan",
    "address": "Hassan Shareef Indus, Karor-Fatehpur Road",
    "lat": 31.203624,
    "lng": 71.070816,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-karor-lal-esan-mk-home-charger-87",
    "name": "MK Home Charger",
    "operator": "Independent Network",
    "city": "Karor Lal Esan",
    "address": "Lalazar Colony Ward No 5, Near Zeeshan School",
    "lat": 31.222057,
    "lng": 70.954231,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-khairpur-aziz-light-solar-ev-charger-89",
    "name": "Aziz Light & Solar EV Charger",
    "operator": "Independent Network",
    "city": "Khairpur",
    "address": "Main Bypass, Shah Hussain, Pakistan",
    "lat": 27.537515,
    "lng": 68.717506,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-kharian-petropak-cng-station-hascol-petrol-pump-electric-43",
    "name": "Petropak CNG Station/ Hascol Petrol Pump/electric charging",
    "operator": "Hascol / BMW",
    "city": "Kharian",
    "address": "Kharian, next to Mall of Kharian, GT road",
    "lat": 32.8100237,
    "lng": 73.8663245,
    "chargerType": "DC",
    "powerKW": 160,
    "powerTier": "ultra",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03215437810",
    "notes": "Multiple points: 11 kW, 160 kW",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-kharian-al-ghani-petroleum-1-north-bound-90",
    "name": "AL-Ghani Petroleum 1 (North Bound)",
    "operator": "Independent Network",
    "city": "Kharian",
    "address": "Chak Pirana, Kharian",
    "lat": 32.750321,
    "lng": 73.914043,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-kharian-al-ghani-petroleum-2-south-bound-91",
    "name": "AL-Ghani Petroleum 2 (South Bound)",
    "operator": "Independent Network",
    "city": "Kharian",
    "address": "Chak Pirana Kharian",
    "lat": 32.749066,
    "lng": 73.916157,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-khawaja-arif-rashid-petroleum-services-92",
    "name": "Rashid Petroleum Services",
    "operator": "Independent Network",
    "city": "Khawaja Arif",
    "address": "F3C3+6J",
    "lat": 30.470414,
    "lng": 73.05389,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-khurrianwala-shell-amanat-hassan-zahid-93",
    "name": "Shell Amanat & Hassan Zahid",
    "operator": "Shell Recharge",
    "city": "Khurrianwala",
    "address": "G73C+J97",
    "lat": 31.50403,
    "lng": 73.270935,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-vital-canal-filling-station-94",
    "name": "Vital-Canal Filling Station",
    "operator": "Vital",
    "city": "Lahore",
    "address": "Mohlanwal Rd, near Doctors Society",
    "lat": 31.461436,
    "lng": 74.230892,
    "chargerType": "DC",
    "powerKW": 240,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 80,
    "priceLabel": "Rs. 80 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-euro-express-18-95",
    "name": "EURO Express 18",
    "operator": "EURO Express",
    "city": "Lahore",
    "address": "Euro Pump, Bedian Road (near Askari 11 Gate)",
    "lat": 31.461863,
    "lng": 74.436637,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO",
      "CCS1",
      "Tesla (NACS)"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-mall-of-lahore-96",
    "name": "Mall of Lahore",
    "operator": "Go Green Avenue",
    "city": "Lahore",
    "address": "172 Tufail Rd, Cantt",
    "lat": 31.529297,
    "lng": 74.378724,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-oto-ev-charger-97",
    "name": "OTO EV Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Lahore – Kasur Rd, Old Kahna",
    "lat": 31.353953,
    "lng": 74.372846,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-shell-recharge-ghazi-road-98",
    "name": "Shell Recharge – Ghazi Road",
    "operator": "Shell Recharge",
    "city": "Lahore",
    "address": "FCV9+Q68, Ghazi Rd, Sector S DHA Phase 2, Lahore, Pakistan",
    "lat": 31.494481,
    "lng": 74.418061,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO",
      "Tesla (NACS)"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-shell-recharge-shami-road-99",
    "name": "Shell Recharge – Shami Road",
    "operator": "Shell Recharge",
    "city": "Lahore",
    "address": "Shell Station, Lahore Cantt",
    "lat": 31.521259,
    "lng": 74.36825,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 105,
    "priceLabel": "Rs. 105 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-byd-pine-avenue-100",
    "name": "BYD Pine Avenue",
    "operator": "BYD Mega",
    "city": "Lahore",
    "address": "BYD, Pine Avenue, Near Valencia Town",
    "lat": 31.413704,
    "lng": 74.249997,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-go-green-avenue-packages-mall-102",
    "name": "Electric Vehicle Charging Station",
    "operator": "Go Green Avenue",
    "city": "Lahore",
    "address": "Packages Mall, Walton Road",
    "lat": 31.471738,
    "lng": 74.35604,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO",
      "CCS1",
      "GB/T",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-lahore-go-green-avenue-hascol-dha-phase-2-101",
    "name": "Go Green Avenue - Hascol DHA Phase 2",
    "operator": "Go Green Avenue",
    "city": "Lahore",
    "address": "Khayaban-e-Jinnah, Sector U, DHA Phase 2",
    "lat": 31.474921,
    "lng": 74.404004,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 105,
    "priceLabel": "Rs. 105 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-hubco-green-limited-pgl-jasmine-103",
    "name": "Hubco Green Limited - PGL Jasmine",
    "operator": "Hubco Green",
    "city": "Lahore",
    "address": "Plot#22, B1-C MM Alam Road Gulberg III",
    "lat": 31.505681,
    "lng": 74.349116,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-shell-recharge-al-hamra-104",
    "name": "Shell Recharge - Al Hamra",
    "operator": "Shell Recharge",
    "city": "Lahore",
    "address": "F733+5WC, Al Hamra Town",
    "lat": 31.452958,
    "lng": 74.255035,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-smart-solar-ev-charger-105",
    "name": "Smart Solar EV Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Smart Solar 497 - A block , Revenue Employees Coperative Housing Society, Johar Town, Near Hockey Stadium and LDA Offices",
    "lat": 31.456541,
    "lng": 74.280034,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-total-wash-iqbal-filling-station-106",
    "name": "Total Wash Iqbal Filling Station",
    "operator": "Total Parco",
    "city": "Lahore",
    "address": "Plot # 22, B1-C MM Alam Rd, Block C3,  Gulberg III",
    "lat": 31.505434,
    "lng": 74.349281,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-aramco-ev-charger-107",
    "name": "Aramco EV Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Sher Ali Rd, opposite Expo Center, Johar Town",
    "lat": 31.460062,
    "lng": 74.261068,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-ev-charging-station-pso-girja-chowk-109",
    "name": "Electric Vehicle Charging Station Girja Chowk",
    "operator": "PSO EV",
    "city": "Lahore",
    "address": "Lahore, Girja Chowk, PSO",
    "lat": 31.522239,
    "lng": 74.379727,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-lahore-ev-charging-station-metro-thokar-108",
    "name": "EV Charging Station – Metro Thokar",
    "operator": "Private / Community",
    "city": "Lahore",
    "address": "Metro Thokar",
    "lat": 31.467178,
    "lng": 74.235359,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "CHAdeMO",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-hubco-green-limited-pso-btl-110",
    "name": "Hubco Green Limited - PSO BTL",
    "operator": "Hubco Green",
    "city": "Lahore",
    "address": "Plot No, 103/A Canal Gardens Main Rd, Executive Lodges Sector B Bahria Town",
    "lat": 31.384787,
    "lng": 74.16887,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-hubco-green-limited-pso-magic-river-111",
    "name": "Hubco Green Limited - PSO Magic River",
    "operator": "Hubco Green",
    "city": "Lahore",
    "address": "River Ravi Bridge, Lahore - Islamabad Motorway M- 2",
    "lat": 31.545743,
    "lng": 74.255207,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-inverex-ev-charger-112",
    "name": "Inverex EV Charger",
    "operator": "Inverex EV",
    "city": "Lahore",
    "address": "Plot 801 Faisal, Block C Town",
    "lat": 31.468267,
    "lng": 74.307014,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-total-parco-ev-charger-packages-mall-113",
    "name": "Total Parco EV Charger – Packages Mall",
    "operator": "Total Parco",
    "city": "Lahore",
    "address": "Packages Mall",
    "lat": 31.472976,
    "lng": 74.355835,
    "chargerType": "DC",
    "powerKW": 50,
    "powerTier": "fast",
    "connectors": [
      "Type 2",
      "CCS2",
      "CCS1",
      "CHAdeMO"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-dongfeng-chawla-green-motors-114",
    "name": "Dongfeng × Chawla Green Motors",
    "operator": "Chawla Green Motors",
    "city": "Lahore",
    "address": "Main Boulevard Gulberg",
    "lat": 31.513157,
    "lng": 74.341665,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-shah-s-home-ev-charger-116",
    "name": "Shah's Home EV Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "30/5, Canal View Residency, Sector A, Bahria Town",
    "lat": 31.386128,
    "lng": 74.167148,
    "chargerType": "AC",
    "powerKW": 21,
    "powerTier": "ac",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 70,
    "priceLabel": "Rs. 70 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-go-green-charging-main-boulevard-gulberg-115",
    "name": "Go Green Charging – Main Boulevard Gulberg",
    "operator": "Go Green Avenue",
    "city": "Lahore",
    "address": "Main Boulevard Gulberg",
    "lat": 31.514475,
    "lng": 74.342505,
    "chargerType": "DC",
    "powerKW": 20,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-basilico-by-sara-gulberg-117",
    "name": "Total Wash Iqbal Filling Station",
    "operator": "Total Parco",
    "city": "Lahore",
    "address": "57-T, Block T Gulberg 2, Lahore, 54000, Pakistan",
    "lat": 31.518614,
    "lng": 74.354214,
    "chargerType": "AC",
    "powerKW": 11,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-lahore-7kw-home-charger-tech-society-118",
    "name": "7kW Home Charger Tech Society",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "189B, Tech Society, Lahore",
    "lat": 31.486627,
    "lng": 74.279287,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-al-rakeeb-mansion-119",
    "name": "Al Rakeeb Mansion",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Plot 231, 1 St 7, Block F Punjab Cooprative Housing Society Cantt, Lahore, 54000, Pakistan",
    "lat": 31.456751,
    "lng": 74.365239,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-dha-phase-4-home-charger-free-of-cost-120",
    "name": "DHA Phase 4 Home Charger (Free of Cost)",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "33HH, Phase 4,  DHA",
    "lat": 31.458719,
    "lng": 74.388622,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-gac-home-charger-121",
    "name": "GAC Home Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "490, Tulip Block, Street 13,  Bahria town",
    "lat": 31.369529,
    "lng": 74.190171,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-habib-house-ev-charger-free-of-cost-122",
    "name": "Habib House EV Charger (Free of Cost)",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Habib House, 27-C, Ch. Zahoor Elahi Road, Gulberg 2",
    "lat": 31.522384,
    "lng": 74.3365,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-home-charger-shabaz-block-123",
    "name": "Home Charger Shabaz Block",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Shabaz Block, Mustafa Town",
    "lat": 31.488664,
    "lng": 74.269268,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-national-filling-station-ac-charger-124",
    "name": "National Filling Station AC Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "GT Road Islam Park Station",
    "lat": 31.588407,
    "lng": 74.42356,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-okla-west-evs-125",
    "name": "OKLA West EVs",
    "operator": "OKLA",
    "city": "Lahore",
    "address": "404-E PIA Main Boulevard, PIA Housing Scheme",
    "lat": 31.446802,
    "lng": 74.280724,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-premier-inn-grand-gulberg-126",
    "name": "Premier Inn Grand Gulberg",
    "operator": "Premier Inn",
    "city": "Lahore",
    "address": "33/A Block G, Gulberg III",
    "lat": 31.501845,
    "lng": 74.34508,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 115,
    "priceLabel": "Rs. 115 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-tayyab-home-ev-charger-127",
    "name": "Tayyab Home EV Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "N Block, Sabzazar  Scheme",
    "lat": 31.516303,
    "lng": 74.257956,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-ibtisam-s-home-charger-128",
    "name": "Ibtisam’s Home Charger",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Madina Street, Ahmad Block, Garden Town",
    "lat": 31.508345,
    "lng": 74.320878,
    "chargerType": "AC",
    "powerKW": 3,
    "powerTier": "ac",
    "connectors": [
      "Type 1",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-lahore-electric-bike-charging-point-129",
    "name": "Electric Bike Charging Point",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Main Maulana Shaukat Ali Road , Opposite A1 Society Gate",
    "lat": 31.46168,
    "lng": 74.322761,
    "chargerType": "AC",
    "powerKW": 2,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-lahore-a-charge-charging-station-26",
    "name": "A-Charge Charging Station",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "In Metro Thokar Niaz Baig",
    "lat": 31.4810169,
    "lng": 74.2382381,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03060651874; 03229648689",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-lahore-astop-by-aramco-0",
    "name": "aStop by Aramco",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Lahore, Opposite Expo Center Road, Johar Town",
    "lat": 31.4648663,
    "lng": 74.2611479,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03038544096",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-lahore-basilico-by-sara-lake-city-130",
    "name": "Basilico by Sara – Lake City",
    "operator": "Independent Network",
    "city": "Lahore",
    "address": "Downtown, Block M2A Lake City",
    "lat": 31.369488,
    "lng": 74.251188,
    "chargerType": "AC",
    "powerKW": null,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 108,
    "priceLabel": "Rs. 108 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-lahore-emporium-mall-8",
    "name": "Emporium Mall",
    "operator": "Shopping Mall",
    "city": "Lahore",
    "address": "Lahore, AC charger in parking area",
    "lat": 31.467189,
    "lng": 74.2659803,
    "chargerType": "AC",
    "powerKW": null,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-lahore-go-green-avenue-charging-station-lahore-44",
    "name": "Go Green Avenue Charging Station Lahore",
    "operator": "Go Green Avenue",
    "city": "Lahore",
    "address": "Lahore, Main Boulevard Gulberg AC charger",
    "lat": 31.5188285,
    "lng": 74.3451816,
    "chargerType": "DC",
    "powerKW": null,
    "powerTier": "fast",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03111164641",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-lahore-malik-enterprises-total-petrol-station-14",
    "name": "Malik Enterprises- Total Petrol Station",
    "operator": "Total Parco",
    "city": "Lahore",
    "address": "Total Petrol Pump, Adjacent to Rangers HQ",
    "lat": 31.5487673,
    "lng": 74.4032887,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-lahore-pso-bahria-filling-station-7",
    "name": "PSO – Bahria Filling Station",
    "operator": "PSO EV",
    "city": "Lahore",
    "address": "Lahore, Bharia, Sector B, Canal Bank Rd",
    "lat": 31.3944129,
    "lng": 74.1757053,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-lahore-pso-petrol-pump-ravi-river-bridge-38",
    "name": "PSO Petrol Pump – Ravi River Bridge",
    "operator": "PSO EV",
    "city": "Lahore",
    "address": "M-2 Motorway, PSO Magic River near Lahore",
    "lat": 31.54832,
    "lng": 74.25215,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03184570562; 03189009649; 03191630600",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-landakay-pso-n-95-alladhand-dheri-131",
    "name": "PSO N-95 Alladhand, Dheri",
    "operator": "PSO EV",
    "city": "Landakay",
    "address": "N95, Landakay, Khyber Pakhtoonkhwa, Pakistan",
    "lat": 34.649033,
    "lng": 72.090691,
    "chargerType": "DC",
    "powerKW": 90,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-mandi-bahauddin-green-filling-station-total-parco-ev-charger-132",
    "name": "Green Filling Station (Total Parco) EV Charger",
    "operator": "Total Parco",
    "city": "Mandi Bahauddin",
    "address": "Sohawa Diloana, Sargodha Rd",
    "lat": 32.547138,
    "lng": 73.463371,
    "chargerType": "DC",
    "powerKW": 80,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-mangla-omoda-11kw-charger-mangla-133",
    "name": "Omoda 11kW Charger - Mangla",
    "operator": "Independent Network",
    "city": "Mangla",
    "address": "2nd Avenue Mangla Cantt",
    "lat": 33.126367,
    "lng": 73.612893,
    "chargerType": "AC",
    "powerKW": 11,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-moro-hubco-green-limited-pso-new-ali-134",
    "name": "Hubco Green Limited - PSO New Ali",
    "operator": "Hubco Green",
    "city": "Moro",
    "address": "New Ali Trucking Station PSO, National Highway",
    "lat": 26.690475,
    "lng": 68.025842,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-moro-new-ali-trucking-station-pso-53",
    "name": "NEW ALI TRUCKING STATION PSO",
    "operator": "PSO EV",
    "city": "Moro",
    "address": "Moro, N5 highway",
    "lat": 26.7180737,
    "lng": 68.0502712,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "phone": "03085095443",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-multan-pakistan-state-oil-pso-multan-135",
    "name": "Pakistan State Oil (PSO) – Multan",
    "operator": "PSO EV",
    "city": "Multan",
    "address": "Multan",
    "lat": 30.1789,
    "lng": 71.446023,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-pso-dha-multan-136",
    "name": "PSO DHA Multan",
    "operator": "PSO EV",
    "city": "Multan",
    "address": "Main Jinnah Ave, DHA Multan",
    "lat": 30.293061,
    "lng": 71.503605,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-red-clay-f-s-total-parco-137",
    "name": "Red Clay F/S Total Parco",
    "operator": "Total Parco",
    "city": "Multan",
    "address": "2 Nusrat Road, Near S.P, Chowk, Multan Cantonment",
    "lat": 30.190666,
    "lng": 71.441489,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-hamsafar-ii-shell-ev-charger-138",
    "name": "Hamsafar II Shell EV Charger",
    "operator": "Shell Recharge",
    "city": "Multan",
    "address": "Suraj Kund Road",
    "lat": 30.166673,
    "lng": 71.464568,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 115,
    "priceLabel": "Rs. 115 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-hubco-green-limited-pso-multan-service-area-nort-139",
    "name": "Hubco Green Limited -  PSO Multan Service Area (North Bound)",
    "operator": "Hubco Green",
    "city": "Multan",
    "address": "Shershah PSO Petrol Pump M5",
    "lat": 29.996751,
    "lng": 71.386223,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-hubco-green-limited-pso-multan-service-area-sout-140",
    "name": "Hubco Green Limited -  PSO Multan Service Area (South Bound)",
    "operator": "Hubco Green",
    "city": "Multan",
    "address": "Multan Sukkur Motorway",
    "lat": 29.994711,
    "lng": 71.387882,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-9-star-arcade-141",
    "name": "9 Star Arcade",
    "operator": "Private / Community",
    "city": "Multan",
    "address": "Bosan Road, opposite DHA Gate",
    "lat": 30.293859,
    "lng": 71.502382,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-multan-bmw-destination-charging-station-11",
    "name": "BMW Destination Charging Station",
    "operator": "Independent Network",
    "city": "Multan",
    "address": "Multan, Opposite DHA",
    "lat": 30.2583742,
    "lng": 71.4906812,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "csm-multan-asad-autos-multan-13",
    "name": "Asad Autos Multan",
    "operator": "Independent Network",
    "city": "Multan",
    "address": "Asad Autos Multan",
    "lat": 30.1683503,
    "lng": 71.6484533,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03211110791",
    "timings": "10am-10pm; Friday is off; available between 10am-10pm.",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-multan-multan-cantt-home-charger-142",
    "name": "Multan Cantt Home Charger",
    "operator": "Independent Network",
    "city": "Multan",
    "address": "48/2 Qasim Road Multan Cantt Multan",
    "lat": 30.187288,
    "lng": 71.429649,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-multan-the-imperial-by-grand-ev-charger-143",
    "name": "The imperial by Grand EV Charger",
    "operator": "Independent Network",
    "city": "Multan",
    "address": "6GRC+R46, PSIC Employees Housing Scheme",
    "lat": 30.242027,
    "lng": 71.520277,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-murree-murree-ev-charger-144",
    "name": "Murree EV Charger",
    "operator": "Private / Community",
    "city": "Murree",
    "address": "Musiari Link Road",
    "lat": 33.891925,
    "lng": 73.4033,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-murree-ev-charger-murree-18",
    "name": "EV Charger Murree",
    "operator": "Independent Network",
    "city": "Murree",
    "address": "Murree, Musiari Link Rd",
    "lat": 33.9056829,
    "lng": 73.392674,
    "chargerType": "DC",
    "powerKW": 80,
    "powerTier": "fast",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "phone": "03136960207; 03429610163",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-murree-shangrila-hotel-resort-145",
    "name": "Shangrila hotel & resort",
    "operator": "Hotel / Resort",
    "city": "Murree",
    "address": "Lawrence College Road, Adjacent to Punjab House، Murree Bypass, Murree, 47150, Pakistan",
    "lat": 33.898409,
    "lng": 73.378867,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-murree-pearl-continental-hotel-bhurban-146",
    "name": "Pearl-Continental Hotel Bhurban",
    "operator": "PC Hotel",
    "city": "Murree",
    "address": "Bhurban",
    "lat": 33.956994,
    "lng": 73.459142,
    "chargerType": "AC",
    "powerKW": 3,
    "powerTier": "ac",
    "connectors": [
      "3-Pin Socket (E-Bike)"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 300,
    "priceLabel": "Rs. 300 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-murree-khattak-lodge-murree-147",
    "name": "Khattak Lodge Murree",
    "operator": "Khattak Lodge",
    "city": "Murree",
    "address": "48 Bank Road",
    "lat": 33.910092,
    "lng": 73.400049,
    "chargerType": "AC",
    "powerKW": null,
    "powerTier": "ac",
    "connectors": [
      "3-Pin Socket (E-Bike)"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-naran-luxus-naran-148",
    "name": "Luxus Naran",
    "operator": "Independent Network",
    "city": "Naran",
    "address": "WM43+W22, bypass, Naran, Pakistan",
    "lat": 34.907263,
    "lng": 73.652516,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 200,
    "priceLabel": "Rs. 200 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-narowal-pso-petrol-pump-damthal-149",
    "name": "PSO Petrol Pump – Damthal",
    "operator": "PSO EV",
    "city": "Narowal",
    "address": "Zafarwal Road, Damthal",
    "lat": 32.264111,
    "lng": 74.891167,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-nathia-gali-doubletree-by-hilton-nathiagali-151",
    "name": "DoubleTree by Hilton Nathiagali",
    "operator": "DoubleTree by Hilton",
    "city": "Nathia Gali",
    "address": "Main Road, Nathia Gali",
    "lat": 34.067742,
    "lng": 73.400238,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 500,
    "priceLabel": "Rs. 500 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-nathia-gali-hubco-green-limited-alpine-hotel-resort-150",
    "name": "Hubco Green Limited - Alpine Hotel & Resort",
    "operator": "Hubco Green",
    "city": "Nathia Gali",
    "address": "Alpine Hotel &amp;. Resort",
    "lat": 34.074478,
    "lng": 73.383251,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-nathia-gali-hotel-elites-nathiagali-152",
    "name": "Hotel Elites NathiaGali",
    "operator": "Hotel Elites",
    "city": "Nathia Gali",
    "address": "Nathia Gali Rd, adjacent MCB Bank",
    "lat": 34.070968,
    "lng": 73.383495,
    "chargerType": "DC",
    "powerKW": 20,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-nathia-gali-doubletree-by-hilton-nathiagali-29",
    "name": "DoubleTree by Hilton Nathiagali",
    "operator": "Independent Network",
    "city": "Nathia Gali",
    "address": "You can plug in your portable charger in the parking area",
    "lat": 34.0683118,
    "lng": 73.3927263,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-nooriabad-ali-baba-cng-filling-station-153",
    "name": "Ali Baba CNG Filling Station",
    "operator": "Independent Network",
    "city": "Nooriabad",
    "address": "Karachi-Hyderabad Motorway, Nooriabad",
    "lat": 25.178756,
    "lng": 67.801254,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "M-9 (Karachi–Hyderabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-nooriabad-al-madina-cng-station-m-9-nooriabad-154",
    "name": "Al-Madina CNG Station – M-9 Nooriabad",
    "operator": "Al-Madina CNG",
    "city": "Nooriabad",
    "address": "M-9 Motorway, Nooriabad",
    "lat": 25.178509,
    "lng": 67.807349,
    "chargerType": "DC",
    "powerKW": 50,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "M-9 (Karachi–Hyderabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-painsra-hubco-green-limited-painsra-service-area-m-4-nor-155",
    "name": "Hubco Green Limited - Painsra Service Area M-4 (North Bound)",
    "operator": "Hubco Green",
    "city": "Painsra",
    "address": "Dandewal (North Bound), Faisalabad - Multan Motorway M-4",
    "lat": 31.349438,
    "lng": 72.797188,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-painsra-hubco-green-limited-painsra-service-area-m-4-sou-156",
    "name": "Hubco Green Limited - Painsra Service Area M-4 (South Bound)",
    "operator": "Hubco Green",
    "city": "Painsra",
    "address": "Dandewal (S), Faisalabad - Multan Motorway M-4",
    "lat": 31.348719,
    "lng": 72.798348,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-3 (Lahore–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-pakpattan-moon-charging-station-157",
    "name": "Moon Charging Station",
    "operator": "Independent Network",
    "city": "Pakpattan",
    "address": "Malkahans, Near Mozum Chowk, District Pakpattan",
    "lat": 30.431239,
    "lng": 73.287903,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-peshawar-pso-gas-centre-2-ev-charge-hub-158",
    "name": "PSO Gas Centre 2 EV Charge Hub",
    "operator": "PSO EV",
    "city": "Peshawar",
    "address": "Peshawar Ring Road",
    "lat": 34.028729,
    "lng": 71.61559,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-peshawar-ev-charging-peshawar-cantt-159",
    "name": "Electric Vehicle Charging Station – PSO",
    "operator": "PSO EV",
    "city": "Peshawar",
    "address": "AH1, Defence Colony",
    "lat": 34.010021,
    "lng": 71.539201,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 140,
    "priceLabel": "Rs. 140 / kWh",
    "phone": "03449060052",
    "timings": "12PM to 9PM; Timing: 12PM to 9PM",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK",
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html",
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-peshawar-amin-hotel-ev-charger-160",
    "name": "Amin Hotel EV Charger",
    "operator": "Hotel / Resort",
    "city": "Peshawar",
    "address": "Amin Hotel, GT Rd, Hashtnagri",
    "lat": 34.0155,
    "lng": 71.582423,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-pindi-bhattian-ev-charging-station-pindi-bhattian-161",
    "name": "EV Charging Station – Pindi Bhattian",
    "operator": "Private / Community",
    "city": "Pindi Bhattian",
    "address": "Pindi Bhattian",
    "lat": 31.934236,
    "lng": 73.287455,
    "chargerType": "DC",
    "powerKW": 150,
    "powerTier": "ultra",
    "connectors": [
      "CCS2",
      "CHAdeMO"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "M-4 (Faisalabad–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-pindi-bhattian-electric-vehicle-charging-station-pindi-bhattian-15",
    "name": "Electric Vehicle Charging Station – Pindi Bhattian",
    "operator": "Independent Network",
    "city": "Pindi Bhattian",
    "address": "Pindi Bhattian",
    "lat": 31.9000019,
    "lng": 73.2713766,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03237706746; 03255995219",
    "corridor": "M-4 (Faisalabad–Multan)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-rahim-yar-khan-changan-auto-rahim-yar-khan-162",
    "name": "Changan Auto Rahim Yar Khan",
    "operator": "Independent Network",
    "city": "Rahim Yar Khan",
    "address": "Shahbaz Pur Road",
    "lat": 28.430299,
    "lng": 70.239327,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 200,
    "priceLabel": "Rs. 200 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-rashakai-rashakai-service-area-south-m-1-163",
    "name": "Rashakai Service Area South (M-1)",
    "operator": "Independent Network",
    "city": "Rashakai",
    "address": "M-1 Motorway, Rashakai service area",
    "lat": 34.09222,
    "lng": 72.069382,
    "chargerType": "DC",
    "powerKW": 50,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "M-1 (Islamabad–Peshawar)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-rawalpindi-attock-fuel-pump-old-airport-road-164",
    "name": "Attock Fuel Pump – Old Airport Road",
    "operator": "Attock Petroleum",
    "city": "Rawalpindi",
    "address": "Old Airport Road",
    "lat": 33.588282,
    "lng": 73.074877,
    "chargerType": "DC",
    "powerKW": 180,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-rawalpindi-go-green-avenue-giga-mall-ev-station-165",
    "name": "Go Green Avenue - Giga Mall EV Station",
    "operator": "Go Green Avenue",
    "city": "Rawalpindi",
    "address": "Giga Mall, DHA Phase 2 (DHA Entrance Side)",
    "lat": 33.521111,
    "lng": 73.158519,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-rawalpindi-root-charging-point-166",
    "name": "Root Charging Point",
    "operator": "Independent Network",
    "city": "Rawalpindi",
    "address": "House No. 82, St No. 04, Phase No. 5, Bahria Town",
    "lat": 33.552812,
    "lng": 73.127114,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 95,
    "priceLabel": "Rs. 95 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-rawalpindi-sn-home-charger-167",
    "name": "SN Home Charger",
    "operator": "Independent Network",
    "city": "Rawalpindi",
    "address": "H# 75, St 7, Executive Lodges, Bahria Ph3",
    "lat": 33.546483,
    "lng": 73.116704,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-rawalpindi-attock-fuel-pump-30",
    "name": "Attock Fuel Pump",
    "operator": "Attock Petroleum",
    "city": "Rawalpindi",
    "address": "Rawalpindi, Near Old Airport Road",
    "lat": 33.5855336,
    "lng": 73.0685172,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 110,
    "priceLabel": "Rs. 110 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-sahiwal-iqra-ev-charging-station-168",
    "name": "Iqra EV Charging Station",
    "operator": "Independent Network",
    "city": "Sahiwal",
    "address": "Arra Tulla Road",
    "lat": 30.684024,
    "lng": 73.083974,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 140,
    "priceLabel": "Rs. 140 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sahiwal-sun-power-solar-ev-charger-169",
    "name": "Sun Power Solar EV Charger",
    "operator": "Independent Network",
    "city": "Sahiwal",
    "address": "M3MF+HPG, Ganj Shakar Colony",
    "lat": 30.683863,
    "lng": 73.071655,
    "chargerType": "AC",
    "powerKW": 22,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 140,
    "priceLabel": "Rs. 140 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sahiwal-sahiwal-tractor-house-ac-charger-170",
    "name": "Sahiwal Tractor House AC Charger",
    "operator": "Shopping Mall",
    "city": "Sahiwal",
    "address": "Green Agri Mall",
    "lat": 30.636305,
    "lng": 73.118392,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sargodha-skyline-tower-ac-dc-charger-sargodha-171",
    "name": "Skyline Tower AC & DC Charger Sargodha",
    "operator": "Independent Network",
    "city": "Sargodha",
    "address": "3P33+2H Sargodha, Pakistan",
    "lat": 32.052573,
    "lng": 72.703986,
    "chargerType": "DC",
    "powerKW": 20,
    "powerTier": "fast",
    "connectors": [
      "CCS2",
      "CHAdeMO",
      "CCS1",
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sargodha-eagle-city-home-charger-172",
    "name": "Eagle City Home Charger",
    "operator": "Independent Network",
    "city": "Sargodha",
    "address": "2PW3+3C4 Sargodha, Pakistan",
    "lat": 32.045009,
    "lng": 72.70332,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sargodha-mian-home-ev-charger-173",
    "name": "Mian Home EV Charger",
    "operator": "Independent Network",
    "city": "Sargodha",
    "address": "house #114 National Town  Faislabad road Sargodha",
    "lat": 32.04028,
    "lng": 72.706022,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sargodha-usmani-house-ev-charger-174",
    "name": "Usmani House EV Charger",
    "operator": "Independent Network",
    "city": "Sargodha",
    "address": "3M9J+9CJ Sargodha, Pakistan",
    "lat": 32.068466,
    "lng": 72.681013,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-shogran-cedarwood-hotel-and-resort-shogran-175",
    "name": "Cedarwood Hotel and Resort Shogran",
    "operator": "Cedarwood Hotel",
    "city": "Shogran",
    "address": "Shogran",
    "lat": 34.639924,
    "lng": 73.459878,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2",
      "3-Pin Socket (E-Bike)"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 150,
    "priceLabel": "Rs. 150 / kWh",
    "corridor": "Northern / Galiyat & Hazara",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sial-sial-service-area-north-bound-m-2-176",
    "name": "Sial Service Area – North Bound (M-2)",
    "operator": "NHA EV Network",
    "city": "Sial",
    "address": "M-2 Motorway, Sial Service Area",
    "lat": 31.96847,
    "lng": 73.111545,
    "chargerType": "DC",
    "powerKW": 360,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sial-sial-service-area-south-bound-m-2-177",
    "name": "Sial Service Area – South Bound (M-2)",
    "operator": "Independent Network",
    "city": "Sial",
    "address": "M-2 Motorway, Sial Service Area",
    "lat": 31.971072,
    "lng": 73.112682,
    "chargerType": "DC",
    "powerKW": 240,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "M-2 (Lahore–Islamabad)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sialkot-pso-fuel-station-khurshid-akbar-178",
    "name": "PSO Fuel Station (Khurshid Akbar)",
    "operator": "PSO EV",
    "city": "Sialkot",
    "address": "F8GC+2WG, Sialkot - Wazirabad Dual Carriageway, Sambrial,",
    "lat": 32.474882,
    "lng": 74.322776,
    "chargerType": "DC",
    "powerKW": 160,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 125,
    "priceLabel": "Rs. 125 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sialkot-jac-sialkot-city-motors-30kw-dc-charger-179",
    "name": "JAC Sialkot City Motors 30kW DC Charger",
    "operator": "Independent Network",
    "city": "Sialkot",
    "address": "Novel More, Near Rajco Factory, Wazirabad Road, Sialkot",
    "lat": 32.489925,
    "lng": 74.474716,
    "chargerType": "DC",
    "powerKW": 30,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-sialkot-sialkot-ev-charger-50",
    "name": "Sialkot EV Charger",
    "operator": "Independent Network",
    "city": "Sialkot",
    "address": "Karim Filling Station",
    "lat": 32.4935378,
    "lng": 74.5411575,
    "chargerType": "AC",
    "powerKW": 12,
    "powerTier": "ac",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-sialkot-sialkot-ac-home-charger-180",
    "name": "Sialkot AC Home Charger",
    "operator": "Independent Network",
    "city": "Sialkot",
    "address": "Mirza Abdul Rauf Road, Sialkot Cantt, Saddar Bazaar, behind Cantt Police Station",
    "lat": 32.509711,
    "lng": 74.558119,
    "chargerType": "AC",
    "powerKW": 11,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 130,
    "priceLabel": "Rs. 130 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-sukkur-hubco-green-limited-pso-bedal-181",
    "name": "Hubco Green Limited - PSO Bedal",
    "operator": "Hubco Green",
    "city": "Sukkur",
    "address": "Saleh Pat Rd, near The Police Post Aliwahn",
    "lat": 27.668474,
    "lng": 68.929555,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 200,
    "priceLabel": "Rs. 200 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-sukkur-pso-bedal-petroleum-services-sukkur-54",
    "name": "PSO Bedal Petroleum Services Sukkur",
    "operator": "PSO EV",
    "city": "Sukkur",
    "address": "Sukkur, N5 highway",
    "lat": 27.0893947,
    "lng": 69.0140613,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "timings": "10 AM to 9 PM",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  },
  {
    "id": "cpk-toba-tek-singh-tehzeeb-ev-charging-point-182",
    "name": "Tehzeeb EV Charging Point",
    "operator": "Independent Network",
    "city": "Toba Tek Singh",
    "address": "Tehzeeb Marquee, Main Jhang - Toba Tek Singh Road",
    "lat": 31.003437,
    "lng": 72.462505,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 100,
    "priceLabel": "Rs. 100 / kWh",
    "corridor": "M-4 (Faisalabad–Multan)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-vehari-defense-vip-block-ac-charger-183",
    "name": "Defense VIP Block AC Charger",
    "operator": "Independent Network",
    "city": "Vehari",
    "address": "House No 761, Defense VIP Block",
    "lat": 30.055622,
    "lng": 72.373051,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 80,
    "priceLabel": "Rs. 80 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-wah-kohistan-enclave-home-charger-184",
    "name": "Kohistan Enclave Home Charger",
    "operator": "Independent Network",
    "city": "Wah",
    "address": "House # E-358, Kohistan Enclave, Block-E, Street 11",
    "lat": 33.768229,
    "lng": 72.71373,
    "chargerType": "AC",
    "powerKW": 7,
    "powerTier": "ac",
    "connectors": [
      "Type 2"
    ],
    "eBikeCompatible": true,
    "status": "Operational",
    "pricePKR": 90,
    "priceLabel": "Rs. 90 / kWh",
    "corridor": "Urban City Hub",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-wazirabad-total-parco-f-s-river-crossing-185",
    "name": "Total Parco F/S River Crossing",
    "operator": "Total Parco",
    "city": "Wazirabad",
    "address": "F3HV+9C",
    "lat": 32.477783,
    "lng": 74.092787,
    "chargerType": "DC",
    "powerKW": 120,
    "powerTier": "ultra",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 120,
    "priceLabel": "Rs. 120 / kWh",
    "corridor": "N-5 (GT Road Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-zahir-pir-hubco-green-limited-pso-zahir-pir-north-bound-186",
    "name": "Hubco Green Limited - PSO Zahir Pir (North Bound)",
    "operator": "Hubco Green",
    "city": "Zahir Pir",
    "address": "Zahir Pir Service Area North, M-5 Sukkur - Multan Motorway",
    "lat": 28.922298,
    "lng": 70.623084,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 200,
    "priceLabel": "Rs. 200 / kWh",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "cpk-zahir-pir-hubco-green-limited-pso-zahir-pir-south-bound-187",
    "name": "Hubco Green Limited - PSO Zahir Pir (South Bound)",
    "operator": "Hubco Green",
    "city": "Zahir Pir",
    "address": "Service Area",
    "lat": 28.920086,
    "lng": 70.623851,
    "chargerType": "DC",
    "powerKW": 60,
    "powerTier": "fast",
    "connectors": [
      "CCS2"
    ],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": 200,
    "priceLabel": "Rs. 200 / kWh",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargePK"
    ],
    "sourceUrls": [
      "https://chargepk.com/charger-map.html"
    ]
  },
  {
    "id": "csm-zahir-pir-zahir-pir-filling-station-south-bound-34",
    "name": "Zahir Pir Filling Station South Bound",
    "operator": "Independent Network",
    "city": "Zahir Pir",
    "address": "M-5 motorway Mudassir:",
    "lat": 28.8126927,
    "lng": 70.5177963,
    "chargerType": "Unknown",
    "powerKW": null,
    "powerTier": "unknown",
    "connectors": [],
    "eBikeCompatible": false,
    "status": "Operational",
    "pricePKR": null,
    "priceLabel": "Check Station Tariff",
    "phone": "03077490307",
    "corridor": "M-5 / N-5 (South Corridor)",
    "sources": [
      "ChargeStationMap"
    ],
    "sourceUrls": [
      "https://chargestationmap.com/"
    ]
  }
];

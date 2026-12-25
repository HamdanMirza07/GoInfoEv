var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/server/vercelHandler.ts
var vercelHandler_exports = {};
__export(vercelHandler_exports, {
  default: () => handler
});
module.exports = __toCommonJS(vercelHandler_exports);
var import_crypto3 = __toESM(require("crypto"), 1);
var import_fs3 = __toESM(require("fs"), 1);
var import_multer = __toESM(require("multer"), 1);
var import_nodemailer = __toESM(require("nodemailer"), 1);
var import_path3 = __toESM(require("path"), 1);

// src/data/evModels.ts
var EV_MODELS = [
  {
    "id": "crown-electric-spark-lithium",
    "slug": "crown-electric-spark-lithium",
    "brand": "Crown Electric",
    "model": "Spark Lithium",
    "category": "Performance Series",
    "status": "researching",
    "price": 195e3,
    "currency": "PKR",
    "voltage": 64,
    "ampHours": 30,
    "batteryWh": 1920,
    "batteryLabel": "64V 30Ah Lithium LFP",
    "batteryType": "64V 30Ah Lithium LFP",
    "chemistry": "lfp",
    "motor": "800-1200W Brushless",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (eco)",
    "topSpeed": "55-65 km/h",
    "chargeTime": "3-4 hrs",
    "weight": "72 kg",
    "loadingCapacity": "150 kg",
    "brakes": "F-Disc/R-Drum",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Blue",
      "Black",
      "Grey"
    ],
    "image": "/assets/aistudio/sparklithium_509d022a.png",
    "imageKey": "sparklithium",
    "keyFeatures": [
      "Motor: 800-1200W Brushless",
      "Battery: 64V 30Ah Lithium LFP",
      "Range: 70-90 km (eco)",
      "Top Speed: 55-65 km/h",
      "Brakes: F-Disc/R-Drum"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-spark-lithium",
    "sourceName": "Crown Electric Official",
    "note": "Electric scooter.",
    "notes": "Electric scooter."
  },
  {
    "id": "crown-electric-champion-standard",
    "slug": "crown-electric-champion-standard",
    "brand": "Crown Electric",
    "model": "Champion",
    "variant": "Standard",
    "category": "Performance Series",
    "status": "researching",
    "price": 285e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1500-2200W Brushless",
    "rangeMin": 100,
    "rangeMax": 120,
    "rangeText": "100-120 km (eco)",
    "topSpeed": "60-70 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "100 kg",
    "loadingCapacity": "180 kg",
    "brakes": "F/R Disc (CBS)",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Grey",
      "Red",
      "Black",
      "Blue"
    ],
    "image": "/assets/aistudio/champion_b1bf911c.png",
    "imageKey": "champion",
    "keyFeatures": [
      "Motor: 1500-2200W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 100-120 km (eco)",
      "Top Speed: 60-70 km/h",
      "Brakes: F/R Disc (CBS)"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-champion",
    "sourceName": "Crown Electric Official",
    "note": "Champion (Standard) variant.",
    "notes": "Champion (Standard) variant."
  },
  {
    "id": "crown-electric-champion-pro",
    "slug": "crown-electric-champion-pro",
    "brand": "Crown Electric",
    "model": "Champion PRO",
    "category": "Performance Series",
    "status": "researching",
    "price": 345e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 60,
    "batteryWh": 4416,
    "batteryLabel": "73.6V 60Ah (4.4kW) Lithium LFP",
    "batteryType": "73.6V 60Ah (4.4kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1500-2200W Brushless",
    "rangeMin": 160,
    "rangeMax": 180,
    "rangeText": "160-180 km (eco)",
    "topSpeed": "60-70 km/h",
    "chargeTime": "6-7 hrs",
    "weight": "112 kg",
    "loadingCapacity": "180 kg",
    "brakes": "F/R Disc (CBS)",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Grey",
      "Red",
      "Black",
      "Blue"
    ],
    "image": "/assets/aistudio/champion_b1bf911c.png",
    "imageKey": "champion",
    "keyFeatures": [
      "Motor: 1500-2200W Brushless",
      "Battery: 73.6V 60Ah (4.4kW) Lithium LFP",
      "Range: 160-180 km (eco)",
      "Top Speed: 60-70 km/h",
      "Brakes: F/R Disc (CBS)"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-champion",
    "sourceName": "Crown Electric Official",
    "note": "Champion PRO variant \u2014 bigger 60Ah battery.",
    "notes": "Champion PRO variant \u2014 bigger 60Ah battery."
  },
  {
    "id": "crown-electric-rizz",
    "slug": "crown-electric-rizz",
    "brand": "Crown Electric",
    "model": "Rizz",
    "category": "Performance Series",
    "status": "researching",
    "price": 145e3,
    "currency": "PKR",
    "voltage": 51.2,
    "ampHours": 20,
    "batteryWh": 1024,
    "batteryLabel": "51.2V 20Ah Lithium LFP",
    "batteryType": "51.2V 20Ah Lithium LFP",
    "chemistry": "lfp",
    "motor": "600-800W Brushless",
    "rangeMin": 50,
    "rangeMax": 70,
    "rangeText": "50-70 km (eco)",
    "topSpeed": "35-40 km/h",
    "chargeTime": "3-4 hrs",
    "weight": "48 kg",
    "loadingCapacity": "100 kg",
    "brakes": "F/R Drum",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Grey",
      "Black",
      "Blue",
      "Red"
    ],
    "image": "/assets/aistudio/rizz_4e7c62f4.png",
    "imageKey": "rizz",
    "keyFeatures": [
      "Motor: 600-800W Brushless",
      "Battery: 51.2V 20Ah Lithium LFP",
      "Range: 50-70 km (eco)",
      "Top Speed: 35-40 km/h",
      "Brakes: F/R Drum"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-rizz",
    "sourceName": "Crown Electric Official",
    "note": "Lightweight electric bike/scooter for teens/Gen Z.",
    "notes": "Lightweight electric bike/scooter for teens/Gen Z."
  },
  {
    "id": "crown-electric-fairy",
    "slug": "crown-electric-fairy",
    "brand": "Crown Electric",
    "model": "Fairy",
    "category": "Performance Series",
    "status": "researching",
    "price": 235e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 30,
    "batteryWh": 2208,
    "batteryLabel": "73.6V 30Ah (2.2kW) Lithium LFP",
    "batteryType": "73.6V 30Ah (2.2kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1000-1500W Brushless",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km (eco)",
    "topSpeed": "50-55 km/h",
    "chargeTime": "3-4 hrs",
    "weight": "70 kg",
    "loadingCapacity": "150 kg",
    "brakes": "F/R Disc (CBS)",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Maroon",
      "White",
      "Blue",
      "Grey",
      "Black",
      "Pink"
    ],
    "image": "/assets/aistudio/fairy_a1b8fc50.png",
    "imageKey": "fairy",
    "keyFeatures": [
      "Motor: 1000-1500W Brushless",
      "Battery: 73.6V 30Ah (2.2kW) Lithium LFP",
      "Range: 60-70 km (eco)",
      "Top Speed: 50-55 km/h",
      "Brakes: F/R Disc (CBS)",
      "Reverse gear"
    ],
    "extraFeatures": "Reverse gear",
    "source": "https://crownelectricmobility.com/crown-electric-fairy",
    "sourceName": "Crown Electric Official",
    "note": "Electric scooter, designed for women/teens.",
    "notes": "Electric scooter, designed for women/teens. | Reverse gear"
  },
  {
    "id": "crown-electric-firefly",
    "slug": "crown-electric-firefly",
    "brand": "Crown Electric",
    "model": "Firefly",
    "category": "Performance Series",
    "status": "researching",
    "price": 235e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 30,
    "batteryWh": 2208,
    "batteryLabel": "73.6V 30Ah (2.2kW) Lithium LFP",
    "batteryType": "73.6V 30Ah (2.2kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1200-1800W Brushless",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (eco)",
    "topSpeed": "60-65 km/h",
    "chargeTime": "3-4 hrs",
    "weight": "82 kg",
    "loadingCapacity": "150 kg",
    "brakes": "F/R Disc",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Grey",
      "White",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/firefly_66dbbe78.png",
    "imageKey": "firefly",
    "keyFeatures": [
      "Motor: 1200-1800W Brushless",
      "Battery: 73.6V 30Ah (2.2kW) Lithium LFP",
      "Range: 70-90 km (eco)",
      "Top Speed: 60-65 km/h",
      "Brakes: F/R Disc",
      "Reverse mode",
      "Optional ToughGuard add-on Rs 10,000 (total PKR 245,000)"
    ],
    "extraFeatures": "Reverse mode \xB7 Optional ToughGuard add-on Rs 10,000 (total PKR 245,000)",
    "source": "https://crownelectricmobility.com/crown-electric-firefly",
    "sourceName": "Crown Electric Official",
    "note": "Electric scooter.",
    "notes": "Electric scooter. | Reverse mode \xB7 Optional ToughGuard add-on Rs 10,000 (total PKR 245,000)"
  },
  {
    "id": "crown-electric-knight-rider",
    "slug": "crown-electric-knight-rider",
    "brand": "Crown Electric",
    "model": "Knight Rider",
    "category": "Performance Series",
    "status": "researching",
    "price": 295e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1500-2200W Brushless",
    "rangeMin": 100,
    "rangeMax": 120,
    "rangeText": "100-120 km (eco)",
    "topSpeed": "60-70 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "136 kg",
    "loadingCapacity": "200 kg",
    "brakes": "F/R Disc",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Black only"
    ],
    "image": "/assets/aistudio/knight-rider_1d02fadf.png",
    "imageKey": "knight-rider",
    "keyFeatures": [
      "Motor: 1500-2200W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 100-120 km (eco)",
      "Top Speed: 60-70 km/h",
      "Brakes: F/R Disc",
      "Splash-proof up to 30 cm water"
    ],
    "extraFeatures": "Splash-proof up to 30 cm water",
    "source": "https://crownelectricmobility.com/crown-electric-knight-rider",
    "sourceName": "Crown Electric Official",
    "note": "Rugged electric motorcycle.",
    "notes": "Rugged electric motorcycle. | Splash-proof up to 30 cm water"
  },
  {
    "id": "crown-electric-ezee",
    "slug": "crown-electric-ezee",
    "brand": "Crown Electric",
    "model": "Ezee",
    "category": "3-Wheeler",
    "status": "researching",
    "price": 269e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 30,
    "batteryWh": 2208,
    "batteryLabel": "73.6V 30Ah (2.2kW) Lithium LFP",
    "batteryType": "73.6V 30Ah (2.2kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "800-1200W Brushless",
    "rangeMin": 50,
    "rangeMax": 70,
    "rangeText": "50-70 km (eco)",
    "topSpeed": "28-32 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "80 kg",
    "loadingCapacity": "150 kg",
    "brakes": "F-Disk/R-Drum",
    "security": "NFC Unlock",
    "colors": [
      "Pink",
      "Grey",
      "Red",
      "Black"
    ],
    "image": "/assets/aistudio/ezeelithium_178bdd17.png",
    "imageKey": "ezeelithium",
    "keyFeatures": [
      "Motor: 800-1200W Brushless",
      "Battery: 73.6V 30Ah (2.2kW) Lithium LFP",
      "Range: 50-70 km (eco)",
      "Top Speed: 28-32 km/h",
      "Brakes: F-Disk/R-Drum",
      "Reverse gear"
    ],
    "extraFeatures": "Reverse gear",
    "source": "https://crownelectricmobility.com/crown-electric-ezee",
    "sourceName": "Crown Electric Official",
    "note": "Electric 3-wheeler.",
    "notes": "Electric 3-wheeler. | Reverse gear"
  },
  {
    "id": "crown-electric-rick-e-mini",
    "slug": "crown-electric-rick-e-mini",
    "brand": "Crown Electric",
    "model": "Rick E Mini",
    "category": "3-Wheeler",
    "status": "researching",
    "price": 489900,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "800-1000W Brushless",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km (eco)",
    "topSpeed": "28-32 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "170 kg",
    "loadingCapacity": "200 kg",
    "brakes": "F-Drum/R-CBM",
    "security": "Remote Alarm",
    "colors": [
      "White",
      "Red",
      "Grey",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/rickemini_07a17c7d.png",
    "imageKey": "rickemini",
    "keyFeatures": [
      "Motor: 800-1000W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 50-60 km (eco)",
      "Top Speed: 28-32 km/h",
      "Brakes: F-Drum/R-CBM",
      "Windscreen with wiper",
      "Hand and foot brakes"
    ],
    "extraFeatures": "Windscreen with wiper \xB7 Hand and foot brakes",
    "source": "https://crownelectricmobility.com/crown-electric-rick-e-mini",
    "sourceName": "Crown Electric Official",
    "note": "Electric rickshaw (3-wheeler).",
    "notes": "Electric rickshaw (3-wheeler). | Windscreen with wiper \xB7 Hand and foot brakes"
  },
  {
    "id": "crown-electric-x200",
    "slug": "crown-electric-x200",
    "brand": "Crown Electric",
    "model": "X200",
    "category": "X-Series",
    "status": "researching",
    "price": 325e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 40,
    "batteryWh": 3072,
    "batteryLabel": "76.8V 40Ah (3kW) Lithium LFP",
    "batteryType": "76.8V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "2000-3000W Brushless",
    "rangeMin": 100,
    "rangeMax": 120,
    "rangeText": "100-120 km (eco)",
    "topSpeed": "60-70 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "96 kg",
    "loadingCapacity": "150 kg",
    "brakes": "F/R Disc",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "Red",
      "Black",
      "Green"
    ],
    "image": "/assets/aistudio/x200web_1bc92f46.png",
    "imageKey": "x200web",
    "keyFeatures": [
      "Motor: 2000-3000W Brushless",
      "Battery: 76.8V 40Ah (3kW) Lithium LFP",
      "Range: 100-120 km (eco)",
      "Top Speed: 60-70 km/h",
      "Brakes: F/R Disc"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-x200",
    "sourceName": "Crown Electric Official",
    "note": "Classic 125cc-style electric motorcycle.",
    "notes": "Classic 125cc-style electric motorcycle."
  },
  {
    "id": "crown-electric-raftaar-pro",
    "slug": "crown-electric-raftaar-pro",
    "brand": "Crown Electric",
    "model": "Raftaar Pro",
    "category": "Performance Series",
    "status": "researching",
    "price": 365e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 60,
    "batteryWh": 4416,
    "batteryLabel": "73.6V 60Ah (4.4kW) Lithium LFP",
    "batteryType": "73.6V 60Ah (4.4kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "3000-4000W Brushless",
    "rangeMin": 140,
    "rangeMax": 160,
    "rangeText": "140-160 km (eco)",
    "topSpeed": "85-90 km/h",
    "chargeTime": "6-7 hrs",
    "weight": "115 kg",
    "loadingCapacity": "180 kg",
    "brakes": "F/R Disc (CBS)",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "White",
      "Grey",
      "Red",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/raftaarpro_9599f227.png",
    "imageKey": "raftaarpro",
    "keyFeatures": [
      "Motor: 3000-4000W Brushless",
      "Battery: 73.6V 60Ah (4.4kW) Lithium LFP",
      "Range: 140-160 km (eco)",
      "Top Speed: 85-90 km/h",
      "Brakes: F/R Disc (CBS)",
      "ToughGuard complimentary"
    ],
    "extraFeatures": "ToughGuard complimentary",
    "source": "https://crownelectricmobility.com/crown-electric-raftaar-pro",
    "sourceName": "Crown Electric Official",
    "note": "High-performance electric scooter.",
    "notes": "High-performance electric scooter. | ToughGuard complimentary"
  },
  {
    "id": "crown-electric-roshni",
    "slug": "crown-electric-roshni",
    "brand": "Crown Electric",
    "model": "Roshni",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 215e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah Graphene",
    "batteryType": "72V 36Ah Graphene",
    "chemistry": "graphene",
    "motor": "1200W Brushless",
    "rangeMin": 115,
    "rangeMax": 120,
    "rangeText": "115-120 km",
    "topSpeed": "55-60 km/h",
    "chargeTime": "6-8 hrs",
    "weight": "124 kg",
    "loadingCapacity": "160 kg",
    "brakes": "Fr Disc/Rr Drum",
    "security": "Remote Alarm",
    "colors": [
      "Black",
      "White",
      "Blue",
      "Silver",
      "Red"
    ],
    "image": "/assets/aistudio/roshni_ce26c2ea.png",
    "imageKey": "roshni",
    "closestCurrentModel": "Firefly",
    "keyFeatures": [
      "Motor: 1200W Brushless",
      "Battery: 72V 36Ah Graphene",
      "Range: 115-120 km",
      "Top Speed: 55-60 km/h",
      "Brakes: Fr Disc/Rr Drum",
      "Reverse gear",
      "USB mobile charging"
    ],
    "extraFeatures": "Reverse gear \xB7 USB mobile charging",
    "source": "https://crownelectricmobility.com/crown-electric-roshni",
    "sourceName": "Crown Electric Official",
    "note": "Electric scooty.",
    "notes": "Electric scooty. | Reverse gear \xB7 USB mobile charging"
  },
  {
    "id": "crown-electric-flash-electric-bike",
    "slug": "crown-electric-flash-electric-bike",
    "brand": "Crown Electric",
    "model": "Flash Electric Bike",
    "category": "Performance Series",
    "status": "researching",
    "price": 299e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1500-2200W Brushless",
    "rangeMin": 100,
    "rangeMax": 120,
    "rangeText": "100-120 km (eco)",
    "topSpeed": "60-70 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "110 kg",
    "loadingCapacity": "180 kg",
    "brakes": "F/R Disc (CBS)",
    "security": "NFC Unlock & Remote Alarm",
    "colors": [
      "White",
      "Grey",
      "Red",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/flash_4b2360de.png",
    "imageKey": "flash",
    "keyFeatures": [
      "Motor: 1500-2200W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 100-120 km (eco)",
      "Top Speed: 60-70 km/h",
      "Brakes: F/R Disc (CBS)"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-flash",
    "sourceName": "Crown Electric Official",
    "note": "Electric scooter.",
    "notes": "Electric scooter."
  },
  {
    "id": "crown-electric-ezee-xl",
    "slug": "crown-electric-ezee-xl",
    "brand": "Crown Electric",
    "model": "Ezee XL",
    "category": "3-Wheeler",
    "status": "researching",
    "price": 385e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "800-1000W Brushless",
    "rangeMin": 55,
    "rangeMax": 65,
    "rangeText": "55-65 km (eco)",
    "topSpeed": "28-32 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "120 kg",
    "loadingCapacity": "150 kg",
    "brakes": "F-Drum/R-CBM",
    "security": "Remote Alarm",
    "colors": [
      "White",
      "Red",
      "Grey",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/ezeexl_d55d066e.png",
    "imageKey": "ezeexl",
    "keyFeatures": [
      "Motor: 800-1000W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 55-65 km (eco)",
      "Top Speed: 28-32 km/h",
      "Brakes: F-Drum/R-CBM"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-ezee-xl",
    "sourceName": "Crown Electric Official",
    "note": "Larger electric 3-wheeler.",
    "notes": "Larger electric 3-wheeler."
  },
  {
    "id": "crown-electric-victory",
    "slug": "crown-electric-victory",
    "brand": "Crown Electric",
    "model": "Victory",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 265e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah Lithium LFP",
    "batteryType": "72V 30Ah Lithium LFP",
    "chemistry": "lfp",
    "motor": "1000W",
    "rangeMin": 100,
    "rangeMax": 120,
    "rangeText": "100-120 km",
    "topSpeed": "50-55 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "150 kg",
    "loadingCapacity": "200 kg",
    "brakes": "CBS",
    "security": "Remote Alarm",
    "colors": [
      "Blue (Sky Volt Blue)",
      "Grey",
      "Red",
      "White",
      "Black"
    ],
    "image": "/assets/aistudio/velocity_65ecc7eb.png",
    "imageKey": "velocity",
    "closestCurrentModel": "Fairy",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 72V 30Ah Lithium LFP",
      "Range: 100-120 km",
      "Top Speed: 50-55 km/h",
      "Brakes: CBS"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-victory",
    "sourceName": "Crown Electric Official",
    "note": "Vintage-style electric scooty.",
    "notes": "Vintage-style electric scooty."
  },
  {
    "id": "crown-electric-markhor",
    "slug": "crown-electric-markhor",
    "brand": "Crown Electric",
    "model": "Markhor",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 38e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 40,
    "batteryWh": 2880,
    "batteryLabel": "72V 40Ah Lithium LFP",
    "batteryType": "72V 40Ah Lithium LFP",
    "chemistry": "lfp",
    "motor": "3000W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "90-100 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "164 kg",
    "loadingCapacity": "200 kg",
    "brakes": "CBS F/R Disc",
    "security": "Remote Alarm",
    "colors": [
      "Red",
      "White",
      "Blue",
      "Silver",
      "Black"
    ],
    "image": "/assets/aistudio/markhor_f9b9aaf8.png",
    "imageKey": "markhor",
    "closestCurrentModel": "Raftaar Pro",
    "keyFeatures": [
      "Motor: 3000W",
      "Battery: 72V 40Ah Lithium LFP",
      "Range: 90-100 km",
      "Top Speed: 90-100 km/h",
      "Brakes: CBS F/R Disc",
      "Reverse gear"
    ],
    "extraFeatures": "Reverse gear",
    "source": "https://crownelectricmobility.com/crown-electric-markhor",
    "sourceName": "Crown Electric Official",
    "note": "Flagship electric motorcycle.",
    "notes": "Flagship electric motorcycle. | Reverse gear"
  },
  {
    "id": "crown-electric-mini-scooty",
    "slug": "crown-electric-mini-scooty",
    "brand": "Crown Electric",
    "model": "Mini Scooty",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 99999,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 23,
    "batteryWh": 1104,
    "batteryLabel": "48V 23Ah Graphene",
    "batteryType": "48V 23Ah Graphene",
    "chemistry": "graphene",
    "motor": "450W",
    "rangeMin": 30,
    "rangeMax": 35,
    "rangeText": "30-35 km (FAQ says 15-35 km)",
    "topSpeed": "30-35 km/h",
    "chargeTime": "6-8 hrs in spec table (FAQ says 4-5 hrs)",
    "weight": "63 kg",
    "loadingCapacity": "98 kg",
    "brakes": "F/R Drum",
    "colors": [
      "Black",
      "Blue",
      "Red",
      "Grey"
    ],
    "image": "/assets/aistudio/mini-scooty_43d832b0.png",
    "imageKey": "mini-scooty",
    "closestCurrentModel": "Rizz",
    "keyFeatures": [
      "Motor: 450W",
      "Battery: 48V 23Ah Graphene",
      "Range: 30-35 km (FAQ says 15-35 km)",
      "Top Speed: 30-35 km/h",
      "Brakes: F/R Drum"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-mini-scooty",
    "sourceName": "Crown Electric Official",
    "note": "Small electric scooty.",
    "notes": "Small electric scooty."
  },
  {
    "id": "crown-electric-roshni-x",
    "slug": "crown-electric-roshni-x",
    "brand": "Crown Electric",
    "model": "Roshni X",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 27e4,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "1500-2200W Brushless",
    "rangeMin": 120,
    "rangeMax": 120,
    "rangeText": "120 km",
    "topSpeed": "55-60 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "99 kg",
    "loadingCapacity": "180 kg",
    "brakes": "F/R Disc",
    "security": "Remote Alarm (no NFC)",
    "colors": [
      "Blue",
      "Silver",
      "Green",
      "Black",
      "Red"
    ],
    "image": "/assets/aistudio/roshnix_6d73334d.png",
    "imageKey": "roshnix",
    "closestCurrentModel": "Champion",
    "keyFeatures": [
      "Motor: 1500-2200W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 120 km",
      "Top Speed: 55-60 km/h",
      "Brakes: F/R Disc"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-roshni-x",
    "sourceName": "Crown Electric Official",
    "note": "Electric bike.",
    "notes": "Electric bike."
  },
  {
    "id": "crown-electric-magic",
    "slug": "crown-electric-magic",
    "brand": "Crown Electric",
    "model": "Magic",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 99999,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 23,
    "batteryWh": 1104,
    "batteryLabel": "48V 23Ah Graphene",
    "batteryType": "48V 23Ah Graphene",
    "chemistry": "graphene",
    "motor": "450W",
    "rangeMin": 30,
    "rangeMax": 35,
    "rangeText": "30-35 km",
    "topSpeed": "30-35 km/h",
    "chargeTime": "6-8 hrs in spec table (FAQ says 4-5 hrs)",
    "weight": "63 kg",
    "loadingCapacity": "98 kg",
    "brakes": "F/R Drum",
    "colors": [
      "Red",
      "Blue",
      "Black",
      "Silver",
      "Pink"
    ],
    "image": "/assets/aistudio/magic_0165137d.png",
    "imageKey": "magic",
    "closestCurrentModel": "Rizz",
    "keyFeatures": [
      "Motor: 450W",
      "Battery: 48V 23Ah Graphene",
      "Range: 30-35 km",
      "Top Speed: 30-35 km/h",
      "Brakes: F/R Drum"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-magic",
    "sourceName": "Crown Electric Official",
    "note": "Electric scooty with pedal backup and front basket.",
    "notes": "Electric scooty with pedal backup and front basket."
  },
  {
    "id": "crown-electric-cherry",
    "slug": "crown-electric-cherry",
    "brand": "Crown Electric",
    "model": "Cherry",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 38e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 40,
    "batteryWh": 2880,
    "batteryLabel": "72V 40Ah Lithium LFP",
    "batteryType": "72V 40Ah Lithium LFP",
    "chemistry": "lfp",
    "motor": "3000W",
    "rangeMin": 110,
    "rangeMax": 130,
    "rangeText": "110-130 km",
    "topSpeed": "75-80 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "164 kg",
    "loadingCapacity": "200 kg",
    "brakes": "CBS (disc)",
    "security": "Remote Alarm \xB7 NFC Unlock",
    "colors": [
      "Red",
      "White",
      "Black",
      "Silver",
      "Blue"
    ],
    "image": "/assets/aistudio/cherry_eeeb1996.png",
    "imageKey": "cherry",
    "closestCurrentModel": "Raftaar Pro",
    "keyFeatures": [
      "Motor: 3000W",
      "Battery: 72V 40Ah Lithium LFP",
      "Range: 110-130 km",
      "Top Speed: 75-80 km/h",
      "Brakes: CBS (disc)"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-cherry",
    "sourceName": "Crown Electric Official",
    "note": "Vintage Vespa-style electric scooty.",
    "notes": "Vintage Vespa-style electric scooty."
  },
  {
    "id": "crown-electric-raftaar",
    "slug": "crown-electric-raftaar",
    "brand": "Crown Electric",
    "model": "Raftaar",
    "category": "Other Models (Legacy)",
    "status": "researching",
    "price": 309900,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 40,
    "batteryWh": 2944,
    "batteryLabel": "73.6V 40Ah (3kW) Lithium LFP",
    "batteryType": "73.6V 40Ah (3kW) Lithium LFP",
    "chemistry": "lfp",
    "motor": "3000-4000W Brushless",
    "rangeMin": 100,
    "rangeMax": 110,
    "rangeText": "100-110 km",
    "topSpeed": "85-90 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "100 kg",
    "loadingCapacity": "200 kg",
    "brakes": "F/R CBS",
    "security": "NFC Unlock",
    "colors": [
      "White",
      "Grey",
      "Red",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/raftaar_b0fc932e.png",
    "imageKey": "raftaar",
    "closestCurrentModel": "Raftaar Pro",
    "keyFeatures": [
      "Motor: 3000-4000W Brushless",
      "Battery: 73.6V 40Ah (3kW) Lithium LFP",
      "Range: 100-110 km",
      "Top Speed: 85-90 km/h",
      "Brakes: F/R CBS"
    ],
    "source": "https://crownelectricmobility.com/crown-electric-raftaar",
    "sourceName": "Crown Electric Official",
    "note": "High-performance electric scooter.",
    "notes": "High-performance electric scooter."
  },
  {
    "id": "elfa-electric-elfa-ev-125",
    "slug": "elfa-electric-elfa-ev-125",
    "brand": "ELFA Electric",
    "model": "ELFA EV-125",
    "category": "Electric Motorbike",
    "status": "researching",
    "price": 345e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LiFePO4 (Lithium Power Cell)",
    "batteryType": "72V 30Ah LiFePO4 (Lithium Power Cell)",
    "chemistry": "lfp",
    "motor": "2000W (3-year motor warranty)",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100+ km per charge",
    "topSpeed": "75 km/h",
    "chargeTime": "2-3 hrs (8A charger)",
    "brakes": "Front drum, rear disc",
    "security": "Mobile app tracking \xB7 Remote engine kill switch",
    "colors": [
      "Black",
      "Red",
      "Silver"
    ],
    "image": "/assets/aistudio/elfa-ev125_64bf501d.png",
    "imageKey": "elfa-ev125",
    "warranty": "Battery warranty 3 years / 50,000 km",
    "keyFeatures": [
      "Motor: 2000W (3-year motor warranty)",
      "Battery: 72V 30Ah LiFePO4 (Lithium Power Cell)",
      "Range: 100+ km per charge",
      "Top Speed: 75 km/h",
      "Brakes: Front drum, rear disc",
      "3 speed modes (Eco / City / Sports) + Reverse mode",
      "LED digital meter",
      "Tubeless tyres \u2014 18-inch front, 17-inch rear, alloy rims",
      "Running cost Rs 1 per km",
      "Battery warranty 3 years / 50,000 km",
      "PAVE eligible \u2014 Rs 80,000 government subsidy"
    ],
    "extraFeatures": "3 speed modes (Eco / City / Sports) + Reverse mode \xB7 LED digital meter \xB7 Tubeless tyres \u2014 18-inch front, 17-inch rear, alloy rims \xB7 Running cost Rs 1 per km \xB7 Battery warranty 3 years / 50,000 km \xB7 PAVE eligible \u2014 Rs 80,000 government subsidy",
    "source": "https://elfaelectric.com/product/elfaev125/",
    "sourceName": "ELFA Electric Official",
    "note": "Flagship electric motorcycle, designed and engineered in Pakistan for rough and challenging local roads.",
    "notes": "Flagship electric motorcycle, designed and engineered in Pakistan for rough and challenging local roads. | 3 speed modes (Eco / City / Sports) + Reverse mode \xB7 LED digital meter \xB7 Tubeless tyres \u2014 18-inch front, 17-inch rear, alloy rims \xB7 Running cost Rs 1 per km \xB7 Battery warranty 3 years / 50,000 km \xB7 PAVE eligible \u2014 Rs 80,000 government subsidy"
  },
  {
    "id": "elfa-electric-ev-1-scooty",
    "slug": "elfa-electric-ev-1-scooty",
    "brand": "ELFA Electric",
    "model": "EV 1 Scooty",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 27e4,
    "currency": "PKR",
    "voltage": 64,
    "ampHours": 30,
    "batteryWh": 1920,
    "batteryLabel": "64V 30Ah LiFePO4 (Lithium Power Cell, 1,500 cycles)",
    "batteryType": "64V 30Ah LiFePO4 (Lithium Power Cell, 1,500 cycles)",
    "chemistry": "lfp",
    "motor": "1500W",
    "rangeMin": 75,
    "rangeMax": 75,
    "rangeText": "75 km per charge",
    "topSpeed": "60 km/h",
    "chargeTime": "2-3 hrs (8A charger)",
    "brakes": "Front disc, rear drum",
    "security": "Mobile app tracking \xB7 Remote engine kill switch",
    "colors": [
      "Silver"
    ],
    "image": "/assets/aistudio/elfa-ev1_76910a04.png",
    "imageKey": "elfa-ev1",
    "warranty": "Battery warranty 3 years / 50,000 km",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 64V 30Ah LiFePO4 (Lithium Power Cell, 1,500 cycles)",
      "Range: 75 km per charge",
      "Top Speed: 60 km/h",
      "Brakes: Front disc, rear drum",
      "3 speed modes (Eco / City / Sports) + Reverse mode",
      "LED meter display",
      "Tubeless 12-inch tyres (front & rear), alloy rims",
      "Running cost Rs 1 per km",
      "Battery warranty 3 years / 50,000 km",
      "PAVE eligible \u2014 Rs 80,000 government subsidy"
    ],
    "extraFeatures": "3 speed modes (Eco / City / Sports) + Reverse mode \xB7 LED meter display \xB7 Tubeless 12-inch tyres (front & rear), alloy rims \xB7 Running cost Rs 1 per km \xB7 Battery warranty 3 years / 50,000 km \xB7 PAVE eligible \u2014 Rs 80,000 government subsidy",
    "source": "https://elfaelectric.com/product/ev1-scooty/",
    "sourceName": "ELFA Electric Official",
    "note": "Compact electric scooty for daily city rides, engineered to thrive on challenging local roads.",
    "notes": "Compact electric scooty for daily city rides, engineered to thrive on challenging local roads. | 3 speed modes (Eco / City / Sports) + Reverse mode \xB7 LED meter display \xB7 Tubeless 12-inch tyres (front & rear), alloy rims \xB7 Running cost Rs 1 per km \xB7 Battery warranty 3 years / 50,000 km \xB7 PAVE eligible \u2014 Rs 80,000 government subsidy"
  },
  {
    "id": "evee-s1-3w",
    "slug": "evee-s1-3w",
    "brand": "Evee",
    "model": "S1 3W",
    "category": "Electric Three-Wheeler",
    "status": "researching",
    "price": 245e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 36,
    "batteryWh": 2160,
    "batteryLabel": "60V 36Ah Chilwee Graphene",
    "batteryType": "60V 36Ah Chilwee Graphene",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 50,
    "rangeMax": 70,
    "rangeText": "50-70 km",
    "topSpeed": "35-40 km/h",
    "chargeTime": "7-8 hrs (icon) / 7 hrs in body text (discrepancy)",
    "image": "/assets/aistudio/evee-s1-3w_f86479ee.png",
    "imageKey": "evee-s1-3w",
    "warranty": "Warranty Motor 12 months, Battery 20 months or 15,000 km, Controller 6 months, Frame 24 months, Charger 3 months",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 60V 36Ah Chilwee Graphene",
      "Range: 50-70 km",
      "Top Speed: 35-40 km/h",
      "Warranty Motor 12 months, Battery 20 months or 15,000 km, Controller 6 months, Frame 24 months, Charger 3 months"
    ],
    "extraFeatures": "Warranty Motor 12 months, Battery 20 months or 15,000 km, Controller 6 months, Frame 24 months, Charger 3 months",
    "source": "https://evee.pk/product/evee-s1-3w/",
    "sourceName": "Evee Official",
    "note": "Electric Three-Wheeler with 1200W motor, 60V 36Ah Chilwee Graphene battery, 50-70 km range and 35-40 km/h top speed.",
    "notes": "Electric Three-Wheeler with 1200W motor, 60V 36Ah Chilwee Graphene battery, 50-70 km range and 35-40 km/h top speed. | Warranty Motor 12 months, Battery 20 months or 15,000 km, Controller 6 months, Frame 24 months, Charger 3 months"
  },
  {
    "id": "evee-s1",
    "slug": "evee-s1",
    "brand": "Evee",
    "model": "S1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 209e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah Graphene or 76.8V 32Ah Phylion Lithium (sodium-ion voltage/Ah not stated)",
    "batteryType": "72V 36Ah Graphene or 76.8V 32Ah Phylion Lithium (sodium-ion voltage/Ah not stated)",
    "chemistry": "graphene",
    "motor": "Graphene 1200W, Lithium 1500W, Sodium-ion 1500W",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "50-55 km/h (body text says up to 60 km/h \u2014 discrepancy)",
    "chargeTime": "7 hrs",
    "image": "/assets/aistudio/evee-s1_abfbe23f.png",
    "imageKey": "evee-s1",
    "warranty": "Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months",
    "keyFeatures": [
      "Motor: Graphene 1200W, Lithium 1500W, Sodium-ion 1500W",
      "Battery: 72V 36Ah Graphene or 76.8V 32Ah Phylion Lithium (sodium-ion voltage/Ah not stated)",
      "Range: 70-90 km",
      "Top Speed: 50-55 km/h (body text says up to 60 km/h \u2014 discrepancy)",
      "Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months",
      "Prices: Graphene Rs 209,000 / Sodium-ion Rs 255,000 / Lithium Rs 275,000"
    ],
    "extraFeatures": "Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months; Prices: Graphene Rs 209,000 / Sodium-ion Rs 255,000 / Lithium Rs 275,000",
    "source": "https://evee.pk/product/evee-s1/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with Graphene 1200W, Lithium 1500W, Sodium-ion 1500W motor, 72V 36Ah Graphene or 76.8V 32Ah Phylion Lithium (sodium-ion voltage/Ah not stated) battery, 70-90 km range and 50-55 km/h (body text says up to 60 km/h \u2014 discrepancy) top speed.",
    "notes": "Electric Scooter with Graphene 1200W, Lithium 1500W, Sodium-ion 1500W motor, 72V 36Ah Graphene or 76.8V 32Ah Phylion Lithium (sodium-ion voltage/Ah not stated) battery, 70-90 km range and 50-55 km/h (body text says up to 60 km/h \u2014 discrepancy) top speed. | Variants/Pricing: PKR 209,000 / 275,000 | Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months; Prices: Graphene Rs 209,000 / Sodium-ion Rs 255,000 / Lithium Rs 275,000"
  },
  {
    "id": "evee-lx",
    "slug": "evee-lx",
    "brand": "Evee",
    "model": "LX",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 165e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah Chilwee Graphene (lithium pack spec not stated)",
    "batteryType": "60V 32Ah Chilwee Graphene (lithium pack spec not stated)",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (icon says 70 km)",
    "topSpeed": "40-45 km/h",
    "chargeTime": "7-8 hrs (body says 7 hrs)",
    "image": "/assets/aistudio/evee-lx_a2b75b45.png",
    "imageKey": "evee-lx",
    "warranty": "Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 32Ah Chilwee Graphene (lithium pack spec not stated)",
      "Range: 70-90 km (icon says 70 km)",
      "Top Speed: 40-45 km/h",
      "Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months",
      "Prices: Graphene Rs 165,000 / Lithium Rs 195,000"
    ],
    "extraFeatures": "Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months; Prices: Graphene Rs 165,000 / Lithium Rs 195,000",
    "source": "https://evee.pk/product/evee-lx/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 1000W motor, 60V 32Ah Chilwee Graphene (lithium pack spec not stated) battery, 70-90 km (icon says 70 km) range and 40-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, 60V 32Ah Chilwee Graphene (lithium pack spec not stated) battery, 70-90 km (icon says 70 km) range and 40-45 km/h top speed. | Variants/Pricing: PKR 165,000 / 195,000 | Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months; Prices: Graphene Rs 165,000 / Lithium Rs 195,000"
  },
  {
    "id": "evee-gen-z-pro",
    "slug": "evee-gen-z-pro",
    "brand": "Evee",
    "model": "GEN-Z Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 249e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah Phylion Lithium (page prints '76.8Ah 30Ah' / 'LPhylion' typos as published)",
    "batteryType": "76.8V 30Ah Phylion Lithium (page prints '76.8Ah 30Ah' / 'LPhylion' typos as published)",
    "chemistry": "lfp",
    "motor": "1000W (header) / 1000-2000W (spec table)",
    "rangeMin": 60,
    "rangeMax": 80,
    "rangeText": "60-80 km \u2014 no separate range published for Double Battery variant (dealers claim up to 160 km \u2014 NOT on evee.pk, do not use)",
    "topSpeed": "45-50 km/h",
    "chargeTime": "7 hrs",
    "image": "/assets/aistudio/evee-gen-z-pro_817a48de.png",
    "imageKey": "evee-gen-z-pro",
    "warranty": "Warranty Motor 24, Battery & Controller 36, Frame 36, Charger 3 months (body text contradicts: 20 months controller, 3-year battery)",
    "keyFeatures": [
      "Motor: 1000W (header) / 1000-2000W (spec table)",
      "Battery: 76.8V 30Ah Phylion Lithium (page prints '76.8Ah 30Ah' / 'LPhylion' typos as published)",
      "Range: 60-80 km \u2014 no separate range published for Double Battery variant (dealers claim up to 160 km \u2014 NOT on evee.pk, do not use)",
      "Top Speed: 45-50 km/h",
      "Warranty Motor 24, Battery & Controller 36, Frame 36, Charger 3 months (body text contradicts: 20 months controller, 3-year battery)",
      "Prices: Single Battery (LFP) Rs 249,000 / Double Battery (LFP) Rs 375,000"
    ],
    "extraFeatures": "Warranty Motor 24, Battery & Controller 36, Frame 36, Charger 3 months (body text contradicts: 20 months controller, 3-year battery); Prices: Single Battery (LFP) Rs 249,000 / Double Battery (LFP) Rs 375,000",
    "source": "https://evee.pk/product/evee-gen-z-pro/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 1000W (header) / 1000-2000W (spec table) motor, 76.8V 30Ah Phylion Lithium (page prints '76.8Ah 30Ah' / 'LPhylion' typos as published) battery, 60-80 km \u2014 no separate range published for Double Battery variant (dealers claim up to 160 km \u2014 NOT on evee.pk, do not use) range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 1000W (header) / 1000-2000W (spec table) motor, 76.8V 30Ah Phylion Lithium (page prints '76.8Ah 30Ah' / 'LPhylion' typos as published) battery, 60-80 km \u2014 no separate range published for Double Battery variant (dealers claim up to 160 km \u2014 NOT on evee.pk, do not use) range and 45-50 km/h top speed. | Variants/Pricing: PKR 249,000 / 375,000 | Warranty Motor 24, Battery & Controller 36, Frame 36, Charger 3 months (body text contradicts: 20 months controller, 3-year battery); Prices: Single Battery (LFP) Rs 249,000 / Double Battery (LFP) Rs 375,000"
  },
  {
    "id": "evee-mito",
    "slug": "evee-mito",
    "brand": "Evee",
    "model": "Mito+",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 139e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah Graphene",
    "batteryType": "60V 32Ah Graphene",
    "chemistry": "graphene",
    "motor": "600W",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (body text says up to 70 km \u2014 discrepancy)",
    "topSpeed": "40 km/h",
    "chargeTime": "7-8 hrs (body says 7 hrs)",
    "image": "/assets/aistudio/evee-mito_e7e39570.png",
    "imageKey": "evee-mito",
    "warranty": "Warranty Motor 12 months, Battery & Controller 6 months, Frame 24 months, Charger 3 months \u2014 shortest battery/controller warranty in the range",
    "keyFeatures": [
      "Motor: 600W",
      "Battery: 60V 32Ah Graphene",
      "Range: 70-90 km (body text says up to 70 km \u2014 discrepancy)",
      "Top Speed: 40 km/h",
      "Warranty Motor 12 months, Battery & Controller 6 months, Frame 24 months, Charger 3 months \u2014 shortest battery/controller warranty in the range"
    ],
    "extraFeatures": "Warranty Motor 12 months, Battery & Controller 6 months, Frame 24 months, Charger 3 months \u2014 shortest battery/controller warranty in the range",
    "source": "https://evee.pk/product/evee-mito/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 600W motor, 60V 32Ah Graphene battery, 70-90 km (body text says up to 70 km \u2014 discrepancy) range and 40 km/h top speed.",
    "notes": "Electric Scooter with 600W motor, 60V 32Ah Graphene battery, 70-90 km (body text says up to 70 km \u2014 discrepancy) range and 40 km/h top speed. | Warranty Motor 12 months, Battery & Controller 6 months, Frame 24 months, Charger 3 months \u2014 shortest battery/controller warranty in the range"
  },
  {
    "id": "evee-gen-z",
    "slug": "evee-gen-z",
    "brand": "Evee",
    "model": "GEN-Z",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 179900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene or 76.8V 27Ah Phylion Lithium",
    "batteryType": "72V 32Ah Graphene or 76.8V 27Ah Phylion Lithium",
    "chemistry": "graphene",
    "motor": "1000W (header/table) \u2014 body text says 1000-1500W (discrepancy)",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (body text says up to 80 km \u2014 discrepancy)",
    "topSpeed": "45-50 km/h",
    "chargeTime": "7 hrs",
    "image": "/assets/aistudio/evee-gen-z_e0ce93a4.png",
    "imageKey": "evee-gen-z",
    "warranty": "Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months",
    "keyFeatures": [
      "Motor: 1000W (header/table) \u2014 body text says 1000-1500W (discrepancy)",
      "Battery: 72V 32Ah Graphene or 76.8V 27Ah Phylion Lithium",
      "Range: 70-90 km (body text says up to 80 km \u2014 discrepancy)",
      "Top Speed: 45-50 km/h",
      "Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months",
      "Prices: Graphene Rs 179,900 / Lithium Rs 235,000"
    ],
    "extraFeatures": "Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months; Prices: Graphene Rs 179,900 / Lithium Rs 235,000",
    "source": "https://evee.pk/product/evee-gen-z/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 1000W (header/table) \u2014 body text says 1000-1500W (discrepancy) motor, 72V 32Ah Graphene or 76.8V 27Ah Phylion Lithium battery, 70-90 km (body text says up to 80 km \u2014 discrepancy) range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 1000W (header/table) \u2014 body text says 1000-1500W (discrepancy) motor, 72V 32Ah Graphene or 76.8V 27Ah Phylion Lithium battery, 70-90 km (body text says up to 80 km \u2014 discrepancy) range and 45-50 km/h top speed. | Variants/Pricing: PKR 179,900 / 235,000 | Warranty Motor 24, Battery & Controller 20, Frame 36, Charger 3 months; Prices: Graphene Rs 179,900 / Lithium Rs 235,000"
  },
  {
    "id": "evee-s1-air",
    "slug": "evee-s1-air",
    "brand": "Evee",
    "model": "S1 Air",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 279e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2736,
    "batteryLabel": "72V 38Ah Graphene or 76.8V 35Ah Phylion Lithium",
    "batteryType": "72V 38Ah Graphene or 76.8V 35Ah Phylion Lithium",
    "chemistry": "graphene",
    "motor": "2200W",
    "rangeMin": 90,
    "rangeMax": 110,
    "rangeText": "90-110 km",
    "topSpeed": "65-70 km/h (body text says up to 75 km/h \u2014 discrepancy)",
    "chargeTime": "5 hrs",
    "image": "/assets/aistudio/evee-s1-air_33eac601.png",
    "imageKey": "evee-s1-air",
    "warranty": "Warranty Motor 24 months, Battery & Controller 20 months, Frame 36 months, Charger 3 months",
    "keyFeatures": [
      "Motor: 2200W",
      "Battery: 72V 38Ah Graphene or 76.8V 35Ah Phylion Lithium",
      "Range: 90-110 km",
      "Top Speed: 65-70 km/h (body text says up to 75 km/h \u2014 discrepancy)",
      "Warranty Motor 24 months, Battery & Controller 20 months, Frame 36 months, Charger 3 months",
      "Prices: Graphene Rs 279,000 / Lithium Rs 325,000 (homepage comparison table shows 275,000 / 319,900 \u2014 stale, product page used)"
    ],
    "extraFeatures": "Warranty Motor 24 months, Battery & Controller 20 months, Frame 36 months, Charger 3 months; Prices: Graphene Rs 279,000 / Lithium Rs 325,000 (homepage comparison table shows 275,000 / 319,900 \u2014 stale, product page used)",
    "source": "https://evee.pk/product/evee-s1-air/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 2200W motor, 72V 38Ah Graphene or 76.8V 35Ah Phylion Lithium battery, 90-110 km range and 65-70 km/h (body text says up to 75 km/h \u2014 discrepancy) top speed.",
    "notes": "Electric Scooter with 2200W motor, 72V 38Ah Graphene or 76.8V 35Ah Phylion Lithium battery, 90-110 km range and 65-70 km/h (body text says up to 75 km/h \u2014 discrepancy) top speed. | Variants/Pricing: PKR 279,000 / 325,000 | Warranty Motor 24 months, Battery & Controller 20 months, Frame 36 months, Charger 3 months; Prices: Graphene Rs 279,000 / Lithium Rs 325,000 (homepage comparison table shows 275,000 / 319,900 \u2014 stale, product page used)"
  },
  {
    "id": "evee-sqube",
    "slug": "evee-sqube",
    "brand": "Evee",
    "model": "SQUBE",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 245e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2736,
    "batteryLabel": "72V 38Ah Chilwee Graphene (lithium pack spec not stated)",
    "batteryType": "72V 38Ah Chilwee Graphene (lithium pack spec not stated)",
    "chemistry": "graphene",
    "motor": "2000W (body text says 'powerful 200W motor' \u2014 typo as published)",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km (icon says 80 km)",
    "topSpeed": "65 km/h",
    "chargeTime": "7-8 hrs (body says 7 hrs)",
    "image": "/assets/aistudio/evee-sqube_6272b4c8.png",
    "imageKey": "evee-sqube",
    "warranty": "Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months",
    "keyFeatures": [
      "Motor: 2000W (body text says 'powerful 200W motor' \u2014 typo as published)",
      "Battery: 72V 38Ah Chilwee Graphene (lithium pack spec not stated)",
      "Range: 80-90 km (icon says 80 km)",
      "Top Speed: 65 km/h",
      "Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months",
      "Prices: Graphene Rs 245,000 / Lithium Rs 299,900"
    ],
    "extraFeatures": "Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months; Prices: Graphene Rs 245,000 / Lithium Rs 299,900",
    "source": "https://evee.pk/product/evee-sqube/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 2000W (body text says 'powerful 200W motor' \u2014 typo as published), 72V 38Ah Chilwee Graphene (lithium pack spec not stated) battery, 80-90 km (icon says 80 km) range and 65 km/h top speed.",
    "notes": "Electric Scooter with 2000W (body text says 'powerful 200W motor' \u2014 typo as published), 72V 38Ah Chilwee Graphene (lithium pack spec not stated) battery, 80-90 km (icon says 80 km) range and 65 km/h top speed. | Variants/Pricing: PKR 245,000 / 299,900 | Warranty Motor 12, Battery 20 months or 15,000 km, Controller 6, Frame 24, Charger 3 months; Prices: Graphene Rs 245,000 / Lithium Rs 299,900"
  },
  {
    "id": "evee-flipper",
    "slug": "evee-flipper",
    "brand": "Evee",
    "model": "Flipper",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 97e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 13,
    "batteryWh": 624,
    "batteryLabel": "48V 13Ah Chilwee Graphene",
    "batteryType": "48V 13Ah Chilwee Graphene",
    "chemistry": "graphene",
    "motor": "350W",
    "rangeMin": 35,
    "rangeMax": 35,
    "rangeText": "35 km",
    "topSpeed": "25 km/h (header/table) \u2014 body text says top speed 35 km/hr (direct internal contradiction)",
    "chargeTime": "7 hrs",
    "image": "/assets/aistudio/evee-flipper_0c66de47.png",
    "imageKey": "evee-flipper",
    "warranty": "Warranty Motor 24, Battery & Controller 12, Frame 24, Charger 3 months",
    "keyFeatures": [
      "Motor: 350W",
      "Battery: 48V 13Ah Chilwee Graphene",
      "Range: 35 km",
      "Top Speed: 25 km/h (header/table) \u2014 body text says top speed 35 km/hr (direct internal contradiction)",
      "Warranty Motor 24, Battery & Controller 12, Frame 24, Charger 3 months"
    ],
    "extraFeatures": "Warranty Motor 24, Battery & Controller 12, Frame 24, Charger 3 months",
    "source": "https://evee.pk/product/evee-flipper/",
    "sourceName": "Evee Official",
    "note": "Electric Scooter with 350W motor, 48V 13Ah Chilwee Graphene battery, 35 km range and 25 km/h (header/table) \u2014 body text says top speed 35 km/hr (direct internal contradiction) top speed.",
    "notes": "Electric Scooter with 350W motor, 48V 13Ah Chilwee Graphene battery, 35 km range and 25 km/h (header/table) \u2014 body text says top speed 35 km/hr (direct internal contradiction) top speed. | Warranty Motor 24, Battery & Controller 12, Frame 24, Charger 3 months"
  },
  {
    "id": "hi-speed-rmi-300-neo",
    "slug": "hi-speed-rmi-300-neo",
    "brand": "Hi-Speed",
    "model": "RMI 300 Neo",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 24,
    "batteryWh": 1440,
    "batteryLabel": "60V 24Ah Phylion LiFePO4, 1000 cycles",
    "batteryType": "60V 24Ah Phylion LiFePO4, 1000 cycles",
    "chemistry": "lfp",
    "motor": "1000W differential, BLDC hub 30H Jinyuxing",
    "rangeMin": 65,
    "rangeMax": 75,
    "rangeText": "65-75 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "8 h (60V 3A)",
    "brakes": "Front disc/rear drum",
    "security": "NFC x2",
    "image": "/assets/aistudio/hispeed-rmi-300-neo_68c75c2e.png",
    "imageKey": "hispeed-rmi-300-neo",
    "warranty": "Motor warranty 18 mo/15,000 km",
    "keyFeatures": [
      "Motor: 1000W differential, BLDC hub 30H Jinyuxing",
      "Battery: 60V 24Ah Phylion LiFePO4, 1000 cycles",
      "Range: 65-75 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front disc/rear drum",
      "Motor warranty 18 mo/15,000 km"
    ],
    "extraFeatures": "Motor warranty 18 mo/15,000 km; Price: none published on site",
    "source": "https://hispeedmotorcycle.com/product/i300/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1000W differential, BLDC hub 30H Jinyuxing motor, 60V 24Ah Phylion LiFePO4, 1000 cycles battery, 65-75 km range and 45-50 km/h top speed.",
    "notes": "Electric with 1000W differential, BLDC hub 30H Jinyuxing motor, 60V 24Ah Phylion LiFePO4, 1000 cycles battery, 65-75 km range and 45-50 km/h top speed. | Motor warranty 18 mo/15,000 km; Price: none published on site"
  },
  {
    "id": "hi-speed-ninja-eco",
    "slug": "hi-speed-ninja-eco",
    "brand": "Hi-Speed",
    "model": "NINJA ECO",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 24,
    "batteryWh": 1440,
    "batteryLabel": "60V 24Ah Phylion, 1000 cycles",
    "batteryType": "60V 24Ah Phylion, 1000 cycles",
    "chemistry": "graphene",
    "motor": "1000W BLDC, hub 30H Jinyuxing",
    "rangeMin": 65,
    "rangeMax": 75,
    "rangeText": "65-75 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "up to 8 h (60V 3A)",
    "brakes": "Front disc/rear drum",
    "colors": [
      "Black",
      "Blue",
      "Red"
    ],
    "image": "/assets/aistudio/hispeed-ninja-eco_ec2ee569.png",
    "imageKey": "hispeed-ninja-eco",
    "warranty": "Battery warranty 36 mo/40,000 km",
    "keyFeatures": [
      "Motor: 1000W BLDC, hub 30H Jinyuxing",
      "Battery: 60V 24Ah Phylion, 1000 cycles",
      "Range: 65-75 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 36 mo/40,000 km",
      "Motor warranty 18 mo/15,000 km",
      "Controller 12-tube Xiechang"
    ],
    "extraFeatures": "Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-tube Xiechang",
    "source": "https://hispeedmotorcycle.com/product/ninja-eco/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1000W BLDC, hub 30H Jinyuxing motor, 60V 24Ah Phylion, 1000 cycles battery, 65-75 km range and 45-50 km/h top speed.",
    "notes": "Electric with 1000W BLDC, hub 30H Jinyuxing motor, 60V 24Ah Phylion, 1000 cycles battery, 65-75 km range and 45-50 km/h top speed. | Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-tube Xiechang"
  },
  {
    "id": "hi-speed-foxy",
    "slug": "hi-speed-foxy",
    "brand": "Hi-Speed",
    "model": "FOXY",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 24,
    "batteryWh": 1440,
    "batteryLabel": "60V 24Ah Phylion, 1000 cycles",
    "batteryType": "60V 24Ah Phylion, 1000 cycles",
    "chemistry": "graphene",
    "motor": "650W differential (Mingzun)",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km",
    "topSpeed": "up to 30 km/h",
    "chargeTime": "up to 8 h (60V 3A)",
    "brakes": "Front disc/rear drum",
    "colors": [
      "Pink"
    ],
    "image": "/assets/aistudio/hispeed-foxy_ab5dc7e7.png",
    "imageKey": "hispeed-foxy",
    "warranty": "Battery warranty 36 mo/40,000 km",
    "keyFeatures": [
      "Motor: 650W differential (Mingzun)",
      "Battery: 60V 24Ah Phylion, 1000 cycles",
      "Range: 50-60 km",
      "Top Speed: up to 30 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 36 mo/40,000 km",
      "Motor warranty 18 mo/15,000 km",
      "Controller 12-tube KEYA"
    ],
    "extraFeatures": "Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-tube KEYA",
    "source": "https://hispeedmotorcycle.com/product/foxy/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 650W differential (Mingzun) motor, 60V 24Ah Phylion, 1000 cycles battery, 50-60 km range and up to 30 km/h top speed.",
    "notes": "Electric with 650W differential (Mingzun) motor, 60V 24Ah Phylion, 1000 cycles battery, 50-60 km range and up to 30 km/h top speed. | Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-tube KEYA"
  },
  {
    "id": "hi-speed-victor",
    "slug": "hi-speed-victor",
    "brand": "Hi-Speed",
    "model": "Victor",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 32,
    "batteryWh": 2458,
    "batteryLabel": "76.8V 32Ah Phylion LiFePO4, 1200 cycles",
    "batteryType": "76.8V 32Ah Phylion LiFePO4, 1200 cycles",
    "chemistry": "lfp",
    "motor": "1500W differential, BLDC hub 35H Jinyuxing",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "55-60 km/h",
    "chargeTime": "3.5 h (72V 10A)",
    "brakes": "Front/rear disc",
    "security": "NFC",
    "colors": [
      "Orange"
    ],
    "image": "/assets/aistudio/hispeed-victor_3df51d57.png",
    "imageKey": "hispeed-victor",
    "warranty": "Battery warranty 36 mo/40,000 km",
    "keyFeatures": [
      "Motor: 1500W differential, BLDC hub 35H Jinyuxing",
      "Battery: 76.8V 32Ah Phylion LiFePO4, 1200 cycles",
      "Range: 90-100 km",
      "Top Speed: 55-60 km/h",
      "Brakes: Front/rear disc",
      "Battery warranty 36 mo/40,000 km",
      "Motor warranty 18 mo/15,000 km",
      "Controller 12-MOSFET intelligent"
    ],
    "extraFeatures": "Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-MOSFET intelligent",
    "source": "https://hispeedmotorcycle.com/product/vector/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1500W differential, BLDC hub 35H Jinyuxing motor, 76.8V 32Ah Phylion LiFePO4, 1200 cycles battery, 90-100 km range and 55-60 km/h top speed.",
    "notes": "Electric with 1500W differential, BLDC hub 35H Jinyuxing motor, 76.8V 32Ah Phylion LiFePO4, 1200 cycles battery, 90-100 km range and 55-60 km/h top speed. | Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-MOSFET intelligent"
  },
  {
    "id": "hi-speed-hawk",
    "slug": "hi-speed-hawk",
    "brand": "Hi-Speed",
    "model": "HAWK",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 30,
    "batteryWh": 1800,
    "batteryLabel": "60V 30Ah Phylion, 1000 cycles",
    "batteryType": "60V 30Ah Phylion, 1000 cycles",
    "chemistry": "graphene",
    "motor": "650W differential (Keya)",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "up to 35 km/h",
    "chargeTime": "up to 8 h (60V 4A)",
    "brakes": "Front/rear drum",
    "image": "/assets/aistudio/hispeed-hawk_3b1ee231.png",
    "imageKey": "hispeed-hawk",
    "keyFeatures": [
      "Motor: 650W differential (Keya)",
      "Battery: 60V 30Ah Phylion, 1000 cycles",
      "Range: 60-70 km",
      "Top Speed: up to 35 km/h",
      "Brakes: Front/rear drum",
      "Controller 15 tubes"
    ],
    "extraFeatures": "Price: none published on site; Controller 15 tubes",
    "source": "https://hispeedmotorcycle.com/product/hawk/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 650W differential (Keya) motor, 60V 30Ah Phylion, 1000 cycles battery, 60-70 km range and up to 35 km/h top speed.",
    "notes": "Electric with 650W differential (Keya) motor, 60V 30Ah Phylion, 1000 cycles battery, 60-70 km range and up to 35 km/h top speed. | Price: none published on site; Controller 15 tubes"
  },
  {
    "id": "hi-speed-golf",
    "slug": "hi-speed-golf",
    "brand": "Hi-Speed",
    "model": "Golf",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 24,
    "batteryWh": 1440,
    "batteryLabel": "60V 24Ah Phylion, 1000 cycles",
    "batteryType": "60V 24Ah Phylion, 1000 cycles",
    "chemistry": "graphene",
    "motor": "650W differential (Nanpu)",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km",
    "topSpeed": "up to 35 km/h",
    "chargeTime": "up to 8 h (60V 3A)",
    "brakes": "Front & rear drum",
    "colors": [
      "White",
      "Red"
    ],
    "image": "/assets/aistudio/hispeed-golf_7ab5cb37.png",
    "imageKey": "hispeed-golf",
    "keyFeatures": [
      "Motor: 650W differential (Nanpu)",
      "Battery: 60V 24Ah Phylion, 1000 cycles",
      "Range: 50-60 km",
      "Top Speed: up to 35 km/h",
      "Brakes: Front & rear drum",
      "Controller 12 tubes GOBAO"
    ],
    "extraFeatures": "Price: none published on site; Controller 12 tubes GOBAO",
    "source": "https://hispeedmotorcycle.com/product/golf/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 650W differential (Nanpu) motor, 60V 24Ah Phylion, 1000 cycles battery, 50-60 km range and up to 35 km/h top speed.",
    "notes": "Electric with 650W differential (Nanpu) motor, 60V 24Ah Phylion, 1000 cycles battery, 50-60 km range and up to 35 km/h top speed. | Price: none published on site; Controller 12 tubes GOBAO"
  },
  {
    "id": "hi-speed-hunter",
    "slug": "hi-speed-hunter",
    "brand": "Hi-Speed",
    "model": "Hunter",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 24,
    "batteryWh": 1440,
    "batteryLabel": "60V 24Ah Phylion, 1000 cycles",
    "batteryType": "60V 24Ah Phylion, 1000 cycles",
    "chemistry": "graphene",
    "motor": "650W differential (Nanpu)",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km",
    "topSpeed": "up to 30 km/h",
    "chargeTime": "up to 8 h (60V 3A)",
    "brakes": "Front & rear drum",
    "image": "/assets/aistudio/hispeed-hunter_39a55d7b.png",
    "imageKey": "hispeed-hunter",
    "keyFeatures": [
      "Motor: 650W differential (Nanpu)",
      "Battery: 60V 24Ah Phylion, 1000 cycles",
      "Range: 50-60 km",
      "Top Speed: up to 30 km/h",
      "Brakes: Front & rear drum",
      "Controller 12 tubes KEYA"
    ],
    "extraFeatures": "Price: none published on site; Controller 12 tubes KEYA",
    "source": "https://hispeedmotorcycle.com/product/hunter/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 650W differential (Nanpu) motor, 60V 24Ah Phylion, 1000 cycles battery, 50-60 km range and up to 30 km/h top speed.",
    "notes": "Electric with 650W differential (Nanpu) motor, 60V 24Ah Phylion, 1000 cycles battery, 50-60 km range and up to 30 km/h top speed. | Price: none published on site; Controller 12 tubes KEYA"
  },
  {
    "id": "hi-speed-ninja",
    "slug": "hi-speed-ninja",
    "brand": "Hi-Speed",
    "model": "Ninja",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 24,
    "batteryWh": 1728,
    "batteryLabel": "72V 24Ah Phylion LiFePO4, 1000 cycles",
    "batteryType": "72V 24Ah Phylion LiFePO4, 1000 cycles",
    "chemistry": "lfp",
    "motor": "1200W BLDC, hub 30H Jinyuxing",
    "rangeMin": 75,
    "rangeMax": 85,
    "rangeText": "75-85 km",
    "topSpeed": "50-53 km/h",
    "chargeTime": "up to 5 h (72V 5A)",
    "brakes": "Front disc/rear drum",
    "security": "NFC",
    "colors": [
      "Black",
      "Red",
      "Silver"
    ],
    "image": "/assets/aistudio/hispeed-ninja_ecf84de7.png",
    "imageKey": "hispeed-ninja",
    "warranty": "Battery warranty 36 mo/40,000 km",
    "keyFeatures": [
      "Motor: 1200W BLDC, hub 30H Jinyuxing",
      "Battery: 72V 24Ah Phylion LiFePO4, 1000 cycles",
      "Range: 75-85 km",
      "Top Speed: 50-53 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 36 mo/40,000 km",
      "Motor warranty 18 mo/15,000 km",
      "Controller 12-tube Xiechang"
    ],
    "extraFeatures": "Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-tube Xiechang",
    "source": "https://hispeedmotorcycle.com/product/ninja/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1200W BLDC, hub 30H Jinyuxing motor, 72V 24Ah Phylion LiFePO4, 1000 cycles battery, 75-85 km range and 50-53 km/h top speed.",
    "notes": "Electric with 1200W BLDC, hub 30H Jinyuxing motor, 72V 24Ah Phylion LiFePO4, 1000 cycles battery, 75-85 km range and 50-53 km/h top speed. | Battery warranty 36 mo/40,000 km; Motor warranty 18 mo/15,000 km; Price: none published on site; Controller 12-tube Xiechang"
  },
  {
    "id": "hi-speed-rm-i100",
    "slug": "hi-speed-rm-i100",
    "brand": "Hi-Speed",
    "model": "RM-I100",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 23,
    "batteryWh": 1380,
    "batteryLabel": "Graphene 1.38 kWh (V/Ah not published)",
    "batteryType": "Graphene 1.38 kWh (V/Ah not published)",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "50 km/h",
    "chargeTime": "4-6 h",
    "brakes": "Front/rear disc",
    "colors": [
      "Black",
      "Red"
    ],
    "image": "/assets/aistudio/hispeed-rm-i100_063f4796.png",
    "imageKey": "hispeed-rm-i100",
    "warranty": "Motor warranty 18 months",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: Graphene 1.38 kWh (V/Ah not published)",
      "Range: 100 km",
      "Top Speed: 50 km/h",
      "Brakes: Front/rear disc",
      "Motor warranty 18 months",
      "1000 cycles",
      "Controller 12-tube"
    ],
    "extraFeatures": "Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 12-tube",
    "source": "https://hispeedmotorcycle.com/product/i100/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1000W motor, Graphene 1.38 kWh battery, 100 km range and 50 km/h top speed.",
    "notes": "Electric with 1000W motor, Graphene 1.38 kWh battery, 100 km range and 50 km/h top speed. | Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 12-tube"
  },
  {
    "id": "hi-speed-juke-350",
    "slug": "hi-speed-juke-350",
    "brand": "Hi-Speed",
    "model": "Juke-350",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 20.8,
    "batteryWh": 1e3,
    "batteryLabel": "Lead Acid 1 kWh",
    "batteryType": "Lead Acid 1 kWh",
    "chemistry": "lead-acid",
    "motor": "350W",
    "rangeMin": 35,
    "rangeMax": 35,
    "rangeText": "35 km",
    "topSpeed": "28 km/h",
    "chargeTime": "6-8 h",
    "weight": "75 kg (dry)",
    "loadingCapacity": "120 kg",
    "brakes": "Front/rear drum",
    "colors": [
      "Brown",
      "White"
    ],
    "image": "/assets/aistudio/hispeed-juke-350_4252d93e.png",
    "imageKey": "hispeed-juke-350",
    "warranty": "Motor warranty 12 months",
    "keyFeatures": [
      "Motor: 350W",
      "Battery: Lead Acid 1 kWh",
      "Range: 35 km",
      "Top Speed: 28 km/h",
      "Brakes: Front/rear drum",
      "Motor warranty 12 months",
      "1000 cycles",
      "Controller 6-tube"
    ],
    "extraFeatures": "Motor warranty 12 months; Price: none published on site; 1000 cycles; Controller 6-tube",
    "source": "https://hispeedmotorcycle.com/product/juke-350/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 350W motor, Lead Acid 1 kWh battery, 35 km range and 28 km/h top speed.",
    "notes": "Electric with 350W motor, Lead Acid 1 kWh battery, 35 km range and 28 km/h top speed. | Motor warranty 12 months; Price: none published on site; 1000 cycles; Controller 6-tube"
  },
  {
    "id": "hi-speed-nexus",
    "slug": "hi-speed-nexus",
    "brand": "Hi-Speed",
    "model": "Nexus",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 36,
    "batteryWh": 2160,
    "batteryLabel": "Lithium 2.16 kWh (V/Ah not published)",
    "batteryType": "Lithium 2.16 kWh (V/Ah not published)",
    "chemistry": "nmc",
    "motor": "500W",
    "rangeMin": 50,
    "rangeMax": 50,
    "rangeText": "50 km",
    "topSpeed": "40 km/h",
    "chargeTime": "8-10 h",
    "brakes": "Front disc/rear drum",
    "security": "Key + remote",
    "colors": [
      "Black",
      "Green"
    ],
    "image": "/assets/aistudio/hispeed-nexus_71ab196e.png",
    "imageKey": "hispeed-nexus",
    "warranty": "Battery warranty 1 year",
    "keyFeatures": [
      "Motor: 500W",
      "Battery: Lithium 2.16 kWh (V/Ah not published)",
      "Range: 50 km",
      "Top Speed: 40 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 1 year",
      "Motor warranty 1 year",
      "Controller large 6-tube"
    ],
    "extraFeatures": "Battery warranty 1 year; Motor warranty 1 year; Price: none published on site; Controller large 6-tube",
    "source": "https://hispeedmotorcycle.com/product/nexus/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 500W motor, Lithium 2.16 kWh battery, 50 km range and 40 km/h top speed.",
    "notes": "Electric with 500W motor, Lithium 2.16 kWh battery, 50 km range and 40 km/h top speed. | Battery warranty 1 year; Motor warranty 1 year; Price: none published on site; Controller large 6-tube"
  },
  {
    "id": "hi-speed-polo",
    "slug": "hi-speed-polo",
    "brand": "Hi-Speed",
    "model": "Polo",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 20,
    "batteryWh": 960,
    "batteryLabel": "48V 20Ah",
    "batteryType": "Graphene",
    "chemistry": "graphene",
    "motor": "500W",
    "rangeMin": 55,
    "rangeMax": 65,
    "rangeText": "Not published (est. 55-65 km)",
    "topSpeed": "40 km/h",
    "chargeTime": "8-10 h",
    "brakes": "Front disc/rear drum",
    "image": "/assets/aistudio/hispeed-polo_d7ef502b.png",
    "imageKey": "hispeed-polo",
    "warranty": "Battery warranty 1 year",
    "keyFeatures": [
      "Motor: 500W",
      "Top Speed: 40 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 1 year",
      "Motor warranty 1 year",
      "Controller 6-tube"
    ],
    "extraFeatures": "Battery warranty 1 year; Motor warranty 1 year; Price: none published on site; Controller 6-tube",
    "source": "https://hispeedmotorcycle.com/product/polo/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 500W motor and 40 km/h top speed.",
    "notes": "Electric with 500W motor and 40 km/h top speed. | Battery warranty 1 year; Motor warranty 1 year; Price: none published on site; Controller 6-tube"
  },
  {
    "id": "hi-speed-rm-i500",
    "slug": "hi-speed-rm-i500",
    "brand": "Hi-Speed",
    "model": "RM-I500",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "Graphene 72V 26Ah",
    "batteryType": "Graphene 72V 26Ah",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 110,
    "rangeMax": 110,
    "rangeText": "110 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "3-6 h",
    "weight": "90 kg (dry)",
    "brakes": "Front/rear disc",
    "colors": [
      "Green",
      "Grey",
      "White"
    ],
    "image": "/assets/aistudio/hispeed-rm-i500_326dcac4.png",
    "imageKey": "hispeed-rm-i500",
    "warranty": "Motor warranty 18 months",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: Graphene 72V 26Ah",
      "Range: 110 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front/rear disc",
      "Motor warranty 18 months",
      "1000 cycles",
      "Controller 12-tube"
    ],
    "extraFeatures": "Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 12-tube",
    "source": "https://hispeedmotorcycle.com/product/blaze-500/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1200W motor, Graphene 72V 26Ah battery, 110 km range and 45-50 km/h top speed.",
    "notes": "Electric with 1200W motor, Graphene 72V 26Ah battery, 110 km range and 45-50 km/h top speed. | Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 12-tube"
  },
  {
    "id": "hi-speed-rm-i700",
    "slug": "hi-speed-rm-i700",
    "brand": "Hi-Speed",
    "model": "RM-I700",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 34.7,
    "batteryWh": 2500,
    "batteryLabel": "Graphene 2.5 kWh (V/Ah not published)",
    "batteryType": "Graphene 2.5 kWh (V/Ah not published)",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "50-55 km/h",
    "chargeTime": "3-4 h",
    "weight": "97 kg (dry)",
    "brakes": "Front/rear disc",
    "colors": [
      "Black",
      "Blue",
      "Grey",
      "White"
    ],
    "image": "/assets/aistudio/hispeed-rm-i700_215140bb.png",
    "imageKey": "hispeed-rm-i700",
    "warranty": "Motor warranty 18 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: Graphene 2.5 kWh (V/Ah not published)",
      "Range: 100 km",
      "Top Speed: 50-55 km/h",
      "Brakes: Front/rear disc",
      "Motor warranty 18 months",
      "1000 cycles",
      "Controller 18-tube"
    ],
    "extraFeatures": "Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 18-tube",
    "source": "https://hispeedmotorcycle.com/product/i700/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 1500W motor, Graphene 2.5 kWh battery, 100 km range and 50-55 km/h top speed.",
    "notes": "Electric with 1500W motor, Graphene 2.5 kWh battery, 100 km range and 50-55 km/h top speed. | Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 18-tube"
  },
  {
    "id": "hi-speed-rm-i900",
    "slug": "hi-speed-rm-i900",
    "brand": "Hi-Speed",
    "model": "RM-I900",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2700,
    "batteryLabel": "Graphene 72V 38Ah (2.7 kWh)",
    "batteryType": "Graphene 72V 38Ah (2.7 kWh)",
    "chemistry": "graphene",
    "motor": "2000W",
    "rangeMin": 125,
    "rangeMax": 125,
    "rangeText": "125 km",
    "topSpeed": "65-75 km/h",
    "chargeTime": "3-4 h",
    "weight": "97 kg (dry)",
    "brakes": "Front/rear disc",
    "colors": [
      "Black",
      "Blue",
      "Grey",
      "White"
    ],
    "image": "/assets/aistudio/hispeed-rm-i900_4bb16203.png",
    "imageKey": "hispeed-rm-i900",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: Graphene 72V 38Ah (2.7 kWh)",
      "Range: 125 km",
      "Top Speed: 65-75 km/h",
      "Brakes: Front/rear disc",
      "Battery warranty 18 months",
      "Motor warranty 18 months",
      "1000 cycles",
      "Controller 18-tube"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 18-tube",
    "source": "https://hispeedmotorcycle.com/product/1900/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 2000W motor, Graphene 72V 38Ah battery, 125 km range and 65-75 km/h top speed.",
    "notes": "Electric with 2000W motor, Graphene 72V 38Ah battery, 125 km range and 65-75 km/h top speed. | Battery warranty 18 months; Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 18-tube"
  },
  {
    "id": "hi-speed-rm-i900-plus",
    "slug": "hi-speed-rm-i900-plus",
    "brand": "Hi-Speed",
    "model": "RM-I900 Plus",
    "category": "Electric",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2700,
    "batteryLabel": "Graphene 72V 38Ah (2.7 kWh)",
    "batteryType": "Graphene 72V 38Ah (2.7 kWh)",
    "chemistry": "graphene",
    "motor": "2000W",
    "rangeMin": 125,
    "rangeMax": 125,
    "rangeText": "125 km",
    "topSpeed": "65-75 km/h",
    "chargeTime": "3-4 h",
    "weight": "97 kg (dry)",
    "brakes": "Front/rear disc",
    "colors": [
      "Black",
      "Blue",
      "Grey",
      "White"
    ],
    "image": "/assets/aistudio/hispeed-rm-i900-plus_f2f48de9.png",
    "imageKey": "hispeed-rm-i900-plus",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: Graphene 72V 38Ah (2.7 kWh)",
      "Range: 125 km",
      "Top Speed: 65-75 km/h",
      "Brakes: Front/rear disc",
      "Battery warranty 18 months",
      "Motor warranty 18 months",
      "1000 cycles",
      "Controller 18-tube"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 18-tube",
    "source": "https://hispeedmotorcycle.com/product/i900/",
    "sourceName": "Hi-Speed Official",
    "note": "Electric with 2000W motor, Graphene 72V 38Ah battery, 125 km range and 65-75 km/h top speed.",
    "notes": "Electric with 2000W motor, Graphene 72V 38Ah battery, 125 km range and 65-75 km/h top speed. | Battery warranty 18 months; Motor warranty 18 months; Price: none published on site; 1000 cycles; Controller 18-tube"
  },
  {
    "id": "jinpeng-reliance",
    "slug": "jinpeng-reliance",
    "brand": "Jinpeng",
    "model": "Reliance",
    "category": "Electric Bike",
    "status": "researching",
    "price": 239900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "Lithium 72V 26AH",
    "batteryType": "Lithium 72V 26AH",
    "chemistry": "nmc",
    "motor": "800W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "45 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/jinpeng-reliance_1e303652.png",
    "imageKey": "jinpeng-reliance",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: Lithium 72V 26AH",
      "Range: 80-90 km",
      "Top Speed: 45 km/h",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/reliance",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 800W motor, Lithium 72V 26AH battery, 80-90 km range and 45 km/h top speed.",
    "notes": "Electric Bike with 800W motor, Lithium 72V 26AH battery, 80-90 km range and 45 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jinpeng-sprint",
    "slug": "jinpeng-sprint",
    "brand": "Jinpeng",
    "model": "Sprint",
    "category": "Electric Bike",
    "status": "researching",
    "price": 229900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "Lithium 72V 30AH",
    "batteryType": "Lithium 72V 30AH",
    "chemistry": "nmc",
    "motor": "1000W",
    "rangeMin": 100,
    "rangeMax": 110,
    "rangeText": "100-110 km",
    "topSpeed": "55 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/jinpeng-sprint_85e1ad66.png",
    "imageKey": "jinpeng-sprint",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: Lithium 72V 30AH",
      "Range: 100-110 km",
      "Top Speed: 55 km/h",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/sprint",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1000W motor, Lithium 72V 30AH battery, 100-110 km range and 55 km/h top speed.",
    "notes": "Electric Bike with 1000W motor, Lithium 72V 30AH battery, 100-110 km range and 55 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jinpeng-cruise",
    "slug": "jinpeng-cruise",
    "brand": "Jinpeng",
    "model": "Cruise",
    "category": "Electric Bike",
    "status": "researching",
    "price": 279900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 42,
    "batteryWh": 3024,
    "batteryLabel": "Lithium 72V 42AH",
    "batteryType": "Lithium 72V 42AH",
    "chemistry": "nmc",
    "motor": "1500W",
    "rangeMin": 120,
    "rangeMax": 130,
    "rangeText": "120-130 km",
    "topSpeed": "65 km/h",
    "chargeTime": "Not published",
    "brakes": "Dual disc",
    "image": "/assets/aistudio/jinpeng-cruise_55a079d7.png",
    "imageKey": "jinpeng-cruise",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: Lithium 72V 42AH",
      "Range: 120-130 km",
      "Top Speed: 65 km/h",
      "Brakes: Dual disc",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/jinpeng-cruise-electric-bike-pakistan",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1500W motor, Lithium 72V 42AH battery, 120-130 km range and 65 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, Lithium 72V 42AH battery, 120-130 km range and 65 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jinpeng-thunder-2-0",
    "slug": "jinpeng-thunder-2-0",
    "brand": "Jinpeng",
    "model": "Thunder 2.0",
    "category": "Electric Bike",
    "status": "researching",
    "price": 419900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 42,
    "batteryWh": 3024,
    "batteryLabel": "Lithium 72V 42AH",
    "batteryType": "Lithium 72V 42AH",
    "chemistry": "nmc",
    "motor": "1800W",
    "rangeMin": 100,
    "rangeMax": 110,
    "rangeText": "100-110 km",
    "topSpeed": "65 km/h",
    "chargeTime": "Not published",
    "brakes": "Dual disc",
    "image": "/assets/aistudio/jinpeng-thunder-2_d5e72923.png",
    "imageKey": "jinpeng-thunder-2",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 1800W",
      "Battery: Lithium 72V 42AH",
      "Range: 100-110 km",
      "Top Speed: 65 km/h",
      "Brakes: Dual disc",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/thunder-pro",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1800W motor, Lithium 72V 42AH battery, 100-110 km range and 65 km/h top speed.",
    "notes": "Electric Bike with 1800W motor, Lithium 72V 42AH battery, 100-110 km range and 65 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jinpeng-eco",
    "slug": "jinpeng-eco",
    "brand": "Jinpeng",
    "model": "ECO",
    "category": "Electric Bike",
    "status": "researching",
    "price": 179900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "Lithium 72V 26AH",
    "batteryType": "Lithium 72V 26AH",
    "chemistry": "nmc",
    "motor": "800W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "45 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/jinpeng-eco_d5860b93.png",
    "imageKey": "jinpeng-eco",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: Lithium 72V 26AH",
      "Range: 80-90 km",
      "Top Speed: 45 km/h",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller not published"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller not published",
    "source": "https://jinpeng.com.pk/products/eco",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 800W motor, Lithium 72V 26AH battery, 80-90 km range and 45 km/h top speed.",
    "notes": "Electric Bike with 800W motor, Lithium 72V 26AH battery, 80-90 km range and 45 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller not published"
  },
  {
    "id": "jinpeng-thrill",
    "slug": "jinpeng-thrill",
    "brand": "Jinpeng",
    "model": "Thrill",
    "category": "Electric Bike",
    "status": "researching",
    "price": 549e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 52,
    "batteryWh": 3744,
    "batteryLabel": "Lithium 72V 52AH",
    "batteryType": "Lithium 72V 52AH",
    "chemistry": "nmc",
    "motor": "2000W",
    "rangeMin": 140,
    "rangeMax": 160,
    "rangeText": "140-160 km",
    "topSpeed": "75 km/h",
    "chargeTime": "Not published",
    "brakes": "Dual disc",
    "image": "/assets/aistudio/jinpeng-thrill_00437704.png",
    "imageKey": "jinpeng-thrill",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: Lithium 72V 52AH",
      "Range: 140-160 km",
      "Top Speed: 75 km/h",
      "Brakes: Dual disc",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/thrill",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 2000W motor, Lithium 72V 52AH battery, 140-160 km range and 75 km/h top speed.",
    "notes": "Electric Bike with 2000W motor, Lithium 72V 52AH battery, 140-160 km range and 75 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jinpeng-swift",
    "slug": "jinpeng-swift",
    "brand": "Jinpeng",
    "model": "SWIFT",
    "category": "Electric Bike",
    "status": "researching",
    "price": 249900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 42,
    "batteryWh": 3024,
    "batteryLabel": "Lithium 72V 42AH",
    "batteryType": "Lithium 72V 42AH",
    "chemistry": "nmc",
    "motor": "1200W",
    "rangeMin": 130,
    "rangeMax": 140,
    "rangeText": "130-140 km",
    "topSpeed": "55 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/jinpeng-swift_1067bb62.png",
    "imageKey": "jinpeng-swift",
    "warranty": "Warranty 36 months (Battery)",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: Lithium 72V 42AH",
      "Range: 130-140 km",
      "Top Speed: 55 km/h",
      "Warranty 36 months (Battery)",
      "Charging time not published",
      "Controller 40 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery); Charging time not published; Controller 40 AH",
    "source": "https://jinpeng.com.pk/products/jinpeng-swift-electric-bike-pakistan",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1200W motor, Lithium 72V 42AH battery, 130-140 km range and 55 km/h top speed.",
    "notes": "Electric Bike with 1200W motor, Lithium 72V 42AH battery, 130-140 km range and 55 km/h top speed. | Warranty 36 months (Battery); Charging time not published; Controller 40 AH"
  },
  {
    "id": "jinpeng-thunder",
    "slug": "jinpeng-thunder",
    "brand": "Jinpeng",
    "model": "Thunder",
    "category": "Electric Bike",
    "status": "researching",
    "price": 389900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "Lithium 72V 30AH",
    "batteryType": "Lithium 72V 30AH",
    "chemistry": "nmc",
    "motor": "1800W",
    "rangeMin": 60,
    "rangeMax": 65,
    "rangeText": "60-65 km",
    "topSpeed": "65 km/h",
    "chargeTime": "Not published",
    "brakes": "Dual disc",
    "image": "/assets/aistudio/jinpeng-thunder_819861ea.png",
    "imageKey": "jinpeng-thunder",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 1800W",
      "Battery: Lithium 72V 30AH",
      "Range: 60-65 km",
      "Top Speed: 65 km/h",
      "Brakes: Dual disc",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/thunder",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1800W motor, Lithium 72V 30AH battery, 60-65 km range and 65 km/h top speed.",
    "notes": "Electric Bike with 1800W motor, Lithium 72V 30AH battery, 60-65 km range and 65 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jinpeng-ride",
    "slug": "jinpeng-ride",
    "brand": "Jinpeng",
    "model": "Ride",
    "category": "Electric Bike",
    "status": "researching",
    "price": 219900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "Lithium 72V 30AH",
    "batteryType": "Lithium 72V 30AH",
    "chemistry": "nmc",
    "motor": "1000W",
    "rangeMin": 110,
    "rangeMax": 120,
    "rangeText": "110-120 km",
    "topSpeed": "50 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/jinpeng-ride_67530df8.png",
    "imageKey": "jinpeng-ride",
    "warranty": "Warranty 36 months (Battery) per spec table \u2014 page body says 30 months (conflict, flag before publishing)",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: Lithium 72V 30AH",
      "Range: 110-120 km",
      "Top Speed: 50 km/h",
      "Warranty 36 months (Battery) per spec table \u2014 page body says 30 months (conflict, flag before publishing)",
      "Charging time not published",
      "Controller 40 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery) per spec table \u2014 page body says 30 months (conflict, flag before publishing); Charging time not published; Controller 40 AH",
    "source": "https://jinpeng.com.pk/products/jinpeng-ride-electric-bike-pakistan",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1000W motor, Lithium 72V 30AH battery, 110-120 km range and 50 km/h top speed.",
    "notes": "Electric Bike with 1000W motor, Lithium 72V 30AH battery, 110-120 km range and 50 km/h top speed. | Warranty 36 months (Battery) per spec table \u2014 page body says 30 months (conflict, flag before publishing); Charging time not published; Controller 40 AH"
  },
  {
    "id": "jinpeng-rush",
    "slug": "jinpeng-rush",
    "brand": "Jinpeng",
    "model": "Rush",
    "category": "Electric Bike",
    "status": "researching",
    "price": 259900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 42,
    "batteryWh": 3024,
    "batteryLabel": "Lithium 72V 42AH",
    "batteryType": "Lithium 72V 42AH",
    "chemistry": "nmc",
    "motor": "1200W",
    "rangeMin": 130,
    "rangeMax": 140,
    "rangeText": "130-140 km",
    "topSpeed": "55 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/jinpeng-rush_2dac073f.png",
    "imageKey": "jinpeng-rush",
    "warranty": "Warranty 36 months (Battery Only)",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: Lithium 72V 42AH",
      "Range: 130-140 km",
      "Top Speed: 55 km/h",
      "Warranty 36 months (Battery Only)",
      "Charging time not published",
      "Controller 45 AH"
    ],
    "extraFeatures": "Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH",
    "source": "https://jinpeng.com.pk/products/rush",
    "sourceName": "Jinpeng Official",
    "note": "Electric Bike with 1200W motor, Lithium 72V 42AH battery, 130-140 km range and 55 km/h top speed.",
    "notes": "Electric Bike with 1200W motor, Lithium 72V 42AH battery, 130-140 km range and 55 km/h top speed. | Warranty 36 months (Battery Only); Charging time not published; Controller 45 AH"
  },
  {
    "id": "jolta-electric-je-125l",
    "slug": "jolta-electric-je-125l",
    "brand": "Jolta Electric",
    "model": "JE-125L",
    "category": "Electric Bike",
    "status": "researching",
    "price": 329900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 50,
    "batteryWh": 3e3,
    "batteryLabel": "60V 50Ah Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 50Ah Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "2000W",
    "rangeMin": 100,
    "rangeMax": 120,
    "rangeText": "100-120 km",
    "topSpeed": "80 km/h",
    "chargeTime": "Not published",
    "brakes": "Front & rear disc brakes",
    "security": "NFC start",
    "image": "/assets/aistudio/jolta-je-125l_5e82f360.png",
    "imageKey": "jolta-je-125l",
    "warranty": "Warranty up to 24 months (site-wide)",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 60V 50Ah Lithium Iron Phosphate (LFP)",
      "Range: 100-120 km",
      "Top Speed: 80 km/h",
      "Brakes: Front & rear disc brakes",
      "Warranty up to 24 months (site-wide)",
      "Charging time not published in spec table (site-wide: full charge 3-9 hrs depending on model)"
    ],
    "extraFeatures": "Warranty up to 24 months (site-wide); Charging time not published in spec table (site-wide: full charge 3-9 hrs depending on model)",
    "source": "https://joltaelectric.com/model/jolta-je125l/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 2000W motor, 60V 50Ah Lithium Iron Phosphate (LFP) battery, 100-120 km range and 80 km/h top speed.",
    "notes": "Electric Bike with 2000W motor, 60V 50Ah Lithium Iron Phosphate (LFP) battery, 100-120 km range and 80 km/h top speed. | Warranty up to 24 months (site-wide); Charging time not published in spec table (site-wide: full charge 3-9 hrs depending on model)"
  },
  {
    "id": "jolta-electric-je-70l-se-bolt",
    "slug": "jolta-electric-je-70l-se-bolt",
    "brand": "Jolta Electric",
    "model": "JE-70L SE Bolt",
    "category": "Electric Bike",
    "status": "researching",
    "price": 264900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 50,
    "batteryWh": 3e3,
    "batteryLabel": "60V 50Ah Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 50Ah Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "1500W",
    "rangeMin": 110,
    "rangeMax": 120,
    "rangeText": "110-120 km",
    "topSpeed": "60 km/h",
    "chargeTime": "4-5 hrs",
    "brakes": "Alloy: F/R disc, Spoke: F/R drum",
    "image": "/assets/aistudio/jolta-je-70l-se-bolt_de1180e4.png",
    "imageKey": "jolta-je-70l-se-bolt",
    "warranty": "Warranty 24 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 50Ah Lithium Iron Phosphate (LFP)",
      "Range: 110-120 km",
      "Top Speed: 60 km/h",
      "Brakes: Alloy: F/R disc, Spoke: F/R drum",
      "Warranty 24 months",
      "Two variants: PKR 264,900 (spoke wheels, drum brakes) / PKR 294,900 (alloy rims, disc brakes)"
    ],
    "extraFeatures": "Warranty 24 months; Two variants: PKR 264,900 (spoke wheels, drum brakes) / PKR 294,900 (alloy rims, disc brakes)",
    "source": "https://joltaelectric.com/model/jolta-bolt/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 1500W motor, 60V 50Ah Lithium Iron Phosphate (LFP) battery, 110-120 km range and 60 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, 60V 50Ah Lithium Iron Phosphate (LFP) battery, 110-120 km range and 60 km/h top speed. | Variants/Pricing: PKR 264,900 / 294,900 | Warranty 24 months; Two variants: PKR 264,900 (spoke wheels, drum brakes) / PKR 294,900 (alloy rims, disc brakes)"
  },
  {
    "id": "jolta-electric-je-70l-fury",
    "slug": "jolta-electric-je-70l-fury",
    "brand": "Jolta Electric",
    "model": "JE-70L Fury",
    "category": "Electric Bike",
    "status": "researching",
    "price": 239900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 30,
    "batteryWh": 1800,
    "batteryLabel": "60V 30Ah Lithium",
    "batteryType": "60V 30Ah Lithium",
    "chemistry": "nmc",
    "motor": "1500W",
    "rangeMin": 70,
    "rangeMax": 80,
    "rangeText": "70-80 km",
    "topSpeed": "60 km/h",
    "chargeTime": "3-4 hrs",
    "brakes": "F/R drum brakes",
    "security": "NFC card",
    "image": "/assets/aistudio/jolta-je-70l-fury_9cd70758.png",
    "imageKey": "jolta-je-70l-fury",
    "warranty": "Warranty 24 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 30Ah Lithium",
      "Range: 70-80 km",
      "Top Speed: 60 km/h",
      "Brakes: F/R drum brakes",
      "Warranty 24 months"
    ],
    "extraFeatures": "Warranty 24 months",
    "source": "https://joltaelectric.com/model/jolta-fury/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 1500W motor, 60V 30Ah Lithium battery, 70-80 km range and 60 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, 60V 30Ah Lithium battery, 70-80 km range and 60 km/h top speed. | Warranty 24 months"
  },
  {
    "id": "jolta-electric-je-100l-thunder",
    "slug": "jolta-electric-je-100l-thunder",
    "brand": "Jolta Electric",
    "model": "JE-100L Thunder",
    "category": "Electric Bike",
    "status": "researching",
    "price": 249900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 30,
    "batteryWh": 1800,
    "batteryLabel": "60V 30Ah Lithium",
    "batteryType": "60V 30Ah Lithium",
    "chemistry": "nmc",
    "motor": "1500W",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "60 km/h",
    "chargeTime": "3-4 hrs",
    "brakes": "F/R drum brakes",
    "security": "NFC card start",
    "image": "/assets/aistudio/jolta-je-100l-thunder_6f23a360.png",
    "imageKey": "jolta-je-100l-thunder",
    "warranty": "Warranty 24 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 30Ah Lithium",
      "Range: 70-90 km",
      "Top Speed: 60 km/h",
      "Brakes: F/R drum brakes",
      "Warranty 24 months"
    ],
    "extraFeatures": "Warranty 24 months",
    "source": "https://joltaelectric.com/model/jolta-thunder/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 1500W motor, 60V 30Ah Lithium battery, 70-90 km range and 60 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, 60V 30Ah Lithium battery, 70-90 km range and 60 km/h top speed. | Warranty 24 months"
  },
  {
    "id": "jolta-electric-je-70g-wolf",
    "slug": "jolta-electric-je-70g-wolf",
    "brand": "Jolta Electric",
    "model": "JE-70G Wolf",
    "category": "Electric Bike",
    "status": "researching",
    "price": 170900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah per spec table (battery type not published; page description says 60V 36Ah \u2014 discrepancy, spec table used)",
    "batteryType": "60V 26Ah per spec table (battery type not published; page description says 60V 36Ah \u2014 discrepancy, spec table used)",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "60 km/h",
    "chargeTime": "5-6 hrs",
    "brakes": "F/R drum brakes",
    "image": "/assets/aistudio/jolta-je-70g-wolf_63d39c99.png",
    "imageKey": "jolta-je-70g-wolf",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 26Ah per spec table (battery type not published; page description says 60V 36Ah \u2014 discrepancy, spec table used)",
      "Range: 60-70 km",
      "Top Speed: 60 km/h",
      "Brakes: F/R drum brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-wolf/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 1500W motor, 60V 26Ah per spec table (battery type not published; page description says 60V 36Ah \u2014 discrepancy, spec table used), 60-70 km range and 60 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, 60V 26Ah per spec table (battery type not published; page description says 60V 36Ah \u2014 discrepancy, spec table used), 60-70 km range and 60 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-je-100l-se-apex",
    "slug": "jolta-electric-je-100l-se-apex",
    "brand": "Jolta Electric",
    "model": "JE-100L SE Apex",
    "category": "Electric Bike",
    "status": "researching",
    "price": 274900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 50,
    "batteryWh": 3e3,
    "batteryLabel": "60V 50Ah Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 50Ah Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "1500W",
    "rangeMin": 110,
    "rangeMax": 120,
    "rangeText": "110-120 km",
    "topSpeed": "60 km/h",
    "chargeTime": "4-5 hrs",
    "brakes": "Alloy: F/R disc, Spoke: F/R drum",
    "image": "/assets/aistudio/jolta-je-100l-se-apex_a4b9e1e4.png",
    "imageKey": "jolta-je-100l-se-apex",
    "warranty": "Warranty 24 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 50Ah Lithium Iron Phosphate (LFP)",
      "Range: 110-120 km",
      "Top Speed: 60 km/h",
      "Brakes: Alloy: F/R disc, Spoke: F/R drum",
      "Warranty 24 months",
      "Two variants: PKR 274,900 (spoke wheels, drum brakes) / PKR 299,900 (alloy rims, disc brakes)"
    ],
    "extraFeatures": "Warranty 24 months; Two variants: PKR 274,900 (spoke wheels, drum brakes) / PKR 299,900 (alloy rims, disc brakes)",
    "source": "https://joltaelectric.com/model/jolta-apex/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 1500W motor, 60V 50Ah Lithium Iron Phosphate (LFP) battery, 110-120 km range and 60 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, 60V 50Ah Lithium Iron Phosphate (LFP) battery, 110-120 km range and 60 km/h top speed. | Variants/Pricing: PKR 274,900 / 299,900 | Warranty 24 months; Two variants: PKR 274,900 (spoke wheels, drum brakes) / PKR 299,900 (alloy rims, disc brakes)"
  },
  {
    "id": "jolta-electric-je-100g-fox",
    "slug": "jolta-electric-je-100g-fox",
    "brand": "Jolta Electric",
    "model": "JE-100G Fox",
    "category": "Electric Bike",
    "status": "researching",
    "price": 185900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah (battery type not published)",
    "batteryType": "60V 26Ah (battery type not published)",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "60 km/h",
    "chargeTime": "6-8 hrs",
    "brakes": "F/R drum brakes",
    "image": "/assets/aistudio/jolta-je-100g-fox_03e90f67.png",
    "imageKey": "jolta-je-100g-fox",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 26Ah (battery type not published)",
      "Range: 60-70 km",
      "Top Speed: 60 km/h",
      "Brakes: F/R drum brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-fox/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Bike with 1500W motor, 60V 26Ah (battery type not published), 60-70 km range and 60 km/h top speed.",
    "notes": "Electric Bike with 1500W motor, 60V 26Ah (battery type not published), 60-70 km range and 60 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-neo",
    "slug": "jolta-electric-neo",
    "brand": "Jolta Electric",
    "model": "Neo",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 179900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah Graphene",
    "batteryType": "60V 26Ah Graphene",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "50 km/h",
    "chargeTime": "6-8 hrs",
    "brakes": "F/R disc brakes",
    "image": "/assets/aistudio/jolta-neo_4e2b8d0c.png",
    "imageKey": "jolta-neo",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 26Ah Graphene",
      "Range: 60-70 km",
      "Top Speed: 50 km/h",
      "Brakes: F/R disc brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-neo/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 1000W motor, 60V 26Ah Graphene battery, 60-70 km range and 50 km/h top speed.",
    "notes": "Electric Scooty with 1000W motor, 60V 26Ah Graphene battery, 60-70 km range and 50 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-neo-pro",
    "slug": "jolta-electric-neo-pro",
    "brand": "Jolta Electric",
    "model": "Neo Pro",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 189900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 36,
    "batteryWh": 2160,
    "batteryLabel": "60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy)",
    "batteryType": "60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy)",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "50 km/h",
    "chargeTime": "6-8 hrs",
    "brakes": "F/R disc brakes",
    "image": "/assets/aistudio/jolta-neo-pro_0a03ca0e.png",
    "imageKey": "jolta-neo-pro",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy)",
      "Range: 80-90 km",
      "Top Speed: 50 km/h",
      "Brakes: F/R disc brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-neopro/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 1000W motor, 60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy) battery, 80-90 km range and 50 km/h top speed.",
    "notes": "Electric Scooty with 1000W motor, 60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy) battery, 80-90 km range and 50 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-storm-l3",
    "slug": "jolta-electric-storm-l3",
    "brand": "Jolta Electric",
    "model": "Storm L3",
    "category": "Electric Scooty",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 64,
    "ampHours": 30,
    "batteryWh": 1920,
    "batteryLabel": "64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4",
    "batteryType": "64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4",
    "chemistry": "lfp",
    "motor": "800W",
    "rangeMin": 100,
    "rangeMax": 110,
    "rangeText": "100-110 km",
    "topSpeed": "60 km/h",
    "chargeTime": "3-4 hrs",
    "image": "/assets/aistudio/jolta-storm-l3_67772d9f.png",
    "imageKey": "jolta-storm-l3",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4",
      "Range: 100-110 km",
      "Top Speed: 60 km/h",
      "Warranty not published in spec table"
    ],
    "extraFeatures": "Warranty not published in spec table; Price: Ask for price (confirmed \u2014 no price row, no offer",
    "source": "https://joltaelectric.com/storm-l3/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 800W motor, 64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4 battery, 100-110 km range and 60 km/h top speed.",
    "notes": "Electric Scooty with 800W motor, 64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4 battery, 100-110 km range and 60 km/h top speed. | Pricing: Ask for price | Warranty not published in spec table; Price: Ask for price (confirmed \u2014 no price row, no offer"
  },
  {
    "id": "jolta-electric-storm-pro",
    "slug": "jolta-electric-storm-pro",
    "brand": "Jolta Electric",
    "model": "Storm Pro",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 182900,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 36,
    "batteryWh": 2160,
    "batteryLabel": "60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy)",
    "batteryType": "60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy)",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "50 km/h",
    "chargeTime": "7-9 hrs",
    "brakes": "F/R disc brakes",
    "image": "/assets/aistudio/jolta-storm-pro_04d4a4e2.png",
    "imageKey": "jolta-storm-pro",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy)",
      "Range: 80-90 km",
      "Top Speed: 50 km/h",
      "Brakes: F/R disc brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-stormpro/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 800W motor, 60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy) battery, 80-90 km range and 50 km/h top speed.",
    "notes": "Electric Scooty with 800W motor, 60V 36Ah per spec table, Graphene (description says 60V 38Ah \u2014 discrepancy) battery, 80-90 km range and 50 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-zeno-pro",
    "slug": "jolta-electric-zeno-pro",
    "brand": "Jolta Electric",
    "model": "Zeno Pro",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 221900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy)",
    "batteryType": "72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy)",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "50 km/h",
    "chargeTime": "7-9 hrs",
    "brakes": "F/R disc brakes",
    "image": "/assets/aistudio/jolta-zeno-pro_eea726ce.png",
    "imageKey": "jolta-zeno-pro",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy)",
      "Range: 80-90 km",
      "Top Speed: 50 km/h",
      "Brakes: F/R disc brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-zenopro/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 1200W motor, 72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy) battery, 80-90 km range and 50 km/h top speed.",
    "notes": "Electric Scooty with 1200W motor, 72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy) battery, 80-90 km range and 50 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-zeno",
    "slug": "jolta-electric-zeno",
    "brand": "Jolta Electric",
    "model": "Zeno",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 205900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "72V 26Ah Graphene",
    "batteryType": "72V 26Ah Graphene",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "50 km/h",
    "chargeTime": "6-8 hrs",
    "brakes": "F/R disc brakes",
    "image": "/assets/aistudio/jolta-zeno_6092235a.png",
    "imageKey": "jolta-zeno",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 72V 26Ah Graphene",
      "Range: 60-70 km",
      "Top Speed: 50 km/h",
      "Brakes: F/R disc brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/model/jolta-zeno/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 1200W motor, 72V 26Ah Graphene battery, 60-70 km range and 50 km/h top speed.",
    "notes": "Electric Scooty with 1200W motor, 72V 26Ah Graphene battery, 60-70 km range and 50 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "jolta-electric-neo-l3",
    "slug": "jolta-electric-neo-l3",
    "brand": "Jolta Electric",
    "model": "Neo L3",
    "category": "Electric Scooty",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 64,
    "ampHours": 30,
    "batteryWh": 1920,
    "batteryLabel": "64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4",
    "batteryType": "64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4",
    "chemistry": "lfp",
    "motor": "1000W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "60 km/h",
    "chargeTime": "3-4 hrs",
    "image": "/assets/aistudio/jolta-neo-l3_163c9843.png",
    "imageKey": "jolta-neo-l3",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4",
      "Range: 90-100 km",
      "Top Speed: 60 km/h",
      "Warranty not published in spec table"
    ],
    "extraFeatures": "Warranty not published in spec table; Price: Ask for price (confirmed \u2014 no price row, no offer",
    "source": "https://joltaelectric.com/neo-l3/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 1000W motor, 64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4 battery, 90-100 km range and 60 km/h top speed.",
    "notes": "Electric Scooty with 1000W motor, 64V 30Ah Lithium Iron Phosphate (LFP), swappable LiFePO4 battery, 90-100 km range and 60 km/h top speed. | Pricing: Ask for price | Warranty not published in spec table; Price: Ask for price (confirmed \u2014 no price row, no offer"
  },
  {
    "id": "jolta-electric-mecha",
    "slug": "jolta-electric-mecha",
    "brand": "Jolta Electric",
    "model": "Mecha",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 271900,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy)",
    "batteryType": "72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy)",
    "chemistry": "graphene",
    "motor": "2000W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "70 km/h",
    "chargeTime": "7-9 hrs",
    "brakes": "F/R disc brakes",
    "colors": [
      "Midnight Black",
      "Graphite Grey",
      "Ice White",
      "Yellow"
    ],
    "image": "/assets/aistudio/jolta-mecha_8bd5a4da.png",
    "imageKey": "jolta-mecha",
    "warranty": "Warranty 20 months",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy)",
      "Range: 80-90 km",
      "Top Speed: 70 km/h",
      "Brakes: F/R disc brakes",
      "Warranty 20 months"
    ],
    "extraFeatures": "Warranty 20 months",
    "source": "https://joltaelectric.com/mecha/",
    "sourceName": "Jolta Electric Official",
    "note": "Electric Scooty with 2000W motor, 72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy) battery, 80-90 km range and 70 km/h top speed.",
    "notes": "Electric Scooty with 2000W motor, 72V 36Ah per spec table, Graphene (description says 72V 38Ah \u2014 discrepancy) battery, 80-90 km range and 70 km/h top speed. | Warranty 20 months"
  },
  {
    "id": "metro-ev-metro-metrix",
    "slug": "metro-ev-metro-metrix",
    "brand": "Metro EV",
    "model": "Metro Metrix",
    "category": "Electric Bike",
    "status": "researching",
    "price": 25e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2736,
    "batteryLabel": "72V 38Ah NCF / 76.8V 45Ah LFP",
    "batteryType": "72V 38Ah NCF / 76.8V 45Ah LFP",
    "chemistry": "lfp",
    "motor": "2000-3800W",
    "rangeMin": 115,
    "rangeMax": 115,
    "rangeText": "NCF up to 115 km / LFP up to 150 km",
    "topSpeed": "65 km/h",
    "chargeTime": "6-7 hrs (NCF) / 4-5 hrs (LFP)",
    "loadingCapacity": "160 kg",
    "brakes": "Disc/Disc",
    "colors": [
      "Black",
      "Silver",
      "Orange"
    ],
    "image": "/assets/aistudio/metro-metrix_02a0bc18.png",
    "imageKey": "metro-metrix",
    "warranty": "Warranty NCF battery 24 months, motor 24 months, 1000 charging cycles",
    "keyFeatures": [
      "Motor: 2000-3800W",
      "Battery: 72V 38Ah NCF / 76.8V 45Ah LFP",
      "Range: NCF up to 115 km / LFP up to 150 km",
      "Top Speed: 65 km/h",
      "Brakes: Disc/Disc",
      "Warranty NCF battery 24 months, motor 24 months, 1000 charging cycles",
      "Prices: PKR 250,000 (NCF) / 335,000 (LFP)",
      "12-inch tubeless tyres"
    ],
    "extraFeatures": "Warranty NCF battery 24 months, motor 24 months, 1000 charging cycles; Prices: PKR 250,000 (NCF) / 335,000 (LFP); 12-inch tubeless tyres",
    "source": "https://metroev.pk/metro-metrix/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 2000-3800W motor, 72V 38Ah NCF / 76.8V 45Ah LFP battery, NCF up to 115 km / LFP up to 150 km range and 65 km/h top speed.",
    "notes": "Electric Bike with 2000-3800W motor, 72V 38Ah NCF / 76.8V 45Ah LFP battery, NCF up to 115 km / LFP up to 150 km range and 65 km/h top speed. | Variants/Pricing: PKR 250,000 / 335,000 | Warranty NCF battery 24 months, motor 24 months, 1000 charging cycles; Prices: PKR 250,000 (NCF) / 335,000 (LFP); 12-inch tubeless tyres"
  },
  {
    "id": "metro-ev-metro-t9-pro",
    "slug": "metro-ev-metro-t9-pro",
    "brand": "Metro EV",
    "model": "Metro T9 Pro",
    "category": "Electric Bike",
    "status": "researching",
    "price": 245e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2736,
    "batteryLabel": "72V 38Ah Graphene",
    "batteryType": "72V 38Ah Graphene",
    "chemistry": "graphene",
    "motor": "1200W TTFAR",
    "rangeMin": 140,
    "rangeMax": 140,
    "rangeText": "up to 140 km",
    "topSpeed": "up to 50 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "160 kg",
    "brakes": "Disc / Disc",
    "colors": [
      "Silver",
      "Red"
    ],
    "image": "/assets/aistudio/metro-t9-pro_4b308eb2.png",
    "imageKey": "metro-t9-pro",
    "keyFeatures": [
      "Motor: 1200W TTFAR",
      "Battery: 72V 38Ah Graphene",
      "Range: up to 140 km",
      "Top Speed: up to 50 km/h",
      "Brakes: Disc / Disc",
      "Warranty not published",
      "12-inch tubeless tyres"
    ],
    "extraFeatures": "Warranty not published; 12-inch tubeless tyres",
    "source": "https://metroev.pk/metro-t9-pro/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 1200W TTFAR motor, 72V 38Ah Graphene battery, up to 140 km range and up to 50 km/h top speed.",
    "notes": "Electric Bike with 1200W TTFAR motor, 72V 38Ah Graphene battery, up to 140 km range and up to 50 km/h top speed. | Warranty not published; 12-inch tubeless tyres"
  },
  {
    "id": "metro-ev-metro-thrill-pro",
    "slug": "metro-ev-metro-thrill-pro",
    "brand": "Metro EV",
    "model": "Metro Thrill Pro",
    "category": "Electric Bike",
    "status": "researching",
    "price": 189e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah LFP",
    "batteryType": "76.8V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "1200-2000W (LFP)",
    "rangeMin": 120,
    "rangeMax": 120,
    "rangeText": "LFP up to 120 km / NCF up to 110 km",
    "topSpeed": "up to 50 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "160 kg",
    "brakes": "Disc/Disc",
    "colors": [
      "Black",
      "Grey"
    ],
    "image": "/assets/aistudio/metro-thrill-pro_f9f38c20.png",
    "imageKey": "metro-thrill-pro",
    "warranty": "Warranty motor 24 months",
    "keyFeatures": [
      "Motor: 1200-2000W (LFP)",
      "Battery: 76.8V 30Ah LFP",
      "Range: LFP up to 120 km / NCF up to 110 km",
      "Top Speed: up to 50 km/h",
      "Brakes: Disc/Disc",
      "Warranty motor 24 months",
      "battery warranty not published"
    ],
    "extraFeatures": "Warranty motor 24 months; battery warranty not published",
    "source": "https://metroev.pk/metro-thrill-pro/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 1200-2000W (LFP) motor, 76.8V 30Ah LFP battery, LFP up to 120 km / NCF up to 110 km range and up to 50 km/h top speed.",
    "notes": "Electric Bike with 1200-2000W (LFP) motor, 76.8V 30Ah LFP battery, LFP up to 120 km / NCF up to 110 km range and up to 50 km/h top speed. | Variants/Pricing: PKR 189,000 / 255,000 | Warranty motor 24 months; battery warranty not published"
  },
  {
    "id": "metro-ev-metro-m6-empower",
    "slug": "metro-ev-metro-m6-empower",
    "brand": "Metro EV",
    "model": "Metro M6 Empower",
    "category": "Electric Bike",
    "status": "researching",
    "price": 229e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2736,
    "batteryLabel": "72V 38Ah NCF / 73.6V 30Ah LFP",
    "batteryType": "72V 38Ah NCF / 73.6V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "1490-2500W",
    "rangeMin": 125,
    "rangeMax": 125,
    "rangeText": "up to 125 km",
    "topSpeed": "50-55 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "160 kg",
    "brakes": "Disc/Disc",
    "colors": [
      "Black",
      "Silver"
    ],
    "image": "/assets/aistudio/metro-m6-empower_2acb4a79.png",
    "imageKey": "metro-m6-empower",
    "warranty": "Warranty LFP battery 36 months",
    "keyFeatures": [
      "Motor: 1490-2500W",
      "Battery: 72V 38Ah NCF / 73.6V 30Ah LFP",
      "Range: up to 125 km",
      "Top Speed: 50-55 km/h",
      "Brakes: Disc/Disc",
      "Warranty LFP battery 36 months",
      "motor warranty not published"
    ],
    "extraFeatures": "Warranty LFP battery 36 months; motor warranty not published",
    "source": "https://metroev.pk/metro-m6-empower/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 1490-2500W motor, 72V 38Ah NCF / 73.6V 30Ah LFP battery, up to 125 km range and 50-55 km/h top speed.",
    "notes": "Electric Bike with 1490-2500W motor, 72V 38Ah NCF / 73.6V 30Ah LFP battery, up to 125 km range and 50-55 km/h top speed. | Variants/Pricing: PKR 229,000 / 274,000 | Warranty LFP battery 36 months; motor warranty not published"
  },
  {
    "id": "metro-ev-metro-dabang",
    "slug": "metro-ev-metro-dabang",
    "brand": "Metro EV",
    "model": "Metro Dabang",
    "category": "Electric Bike",
    "status": "researching",
    "price": 19e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 27,
    "batteryWh": 1944,
    "batteryLabel": "72V 27Ah NCF",
    "batteryType": "72V 27Ah NCF",
    "chemistry": "lfp",
    "motor": "1200-2200W",
    "rangeMin": 105,
    "rangeMax": 105,
    "rangeText": "NCF up to 105 km / LFP up to 120 km",
    "topSpeed": "55 km/h",
    "chargeTime": "6-7 hrs (NCF)",
    "loadingCapacity": "160 kg",
    "brakes": "Disc/Drum",
    "colors": [
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/metro-dabang_d22510e8.png",
    "imageKey": "metro-dabang",
    "warranty": "Warranty battery 18 months, motor 18 months (NCF)",
    "keyFeatures": [
      "Motor: 1200-2200W",
      "Battery: 72V 27Ah NCF",
      "Range: NCF up to 105 km / LFP up to 120 km",
      "Top Speed: 55 km/h",
      "Brakes: Disc/Drum",
      "Warranty battery 18 months, motor 18 months (NCF)",
      "Prices: PKR 190,000 (NCF) / 255,000 (LFP)"
    ],
    "extraFeatures": "Warranty battery 18 months, motor 18 months (NCF); Prices: PKR 190,000 (NCF) / 255,000 (LFP)",
    "source": "https://metroev.pk/metro-dabang/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 1200-2200W motor, 72V 27Ah NCF battery, NCF up to 105 km / LFP up to 120 km range and 55 km/h top speed.",
    "notes": "Electric Bike with 1200-2200W motor, 72V 27Ah NCF battery, NCF up to 105 km / LFP up to 120 km range and 55 km/h top speed. | Variants/Pricing: PKR 190,000 / 255,000 | Warranty battery 18 months, motor 18 months (NCF); Prices: PKR 190,000 (NCF) / 255,000 (LFP)"
  },
  {
    "id": "metro-ev-metro-e8s-mountain-climber",
    "slug": "metro-ev-metro-e8s-mountain-climber",
    "brand": "Metro EV",
    "model": "Metro E8S Mountain Climber",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 284e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2736,
    "batteryLabel": "72V 38Ah Nano Carbon Fiber",
    "batteryType": "72V 38Ah Nano Carbon Fiber",
    "chemistry": "graphene",
    "motor": "2000-3500W",
    "rangeMin": 125,
    "rangeMax": 125,
    "rangeText": "up to 125 km",
    "topSpeed": "up to 60 km/h",
    "chargeTime": "6-7 hrs",
    "loadingCapacity": "170 kg",
    "brakes": "Disc/Disc",
    "colors": [
      "Red",
      "Grey"
    ],
    "image": "/assets/aistudio/metro-e8s_dcc44fef.png",
    "imageKey": "metro-e8s",
    "warranty": "Warranty 24 months (battery & motor)",
    "keyFeatures": [
      "Motor: 2000-3500W",
      "Battery: 72V 38Ah Nano Carbon Fiber",
      "Range: up to 125 km",
      "Top Speed: up to 60 km/h",
      "Brakes: Disc/Disc",
      "Warranty 24 months (battery & motor)",
      "12-inch tubeless tyres"
    ],
    "extraFeatures": "Warranty 24 months (battery & motor); 12-inch tubeless tyres",
    "source": "https://metroev.pk/metro-e8s-mountain-climber/",
    "sourceName": "Metro EV Official",
    "note": "Electric Scooter with 2000-3500W motor, 72V 38Ah Nano Carbon Fiber battery, up to 125 km range and up to 60 km/h top speed.",
    "notes": "Electric Scooter with 2000-3500W motor, 72V 38Ah Nano Carbon Fiber battery, up to 125 km range and up to 60 km/h top speed. | Warranty 24 months (battery & motor); 12-inch tubeless tyres"
  },
  {
    "id": "metro-ev-metro-t9-sport",
    "slug": "metro-ev-metro-t9-sport",
    "brand": "Metro EV",
    "model": "Metro T9 Sport",
    "category": "Electric Bike",
    "status": "researching",
    "price": 184e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah LFP",
    "batteryType": "76.8V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "1000-1600W",
    "rangeMin": 140,
    "rangeMax": 140,
    "rangeText": "LFP up to 140 km / NCF up to 110 km",
    "topSpeed": "up to 50 km/h",
    "chargeTime": "4-5 hrs (LFP)",
    "loadingCapacity": "160 kg",
    "brakes": "Disc / Drum",
    "colors": [
      "Black",
      "Silver",
      "Red"
    ],
    "image": "/assets/aistudio/metro-t9-sport_884f5a1d.png",
    "imageKey": "metro-t9-sport",
    "warranty": "Warranty LFP battery 36 months",
    "keyFeatures": [
      "Motor: 1000-1600W",
      "Battery: 76.8V 30Ah LFP",
      "Range: LFP up to 140 km / NCF up to 110 km",
      "Top Speed: up to 50 km/h",
      "Brakes: Disc / Drum",
      "Warranty LFP battery 36 months",
      "motor warranty not published"
    ],
    "extraFeatures": "Warranty LFP battery 36 months; motor warranty not published",
    "source": "https://metroev.pk/metro-t9-sport/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 1000-1600W motor, 76.8V 30Ah LFP battery, LFP up to 140 km / NCF up to 110 km range and up to 50 km/h top speed.",
    "notes": "Electric Bike with 1000-1600W motor, 76.8V 30Ah LFP battery, LFP up to 140 km / NCF up to 110 km range and up to 50 km/h top speed. | Variants/Pricing: PKR 184,000 / 235,000 | Warranty LFP battery 36 months; motor warranty not published"
  },
  {
    "id": "metro-ev-metro-x8-foldable-electric-scooter",
    "slug": "metro-ev-metro-x8-foldable-electric-scooter",
    "brand": "Metro EV",
    "model": "Metro X8 Foldable Electric Scooter",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 85e3,
    "currency": "PKR",
    "voltage": 36,
    "ampHours": 10,
    "batteryWh": 360,
    "batteryLabel": "detachable lithium 36V 10Ah",
    "batteryType": "detachable lithium 36V 10Ah",
    "chemistry": "nmc",
    "motor": "350W",
    "rangeMin": 40,
    "rangeMax": 40,
    "rangeText": "up to 40 km",
    "topSpeed": "up to 25 km/h",
    "chargeTime": "2-4 hrs",
    "loadingCapacity": "100-125 kg",
    "brakes": "Front/rear disc",
    "image": "/assets/aistudio/metro-x8_623caad7.png",
    "imageKey": "metro-x8",
    "warranty": "Motor & battery warranty 12 months",
    "keyFeatures": [
      "Motor: 350W",
      "Battery: detachable lithium 36V 10Ah",
      "Range: up to 40 km",
      "Top Speed: up to 25 km/h",
      "Brakes: Front/rear disc",
      "Motor & battery warranty 12 months",
      "Charging cycles up to 1100"
    ],
    "extraFeatures": "Motor & battery warranty 12 months; Charging cycles up to 1100",
    "source": "https://metroev.pk/metro-x8-foldable-electric-scooter/",
    "sourceName": "Metro EV Official",
    "note": "Electric Scooter with 350W motor, detachable lithium 36V 10Ah battery, up to 40 km range and up to 25 km/h top speed.",
    "notes": "Electric Scooter with 350W motor, detachable lithium 36V 10Ah battery, up to 40 km range and up to 25 km/h top speed. | Motor & battery warranty 12 months; Charging cycles up to 1100"
  },
  {
    "id": "metro-ev-metro-premium-plus",
    "slug": "metro-ev-metro-premium-plus",
    "brand": "Metro EV",
    "model": "Metro Premium Plus",
    "category": "Electric Three-Wheeler",
    "status": "researching",
    "price": 335e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah LFP",
    "batteryType": "76.8V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "800W",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "up to 100 km",
    "topSpeed": "up to 35 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "160 kg",
    "brakes": "Disc / Drum",
    "colors": [
      "Silver",
      "Beige"
    ],
    "image": "/assets/aistudio/metro-premium-plus_3dc43298.png",
    "imageKey": "metro-premium-plus",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 76.8V 30Ah LFP",
      "Range: up to 100 km",
      "Top Speed: up to 35 km/h",
      "Brakes: Disc / Drum",
      "Warranty not published"
    ],
    "extraFeatures": "Warranty not published",
    "source": "https://metroev.pk/metro-premium-plus/",
    "sourceName": "Metro EV Official",
    "note": "Electric Three-Wheeler with 800W motor, 76.8V 30Ah LFP battery, up to 100 km range and up to 35 km/h top speed.",
    "notes": "Electric Three-Wheeler with 800W motor, 76.8V 30Ah LFP battery, up to 100 km range and up to 35 km/h top speed. | Warranty not published"
  },
  {
    "id": "metro-ev-metro-wonder-bike",
    "slug": "metro-ev-metro-wonder-bike",
    "brand": "Metro EV",
    "model": "Metro Wonder Bike",
    "category": "Electric Bike",
    "status": "researching",
    "price": 95e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 13.6,
    "batteryWh": 653,
    "batteryLabel": "48V 13.6Ah NCF",
    "batteryType": "48V 13.6Ah NCF",
    "chemistry": "graphene",
    "motor": "350W",
    "rangeMin": 55,
    "rangeMax": 55,
    "rangeText": "up to 55 km",
    "topSpeed": "up to 30 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "80 kg",
    "brakes": "Drum / Drum",
    "colors": [
      "Black",
      "White"
    ],
    "image": "/assets/aistudio/metro-wonder-bike_b1eaa5eb.png",
    "imageKey": "metro-wonder-bike",
    "keyFeatures": [
      "Motor: 350W",
      "Battery: 48V 13.6Ah NCF",
      "Range: up to 55 km",
      "Top Speed: up to 30 km/h",
      "Brakes: Drum / Drum",
      "Warranty not published"
    ],
    "extraFeatures": "Warranty not published",
    "source": "https://metroev.pk/metro-wonder-bike/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 350W motor, 48V 13.6Ah NCF battery, up to 55 km range and up to 30 km/h top speed.",
    "notes": "Electric Bike with 350W motor, 48V 13.6Ah NCF battery, up to 55 km range and up to 30 km/h top speed. | Warranty not published"
  },
  {
    "id": "metro-ev-metro-miku-super",
    "slug": "metro-ev-metro-miku-super",
    "brand": "Metro EV",
    "model": "Metro Miku Super",
    "category": "Electric Bike",
    "status": "researching",
    "price": 55e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 20,
    "batteryWh": 1440,
    "batteryLabel": "2x 72V 20Ah Lithium-ion (NCM) = 2880W total",
    "batteryType": "2x 72V 20Ah Lithium-ion (NCM) = 2880W total",
    "chemistry": "nmc",
    "motor": "1490W @ Shift 1 / 3000W @ Shift 2 / 5000W @ Shift 3",
    "rangeMin": 120,
    "rangeMax": 120,
    "rangeText": "120 km @ 50 km/h (Shift 1) / 95 km @ 70 km/h (Shift 2) / 85 km @ 85 km/h (Shift 3)",
    "topSpeed": "up to 85 km/h",
    "chargeTime": "4-5 hrs",
    "loadingCapacity": "160 kg",
    "brakes": "Front & Rear Disc with CBS",
    "colors": [
      "Red",
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/metro-miku-super_574b583f.png",
    "imageKey": "metro-miku-super",
    "warranty": "Warranty motor & batteries 24 months",
    "keyFeatures": [
      "Motor: 1490W @ Shift 1 / 3000W @ Shift 2 / 5000W @ Shift 3",
      "Battery: 2x 72V 20Ah Lithium-ion (NCM) = 2880W total",
      "Range: 120 km @ 50 km/h (Shift 1) / 95 km @ 70 km/h (Shift 2) / 85 km @ 85 km/h (Shift 3)",
      "Top Speed: up to 85 km/h",
      "Brakes: Front & Rear Disc with CBS",
      "Warranty motor & batteries 24 months"
    ],
    "extraFeatures": "Warranty motor & batteries 24 months",
    "source": "https://metroev.pk/metro-miku-super/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 1490W @ Shift 1 / 3000W @ Shift 2 / 5000W @ Shift 3 motor, 2x 72V 20Ah Lithium-ion (NCM) = 2880W total battery, 120 km @ 50 km/h (Shift 1) / 95 km @ 70 km/h (Shift 2) / 85 km @ 85 km/h (Shift 3) range and up to 85 km/h top speed.",
    "notes": "Electric Bike with 1490W @ Shift 1 / 3000W @ Shift 2 / 5000W @ Shift 3 motor, 2x 72V 20Ah Lithium-ion (NCM) = 2880W total battery, 120 km @ 50 km/h (Shift 1) / 95 km @ 70 km/h (Shift 2) / 85 km @ 85 km/h (Shift 3) range and up to 85 km/h top speed. | Warranty motor & batteries 24 months"
  },
  {
    "id": "metro-ev-metro-super-bike",
    "slug": "metro-ev-metro-super-bike",
    "brand": "Metro EV",
    "model": "Metro Super Bike",
    "category": "Electric Bike",
    "status": "researching",
    "price": 144e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 27,
    "batteryWh": 1296,
    "batteryLabel": "48V 27Ah NCF",
    "batteryType": "48V 27Ah NCF",
    "chemistry": "graphene",
    "motor": "500-800W",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "up to 80 km (one older blog says 85 km \u2014 guide taken as authoritative)",
    "topSpeed": "35-40 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "125 kg",
    "brakes": "Disc / Drum",
    "colors": [
      "Black",
      "Grey"
    ],
    "image": "/assets/aistudio/metro-super-bike_2b76fb45.png",
    "imageKey": "metro-super-bike",
    "keyFeatures": [
      "Motor: 500-800W",
      "Battery: 48V 27Ah NCF",
      "Range: up to 80 km (one older blog says 85 km \u2014 guide taken as authoritative)",
      "Top Speed: 35-40 km/h",
      "Brakes: Disc / Drum",
      "Warranty not published"
    ],
    "extraFeatures": "Warranty not published",
    "source": "https://metroev.pk/products/metro-super-bike/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 500-800W motor, 48V 27Ah NCF battery, up to 80 km (one older blog says 85 km \u2014 guide taken as authoritative) range and 35-40 km/h top speed.",
    "notes": "Electric Bike with 500-800W motor, 48V 27Ah NCF battery, up to 80 km (one older blog says 85 km \u2014 guide taken as authoritative) range and 35-40 km/h top speed. | Warranty not published"
  },
  {
    "id": "metro-ev-metro-step-thru-electric-bike",
    "slug": "metro-ev-metro-step-thru-electric-bike",
    "brand": "Metro EV",
    "model": "Metro Step-Thru Electric Bike",
    "category": "Electric Bike",
    "status": "researching",
    "price": 169e3,
    "currency": "PKR",
    "voltage": 36,
    "ampHours": 10.4,
    "batteryWh": 374,
    "batteryLabel": "36V 10.4Ah Li-ion",
    "batteryType": "36V 10.4Ah Li-ion",
    "chemistry": "nmc",
    "motor": "350W",
    "rangeMin": 60,
    "rangeMax": 60,
    "rangeText": "up to 60 km",
    "topSpeed": "32 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc / Disc",
    "image": "/assets/aistudio/metro-step-thru_46476afa.png",
    "imageKey": "metro-step-thru",
    "keyFeatures": [
      "Motor: 350W",
      "Battery: 36V 10.4Ah Li-ion",
      "Range: up to 60 km",
      "Top Speed: 32 km/h",
      "Brakes: Disc / Disc",
      "Warranty not published"
    ],
    "extraFeatures": "Warranty not published",
    "source": "https://metroev.pk/metro-step-thru-electric-bike/",
    "sourceName": "Metro EV Official",
    "note": "Electric Bike with 350W motor, 36V 10.4Ah Li-ion battery, up to 60 km range and 32 km/h top speed.",
    "notes": "Electric Bike with 350W motor, 36V 10.4Ah Li-ion battery, up to 60 km range and 32 km/h top speed. | Warranty not published"
  },
  {
    "id": "metro-ev-metro-premium",
    "slug": "metro-ev-metro-premium",
    "brand": "Metro EV",
    "model": "Metro Premium",
    "category": "Electric Three-Wheeler",
    "status": "researching",
    "price": 295e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah LFP",
    "batteryType": "76.8V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "800W",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "up to 100 km",
    "topSpeed": "up to 35 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "160 kg",
    "brakes": "Disc / Drum",
    "colors": [
      "Silver",
      "Beige"
    ],
    "image": "/assets/aistudio/metro-premium_9999f3a7.png",
    "imageKey": "metro-premium",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 76.8V 30Ah LFP",
      "Range: up to 100 km",
      "Top Speed: up to 35 km/h",
      "Brakes: Disc / Drum",
      "Warranty not published"
    ],
    "extraFeatures": "Warranty not published",
    "source": "https://metroev.pk/metro-premium/",
    "sourceName": "Metro EV Official",
    "note": "Electric Three-Wheeler with 800W motor, 76.8V 30Ah LFP battery, up to 100 km range and up to 35 km/h top speed.",
    "notes": "Electric Three-Wheeler with 800W motor, 76.8V 30Ah LFP battery, up to 100 km range and up to 35 km/h top speed. | Warranty not published"
  },
  {
    "id": "ms-jaguar-e-125",
    "slug": "ms-jaguar-e-125",
    "brand": "MS Jaguar",
    "model": "E-125",
    "category": "Electric Bike",
    "status": "researching",
    "price": 37e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 50,
    "batteryWh": 3600,
    "batteryLabel": "LFP, locally assembled",
    "batteryType": "LFP, locally assembled",
    "chemistry": "lfp",
    "motor": "2000W BLDC (most powerful in lineup)",
    "rangeMin": 150,
    "rangeMax": 170,
    "rangeText": "150-170 km (longest in lineup)",
    "topSpeed": "70 km/h",
    "chargeTime": "2.5 hrs standard, 2 hrs fast charging with optional fast charger",
    "security": "NFC Card Access; Anti-Theft Alarm",
    "colors": [
      "Red",
      "Black"
    ],
    "image": "/assets/aistudio/msjaguar-e-125_7c911649.png",
    "imageKey": "msjaguar-e-125",
    "warranty": "Warranty 5-year battery, 1-year motor",
    "keyFeatures": [
      "Motor: 2000W BLDC (most powerful in lineup)",
      "Battery: LFP, locally assembled",
      "Range: 150-170 km (longest in lineup)",
      "Top Speed: 70 km/h",
      "Warranty 5-year battery, 1-year motor",
      "3,500 charge cycles, 10-year lifespan",
      "Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights",
      "~Rs 1,500/month running cost"
    ],
    "extraFeatures": "Warranty 5-year battery, 1-year motor; 3,500 charge cycles, 10-year lifespan; Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights; ~Rs 1,500/month running cost",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-e-125",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Bike with 2000W BLDC (most powerful in lineup) motor, LFP, locally assembled battery, 150-170 km (longest in lineup) range and 70 km/h top speed.",
    "notes": "Electric Bike with 2000W BLDC (most powerful in lineup) motor, LFP, locally assembled battery, 150-170 km (longest in lineup) range and 70 km/h top speed. | Warranty 5-year battery, 1-year motor; 3,500 charge cycles, 10-year lifespan; Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights; ~Rs 1,500/month running cost"
  },
  {
    "id": "ms-jaguar-e-70-supreme",
    "slug": "ms-jaguar-e-70-supreme",
    "brand": "MS Jaguar",
    "model": "E-70 Supreme",
    "category": "Electric Bike",
    "status": "researching",
    "price": 275e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "LFP, locally assembled",
    "batteryType": "LFP, locally assembled",
    "chemistry": "lfp",
    "motor": "1500W BLDC",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "70 km/h",
    "chargeTime": "~2.5 hrs standard, 1-1.5 hrs fast charging with optional fast charger",
    "security": "NFC Card Access; Anti-Theft Alarm",
    "colors": [
      "Red",
      "Black",
      "Blue"
    ],
    "image": "/assets/aistudio/msjaguar-e-70-supreme_835e54e6.png",
    "imageKey": "msjaguar-e-70-supreme",
    "warranty": "Warranty 5-year battery, 1-year motor",
    "keyFeatures": [
      "Motor: 1500W BLDC",
      "Battery: LFP, locally assembled",
      "Range: 90-100 km",
      "Top Speed: 70 km/h",
      "Warranty 5-year battery, 1-year motor",
      "3,500 charge cycles, 10-year lifespan",
      "Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights",
      "~Rs 1,000/month running cost"
    ],
    "extraFeatures": "Warranty 5-year battery, 1-year motor; 3,500 charge cycles, 10-year lifespan; Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights; ~Rs 1,000/month running cost",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-e-70-supreme",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Bike with 1500W BLDC motor, LFP, locally assembled battery, 90-100 km range and 70 km/h top speed.",
    "notes": "Electric Bike with 1500W BLDC motor, LFP, locally assembled battery, 90-100 km range and 70 km/h top speed. | Warranty 5-year battery, 1-year motor; 3,500 charge cycles, 10-year lifespan; Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights; ~Rs 1,000/month running cost"
  },
  {
    "id": "ms-jaguar-e-70",
    "slug": "ms-jaguar-e-70",
    "brand": "MS Jaguar",
    "model": "E-70",
    "category": "Electric Bike",
    "status": "researching",
    "price": 265e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "LFP (Lithium Iron Phosphate), locally assembled",
    "batteryType": "LFP (Lithium Iron Phosphate), locally assembled",
    "chemistry": "lfp",
    "motor": "1500W BLDC",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "70 km/h",
    "chargeTime": "~2.5 hrs standard (Q&A says 2 hrs), 1-1.5 hrs fast charging with optional fast charger",
    "security": "NFC Card Access; Anti-Theft Alarm",
    "colors": [
      "Red",
      "Black"
    ],
    "image": "/assets/aistudio/msjaguar-e-70_0a4cae2a.png",
    "imageKey": "msjaguar-e-70",
    "warranty": "Warranty 5-year battery, 1-year motor",
    "keyFeatures": [
      "Motor: 1500W BLDC",
      "Battery: LFP (Lithium Iron Phosphate), locally assembled",
      "Range: 90-100 km",
      "Top Speed: 70 km/h",
      "Warranty 5-year battery, 1-year motor",
      "3,500 charge cycles, 10-year lifespan",
      "Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights",
      "~Rs 1,000/month running cost"
    ],
    "extraFeatures": "Warranty 5-year battery, 1-year motor; 3,500 charge cycles, 10-year lifespan; Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights; ~Rs 1,000/month running cost",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-e-70",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Bike with 1500W BLDC motor, LFP (Lithium Iron Phosphate), locally assembled battery, 90-100 km range and 70 km/h top speed.",
    "notes": "Electric Bike with 1500W BLDC motor, LFP (Lithium Iron Phosphate), locally assembled battery, 90-100 km range and 70 km/h top speed. | Warranty 5-year battery, 1-year motor; 3,500 charge cycles, 10-year lifespan; Digital Meter, Automatic Error Detection, Smart Brake Cut-off, NFC Card Access, Reverse Mode, Anti-Theft Alarm, Fuse & Circuit Breaker Protection, LED Headlights; ~Rs 1,000/month running cost"
  },
  {
    "id": "ms-jaguar-miso",
    "slug": "ms-jaguar-miso",
    "brand": "MS Jaguar",
    "model": "Miso",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 158e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 28,
    "batteryWh": 1680,
    "batteryLabel": "Graphene 60V/28Ah",
    "batteryType": "Graphene 60V/28Ah",
    "chemistry": "graphene",
    "motor": "800-1000W multi-mode",
    "rangeMin": 70,
    "rangeMax": 70,
    "rangeText": "70 km",
    "topSpeed": "45 km/h",
    "chargeTime": "5-6 hrs (standard household socket)",
    "brakes": "Not stated on product page",
    "colors": [
      "Blush Pink",
      "Cream White",
      "Deep Black"
    ],
    "image": "/assets/aistudio/msjaguar-miso_c279fc79.png",
    "imageKey": "msjaguar-miso",
    "warranty": "Warranty 18-month battery, 24-month motor",
    "keyFeatures": [
      "Motor: 800-1000W multi-mode",
      "Battery: Graphene 60V/28Ah",
      "Range: 70 km",
      "Top Speed: 45 km/h",
      "Brakes: Not stated on product page",
      "Warranty 18-month battery, 24-month motor"
    ],
    "extraFeatures": "Warranty 18-month battery, 24-month motor",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-miso",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Scooty with 800-1000W multi-mode motor, Graphene 60V/28Ah battery, 70 km range and 45 km/h top speed.",
    "notes": "Electric Scooty with 800-1000W multi-mode motor, Graphene 60V/28Ah battery, 70 km range and 45 km/h top speed. | Warranty 18-month battery, 24-month motor"
  },
  {
    "id": "ms-jaguar-m1",
    "slug": "ms-jaguar-m1",
    "brand": "MS Jaguar",
    "model": "M1",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 204e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "Graphene 72V/32Ah",
    "batteryType": "Graphene 72V/32Ah",
    "chemistry": "lfp",
    "motor": "1200-1500W multi-mode",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "60 km/h",
    "chargeTime": "Graphene ~7 hrs / LFP 2.5-3 hrs",
    "brakes": "Dual disc",
    "security": "NFC Card Access; Anti-Theft System",
    "colors": [
      "Crimson Black",
      "Pearl White",
      "Matte Black"
    ],
    "image": "/assets/aistudio/msjaguar-m1_69f37c53.png",
    "imageKey": "msjaguar-m1",
    "warranty": "Battery: 90 km, ~7 hr charge, 18-month warranty",
    "keyFeatures": [
      "Motor: 1200-1500W multi-mode",
      "Battery: Graphene 72V/32Ah",
      "Range: 90-100 km",
      "Top Speed: 60 km/h",
      "Brakes: Dual disc",
      "Battery: 90 km, ~7 hr charge, 18-month warranty",
      "Alternative battery: or LFP 64V/30Ah \u2014 100 km, 2.5-3 hr fast charge, 3-year warranty",
      "24-month motor warranty",
      "Base price Graphene Rs 204,000",
      "LFP variant Rs 250,000"
    ],
    "extraFeatures": "Battery: 90 km, ~7 hr charge, 18-month warranty; Alternative battery: or LFP 64V/30Ah \u2014 100 km, 2.5-3 hr fast charge, 3-year warranty; 24-month motor warranty; Base price Graphene Rs 204,000; LFP variant Rs 250,000",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-m1",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Scooty with 1200-1500W multi-mode motor, Graphene 72V/32Ah battery, 90-100 km range and 60 km/h top speed.",
    "notes": "Electric Scooty with 1200-1500W multi-mode motor, Graphene 72V/32Ah battery, 90-100 km range and 60 km/h top speed. | Battery: 90 km, ~7 hr charge, 18-month warranty; Alternative battery: or LFP 64V/30Ah \u2014 100 km, 2.5-3 hr fast charge, 3-year warranty; 24-month motor warranty; Base price Graphene Rs 204,000; LFP variant Rs 250,000"
  },
  {
    "id": "ms-jaguar-bolt",
    "slug": "ms-jaguar-bolt",
    "brand": "MS Jaguar",
    "model": "Bolt",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 174e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "Graphene 60V/32Ah",
    "batteryType": "Graphene 60V/32Ah",
    "chemistry": "lfp",
    "motor": "1000-1200W multi-mode",
    "rangeMin": 80,
    "rangeMax": 100,
    "rangeText": "80-100 km",
    "topSpeed": "50 km/h",
    "chargeTime": "Graphene ~7 hrs / LFP 2.5-3 hrs",
    "brakes": "Front disc",
    "security": "NFC Card Access; Anti-Theft System",
    "colors": [
      "Midnight Black",
      "Graphite Grey"
    ],
    "image": "/assets/aistudio/msjaguar-bolt_ff89764c.png",
    "imageKey": "msjaguar-bolt",
    "warranty": "Battery: 80 km, ~7 hr charge, 18-month warranty",
    "keyFeatures": [
      "Motor: 1000-1200W multi-mode",
      "Battery: Graphene 60V/32Ah",
      "Range: 80-100 km",
      "Top Speed: 50 km/h",
      "Brakes: Front disc",
      "Battery: 80 km, ~7 hr charge, 18-month warranty",
      "Alternative battery: or LFP 64V/30Ah \u2014 100 km, 2.5-3 hr fast charge, 3-year warranty",
      "24-month motor warranty",
      "Base price Graphene Rs 174,000",
      "variants: Graphene with Safeguard Rs 180,000",
      "LFP without Safeguard Rs 230,000",
      "LFP with Safeguard Rs 236,000"
    ],
    "extraFeatures": "Battery: 80 km, ~7 hr charge, 18-month warranty; Alternative battery: or LFP 64V/30Ah \u2014 100 km, 2.5-3 hr fast charge, 3-year warranty; 24-month motor warranty; Base price Graphene Rs 174,000; variants: Graphene with Safeguard Rs 180,000; LFP without Safeguard Rs 230,000; LFP with Safeguard Rs 236,000",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-bolt",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Scooty with 1000-1200W multi-mode motor, Graphene 60V/32Ah battery, 80-100 km range and 50 km/h top speed.",
    "notes": "Electric Scooty with 1000-1200W multi-mode motor, Graphene 60V/32Ah battery, 80-100 km range and 50 km/h top speed. | Battery: 80 km, ~7 hr charge, 18-month warranty; Alternative battery: or LFP 64V/30Ah \u2014 100 km, 2.5-3 hr fast charge, 3-year warranty; 24-month motor warranty; Base price Graphene Rs 174,000; variants: Graphene with Safeguard Rs 180,000; LFP without Safeguard Rs 230,000; LFP with Safeguard Rs 236,000"
  },
  {
    "id": "ms-jaguar-miso-3-w",
    "slug": "ms-jaguar-miso-3-w",
    "brand": "MS Jaguar",
    "model": "Miso 3-W",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 228e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "Graphene 72V/32Ah",
    "batteryType": "Graphene 72V/32Ah",
    "chemistry": "graphene",
    "motor": "800-1000W multi-mode BLDC",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km",
    "topSpeed": "45 km/h",
    "chargeTime": "discrepancy: homepage/compare say 7 hrs, product page Q&A says approx. 5-6 hrs from standard socket",
    "brakes": "Front disc",
    "colors": [
      "Blush Pink",
      "Cream White",
      "Deep Black"
    ],
    "image": "/assets/aistudio/msjaguar-miso-3w_82416f6d.png",
    "imageKey": "msjaguar-miso-3w",
    "warranty": "Warranty 18-month battery (motor warranty not stated)",
    "keyFeatures": [
      "Motor: 800-1000W multi-mode BLDC",
      "Battery: Graphene 72V/32Ah",
      "Range: 80 km",
      "Top Speed: 45 km/h",
      "Brakes: Front disc",
      "Warranty 18-month battery (motor warranty not stated)"
    ],
    "extraFeatures": "Warranty 18-month battery (motor warranty not stated)",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-miso-3-w-electric-scooter",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Scooty with 800-1000W multi-mode BLDC motor, Graphene 72V/32Ah battery, 80 km range and 45 km/h top speed.",
    "notes": "Electric Scooty with 800-1000W multi-mode BLDC motor, Graphene 72V/32Ah battery, 80 km range and 45 km/h top speed. | Warranty 18-month battery (motor warranty not stated)"
  },
  {
    "id": "ms-jaguar-legacy",
    "slug": "ms-jaguar-legacy",
    "brand": "MS Jaguar",
    "model": "Legacy",
    "category": "Electric Scooty",
    "status": "researching",
    "price": 245e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 42,
    "batteryWh": 3024,
    "batteryLabel": "Graphene 72V/42Ah",
    "batteryType": "Graphene 72V/42Ah",
    "chemistry": "graphene",
    "motor": "multi-mode 3200-3800W",
    "rangeMin": 115,
    "rangeMax": 115,
    "rangeText": "115 km (Eco mode)",
    "topSpeed": "65 km/h",
    "chargeTime": "~8-8.5 hrs",
    "brakes": "Dual disc",
    "security": "NFC Card Access; Anti-Theft System; Safeguard",
    "colors": [
      "Titanium Grey",
      "Arctic White",
      "Midnight Black"
    ],
    "image": "/assets/aistudio/msjaguar-legacy_b5973a85.png",
    "imageKey": "msjaguar-legacy",
    "warranty": "Warranty 18-month battery, 24-month motor",
    "keyFeatures": [
      "Motor: multi-mode 3200-3800W",
      "Battery: Graphene 72V/42Ah",
      "Range: 115 km (Eco mode)",
      "Top Speed: 65 km/h",
      "Brakes: Dual disc",
      "Warranty 18-month battery, 24-month motor"
    ],
    "extraFeatures": "Warranty 18-month battery, 24-month motor",
    "source": "https://msjaguarmotorcycles.com/products/ms-jaguar-legacy",
    "sourceName": "MS Jaguar Official",
    "note": "Electric Scooty with multi-mode 3200-3800W motor, Graphene 72V/42Ah battery, 115 km (Eco mode) range and 65 km/h top speed.",
    "notes": "Electric Scooty with multi-mode 3200-3800W motor, Graphene 72V/42Ah battery, 115 km (Eco mode) range and 65 km/h top speed. | Warranty 18-month battery, 24-month motor"
  },
  {
    "id": "okla-onyx",
    "slug": "okla-onyx",
    "brand": "OKLA",
    "model": "ONYX",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 192e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene",
    "batteryType": "72V 32Ah Graphene",
    "chemistry": "lfp",
    "motor": "1200W hub",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km (certified, at 40 km/h)",
    "topSpeed": "50 km/h",
    "chargeTime": "Not published",
    "loadingCapacity": "150 kg",
    "brakes": "Front disc/rear drum",
    "colors": [
      "Black",
      "White"
    ],
    "image": "/assets/aistudio/okla-onyx_3dc35cf7.png",
    "imageKey": "okla-onyx",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 1200W hub",
      "Battery: 72V 32Ah Graphene",
      "Range: 80 km (certified, at 40 km/h)",
      "Top Speed: 50 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 18 months",
      "Motor warranty 2 years",
      "1000 cycles",
      "Variants: LFP 10-inch PKR 235,000 (1200W, 64V 33Ah LFP, 70-80 km, 50 km/h, front+rear disc)",
      "LFP 12-inch PKR 255,000 (1200W, 74V 33Ah LFP, 90-100 km, 55-60 km/h, front+rear disc)"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 2 years; 1000 cycles; Variants: LFP 10-inch PKR 235,000 (1200W, 64V 33Ah LFP, 70-80 km, 50 km/h, front+rear disc); LFP 12-inch PKR 255,000 (1200W, 74V 33Ah LFP, 90-100 km, 55-60 km/h, front+rear disc)",
    "source": "https://okla.com.pk/our-product/onyx",
    "sourceName": "OKLA Official",
    "note": "Electric Scooter with 1200W hub motor, 72V 32Ah Graphene battery, 80 km certified range and 50 km/h top speed.",
    "notes": "Electric Scooter with 1200W hub motor, 72V 32Ah Graphene battery, 80 km certified range and 50 km/h top speed. | Battery warranty 18 months; Motor warranty 2 years; 1000 cycles; Variants: LFP 10-inch PKR 235,000 (1200W, 64V 33Ah LFP, 70-80 km, 50 km/h, front+rear disc); LFP 12-inch PKR 255,000 (1200W, 74V 33Ah LFP, 90-100 km, 55-60 km/h, front+rear disc)"
  },
  {
    "id": "okla-ovega",
    "slug": "okla-ovega",
    "brand": "OKLA",
    "model": "OVEGA",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 120,
    "batteryWh": 8640,
    "batteryLabel": "72V 120Ah Lithium Ion",
    "batteryType": "72V 120Ah Lithium Ion",
    "chemistry": "nmc",
    "motor": "7000W Mid",
    "rangeMin": 215,
    "rangeMax": 215,
    "rangeText": "215 km (certified)",
    "topSpeed": "120 km/h",
    "chargeTime": "Not published",
    "brakes": "ABS",
    "image": "/assets/aistudio/okla-ovega_a7270efb.png",
    "imageKey": "okla-ovega",
    "warranty": "Battery warranty 3 years",
    "keyFeatures": [
      "Motor: 7000W Mid",
      "Battery: 72V 120Ah Lithium Ion",
      "Range: 215 km (certified)",
      "Top Speed: 120 km/h",
      "Brakes: ABS",
      "Battery warranty 3 years",
      "Motor warranty 2 years",
      "Price on request"
    ],
    "extraFeatures": "Battery warranty 3 years; Motor warranty 2 years; Price on request",
    "source": "https://okla.com.pk/our-product/ovega",
    "sourceName": "OKLA Official",
    "note": "High-performance electric bike with 7000W mid motor, 72V 120Ah Lithium Ion battery, 215 km certified range and 120 km/h top speed.",
    "notes": "High-performance electric bike with 7000W mid motor, 72V 120Ah Lithium Ion battery, 215 km certified range and 120 km/h top speed. | Pricing: Price on request | Battery warranty 3 years; Motor warranty 2 years; Price on request"
  },
  {
    "id": "okla-okg",
    "slug": "okla-okg",
    "brand": "OKLA",
    "model": "OKG",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 449e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LFP",
    "batteryType": "72V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "2000W hub",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "65 km/h",
    "chargeTime": "3 hrs",
    "colors": [
      "Black",
      "Blue",
      "Red"
    ],
    "image": "/assets/aistudio/okla-okg_7ff43070.png",
    "imageKey": "okla-okg",
    "warranty": "Battery warranty 3 years",
    "keyFeatures": [
      "Motor: 2000W hub",
      "Battery: 72V 30Ah LFP",
      "Range: 60-70 km",
      "Top Speed: 65 km/h",
      "Battery warranty 3 years",
      "Motor warranty 2 years",
      "Variants: LFP 45Ah PKR 499,000 (2000W, 72V 45Ah, 90-100 km, 65 km/h)",
      "Lithium PKR 549,000 (4000W mid motor, 74V 28Ah Lithium Ion, 85 km/h, 60-70 km)"
    ],
    "extraFeatures": "Battery warranty 3 years; Motor warranty 2 years; Variants: LFP 45Ah PKR 499,000 (2000W, 72V 45Ah, 90-100 km, 65 km/h); Lithium PKR 549,000 (4000W mid motor, 74V 28Ah Lithium Ion, 85 km/h, 60-70 km)",
    "source": "https://okla.com.pk/our-product/okg",
    "sourceName": "OKLA Official",
    "note": "Electric motorcycle with 2000W hub motor, 72V 30Ah LFP battery, 60-70 km range and 65 km/h top speed.",
    "notes": "Electric motorcycle with 2000W hub motor, 72V 30Ah LFP battery, 60-70 km range and 65 km/h top speed. | Battery warranty 3 years; Motor warranty 2 years; Variants: LFP 45Ah PKR 499,000 (2000W, 72V 45Ah, 90-100 km, 65 km/h); Lithium PKR 549,000 (4000W mid motor, 74V 28Ah Lithium Ion, 85 km/h, 60-70 km)"
  },
  {
    "id": "okla-omax",
    "slug": "okla-omax",
    "brand": "OKLA",
    "model": "OMAX",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 699e3,
    "currency": "PKR",
    "voltage": 74,
    "ampHours": 28,
    "batteryWh": 2072,
    "batteryLabel": "74V 28Ah Lithium Ion",
    "batteryType": "74V 28Ah Lithium Ion",
    "chemistry": "nmc",
    "motor": "3000W hub",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km (certified, at 40 km/h)",
    "topSpeed": "85 km/h",
    "chargeTime": "Not published",
    "brakes": "Front disc/rear drum",
    "colors": [
      "Black",
      "Blue",
      "Red"
    ],
    "image": "/assets/aistudio/okla-omax_1b30c00b.png",
    "imageKey": "okla-omax",
    "warranty": "Battery warranty 3 years",
    "keyFeatures": [
      "Motor: 3000W hub",
      "Battery: 74V 28Ah Lithium Ion",
      "Range: 60-70 km (certified, at 40 km/h)",
      "Top Speed: 85 km/h",
      "Brakes: Front disc/rear drum",
      "Battery warranty 3 years",
      "Motor warranty 2 years",
      "17\xB0 gradeability",
      "TFT speedometer",
      "Swappable battery",
      "EV mobile app",
      "Route tracking"
    ],
    "extraFeatures": "Battery warranty 3 years; Motor warranty 2 years; 17\xB0 gradeability; TFT speedometer; Swappable battery; EV mobile app; Route tracking",
    "source": "https://okla.com.pk/our-product/omax",
    "sourceName": "OKLA Official",
    "note": "Electric scooter with 3000W hub motor, 74V 28Ah Lithium Ion battery, 60-70 km certified range and 85 km/h top speed.",
    "notes": "Electric scooter with 3000W hub motor, 74V 28Ah Lithium Ion battery, 60-70 km certified range and 85 km/h top speed. | Battery warranty 3 years; Motor warranty 2 years; 17\xB0 gradeability; TFT speedometer; Swappable battery; EV mobile app; Route tracking"
  },
  {
    "id": "okla-ora",
    "slug": "okla-ora",
    "brand": "OKLA",
    "model": "ORA",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 199e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah LFP",
    "batteryType": "72V 32Ah LFP",
    "chemistry": "lfp",
    "motor": "600W (page also says 350W \u2014 discrepancy)",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km",
    "topSpeed": "50 km/h",
    "chargeTime": "3-4 hrs",
    "loadingCapacity": "150 kg",
    "brakes": "Front disc/rear drum brakes",
    "colors": [
      "Pink/White"
    ],
    "image": "/assets/aistudio/okla-ora_2507977e.png",
    "imageKey": "okla-ora",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 600W (page also says 350W \u2014 discrepancy)",
      "Battery: 72V 32Ah LFP",
      "Range: 80 km",
      "Top Speed: 50 km/h",
      "Brakes: Front disc/rear drum brakes",
      "Battery warranty 18 months",
      "Motor warranty 2 years"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 2 years",
    "source": "https://okla.com.pk/our-product/ora/",
    "sourceName": "OKLA Official",
    "note": "Electric Scooter with 600W (page also says 350W \u2014 discrepancy) motor, 72V 32Ah LFP battery, 80 km range and 50 km/h top speed.",
    "notes": "Electric Scooter with 600W (page also says 350W \u2014 discrepancy) motor, 72V 32Ah LFP battery, 80 km range and 50 km/h top speed. | Battery warranty 18 months; Motor warranty 2 years"
  },
  {
    "id": "okla-omo",
    "slug": "okla-omo",
    "brand": "OKLA",
    "model": "OMO",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 299e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene (non-lithium)",
    "batteryType": "72V 32Ah Graphene (non-lithium)",
    "chemistry": "graphene",
    "motor": "2000W hub",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "60 km/h",
    "chargeTime": "4 hrs (OKLA FAQ; some listings say 6 hrs)",
    "loadingCapacity": "180 kg",
    "brakes": "CBS disc brakes",
    "colors": [
      "Black",
      "Silver"
    ],
    "image": "/assets/aistudio/okla-omo_ab671431.png",
    "imageKey": "okla-omo",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 2000W hub",
      "Battery: 72V 32Ah Graphene (non-lithium)",
      "Range: 100 km",
      "Top Speed: 60 km/h",
      "Brakes: CBS disc brakes",
      "Battery warranty 18 months",
      "Motor warranty 2 years",
      "Dual/swappable battery",
      "13\xB0 gradeability"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 2 years; Dual/swappable battery; 13\xB0 gradeability",
    "source": "https://okla.com.pk/our-product/omo",
    "sourceName": "OKLA Official",
    "note": "Electric scooter with 2000W hub motor, 72V 32Ah Graphene battery, 100 km range and 60 km/h top speed.",
    "notes": "Electric scooter with 2000W hub motor, 72V 32Ah Graphene battery, 100 km range and 60 km/h top speed. | Battery warranty 18 months; Motor warranty 2 years; Dual/swappable battery; 13\xB0 gradeability"
  },
  {
    "id": "okla-okt",
    "slug": "okla-okt",
    "brand": "OKLA",
    "model": "OKT",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 202e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene",
    "batteryType": "72V 32Ah Graphene",
    "chemistry": "lfp",
    "motor": "1200W hub",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km",
    "topSpeed": "50 km/h",
    "chargeTime": "Not published",
    "brakes": "Front disc",
    "colors": [
      "Black/Grey/Red/White"
    ],
    "image": "/assets/aistudio/okla-okt_b71e03e9.png",
    "imageKey": "okla-okt",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 1200W hub",
      "Battery: 72V 32Ah Graphene",
      "Range: 80 km",
      "Top Speed: 50 km/h",
      "Brakes: Front disc",
      "Battery warranty 18 months",
      "Motor warranty 2 years",
      "Prices: Rs 202,000-369,000 (Econo 202,000)",
      "1000 cycles",
      "Variants: LFP PKR 298,000 (1000W, 72V 30Ah LFP)",
      "Lithium Ion PKR 369,000 (1000W, 74V 30Ah Lithium Ion)"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 2 years; Prices: Rs 202,000-369,000 (Econo 202,000); 1000 cycles; Variants: LFP PKR 298,000 (1000W, 72V 30Ah LFP); Lithium Ion PKR 369,000 (1000W, 74V 30Ah Lithium Ion)",
    "source": "https://okla.com.pk/our-product/okt/",
    "sourceName": "OKLA Official",
    "note": "Electric Scooter with 1200W hub motor, 72V 32Ah Graphene battery, 80 km range and 50 km/h top speed.",
    "notes": "Electric Scooter with 1200W hub motor, 72V 32Ah Graphene battery, 80 km range and 50 km/h top speed. | Battery warranty 18 months; Motor warranty 2 years; Prices: Rs 202,000-369,000 (Econo 202,000); 1000 cycles; Variants: LFP PKR 298,000 (1000W, 72V 30Ah LFP); Lithium Ion PKR 369,000 (1000W, 74V 30Ah Lithium Ion)"
  },
  {
    "id": "okla-omigo",
    "slug": "okla-omigo",
    "brand": "OKLA",
    "model": "OMIGO",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 299e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LFP",
    "batteryType": "72V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "1500W hub (IP67)",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km (certified)",
    "topSpeed": "50 km/h",
    "chargeTime": "3 hrs",
    "loadingCapacity": "150 kg",
    "image": "/assets/aistudio/okla-omigo_245410d7.png",
    "imageKey": "okla-omigo",
    "warranty": "Battery warranty 3 years",
    "keyFeatures": [
      "Motor: 1500W hub (IP67)",
      "Battery: 72V 30Ah LFP",
      "Range: 80 km (certified)",
      "Top Speed: 50 km/h",
      "Battery warranty 3 years",
      "Motor warranty 2 years",
      "Variants: Lithium Ion PKR 399,000 (1500W, 74V 28Ah Lithium Ion)",
      "Rs 50,000 PAVE subsidy on LFP variant"
    ],
    "extraFeatures": "Battery warranty 3 years; Motor warranty 2 years; Variants: Lithium Ion PKR 399,000 (1500W, 74V 28Ah Lithium Ion); Rs 50,000 PAVE subsidy on LFP variant",
    "source": "https://okla.com.pk/our-product/omigo",
    "sourceName": "OKLA Official",
    "note": "Electric scooter with 1500W hub motor, 72V 30Ah LFP battery, 80 km certified range and 50 km/h top speed.",
    "notes": "Electric scooter with 1500W hub motor, 72V 30Ah LFP battery, 80 km certified range and 50 km/h top speed. | Battery warranty 3 years; Motor warranty 2 years; Variants: Lithium Ion PKR 399,000 (1500W, 74V 28Ah Lithium Ion); Rs 50,000 PAVE subsidy on LFP variant"
  },
  {
    "id": "okla-ova",
    "slug": "okla-ova",
    "brand": "OKLA",
    "model": "OVA",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 399999,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 45,
    "batteryWh": 3240,
    "batteryLabel": "72V 45Ah",
    "batteryType": "72V 45Ah",
    "chemistry": "lfp",
    "motor": "Mid-drive",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "75 km/h",
    "chargeTime": "Not published",
    "brakes": "Double disc with CBS",
    "colors": [
      "Black",
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/okla-ova_b644328d.png",
    "imageKey": "okla-ova",
    "keyFeatures": [
      "Motor: Mid-drive",
      "Battery: 72V 45Ah",
      "Range: 100 km",
      "Top Speed: 75 km/h",
      "Brakes: Double disc with CBS",
      "145 Nm on-wheel torque",
      "17\xB0 gradeability",
      "Eco/Ride/Sport modes",
      "Removable battery",
      "Hydraulic rear suspension",
      "Battery type LFP and motor 3000W per electricbikesinpakistan.com.pk price list (not stated on OKLA page)"
    ],
    "extraFeatures": "145 Nm on-wheel torque; 17\xB0 gradeability; Eco/Ride/Sport modes; Removable battery; Hydraulic rear suspension; Battery type LFP and motor 3000W per electricbikesinpakistan.com.pk price list (not stated on OKLA page)",
    "source": "https://okla.com.pk/our-product/ova",
    "sourceName": "OKLA Official",
    "note": "Electric scooter with mid-drive motor, 72V 45Ah battery, 100 km range and 75 km/h top speed.",
    "notes": "Electric scooter with mid-drive motor, 72V 45Ah battery, 100 km range and 75 km/h top speed. | 145 Nm on-wheel torque; 17\xB0 gradeability; Eco/Ride/Sport modes; Removable battery; Hydraulic rear suspension; Battery type LFP and motor 3000W per electricbikesinpakistan.com.pk price list (not stated on OKLA page)"
  },
  {
    "id": "okla-orbit",
    "slug": "okla-orbit",
    "brand": "OKLA",
    "model": "ORBIT",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 162e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 20,
    "batteryWh": 1440,
    "batteryLabel": "72V 20Ah",
    "batteryType": "72V 20Ah",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km",
    "topSpeed": "45 km/h",
    "chargeTime": "6-8 hrs",
    "loadingCapacity": "150 kg",
    "brakes": "Front disc/rear drum brakes",
    "colors": [
      "Mica/Pink/White"
    ],
    "image": "/assets/aistudio/okla-orbit_e55447b4.png",
    "imageKey": "okla-orbit",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 72V 20Ah",
      "Range: 80 km",
      "Top Speed: 45 km/h",
      "Brakes: Front disc/rear drum brakes",
      "Battery warranty 18 months",
      "Motor warranty 2 years",
      "Prices: Rs 162,000-225,000 (Graphene 162,000)"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 2 years; Prices: Rs 162,000-225,000 (Graphene 162,000)",
    "source": "https://okla.com.pk/our-product/orbit",
    "sourceName": "OKLA Official",
    "note": "Electric Scooter with 1200W motor, 72V 20Ah battery, 80 km range and 45 km/h top speed.",
    "notes": "Electric Scooter with 1200W motor, 72V 20Ah battery, 80 km range and 45 km/h top speed. | Battery warranty 18 months; Motor warranty 2 years; Prices: Rs 162,000-225,000 (Graphene 162,000)"
  },
  {
    "id": "revoo-a09",
    "slug": "revoo-a09",
    "brand": "REVOO",
    "model": "A09",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 145e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 26,
    "batteryWh": 1248,
    "batteryLabel": "Graphene 48V 26Ah",
    "batteryType": "Graphene 48V 26Ah",
    "chemistry": "graphene",
    "motor": "500W~1000W",
    "rangeMin": 65,
    "rangeMax": 80,
    "rangeText": "65-80 km",
    "topSpeed": "25-35 km/h",
    "chargeTime": "6-9 hrs",
    "weight": "85 kg",
    "loadingCapacity": "150 kg",
    "brakes": "Front & Rear Drum Brakes",
    "colors": [
      "Black",
      "Grey",
      "Light Purple",
      "Lime Pink"
    ],
    "image": "/assets/aistudio/revoo-a09_092e1552.png",
    "imageKey": "revoo-a09",
    "warranty": "Battery warranty 18 months",
    "keyFeatures": [
      "Motor: 500W~1000W",
      "Battery: Graphene 48V 26Ah",
      "Range: 65-80 km",
      "Top Speed: 25-35 km/h",
      "Brakes: Front & Rear Drum Brakes",
      "Battery warranty 18 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 18 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-a/revoo-a09.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 500W motor, Graphene 48V 26Ah battery, 65-80 km range and 25-35 km/h top speed.",
    "notes": "Electric Scooter with 500W motor, Graphene 48V 26Ah battery, 65-80 km range and 25-35 km/h top speed. | Battery warranty 18 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-a04",
    "slug": "revoo-a04",
    "brand": "REVOO",
    "model": "A04",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 1e5,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 12,
    "batteryWh": 576,
    "batteryLabel": "Graphene 48V 12Ah",
    "batteryType": "Graphene 48V 12Ah",
    "chemistry": "graphene",
    "motor": "350W",
    "rangeMin": 40,
    "rangeMax": 40,
    "rangeText": "40 km",
    "topSpeed": "30 km/h",
    "chargeTime": "6-9 hrs",
    "weight": "52 kg",
    "brakes": "Drum brakes",
    "colors": [
      "Black",
      "Pink"
    ],
    "image": "/assets/aistudio/revoo-a04_d272995e.png",
    "imageKey": "revoo-a04",
    "warranty": "Battery warranty 12 months",
    "keyFeatures": [
      "Motor: 350W",
      "Battery: Graphene 48V 12Ah",
      "Range: 40 km",
      "Top Speed: 30 km/h",
      "Brakes: Drum brakes",
      "Battery warranty 12 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 12 months; Motor warranty 24 months",
    "source": "https://revoo-ev.com.pk/product-a/revoo-a04.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 350W motor, Graphene 48V 12Ah battery, 40 km range and 30 km/h top speed.",
    "notes": "Electric Scooter with 350W motor, Graphene 48V 12Ah battery, 40 km range and 30 km/h top speed. | Battery warranty 12 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-a11-lfp",
    "slug": "revoo-a11-lfp",
    "brand": "REVOO",
    "model": "A11 LFP",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 205e3,
    "currency": "PKR",
    "voltage": 60.8,
    "ampHours": 30,
    "batteryWh": 1824,
    "batteryLabel": "Lithium 60.8V 30Ah (LFP)",
    "batteryType": "Lithium 60.8V 30Ah (LFP)",
    "chemistry": "lfp",
    "motor": "1000W~1500W",
    "rangeMin": 75,
    "rangeMax": 90,
    "rangeText": "75-90 km",
    "topSpeed": "35-45 km/h",
    "chargeTime": "3-3.5 hrs",
    "weight": "70 kg",
    "brakes": "Front & Rear Drum Brakes",
    "colors": [
      "Black",
      "Grey",
      "White",
      "Green"
    ],
    "image": "/assets/aistudio/revoo-a11-lfp_bb290a9d.png",
    "imageKey": "revoo-a11-lfp",
    "warranty": "Battery warranty 36 months",
    "keyFeatures": [
      "Motor: 1000W~1500W",
      "Battery: Lithium 60.8V 30Ah (LFP)",
      "Range: 75-90 km",
      "Top Speed: 35-45 km/h",
      "Brakes: Front & Rear Drum Brakes",
      "Battery warranty 36 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 36 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-a/revoo-a11.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1000W motor, Lithium 60.8V 30Ah LFP battery, 75-90 km range and 35-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, Lithium 60.8V 30Ah LFP battery, 75-90 km range and 35-45 km/h top speed. | Battery warranty 36 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-c35",
    "slug": "revoo-c35",
    "brand": "REVOO",
    "model": "C35",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 279e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 35,
    "batteryWh": 2520,
    "batteryLabel": "Graphene 72V 35Ah",
    "batteryType": "Graphene 72V 35Ah",
    "chemistry": "graphene",
    "motor": "1800W~2400W",
    "rangeMin": 80,
    "rangeMax": 110,
    "rangeText": "80-110 km",
    "topSpeed": "35-60 km/h",
    "chargeTime": "6-9 hrs",
    "weight": "145 kg",
    "brakes": "Front & Rear Disc Brakes",
    "colors": [
      "Green",
      "Grey",
      "Jet Black",
      "Red"
    ],
    "image": "/assets/aistudio/revoo-c35_9e30d966.png",
    "imageKey": "revoo-c35",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 1800W~2400W",
      "Battery: Graphene 72V 35Ah",
      "Range: 80-110 km",
      "Top Speed: 35-60 km/h",
      "Brakes: Front & Rear Disc Brakes",
      "Battery warranty 24 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-c/revoo-c35.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1800W motor, Graphene 72V 35Ah battery, 80-110 km range and 35-60 km/h top speed.",
    "notes": "Electric Scooter with 1800W motor, Graphene 72V 35Ah battery, 80-110 km range and 35-60 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-c35-gt",
    "slug": "revoo-c35-gt",
    "brand": "REVOO",
    "model": "C35 GT",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 399e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 50,
    "batteryWh": 3680,
    "batteryLabel": "73.6V 50Ah LFP",
    "batteryType": "73.6V 50Ah LFP",
    "chemistry": "lfp",
    "motor": "3000-4500W",
    "rangeMin": 100,
    "rangeMax": 135,
    "rangeText": "100-135 km",
    "topSpeed": "45-75 km/h",
    "chargeTime": "3.5 hrs (0-80%)",
    "weight": "110 kg",
    "brakes": "Disc brakes",
    "colors": [
      "Orange"
    ],
    "image": "/assets/aistudio/revoo-c35-gt_793a96c4.png",
    "imageKey": "revoo-c35-gt",
    "warranty": "Battery warranty 36 months",
    "keyFeatures": [
      "Motor: 3000-4500W",
      "Battery: 73.6V 50Ah LFP",
      "Range: 100-135 km",
      "Top Speed: 45-75 km/h",
      "Brakes: Disc brakes",
      "Battery warranty 36 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 36 months; Motor warranty 24 months",
    "source": "https://revoo-ev.com.pk/product-c/revoo-c45GT.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 3000-4500W motor, 73.6V 50Ah LFP battery, 100-135 km range and 45-75 km/h top speed.",
    "notes": "Electric Scooter with 3000-4500W motor, 73.6V 50Ah LFP battery, 100-135 km range and 45-75 km/h top speed. | Battery warranty 36 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-y04",
    "slug": "revoo-y04",
    "brand": "REVOO",
    "model": "Y04",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 119e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 12,
    "batteryWh": 576,
    "batteryLabel": "48V 12Ah Portable Lithium",
    "batteryType": "48V 12Ah Portable Lithium",
    "chemistry": "nmc",
    "motor": "350W~700W",
    "rangeMin": 45,
    "rangeMax": 45,
    "rangeText": "Up to 45 km",
    "topSpeed": "Up to 30 km/h",
    "chargeTime": "6-7 hrs",
    "weight": "40 kg",
    "loadingCapacity": "75 kg",
    "brakes": "Front & Rear Drum Brakes",
    "security": "NFC unlocking",
    "colors": [
      "Black",
      "Pink"
    ],
    "image": "/assets/aistudio/revoo-y04_7e82aed4.png",
    "imageKey": "revoo-y04",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 350W~700W",
      "Battery: 48V 12Ah Portable Lithium",
      "Range: Up to 45 km",
      "Top Speed: Up to 30 km/h",
      "Brakes: Front & Rear Drum Brakes",
      "Battery warranty 24 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-y/revoo-y04.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 350W motor, 48V 12Ah portable lithium battery, up to 45 km range and up to 30 km/h top speed.",
    "notes": "Electric Scooter with 350W motor, 48V 12Ah portable lithium battery, up to 45 km range and up to 30 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-a11",
    "slug": "revoo-a11",
    "brand": "REVOO",
    "model": "A11",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 167e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "Graphene 60V 26Ah",
    "batteryType": "Graphene 60V 26Ah",
    "chemistry": "graphene",
    "motor": "1000W~1500W",
    "rangeMin": 65,
    "rangeMax": 80,
    "rangeText": "65-80 km",
    "topSpeed": "35-45 km/h",
    "chargeTime": "6-9 hrs",
    "weight": "90 kg",
    "loadingCapacity": "150 kg",
    "brakes": "Front & Rear Drum Brakes",
    "colors": [
      "Black",
      "Grey",
      "White",
      "Green"
    ],
    "image": "/assets/aistudio/revoo-a11_6ee423fd.png",
    "imageKey": "revoo-a11",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 1000W~1500W",
      "Battery: Graphene 60V 26Ah",
      "Range: 65-80 km",
      "Top Speed: 35-45 km/h",
      "Brakes: Front & Rear Drum Brakes",
      "Battery warranty 24 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-a/revoo-a11.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1000W motor, Graphene 60V 26Ah battery, 65-80 km range and 35-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, Graphene 60V 26Ah battery, 65-80 km range and 35-45 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-a12-lfp",
    "slug": "revoo-a12-lfp",
    "brand": "REVOO",
    "model": "A12 LFP",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 239e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 30,
    "batteryWh": 2208,
    "batteryLabel": "Lithium 73.6V 30Ah (LFP)",
    "batteryType": "Lithium 73.6V 30Ah (LFP)",
    "chemistry": "lfp",
    "motor": "1000W~1800W",
    "rangeMin": 80,
    "rangeMax": 100,
    "rangeText": "80-100 km",
    "topSpeed": "35-45 km/h",
    "chargeTime": "3-3.5 hrs",
    "weight": "80 kg",
    "brakes": "Front Disc & Rear Drum Brakes",
    "colors": [
      "Black",
      "Grey",
      "Red",
      "White"
    ],
    "image": "/assets/aistudio/revoo-a12-lfp_5874703b.png",
    "imageKey": "revoo-a12-lfp",
    "warranty": "Battery warranty 36 months",
    "keyFeatures": [
      "Motor: 1000W~1800W",
      "Battery: Lithium 73.6V 30Ah (LFP)",
      "Range: 80-100 km",
      "Top Speed: 35-45 km/h",
      "Brakes: Front Disc & Rear Drum Brakes",
      "Battery warranty 36 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 36 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-a/revoo-a12.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1000W motor, Lithium 73.6V 30Ah LFP battery, 80-100 km range and 35-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, Lithium 73.6V 30Ah LFP battery, 80-100 km range and 35-45 km/h top speed. | Battery warranty 36 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-y06",
    "slug": "revoo-y06",
    "brand": "REVOO",
    "model": "Y06",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 151e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 20,
    "batteryWh": 960,
    "batteryLabel": "48V 20Ah Portable Lithium",
    "batteryType": "48V 20Ah Portable Lithium",
    "chemistry": "nmc",
    "motor": "350W~700W",
    "rangeMin": 60,
    "rangeMax": 60,
    "rangeText": "Up to 60 km",
    "topSpeed": "Up to 30 km/h",
    "chargeTime": "7-8 hrs",
    "weight": "50 kg",
    "loadingCapacity": "75 kg",
    "brakes": "Front & Rear Drum Brakes",
    "security": "NFC unlocking",
    "colors": [
      "Black",
      "Grey",
      "Light Blue",
      "Beige"
    ],
    "image": "/assets/aistudio/revoo-y06_5c862ae5.png",
    "imageKey": "revoo-y06",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 350W~700W",
      "Battery: 48V 20Ah Portable Lithium",
      "Range: Up to 60 km",
      "Top Speed: Up to 30 km/h",
      "Brakes: Front & Rear Drum Brakes",
      "Battery warranty 24 months",
      "Motor warranty 24 months",
      "15L under-seat storage"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months; 15L under-seat storage",
    "source": "https://www.revoo-ev.com.pk/product-y/19.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 350W motor, 48V 20Ah portable lithium battery, up to 60 km range and up to 30 km/h top speed.",
    "notes": "Electric Scooter with 350W motor, 48V 20Ah portable lithium battery, up to 60 km range and up to 30 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months; 15L under-seat storage"
  },
  {
    "id": "revoo-a12",
    "slug": "revoo-a12",
    "brand": "REVOO",
    "model": "A12",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 18e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "Graphene 72V 26Ah",
    "batteryType": "Graphene 72V 26Ah",
    "chemistry": "graphene",
    "motor": "1000W~1800W",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "35-45 km/h",
    "chargeTime": "6-9 hrs",
    "weight": "110 kg",
    "brakes": "Front Disc & Rear Drum Brakes",
    "colors": [
      "Black",
      "Grey",
      "Red",
      "White"
    ],
    "image": "/assets/aistudio/revoo-a12_433041f0.png",
    "imageKey": "revoo-a12",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 1000W~1800W",
      "Battery: Graphene 72V 26Ah",
      "Range: 70-90 km",
      "Top Speed: 35-45 km/h",
      "Brakes: Front Disc & Rear Drum Brakes",
      "Battery warranty 24 months",
      "Motor warranty 24 months",
      "Rear-box version PKR 185,000"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months; Rear-box version PKR 185,000",
    "source": "https://www.revoo-ev.com.pk/product-a/revoo-a12.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1000W motor, Graphene 72V 26Ah battery, 70-90 km range and 35-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, Graphene 72V 26Ah battery, 70-90 km range and 35-45 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months; Rear-box version PKR 185,000"
  },
  {
    "id": "revoo-c35-young",
    "slug": "revoo-c35-young",
    "brand": "REVOO",
    "model": "C35 Young",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 235e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 35,
    "batteryWh": 2520,
    "batteryLabel": "Graphene 72V 35Ah",
    "batteryType": "Graphene 72V 35Ah",
    "chemistry": "graphene",
    "motor": "1200W~2400W",
    "rangeMin": 80,
    "rangeMax": 115,
    "rangeText": "80-115 km",
    "topSpeed": "35-55 km/h",
    "chargeTime": "6-9 hrs",
    "weight": "132 kg",
    "brakes": "Front Disc & Rear Drum Brakes",
    "colors": [
      "Green",
      "Grey",
      "Jet Black",
      "Red"
    ],
    "image": "/assets/aistudio/revoo-c35-young_799d0a9e.png",
    "imageKey": "revoo-c35-young",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 1200W~2400W",
      "Battery: Graphene 72V 35Ah",
      "Range: 80-115 km",
      "Top Speed: 35-55 km/h",
      "Brakes: Front Disc & Rear Drum Brakes",
      "Battery warranty 24 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-c/24.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1200W motor, Graphene 72V 35Ah battery, 80-115 km range and 35-55 km/h top speed.",
    "notes": "Electric Scooter with 1200W motor, Graphene 72V 35Ah battery, 80-115 km range and 35-55 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-c35-young-lfp",
    "slug": "revoo-c35-young-lfp",
    "brand": "REVOO",
    "model": "C35 Young LFP",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 269e3,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 30,
    "batteryWh": 2208,
    "batteryLabel": "LFP 73.6V 30Ah",
    "batteryType": "LFP 73.6V 30Ah",
    "chemistry": "lfp",
    "motor": "1200W~2400W",
    "rangeMin": 80,
    "rangeMax": 105,
    "rangeText": "80-105 km",
    "topSpeed": "35-55 km/h",
    "chargeTime": "3-3.5 hrs",
    "weight": "93 kg",
    "brakes": "Front Disc & Rear Drum Brakes",
    "colors": [
      "Black",
      "Cyan Turquoise",
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/revoo-c35-young-lfp_6763279f.png",
    "imageKey": "revoo-c35-young-lfp",
    "warranty": "Battery warranty 36 months",
    "keyFeatures": [
      "Motor: 1200W~2400W",
      "Battery: LFP 73.6V 30Ah",
      "Range: 80-105 km",
      "Top Speed: 35-55 km/h",
      "Brakes: Front Disc & Rear Drum Brakes",
      "Battery warranty 36 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 36 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-c/24.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1200W motor, LFP 73.6V 30Ah battery, 80-105 km range and 35-55 km/h top speed.",
    "notes": "Electric Scooter with 1200W motor, LFP 73.6V 30Ah battery, 80-105 km range and 35-55 km/h top speed. | Battery warranty 36 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-e52",
    "slug": "revoo-e52",
    "brand": "REVOO",
    "model": "E52",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 405e3,
    "currency": "PKR",
    "voltage": 96,
    "ampHours": 35,
    "batteryWh": 3360,
    "batteryLabel": "Graphene 96V 35Ah",
    "batteryType": "Graphene 96V 35Ah",
    "chemistry": "graphene",
    "motor": "3000W~4800W",
    "rangeMin": 70,
    "rangeMax": 110,
    "rangeText": "70-110 km",
    "topSpeed": "40-75 km/h",
    "chargeTime": "8-10 hrs",
    "weight": "150 kg",
    "loadingCapacity": "150 kg",
    "brakes": "Front & Rear Disc Brakes with CBS",
    "colors": [
      "Black",
      "Silver"
    ],
    "image": "/assets/aistudio/revoo-e52_8816e5dc.png",
    "imageKey": "revoo-e52",
    "warranty": "Battery warranty 24 months",
    "keyFeatures": [
      "Motor: 3000W~4800W",
      "Battery: Graphene 96V 35Ah",
      "Range: 70-110 km",
      "Top Speed: 40-75 km/h",
      "Brakes: Front & Rear Disc Brakes with CBS",
      "Battery warranty 24 months",
      "Motor warranty 24 months"
    ],
    "extraFeatures": "Battery warranty 24 months; Motor warranty 24 months",
    "source": "https://www.revoo-ev.com.pk/product-e/9.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 3000W motor, Graphene 96V 35Ah battery, 70-110 km range and 40-75 km/h top speed.",
    "notes": "Electric Scooter with 3000W motor, Graphene 96V 35Ah battery, 70-110 km range and 40-75 km/h top speed. | Battery warranty 24 months; Motor warranty 24 months"
  },
  {
    "id": "revoo-b12",
    "slug": "revoo-b12",
    "brand": "REVOO",
    "model": "B12",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 35e4,
    "currency": "PKR",
    "voltage": 73.6,
    "ampHours": 50,
    "batteryWh": 3680,
    "batteryLabel": "73.6V 50Ah Lithium",
    "batteryType": "73.6V 50Ah Lithium",
    "chemistry": "nmc",
    "motor": "1800W~3600W",
    "rangeMin": 90,
    "rangeMax": 120,
    "rangeText": "90-120 km",
    "topSpeed": "45-65 km/h",
    "chargeTime": "Standard 3.5 hrs (0-80%), Fast 1.5 hrs (0-80%)",
    "weight": "105 kg",
    "loadingCapacity": "185 kg",
    "brakes": "Front & Rear Disc Brakes",
    "colors": [
      "Black"
    ],
    "image": "/assets/aistudio/revoo-b12_d646f6bb.png",
    "imageKey": "revoo-b12",
    "warranty": "Battery warranty 36 months",
    "keyFeatures": [
      "Motor: 1800W~3600W",
      "Battery: 73.6V 50Ah Lithium",
      "Range: 90-120 km",
      "Top Speed: 45-65 km/h",
      "Brakes: Front & Rear Disc Brakes",
      "Battery warranty 36 months",
      "Motor warranty 24 months",
      "Fast Charging version PKR 395,000"
    ],
    "extraFeatures": "Battery warranty 36 months; Motor warranty 24 months; Fast Charging version PKR 395,000",
    "source": "https://www.revoo-ev.com.pk/product-b/revoo-b12.html",
    "sourceName": "REVOO Official",
    "note": "Electric Scooter with 1800W motor, 73.6V 50Ah lithium battery, 90-120 km range and 45-65 km/h top speed.",
    "notes": "Electric Scooter with 1800W motor, 73.6V 50Ah lithium battery, 90-120 km range and 45-65 km/h top speed. | Battery warranty 36 months; Motor warranty 24 months; Fast Charging version PKR 395,000"
  },
  {
    "id": "united-cheetah-max",
    "slug": "united-cheetah-max",
    "brand": "United",
    "model": "Cheetah Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah",
    "batteryType": "76.8V 30Ah",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "4 hrs",
    "weight": "90 kg",
    "loadingCapacity": "150 kg",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Black",
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/united-cheetah-max_7599d233.png",
    "imageKey": "united-cheetah-max",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 76.8V 30Ah",
      "Range: 90-100 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front disc, rear drum",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1200W motor, 76.8V 30Ah battery, 90-100 km range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 1200W motor, 76.8V 30Ah battery, 90-100 km range and 45-50 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-classy-pro",
    "slug": "united-classy-pro",
    "brand": "United",
    "model": "Classy Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah",
    "batteryType": "60V 26Ah",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 55,
    "rangeMax": 60,
    "rangeText": "55-60 km",
    "topSpeed": "40-45 km/h",
    "chargeTime": "4-5 hrs",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Black",
      "Blue",
      "Grey",
      "Green"
    ],
    "image": "/assets/aistudio/united-classy-pro_a1213aed.png",
    "imageKey": "united-classy-pro",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 60V 26Ah",
      "Range: 55-60 km",
      "Top Speed: 40-45 km/h",
      "Brakes: Front disc, rear drum",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 800W motor, 60V 26Ah battery, 55-60 km range and 40-45 km/h top speed.",
    "notes": "Electric Scooter with 800W motor, 60V 26Ah battery, 55-60 km range and 40-45 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-max-z2",
    "slug": "united-sharp-max-z2",
    "brand": "United",
    "model": "Sharp Max Z2",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah",
    "batteryType": "76.8V 30Ah",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "40-45 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "image": "/assets/aistudio/united-sharp-max-z2_2de9282f.png",
    "imageKey": "united-sharp-max-z2",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 76.8V 30Ah",
      "Range: 90-100 km",
      "Top Speed: 40-45 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1000W motor, 76.8V 30Ah battery, 90-100 km range and 40-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, 76.8V 30Ah battery, 90-100 km range and 40-45 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-pro",
    "slug": "united-sharp-pro",
    "brand": "United",
    "model": "Sharp Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 28,
    "batteryWh": 2016,
    "batteryLabel": "72V 28Ah",
    "batteryType": "72V 28Ah",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 75,
    "rangeMax": 80,
    "rangeText": "75-80 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "4-5 hrs",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Black",
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/united-sharp-pro_1347adeb.png",
    "imageKey": "united-sharp-pro",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 72V 28Ah",
      "Range: 75-80 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front disc, rear drum",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1200W motor, 72V 28Ah battery, 75-80 km range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 1200W motor, 72V 28Ah battery, 75-80 km range and 45-50 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-classy-max",
    "slug": "united-classy-max",
    "brand": "United",
    "model": "Classy Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76,
    "ampHours": 32,
    "batteryWh": 2432,
    "batteryLabel": "76V 32Ah",
    "batteryType": "76V 32Ah",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "image": "/assets/aistudio/united-classy-max_7599d233.png",
    "imageKey": "united-classy-max",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 76V 32Ah",
      "Range: 90-100 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 800W motor, 76V 32Ah battery, 90-100 km range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 800W motor, 76V 32Ah battery, 90-100 km range and 45-50 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-smart-pro",
    "slug": "united-smart-pro",
    "brand": "United",
    "model": "Smart Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 28,
    "batteryWh": 1680,
    "batteryLabel": "60V 28Ah",
    "batteryType": "60V 28Ah",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 65,
    "rangeMax": 70,
    "rangeText": "65-70 km",
    "topSpeed": "40-45 km/h",
    "chargeTime": "4-5 hrs",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Black",
      "White",
      "Grey"
    ],
    "image": "/assets/aistudio/united-smart-pro_313af66f.png",
    "imageKey": "united-smart-pro",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 28Ah",
      "Range: 65-70 km",
      "Top Speed: 40-45 km/h",
      "Brakes: Front disc, rear drum",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1000W motor, 60V 28Ah battery, 65-70 km range and 40-45 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, 60V 28Ah battery, 65-70 km range and 40-45 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-smart-max",
    "slug": "united-smart-max",
    "brand": "United",
    "model": "Smart Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah",
    "batteryType": "76.8V 30Ah",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "image": "/assets/aistudio/united-smart-max_c9f1b1ed.png",
    "imageKey": "united-smart-max",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 76.8V 30Ah",
      "Range: 90-100 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 800W motor, 76.8V 30Ah battery, 90-100 km range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 800W motor, 76.8V 30Ah battery, 90-100 km range and 45-50 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-max-z1",
    "slug": "united-sharp-max-z1",
    "brand": "United",
    "model": "Sharp Max Z1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76,
    "ampHours": 32,
    "batteryWh": 2432,
    "batteryLabel": "76V 32Ah",
    "batteryType": "76V 32Ah",
    "chemistry": "graphene",
    "motor": "1000W (site says 100W \u2014 typo as published)",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "50-55 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "image": "/assets/aistudio/united-sharp-max-z1_f6db30b8.png",
    "imageKey": "united-sharp-max-z1",
    "keyFeatures": [
      "Motor: 1000W (site says 100W \u2014 typo as published)",
      "Battery: 76V 32Ah",
      "Range: 90-100 km",
      "Top Speed: 50-55 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1000W (site says 100W \u2014 typo as published) motor, 76V 32Ah battery, 90-100 km range and 50-55 km/h top speed.",
    "notes": "Electric Scooter with 1000W (site says 100W \u2014 typo as published) motor, 76V 32Ah battery, 90-100 km range and 50-55 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-max",
    "slug": "united-sharp-max",
    "brand": "United",
    "model": "Sharp Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76,
    "ampHours": 30,
    "batteryWh": 2280,
    "batteryLabel": "76V 30Ah",
    "batteryType": "76V 30Ah",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "Not published",
    "brakes": "Front disc brake",
    "colors": [
      "Grey"
    ],
    "image": "/assets/aistudio/united-sharp-max_0841a504.png",
    "imageKey": "united-sharp-max",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 76V 30Ah",
      "Range: 90-100 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front disc brake",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1000W motor, 76V 30Ah battery, 90-100 km range and 45-50 km/h top speed.",
    "notes": "Electric Scooter with 1000W motor, 76V 30Ah battery, 90-100 km range and 45-50 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-x-pro",
    "slug": "united-sharp-x-pro",
    "brand": "United",
    "model": "Sharp X Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 35,
    "batteryWh": 2520,
    "batteryLabel": "72V 35Ah",
    "batteryType": "72V 35Ah",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "50-55 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "image": "/assets/aistudio/united-sharp-x-pro_668fa052.png",
    "imageKey": "united-sharp-x-pro",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 72V 35Ah",
      "Range: 90-100 km",
      "Top Speed: 50-55 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1500W motor, 72V 35Ah battery, 90-100 km range and 50-55 km/h top speed.",
    "notes": "Electric Scooter with 1500W motor, 72V 35Ah battery, 90-100 km range and 50-55 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-super-max",
    "slug": "united-sharp-super-max",
    "brand": "United",
    "model": "Sharp Super Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 40,
    "batteryWh": 3072,
    "batteryLabel": "76.8V 40Ah",
    "batteryType": "76.8V 40Ah",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 130,
    "rangeMax": 135,
    "rangeText": "130-135 km",
    "topSpeed": "50-55 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "colors": [
      "White",
      "Black"
    ],
    "image": "/assets/aistudio/united-sharp-super-max_c093b951.png",
    "imageKey": "united-sharp-super-max",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 76.8V 40Ah",
      "Range: 130-135 km",
      "Top Speed: 50-55 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1500W motor, 76.8V 40Ah battery, 130-135 km range and 50-55 km/h top speed.",
    "notes": "Electric Scooter with 1500W motor, 76.8V 40Ah battery, 130-135 km range and 50-55 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-bullet",
    "slug": "united-bullet",
    "brand": "United",
    "model": "Bullet",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "Lithium 72V 30Ah",
    "batteryType": "Lithium 72V 30Ah",
    "chemistry": "nmc",
    "motor": "2000W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "90-95 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "110 kg",
    "brakes": "Front disc, rear disc",
    "colors": [
      "Red"
    ],
    "image": "/assets/aistudio/united-bullet_e90d5e1f.png",
    "imageKey": "united-bullet",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: Lithium 72V 30Ah",
      "Range: 80-90 km",
      "Top Speed: 90-95 km/h",
      "Brakes: Front disc, rear disc",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/united-bullet/",
    "sourceName": "United Official",
    "note": "Electric Motorcycle with 2000W motor, Lithium 72V 30Ah battery, 80-90 km range and 90-95 km/h top speed.",
    "notes": "Electric Motorcycle with 2000W motor, Lithium 72V 30Ah battery, 80-90 km range and 90-95 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "united-sharp-premium-max",
    "slug": "united-sharp-premium-max",
    "brand": "United",
    "model": "Sharp Premium Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76,
    "ampHours": 32,
    "batteryWh": 2432,
    "batteryLabel": "76V 32Ah",
    "batteryType": "76V 32Ah",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "65-70 km/h",
    "chargeTime": "Not published",
    "brakes": "Disc brakes",
    "colors": [
      "Red",
      "Black",
      "White"
    ],
    "image": "/assets/aistudio/united-sharp-premium-max_d9e27d48.png",
    "imageKey": "united-sharp-premium-max",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 76V 32Ah",
      "Range: 90-100 km",
      "Top Speed: 65-70 km/h",
      "Brakes: Disc brakes",
      "No price published anywhere on site"
    ],
    "extraFeatures": "No price published anywhere on site",
    "source": "https://unitedmotorcycle.com.pk/",
    "sourceName": "United Official",
    "note": "Electric Scooter with 1500W motor, 76V 32Ah battery, 90-100 km range and 65-70 km/h top speed.",
    "notes": "Electric Scooter with 1500W motor, 76V 32Ah battery, 90-100 km range and 65-70 km/h top speed. | No price published anywhere on site"
  },
  {
    "id": "vlektra-bolt",
    "slug": "vlektra-bolt",
    "brand": "VLEKTRA",
    "model": "BOLT",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 529e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2740,
    "batteryLabel": "72V 38Ah LiFePO4 (2.74 kWh)",
    "batteryType": "72V 38Ah LiFePO4 (2.74 kWh)",
    "chemistry": "lfp",
    "motor": "3000 W BLDC hub motor (120 Nm torque)",
    "rangeMin": 150,
    "rangeMax": 150,
    "rangeText": "150 km",
    "topSpeed": "105 km/h",
    "chargeTime": "3.5 hrs",
    "weight": "130 kg (dry)",
    "brakes": "CBS brakes",
    "colors": [
      "BumbleBee",
      "Silver Fox",
      "Yellow"
    ],
    "image": "/assets/aistudio/vlektra-bolt_e2f148bf.png",
    "imageKey": "vlektra-bolt",
    "warranty": "Battery warranty 15 years",
    "keyFeatures": [
      "Motor: 3000 W BLDC hub motor (120 Nm torque)",
      "Battery: 72V 38Ah LiFePO4 (2.74 kWh)",
      "Range: 150 km",
      "Top Speed: 105 km/h",
      "Brakes: CBS brakes",
      "Battery warranty 15 years",
      "Sport modes",
      "tank storage",
      "Bluetooth sound"
    ],
    "extraFeatures": "Battery warranty 15 years; Sport modes; tank storage; Bluetooth sound",
    "source": "https://vlektra.com/product-bolt/",
    "sourceName": "VLEKTRA Official",
    "note": "Electric Motorcycle with 150 km range and 105 km/h top speed.",
    "notes": "Electric Motorcycle with 150 km range and 105 km/h top speed. | Battery warranty 15 years; Sport modes; tank storage; Bluetooth sound"
  },
  {
    "id": "vlektra-retro",
    "slug": "vlektra-retro",
    "brand": "VLEKTRA",
    "model": "RETRO",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 279e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 24,
    "batteryWh": 1720,
    "batteryLabel": "72V 24Ah LiFePO4 (1.72 kWh)",
    "batteryType": "72V 24Ah LiFePO4 (1.72 kWh)",
    "chemistry": "lfp",
    "motor": "1500 W hub motor (100 Nm torque)",
    "rangeMin": 110,
    "rangeMax": 110,
    "rangeText": "110 km",
    "topSpeed": "70 km/h",
    "chargeTime": "2.5 hrs",
    "weight": "130 kg (dry)",
    "brakes": "Front drum, Rear disc (CBS)",
    "colors": [
      "Matte Black"
    ],
    "image": "/assets/aistudio/vlektra-retro_cfb72598.png",
    "imageKey": "vlektra-retro",
    "warranty": "Battery warranty 10 years",
    "keyFeatures": [
      "Motor: 1500 W hub motor (100 Nm torque)",
      "Battery: 72V 24Ah LiFePO4 (1.72 kWh)",
      "Range: 110 km",
      "Top Speed: 70 km/h",
      "Brakes: Front drum, Rear disc (CBS)",
      "Battery warranty 10 years"
    ],
    "extraFeatures": "Battery warranty 10 years",
    "source": "https://vlektra.com/product-retro/",
    "sourceName": "VLEKTRA Official",
    "note": "Electric Motorcycle with 110 km range and 70 km/h top speed.",
    "notes": "Electric Motorcycle with 110 km range and 70 km/h top speed. | Battery warranty 10 years"
  },
  {
    "id": "vlektra-1969",
    "slug": "vlektra-1969",
    "brand": "VLEKTRA",
    "model": "1969",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 619e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2590,
    "batteryLabel": "72V 36Ah LiFePO4 (2.59 kWh)",
    "batteryType": "72V 36Ah LiFePO4 (2.59 kWh)",
    "chemistry": "lfp",
    "motor": "3000 W BLDC hub motor (120 Nm torque)",
    "rangeMin": 150,
    "rangeMax": 150,
    "rangeText": "150 km",
    "topSpeed": "105 km/h",
    "chargeTime": "3.5 hrs",
    "weight": "120 kg (dry)",
    "brakes": "CBS disc brakes front/rear",
    "colors": [
      "White",
      "Beige"
    ],
    "image": "/assets/aistudio/vlektra-1969_58929a22.png",
    "imageKey": "vlektra-1969",
    "warranty": "Battery warranty 15 years",
    "keyFeatures": [
      "Motor: 3000 W BLDC hub motor (120 Nm torque)",
      "Battery: 72V 36Ah LiFePO4 (2.59 kWh)",
      "Range: 150 km",
      "Top Speed: 105 km/h",
      "Brakes: CBS disc brakes front/rear",
      "Battery warranty 15 years"
    ],
    "extraFeatures": "Battery warranty 15 years",
    "source": "https://vlektra.com/product-1969/",
    "sourceName": "VLEKTRA Official",
    "note": "Electric Motorcycle with 150 km range and 105 km/h top speed.",
    "notes": "Electric Motorcycle with 150 km range and 105 km/h top speed. | Battery warranty 15 years"
  },
  {
    "id": "vlektra-bolt-dark",
    "slug": "vlektra-bolt-dark",
    "brand": "VLEKTRA",
    "model": "BOLT Dark",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 599e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2740,
    "batteryLabel": "72V 38Ah LiFePO4 (2.74 kWh)",
    "batteryType": "72V 38Ah LiFePO4 (2.74 kWh)",
    "chemistry": "lfp",
    "motor": "3000 W BLDC hub motor (120 Nm torque)",
    "rangeMin": 150,
    "rangeMax": 150,
    "rangeText": "150 km",
    "topSpeed": "105 km/h",
    "chargeTime": "3.5 hrs",
    "loadingCapacity": "200 kg",
    "brakes": "Front & rear dual piston caliper disc brakes + regenerative braking",
    "colors": [
      "Black (matte/gloss)"
    ],
    "image": "/assets/aistudio/vlektra-bolt-dark_721fb4ea.png",
    "imageKey": "vlektra-bolt-dark",
    "warranty": "Battery warranty 3 years / 30,000 km",
    "keyFeatures": [
      "Motor: 3000 W BLDC hub motor (120 Nm torque)",
      "Battery: 72V 38Ah LiFePO4 (2.74 kWh)",
      "Range: 150 km",
      "Top Speed: 105 km/h",
      "Brakes: Front & rear dual piston caliper disc brakes + regenerative braking",
      "Battery warranty 3 years / 30,000 km",
      "motor 2 years / 20,000 km",
      "USD front forks",
      "fake exhaust speakers with engine sound"
    ],
    "extraFeatures": "Battery warranty 3 years / 30,000 km; motor 2 years / 20,000 km; USD front forks; fake exhaust speakers with engine sound",
    "source": "https://vlektra.com/product-bolt-dark/",
    "sourceName": "VLEKTRA Official",
    "note": "Electric Motorcycle with 150 km range and 105 km/h top speed.",
    "notes": "Electric Motorcycle with 150 km range and 105 km/h top speed. | Battery warranty 3 years / 30,000 km; motor 2 years / 20,000 km; USD front forks; fake exhaust speakers with engine sound"
  },
  {
    "id": "vlektra-velocity-180",
    "slug": "vlektra-velocity-180",
    "brand": "VLEKTRA",
    "model": "VELOCITY 180",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 339e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2590,
    "batteryLabel": "72V 36Ah LiFePO4 (2.59 kWh)",
    "batteryType": "72V 36Ah LiFePO4 (2.59 kWh)",
    "chemistry": "lfp",
    "motor": "1500 W BLDC hub motor (100 Nm torque)",
    "rangeMin": 180,
    "rangeMax": 180,
    "rangeText": "180 km",
    "topSpeed": "70 km/h",
    "chargeTime": "3 hrs",
    "weight": "130 kg (dry)",
    "brakes": "Front drum, Rear disc (CBS)",
    "colors": [
      "Black"
    ],
    "image": "/assets/aistudio/vlektra-velocity-180_8582cb91.png",
    "imageKey": "vlektra-velocity-180",
    "warranty": "Battery warranty 15 years",
    "keyFeatures": [
      "Motor: 1500 W BLDC hub motor (100 Nm torque)",
      "Battery: 72V 36Ah LiFePO4 (2.59 kWh)",
      "Range: 180 km",
      "Top Speed: 70 km/h",
      "Brakes: Front drum, Rear disc (CBS)",
      "Battery warranty 15 years"
    ],
    "extraFeatures": "Battery warranty 15 years",
    "source": "https://vlektra.com/product-velocity-180/",
    "sourceName": "VLEKTRA Official",
    "note": "Electric Motorcycle with 180 km range and 70 km/h top speed.",
    "notes": "Electric Motorcycle with 180 km range and 70 km/h top speed. | Battery warranty 15 years"
  },
  {
    "id": "vlektra-v180se",
    "slug": "vlektra-v180se",
    "brand": "VLEKTRA",
    "model": "V180SE",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 399e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah LiFePO4, IP67",
    "batteryType": "72V 36Ah LiFePO4, IP67",
    "chemistry": "lfp",
    "motor": "2000 W BLDC hub motor (120 Nm torque)",
    "rangeMin": 180,
    "rangeMax": 180,
    "rangeText": "180 km",
    "topSpeed": "85 km/h",
    "chargeTime": "3.5 hrs",
    "weight": "105 kg (dry)",
    "brakes": "Dual piston caliper disc brakes (front & rear)",
    "colors": [
      "Blazing Red"
    ],
    "image": "/assets/aistudio/vlektra-v180se_f9584709.png",
    "imageKey": "vlektra-v180se",
    "keyFeatures": [
      "Motor: 2000 W BLDC hub motor (120 Nm torque)",
      "Battery: 72V 36Ah LiFePO4, IP67",
      "Range: 180 km",
      "Top Speed: 85 km/h",
      "Brakes: Dual piston caliper disc brakes (front & rear)"
    ],
    "source": "https://vlektra.com/product-v180se/",
    "sourceName": "VLEKTRA Official",
    "note": "Electric Motorcycle with 180 km range and 85 km/h top speed.",
    "notes": "Electric Motorcycle with 180 km range and 85 km/h top speed."
  },
  {
    "id": "yadea-osta",
    "slug": "yadea-osta",
    "brand": "YADEA",
    "model": "OSTA",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LFP (H/H+); 72V 45Ah LFP (P)",
    "batteryType": "72V 30Ah LFP (H/H+); 72V 45Ah LFP (P)",
    "chemistry": "lfp",
    "motor": "1500 W rated / 2750 W peak wheel hub motor (20 Nm torque)",
    "rangeMin": 70,
    "rangeMax": 70,
    "rangeText": "70 km WMTC (H); 120 km (H+); 180 km (P)",
    "topSpeed": "63 km/h (H+ limited to 49 km/h)",
    "chargeTime": "6-8 hrs",
    "brakes": "F: Disc; R: Drum (H) / F&R: Disc (H+, P)",
    "image": "/assets/aistudio/yadea-osta_61b88853.png",
    "imageKey": "yadea-osta",
    "keyFeatures": [
      "Motor: 1500 W rated / 2750 W peak wheel hub motor (20 Nm torque)",
      "Battery: 72V 30Ah LFP (H/H+); 72V 45Ah LFP (P)",
      "Range: 70 km WMTC (H); 120 km (H+); 180 km (P)",
      "Top Speed: 63 km/h (H+ limited to 49 km/h)",
      "Brakes: F: Disc; R: Drum (H) / F&R: Disc (H+, P)",
      "IPX7 waterproof motor",
      "TFT display (H+/P)",
      "keyless entry",
      "variants H, H+, P + Battery Swap version"
    ],
    "extraFeatures": "IPX7 waterproof motor; TFT display (H+/P); keyless entry; variants H, H+, P + Battery Swap version",
    "source": "https://yadea.com/electric-scooter/osta",
    "sourceName": "YADEA Official",
    "note": "Premium neo-retro urban electric scooter; 1500W hub motor, up to 180 km range (P variant).",
    "notes": "Premium neo-retro urban electric scooter; 1500W hub motor, up to 180 km range (P variant). | IPX7 waterproof motor; TFT display (H+/P); keyless entry; variants H, H+, P + Battery Swap version"
  },
  {
    "id": "yadea-keeness",
    "slug": "yadea-keeness",
    "brand": "YADEA",
    "model": "Keeness",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "Dual 72V 32Ah lithium",
    "batteryType": "Dual 72V 32Ah lithium",
    "chemistry": "nmc",
    "motor": "11 kW mid-drive",
    "rangeMin": 129,
    "rangeMax": 129,
    "rangeText": "129 km",
    "topSpeed": "100 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "168 kg",
    "brakes": "Front & rear disc brakes with CBS",
    "colors": [
      "Black",
      "Grey",
      "White"
    ],
    "image": "/assets/aistudio/yadea-keeness_87072e16.png",
    "imageKey": "yadea-keeness",
    "keyFeatures": [
      "Motor: 11 kW mid-drive",
      "Battery: Dual 72V 32Ah lithium",
      "Range: 129 km",
      "Top Speed: 100 km/h",
      "Brakes: Front & rear disc brakes with CBS",
      "0-50 km/h in 3 sec",
      "280-300 Nm torque",
      "17-inch wheels"
    ],
    "extraFeatures": "0-50 km/h in 3 sec; 280-300 Nm torque; 17-inch wheels",
    "source": "https://yadea.com/electric-motorcycle/keeness",
    "sourceName": "YADEA Official",
    "note": "Electric Motorcycle with 11 kW mid-drive motor, dual 72V 32Ah lithium battery and 129 km range.",
    "notes": "Electric Motorcycle with 11 kW mid-drive motor, dual 72V 32Ah lithium battery and 129 km range. | 0-50 km/h in 3 sec; 280-300 Nm torque; 17-inch wheels"
  },
  {
    "id": "yadea-vekoo",
    "slug": "yadea-vekoo",
    "brand": "YADEA",
    "model": "VEKOO",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 23,
    "batteryWh": 1104,
    "batteryLabel": "48V 23Ah Graphene (E); 48V 22Ah (H, P)",
    "batteryType": "48V 23Ah Graphene (E); 48V 22Ah (H, P)",
    "chemistry": "graphene",
    "motor": "400 W rated / 1000 W peak wheel hub motor",
    "rangeMin": 65,
    "rangeMax": 65,
    "rangeText": "65 km",
    "topSpeed": "38 km/h",
    "chargeTime": "Not published",
    "brakes": "F&R drum brakes",
    "image": "/assets/aistudio/yadea-vekoo_c0cc5c0a.png",
    "imageKey": "yadea-vekoo",
    "keyFeatures": [
      "Motor: 400 W rated / 1000 W peak wheel hub motor",
      "Battery: 48V 23Ah Graphene (E); 48V 22Ah (H, P)",
      "Range: 65 km",
      "Top Speed: 38 km/h",
      "Brakes: F&R drum brakes",
      "Variants E, H, P (differ in smart features)",
      "hydraulic shock absorbers",
      "12-inch tyres",
      "LED headlight"
    ],
    "extraFeatures": "Variants E, H, P (differ in smart features); hydraulic shock absorbers; 12-inch tyres; LED headlight",
    "source": "https://yadea.com/electric-scooter/vekoo",
    "sourceName": "YADEA Official",
    "note": "Budget urban electric moped; 400W hub motor, 38 km/h top speed.",
    "notes": "Budget urban electric moped; 400W hub motor, 38 km/h top speed. | Variants E, H, P (differ in smart features); hydraulic shock absorbers; 12-inch tyres; LED headlight"
  },
  {
    "id": "yadea-ova",
    "slug": "yadea-ova",
    "brand": "YADEA",
    "model": "OVA",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 23,
    "batteryWh": 1380,
    "batteryLabel": "Graphene 60V 23Ah (PH/TH); 48V 23Ah (ID)",
    "batteryType": "Graphene 60V 23Ah (PH/TH); 48V 23Ah (ID)",
    "chemistry": "graphene",
    "motor": "600 W rated / 1440 W peak wheel hub motor",
    "rangeMin": 60,
    "rangeMax": 85,
    "rangeText": "60-85 km (variant-dependent; 71 km WMTC PH)",
    "topSpeed": "42 km/h",
    "chargeTime": "6-8 hrs",
    "brakes": "F: Disc; R: Drum",
    "colors": [
      "Red",
      "Olive Green",
      "Pink",
      "Sage",
      "Beige"
    ],
    "image": "/assets/aistudio/yadea-ova_b7f309ad.png",
    "imageKey": "yadea-ova",
    "warranty": "2-year battery warranty",
    "keyFeatures": [
      "Motor: 600 W rated / 1440 W peak wheel hub motor",
      "Battery: Graphene 60V 23Ah (PH/TH); 48V 23Ah (ID)",
      "Range: 60-85 km (variant-dependent; 71 km WMTC PH)",
      "Top Speed: 42 km/h",
      "Brakes: F: Disc; R: Drum",
      "TCS",
      "GPS tracking",
      "keyless start",
      "2-year battery warranty"
    ],
    "extraFeatures": "TCS; GPS tracking; keyless start; 2-year battery warranty",
    "source": "https://yadea.com/electric-scooter/ova",
    "sourceName": "YADEA Official",
    "note": "Retro urban electric scooter; 600W hub motor, Graphene battery.",
    "notes": "Retro urban electric scooter; 600W hub motor, Graphene battery. | TCS; GPS tracking; keyless start; 2-year battery warranty"
  },
  {
    "id": "yadea-kemper",
    "slug": "yadea-kemper",
    "brand": "YADEA",
    "model": "Kemper",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 320,
    "ampHours": 20,
    "batteryWh": 6400,
    "batteryLabel": "320V 20Ah LiFePO4 (6.4 kWh, CATL)",
    "batteryType": "320V 20Ah LiFePO4 (6.4 kWh, CATL)",
    "chemistry": "lfp",
    "motor": "23 kW continuous / 40 kW peak mid-drive motor (570 Nm wheel torque)",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km claimed (60 km at 100 km/h)",
    "topSpeed": "160 km/h",
    "chargeTime": "0-80% in 10 min (DC fast charging)",
    "brakes": "Brembo disc brakes front & rear, Bosch ABS + TCS",
    "image": "/assets/aistudio/yadea-kemper_05842337.png",
    "imageKey": "yadea-kemper",
    "keyFeatures": [
      "Motor: 23 kW continuous / 40 kW peak mid-drive motor (570 Nm wheel torque)",
      "Battery: 320V 20Ah LiFePO4 (6.4 kWh, CATL)",
      "Range: 80 km claimed (60 km at 100 km/h)",
      "Top Speed: 160 km/h",
      "Brakes: Brembo disc brakes front & rear, Bosch ABS + TCS",
      "0-100 km/h in 4.9 sec",
      "7-inch TFT display",
      "dash cam",
      "tyre pressure monitoring",
      "L3e-A2 homologation"
    ],
    "extraFeatures": "0-100 km/h in 4.9 sec; 7-inch TFT display; dash cam; tyre pressure monitoring; L3e-A2 homologation",
    "source": "https://yadea.com/electric-motorcycle/kemper",
    "sourceName": "YADEA Official",
    "note": "High-performance naked electric motorcycle; 40 kW peak, 160 km/h, 10-min 0-80% charging.",
    "notes": "High-performance naked electric motorcycle; 40 kW peak, 160 km/h, 10-min 0-80% charging. | 0-100 km/h in 4.9 sec; 7-inch TFT display; dash cam; tyre pressure monitoring; L3e-A2 homologation"
  },
  {
    "id": "yadea-omee",
    "slug": "yadea-omee",
    "brand": "YADEA",
    "model": "OMEE",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 30,
    "batteryWh": 1440,
    "batteryLabel": "48V 30Ah Lithium (1.44 kWh)",
    "batteryType": "48V 30Ah Lithium (1.44 kWh)",
    "chemistry": "nmc",
    "motor": "1000 W hub motor",
    "rangeMin": 89,
    "rangeMax": 89,
    "rangeText": "89 km (@30 km/h)",
    "topSpeed": "48 km/h",
    "chargeTime": "6-8 hrs",
    "brakes": "Disc + regenerative braking",
    "colors": [
      "Strawberry Smoothie",
      "Mango Cheese Foam",
      "Mint Slush",
      "Oolong Macchiato",
      "Tropical Fruit Tea",
      "Matcha Latte",
      "Classic Cold Brew"
    ],
    "image": "/assets/aistudio/yadea-omee_3b86ca2e.png",
    "imageKey": "yadea-omee",
    "warranty": "3-year/30,000 km battery warranty",
    "keyFeatures": [
      "Motor: 1000 W hub motor",
      "Battery: 48V 30Ah Lithium (1.44 kWh)",
      "Range: 89 km (@30 km/h)",
      "Top Speed: 48 km/h",
      "Brakes: Disc + regenerative braking",
      "TCS, Hill Hold/Descent Control",
      "4.3-inch TFT display",
      "EASYGO smart unlock",
      "3-year/30,000 km battery warranty"
    ],
    "extraFeatures": "TCS, Hill Hold/Descent Control; 4.3-inch TFT display; EASYGO smart unlock; 3-year/30,000 km battery warranty",
    "source": "https://yadea.com/electric-scooter/omee",
    "sourceName": "YADEA Official",
    "note": "Compact retro-styled urban electric scooter; 1000W hub motor, 89 km range.",
    "notes": "Compact retro-styled urban electric scooter; 1000W hub motor, 89 km range. | TCS, Hill Hold/Descent Control; 4.3-inch TFT display; EASYGO smart unlock; 3-year/30,000 km battery warranty"
  },
  {
    "id": "yadea-velax",
    "slug": "yadea-velax",
    "brand": "YADEA",
    "model": "VELAX",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LiFePO4 (H variant)",
    "batteryType": "72V 30Ah LiFePO4 (H variant)",
    "chemistry": "lfp",
    "motor": "2000 W rated / 3200 W peak wheel hub motor (172 Nm torque)",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km WMTC (H); up to 105 km claimed",
    "topSpeed": "65 km/h (H; 62 km/h in PK/MY listings)",
    "chargeTime": "6 hrs to 80% / 8 hrs full",
    "weight": "95 kg (dry)",
    "loadingCapacity": "250 kg",
    "brakes": "F&R disc brakes with CBS",
    "colors": [
      "Black",
      "Grey"
    ],
    "image": "/assets/aistudio/yadea-velax_ed7f86ee.png",
    "imageKey": "yadea-velax",
    "keyFeatures": [
      "Motor: 2000 W rated / 3200 W peak wheel hub motor (172 Nm torque)",
      "Battery: 72V 30Ah LiFePO4 (H variant)",
      "Range: 90 km WMTC (H); up to 105 km claimed",
      "Top Speed: 65 km/h (H; 62 km/h in PK/MY listings)",
      "Brakes: F&R disc brakes with CBS",
      "Variants E (Graphene 72V 38Ah, 120 km WMTC), H (LFP 72V 30Ah), U (dual 74V 28Ah, 4900W peak, 80 km/h), Fast Charging (76V 30Ah LFP, 80% in 20 min)",
      "IPX7"
    ],
    "extraFeatures": "Variants E (Graphene 72V 38Ah, 120 km WMTC), H (LFP 72V 30Ah), U (dual 74V 28Ah, 4900W peak, 80 km/h), Fast Charging (76V 30Ah LFP, 80% in 20 min); IPX7",
    "source": "https://yadea.com/electric-scooter/velax",
    "sourceName": "YADEA Official",
    "note": "Mid-premium electric scooter; 2000W motor, LFP battery, up to 105 km range.",
    "notes": "Mid-premium electric scooter; 2000W motor, LFP battery, up to 105 km range. | Variants E (Graphene 72V 38Ah, 120 km WMTC), H (LFP 72V 30Ah), U (dual 74V 28Ah, 4900W peak, 80 km/h), Fast Charging (76V 30Ah LFP, 80% in 20 min); IPX7"
  },
  {
    "id": "yadea-trooper-01-plus",
    "slug": "yadea-trooper-01-plus",
    "brand": "YADEA",
    "model": "TROOPER-01 PLUS",
    "category": "E-Bicycle",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 20,
    "batteryWh": 960,
    "batteryLabel": "48V 20Ah Lithium (960 Wh, LG cells)",
    "batteryType": "48V 20Ah Lithium (960 Wh, LG cells)",
    "chemistry": "nmc",
    "motor": "750 W rated / 1000 W peak rear hub motor (75 Nm torque)",
    "rangeMin": 65,
    "rangeMax": 65,
    "rangeText": "65 km (theoretical)",
    "topSpeed": "32 km/h (20 mph)",
    "chargeTime": "5-5.5 hrs (4A charger)",
    "weight": "36.5 kg (with battery)",
    "loadingCapacity": "150 kg",
    "brakes": "Front & rear 180 mm hydraulic disc brakes + EBS power cutoff",
    "colors": [
      "Black",
      "Desert Yellow"
    ],
    "image": "/assets/aistudio/yadea-trooper-01-plus_b4bf0742.png",
    "imageKey": "yadea-trooper-01-plus",
    "keyFeatures": [
      "Motor: 750 W rated / 1000 W peak rear hub motor (75 Nm torque)",
      "Battery: 48V 20Ah Lithium (960 Wh, LG cells)",
      "Range: 65 km (theoretical)",
      "Top Speed: 32 km/h (20 mph)",
      "Brakes: Front & rear 180 mm hydraulic disc brakes + EBS power cutoff",
      "Cadence sensor, ECO/MID/HIGH modes",
      "20x4.0-inch fat tyres",
      "RST inverted front fork",
      "IP65 electrics"
    ],
    "extraFeatures": "Cadence sensor, ECO/MID/HIGH modes; 20x4.0-inch fat tyres; RST inverted front fork; IP65 electrics",
    "source": "https://yadea.com/electric-bicycle/TrooperPlus",
    "sourceName": "YADEA Official",
    "note": "Retro cruiser e-bike; 750W hub motor, 960Wh battery, 65 km range.",
    "notes": "Retro cruiser e-bike; 750W hub motor, 960Wh battery, 65 km range. | Cadence sensor, ECO/MID/HIGH modes; 20x4.0-inch fat tyres; RST inverted front fork; IP65 electrics"
  },
  {
    "id": "yadea-gt80",
    "slug": "yadea-gt80",
    "brand": "YADEA",
    "model": "GT80",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 50,
    "batteryWh": 3600,
    "batteryLabel": "72V 50Ah LFP (3.6 kWh); optional +30Ah dual battery",
    "batteryType": "72V 50Ah LFP (3.6 kWh); optional +30Ah dual battery",
    "chemistry": "lfp",
    "motor": "3000 W rated / 5000 W peak wheel hub motor (150 Nm torque)",
    "rangeMin": 150,
    "rangeMax": 150,
    "rangeText": "150 km (single battery; up to 190 km WMTC dual battery)",
    "topSpeed": "80 km/h (85 km/h ID variant)",
    "chargeTime": "7-8 hrs (4-5 hrs per battery, ID)",
    "brakes": "Front & rear disc brakes with CBS",
    "colors": [
      "Black with Neon Green",
      "Grey with Orange",
      "Blue"
    ],
    "image": "/assets/aistudio/yadea-gt80_d88567ad.png",
    "imageKey": "yadea-gt80",
    "warranty": "battery 3yr/50,000 km warranty",
    "keyFeatures": [
      "Motor: 3000 W rated / 5000 W peak wheel hub motor (150 Nm torque)",
      "Battery: 72V 50Ah LFP (3.6 kWh); optional +30Ah dual battery",
      "Range: 150 km (single battery; up to 190 km WMTC dual battery)",
      "Top Speed: 80 km/h (85 km/h ID variant)",
      "Brakes: Front & rear disc brakes with CBS",
      "37L storage",
      "TFT display",
      "traction control, hill hold/descent, cruise control",
      "battery 3yr/50,000 km warranty"
    ],
    "extraFeatures": "37L storage; TFT display; traction control, hill hold/descent, cruise control; battery 3yr/50,000 km warranty",
    "source": "https://yadea.com/electric-scooter/gt80",
    "sourceName": "YADEA Official",
    "note": "Premium electric maxi-scooter; 5 kW peak, 150 km range, TCS/HHC/HDC.",
    "notes": "Premium electric maxi-scooter; 5 kW peak, 150 km range, TCS/HHC/HDC. | 37L storage; TFT display; traction control, hill hold/descent, cruise control; battery 3yr/50,000 km warranty"
  },
  {
    "id": "yadea-gs70",
    "slug": "yadea-gs70",
    "brand": "YADEA",
    "model": "GS70",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LFP (2.16 kWh)",
    "batteryType": "72V 30Ah LFP (2.16 kWh)",
    "chemistry": "lfp",
    "motor": "1500 W rated / 2800 W peak wheel hub motor (105 Nm torque)",
    "rangeMin": 81,
    "rangeMax": 81,
    "rangeText": "81 km (yadea.com; up to 105 km claimed in Nepal)",
    "topSpeed": "55 km/h (65 km/h ID variant)",
    "chargeTime": "6 hrs",
    "brakes": "F&R disc brakes (+CBS per ID listing)",
    "colors": [
      "White",
      "Black",
      "Gray"
    ],
    "image": "/assets/aistudio/yadea-gs70_c173a037.png",
    "imageKey": "yadea-gs70",
    "warranty": "battery 3yr/50,000 km warranty",
    "keyFeatures": [
      "Motor: 1500 W rated / 2800 W peak wheel hub motor (105 Nm torque)",
      "Battery: 72V 30Ah LFP (2.16 kWh)",
      "Range: 81 km (yadea.com; up to 105 km claimed in Nepal)",
      "Top Speed: 55 km/h (65 km/h ID variant)",
      "Brakes: F&R disc brakes (+CBS per ID listing)",
      "TTFAR energy recovery",
      "battery 3yr/50,000 km warranty",
      "motor 2yr/20,000 km"
    ],
    "extraFeatures": "TTFAR energy recovery; battery 3yr/50,000 km warranty; motor 2yr/20,000 km",
    "source": "https://yadea.com/electric-scooter/gs70",
    "sourceName": "YADEA Official",
    "note": "Smart everyday electric scooter; 1500W motor, LFP battery, 81 km range.",
    "notes": "Smart everyday electric scooter; 1500W motor, LFP battery, 81 km range. | TTFAR energy recovery; battery 3yr/50,000 km warranty; motor 2yr/20,000 km"
  },
  {
    "id": "yadea-gs80",
    "slug": "yadea-gs80",
    "brand": "YADEA",
    "model": "GS80",
    "category": "Electric Two-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 50,
    "batteryWh": 3600,
    "batteryLabel": "72V 50Ah LFP (3.6 kWh)",
    "batteryType": "72V 50Ah LFP (3.6 kWh)",
    "chemistry": "lfp",
    "motor": "3000 W rated / 5000 W peak wheel hub motor (145 Nm torque)",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km",
    "topSpeed": "85 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "97 kg",
    "loadingCapacity": "200 kg",
    "brakes": "F&R disc brakes, dual-channel ABS + TCS",
    "colors": [
      "White",
      "Gray",
      "Black"
    ],
    "image": "/assets/aistudio/yadea-gs80_b426fa5d.png",
    "imageKey": "yadea-gs80",
    "keyFeatures": [
      "Motor: 3000 W rated / 5000 W peak wheel hub motor (145 Nm torque)",
      "Battery: 72V 50Ah LFP (3.6 kWh)",
      "Range: 80 km",
      "Top Speed: 85 km/h",
      "Brakes: F&R disc brakes, dual-channel ABS + TCS",
      "TFT dashboard",
      "auto light-sensing headlight",
      "non-removable battery"
    ],
    "extraFeatures": "TFT dashboard; auto light-sensing headlight; non-removable battery",
    "source": "https://yadea.com/electric-scooter/gs80",
    "sourceName": "YADEA Official",
    "note": "Flagship smart urban electric scooter; 3000W motor, 85 km/h, ABS + TCS.",
    "notes": "Flagship smart urban electric scooter; 3000W motor, 85 km/h, ABS + TCS. | TFT dashboard; auto light-sensing headlight; non-removable battery"
  },
  {
    "id": "yj-future-azadi-c1",
    "slug": "yj-future-azadi-c1",
    "brand": "YJ Future",
    "model": "Azadi C1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 189e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V",
    "batteryType": "76.8V",
    "chemistry": "graphene",
    "motor": "1000-1200W BLDC",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "50 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; 1.5 units per full charge)",
    "loadingCapacity": "120 kg",
    "brakes": "Disc/drum brakes",
    "security": "Keyless start, anti-theft alarm",
    "colors": [
      "Red/Black/Blue"
    ],
    "image": "/assets/aistudio/yj-azadi-c1_39a0e737.png",
    "imageKey": "yj-azadi-c1",
    "warranty": "Battery warranty 36 months",
    "keyFeatures": [
      "Motor: 1000-1200W BLDC",
      "Battery: 76.8V",
      "Range: 70-90 km",
      "Top Speed: 50 km/h",
      "Brakes: Disc/drum brakes",
      "Battery warranty 36 months",
      "Motor warranty 24 months",
      "Prices: Rs 189,000-219,000"
    ],
    "extraFeatures": "Battery warranty 36 months; Motor warranty 24 months; Prices: Rs 189,000-219,000",
    "source": "https://yjfuture.pk/product/yj-future-azadi-c1/",
    "sourceName": "YJ Future Official",
    "note": "Electric Scooter with 1000-1200W BLDC motor, 76.8V battery, 70-90 km range and 50 km/h top speed.",
    "notes": "Electric Scooter with 1000-1200W BLDC motor, 76.8V battery, 70-90 km range and 50 km/h top speed. | Battery warranty 36 months; Motor warranty 24 months; Prices: Rs 189,000-219,000"
  },
  {
    "id": "yj-future-s7",
    "slug": "yj-future-s7",
    "brand": "YJ Future",
    "model": "S7",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 159e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah",
    "batteryType": "60V 32Ah",
    "chemistry": "graphene",
    "motor": "800-1000W BLDC",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ)",
    "brakes": "Front & Rear Drum",
    "security": "Keyless start, anti-theft alarm",
    "colors": [
      "Black/Purple/Silver"
    ],
    "image": "/assets/aistudio/yj-s7_003fceea.png",
    "imageKey": "yj-s7",
    "warranty": "18 months warranty (motor, controller & battery)",
    "keyFeatures": [
      "Motor: 800-1000W BLDC",
      "Battery: 60V 32Ah",
      "Range: 70-90 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front & Rear Drum",
      "18 months warranty (motor, controller & battery)"
    ],
    "extraFeatures": "18 months warranty (motor, controller & battery)",
    "source": "https://yjfuture.pk/product/yj-future-s7/",
    "sourceName": "YJ Future Official",
    "note": "Electric scooter for university students; 800-1000W BLDC motor, 60V 32Ah battery, 70-90 km range, 45-50 km/h top speed.",
    "notes": "Electric scooter for university students; 800-1000W BLDC motor, 60V 32Ah battery, 70-90 km range, 45-50 km/h top speed. | 18 months warranty (motor, controller & battery)"
  },
  {
    "id": "yj-future-twister",
    "slug": "yj-future-twister",
    "brand": "YJ Future",
    "model": "Twister",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 167e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah Graphene Chilwee / 73.6V 30Ah LFP",
    "batteryType": "60V 32Ah Graphene Chilwee / 73.6V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "1000W BLDC",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; PakWheels lists ~6h)",
    "brakes": "Front Disc Brake",
    "security": "Keyless start, anti-theft alarm",
    "colors": [
      "Blue/White/Zinc"
    ],
    "image": "/assets/aistudio/yj-twister_b60fc887.png",
    "imageKey": "yj-twister",
    "warranty": "18 months motor & battery warranty",
    "keyFeatures": [
      "Motor: 1000W BLDC",
      "Battery: 60V 32Ah Graphene Chilwee / 73.6V 30Ah LFP",
      "Range: 70-90 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Front Disc Brake",
      "18 months motor & battery warranty",
      "10-inch tubeless tyres",
      "hydraulic suspension"
    ],
    "extraFeatures": "18 months motor & battery warranty; 10-inch tubeless tyres; hydraulic suspension",
    "source": "https://yjfuture.pk/product/yj-future-twister/",
    "sourceName": "YJ Future Official",
    "note": "Electric scooter for students/commuters; 1000W BLDC motor, Graphene 60V 32Ah or LFP 73.6V 30Ah battery, 70-90 km range, 45-50 km/h top speed.",
    "notes": "Electric scooter for students/commuters; 1000W BLDC motor, Graphene 60V 32Ah or LFP 73.6V 30Ah battery, 70-90 km range, 45-50 km/h top speed. | 18 months motor & battery warranty; 10-inch tubeless tyres; hydraulic suspension"
  },
  {
    "id": "yj-future-eco",
    "slug": "yj-future-eco",
    "brand": "YJ Future",
    "model": "ECO",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 23e4,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 23,
    "batteryWh": 1380,
    "batteryLabel": "60V 23Ah Graphene Chilwee",
    "batteryType": "60V 23Ah Graphene Chilwee",
    "chemistry": "graphene",
    "motor": "650W BLDC",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km",
    "topSpeed": "30-35 km/h",
    "chargeTime": "Approx. 6 hours (PakWheels; not stated on official page)",
    "brakes": "Front Disc + Rear Drum",
    "security": "Keyless start, anti-theft alarm",
    "colors": [
      "Blue/Grey"
    ],
    "image": "/assets/aistudio/yj-eco_0c925d7d.png",
    "imageKey": "yj-eco",
    "warranty": "18 months motor + battery warranty",
    "keyFeatures": [
      "Motor: 650W BLDC",
      "Battery: 60V 23Ah Graphene Chilwee",
      "Range: 50-60 km",
      "Top Speed: 30-35 km/h",
      "Brakes: Front Disc + Rear Drum",
      "18 months motor + battery warranty",
      "3-wheel",
      "CAE-optimized cold-rolled steel frame",
      "10-inch tubeless tyres"
    ],
    "extraFeatures": "18 months motor + battery warranty; 3-wheel; CAE-optimized cold-rolled steel frame; 10-inch tubeless tyres",
    "source": "https://yjfuture.pk/product/yj-future-eco/",
    "sourceName": "YJ Future Official",
    "note": "3-wheel electric scooter for disabled persons, senior citizens and adults needing extra stability; 650W BLDC motor, 60V 23Ah Graphene battery, 50-60 km range, 30-35 km/h top speed.",
    "notes": "3-wheel electric scooter for disabled persons, senior citizens and adults needing extra stability; 650W BLDC motor, 60V 23Ah Graphene battery, 50-60 km range, 30-35 km/h top speed. | 18 months motor + battery warranty; 3-wheel; CAE-optimized cold-rolled steel frame; 10-inch tubeless tyres"
  },
  {
    "id": "yj-future-zippy-e1",
    "slug": "yj-future-zippy-e1",
    "brand": "YJ Future",
    "model": "Zippy E1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 13e4,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 23,
    "batteryWh": 1100,
    "batteryLabel": "48V 23Ah Graphene Chilwee (1.1 kWh)",
    "batteryType": "48V 23Ah Graphene Chilwee (1.1 kWh)",
    "chemistry": "graphene",
    "motor": "600W BLDC",
    "rangeMin": 40,
    "rangeMax": 50,
    "rangeText": "40-50 km",
    "topSpeed": "35-40 km/h",
    "chargeTime": "5-6 hours",
    "weight": "60 kg",
    "brakes": "Front Disc, Rear Drum",
    "colors": [
      "Black/Silver/Zinc"
    ],
    "image": "/assets/aistudio/yj-zippy-e1_9e94067a.png",
    "imageKey": "yj-zippy-e1",
    "warranty": "15-month battery warranty",
    "keyFeatures": [
      "Motor: 600W BLDC",
      "Battery: 48V 23Ah Graphene Chilwee (1.1 kWh)",
      "Range: 40-50 km",
      "Top Speed: 35-40 km/h",
      "Brakes: Front Disc, Rear Drum",
      "15-month battery warranty",
      "~1 unit per full charge",
      "10-inch wheels",
      "digital meter",
      "LED headlight"
    ],
    "extraFeatures": "15-month battery warranty; ~1 unit per full charge; 10-inch wheels; digital meter; LED headlight",
    "source": "https://yjfuture.pk/product/yj-future-zippy-e1/",
    "sourceName": "YJ Future Official",
    "note": "Compact entry-level electric scooter for short city trips; 600W BLDC motor, 48V 23Ah Graphene battery, 40-50 km range, 35-40 km/h top speed.",
    "notes": "Compact entry-level electric scooter for short city trips; 600W BLDC motor, 48V 23Ah Graphene battery, 40-50 km range, 35-40 km/h top speed. | 15-month battery warranty; ~1 unit per full charge; 10-inch wheels; digital meter; LED headlight"
  },
  {
    "id": "yj-future-mini-ev",
    "slug": "yj-future-mini-ev",
    "brand": "YJ Future",
    "model": "Mini EV",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah",
    "batteryType": "60V 32Ah",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km",
    "topSpeed": "35-40 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; not published per model)",
    "brakes": "Front Drum Brake",
    "image": "/assets/aistudio/yj-mini-ev_80ff59f1.png",
    "imageKey": "yj-mini-ev",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 32Ah",
      "Range: 50-60 km",
      "Top Speed: 35-40 km/h",
      "Brakes: Front Drum Brake",
      "3-wheel enclosed vehicle, seats 3",
      "digital meter",
      "price on inquiry"
    ],
    "extraFeatures": "3-wheel enclosed vehicle, seats 3; digital meter; price on inquiry",
    "source": "https://yjfuture.pk/",
    "sourceName": "YJ Future Official",
    "note": "Compact enclosed 3-wheel electric vehicle (Mini EV); 1000W motor, 60V 32Ah battery, 50-60 km range, 35-40 km/h top speed. Price on inquiry.",
    "notes": "Compact enclosed 3-wheel electric vehicle (Mini EV); 1000W motor, 60V 32Ah battery, 50-60 km range, 35-40 km/h top speed. Price on inquiry. | 3-wheel enclosed vehicle, seats 3; digital meter; price on inquiry"
  },
  {
    "id": "yj-future-cruise-z1",
    "slug": "yj-future-cruise-z1",
    "brand": "YJ Future",
    "model": "Cruise Z1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 199e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene Chilwee",
    "batteryType": "72V 32Ah Graphene Chilwee",
    "chemistry": "graphene",
    "motor": "1200-1500W Multi-Mode BLDC",
    "rangeMin": 70,
    "rangeMax": 100,
    "rangeText": "70-100 km",
    "topSpeed": "55-60 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; not published per model)",
    "brakes": "Front & Rear Disc Brakes",
    "security": "Keyless start, anti-theft alarm",
    "image": "/assets/aistudio/yj-cruise-z1_6b0e37bd.png",
    "imageKey": "yj-cruise-z1",
    "warranty": "Motor warranty 18 months",
    "keyFeatures": [
      "Motor: 1200-1500W Multi-Mode BLDC",
      "Battery: 72V 32Ah Graphene Chilwee",
      "Range: 70-100 km",
      "Top Speed: 55-60 km/h",
      "Brakes: Front & Rear Disc Brakes",
      "Motor warranty 18 months",
      "battery warranty 15 months",
      "tubeless pneumatic tyres",
      "hydraulic & telescopic suspension"
    ],
    "extraFeatures": "Motor warranty 18 months; battery warranty 15 months; tubeless pneumatic tyres; hydraulic & telescopic suspension",
    "source": "https://yjfuture.pk/product/yj-future-cruise-z1/",
    "sourceName": "YJ Future Official",
    "note": "Premium 1200-1500W multi-mode electric scooter; 72V 32Ah Graphene battery, 70-100 km range, 55-60 km/h top speed.",
    "notes": "Premium 1200-1500W multi-mode electric scooter; 72V 32Ah Graphene battery, 70-100 km range, 55-60 km/h top speed. | Motor warranty 18 months; battery warranty 15 months; tubeless pneumatic tyres; hydraulic & telescopic suspension"
  },
  {
    "id": "yj-future-cruise-z9",
    "slug": "yj-future-cruise-z9",
    "brand": "YJ Future",
    "model": "Cruise Z9",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 229e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah Graphene Chilwee / 76.8V 40Ah LFP",
    "batteryType": "72V 36Ah Graphene Chilwee / 76.8V 40Ah LFP",
    "chemistry": "lfp",
    "motor": "1500W BLDC",
    "rangeMin": 90,
    "rangeMax": 110,
    "rangeText": "90-110 km",
    "topSpeed": "50-60 km/h",
    "chargeTime": "5-6 hours",
    "brakes": "Front & Rear Disc Brakes",
    "security": "Keyless start, anti-theft alarm",
    "colors": [
      "Black/Blue/Red/Silver"
    ],
    "image": "/assets/aistudio/yj-cruise-z9_39a1faad.png",
    "imageKey": "yj-cruise-z9",
    "warranty": "Motor & controller warranty 18 months",
    "keyFeatures": [
      "Motor: 1500W BLDC",
      "Battery: 72V 36Ah Graphene Chilwee / 76.8V 40Ah LFP",
      "Range: 90-110 km",
      "Top Speed: 50-60 km/h",
      "Brakes: Front & Rear Disc Brakes",
      "Motor & controller warranty 18 months",
      "battery warranty 15 months",
      "~2 units per full charge",
      "12-inch wheels",
      "hydraulic/telescopic suspension"
    ],
    "extraFeatures": "Motor & controller warranty 18 months; battery warranty 15 months; ~2 units per full charge; 12-inch wheels; hydraulic/telescopic suspension",
    "source": "https://yjfuture.pk/product/cruise-z9",
    "sourceName": "YJ Future Official",
    "note": "City electric scooter; 1500W BLDC motor, 72V 36Ah Graphene or 76.8V 40Ah LFP battery, 90-110 km range, 50-60 km/h top speed.",
    "notes": "City electric scooter; 1500W BLDC motor, 72V 36Ah Graphene or 76.8V 40Ah LFP battery, 90-110 km range, 50-60 km/h top speed. | Motor & controller warranty 18 months; battery warranty 15 months; ~2 units per full charge; 12-inch wheels; hydraulic/telescopic suspension"
  },
  {
    "id": "yj-future-indus",
    "slug": "yj-future-indus",
    "brand": "YJ Future",
    "model": "Indus",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 95e3,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 20,
    "batteryWh": 960,
    "batteryLabel": "48V Graphene",
    "batteryType": "48V Graphene",
    "chemistry": "graphene",
    "motor": "400W",
    "rangeMin": 35,
    "rangeMax": 40,
    "rangeText": "35-40 km",
    "topSpeed": "35-40 km/h",
    "chargeTime": "Approx. 7 hours (PakWheels; not stated on official page)",
    "loadingCapacity": "50 kg",
    "brakes": "Drum Brakes",
    "colors": [
      "Black/Blue/Red/White"
    ],
    "image": "/assets/aistudio/yj-indus_51a54c91.png",
    "imageKey": "yj-indus",
    "warranty": "Battery warranty 6 months / 4000 km",
    "keyFeatures": [
      "Motor: 400W",
      "Battery: 48V Graphene",
      "Range: 35-40 km",
      "Top Speed: 35-40 km/h",
      "Brakes: Drum Brakes",
      "Battery warranty 6 months / 4000 km",
      "0.5 unit per charge"
    ],
    "extraFeatures": "Battery warranty 6 months / 4000 km; 0.5 unit per charge",
    "source": "https://yjfuture.pk/product/yj-future-indus",
    "sourceName": "YJ Future Official",
    "note": "Budget electric scooter for students; 400W motor, 48V Graphene battery, 35-40 km range, 35-40 km/h top speed.",
    "notes": "Budget electric scooter for students; 400W motor, 48V Graphene battery, 35-40 km range, 35-40 km/h top speed. | Battery warranty 6 months / 4000 km; 0.5 unit per charge"
  },
  {
    "id": "yj-future-azadi-pro",
    "slug": "yj-future-azadi-pro",
    "brand": "YJ Future",
    "model": "Azadi Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 184e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah Graphene / 60V 32Ah Lithium",
    "batteryType": "60V 32Ah Graphene / 60V 32Ah Lithium",
    "chemistry": "graphene",
    "motor": "1000W BLDC",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "5-6 hours (PakWheels)",
    "brakes": "Disc / Drum Braking System",
    "security": "Keyless start, anti-theft alarm",
    "colors": [
      "Black/Blue/Red"
    ],
    "image": "/assets/aistudio/yj-azadi-pro_94faf728.png",
    "imageKey": "yj-azadi-pro",
    "keyFeatures": [
      "Motor: 1000W BLDC",
      "Battery: 60V 32Ah Graphene / 60V 32Ah Lithium",
      "Range: 70-90 km",
      "Top Speed: 45-50 km/h",
      "Brakes: Disc / Drum Braking System",
      "Price range Rs 184,000-229,000 by battery variant",
      "1.5 units per full charge"
    ],
    "extraFeatures": "Price range Rs 184,000-229,000 by battery variant; 1.5 units per full charge",
    "source": "https://yjfuture.pk/product/yj-future-azadi-pro/",
    "sourceName": "YJ Future Official",
    "note": "Electric scooter; 1000W BLDC motor, 60V 32Ah Graphene or Lithium battery, 70-90 km range, 45-50 km/h top speed.",
    "notes": "Electric scooter; 1000W BLDC motor, 60V 32Ah Graphene or Lithium battery, 70-90 km range, 45-50 km/h top speed. | Price range Rs 184,000-229,000 by battery variant; 1.5 units per full charge"
  },
  {
    "id": "yj-future-mini-ev-pro",
    "slug": "yj-future-mini-ev-pro",
    "brand": "YJ Future",
    "model": "MINI EV PRO",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene",
    "batteryType": "72V 32Ah Graphene",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 50,
    "rangeMax": 60,
    "rangeText": "50-60 km",
    "topSpeed": "35-40 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; not published per model)",
    "brakes": "Drum Brakes",
    "image": "/assets/aistudio/yj-mini-ev-pro_54b4ba04.png",
    "imageKey": "yj-mini-ev-pro",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 72V 32Ah Graphene",
      "Range: 50-60 km",
      "Top Speed: 35-40 km/h",
      "Brakes: Drum Brakes",
      "4-door enclosed 3-wheeler with solar system",
      "digital meter",
      "price on inquiry"
    ],
    "extraFeatures": "4-door enclosed 3-wheeler with solar system; digital meter; price on inquiry",
    "source": "https://yjfuture.pk/",
    "sourceName": "YJ Future Official",
    "note": "Compact enclosed 4-door 3-wheel electric vehicle (Mini EV Pro); 1000W motor, 72V 32Ah Graphene battery, 50-60 km range, 35-40 km/h top speed. Price on inquiry.",
    "notes": "Compact enclosed 4-door 3-wheel electric vehicle (Mini EV Pro); 1000W motor, 72V 32Ah Graphene battery, 50-60 km range, 35-40 km/h top speed. Price on inquiry. | 4-door enclosed 3-wheeler with solar system; digital meter; price on inquiry"
  },
  {
    "id": "yj-future-cruise-x7",
    "slug": "yj-future-cruise-x7",
    "brand": "YJ Future",
    "model": "Cruise X7",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 30,
    "batteryWh": 2304,
    "batteryLabel": "76.8V 30Ah LFP",
    "batteryType": "76.8V 30Ah LFP",
    "chemistry": "lfp",
    "motor": "1500W",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km",
    "topSpeed": "60 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; not published per model)",
    "brakes": "Front & Rear Disc Brakes",
    "security": "One-click start, remote alarm",
    "colors": [
      "Black (with green accents \u2014 per launch posts",
      "no official colour list)"
    ],
    "image": "/assets/aistudio/yj-cruise-x7_fee1c061.png",
    "imageKey": "yj-cruise-x7",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 76.8V 30Ah LFP",
      "Range: 70-90 km",
      "Top Speed: 60 km/h",
      "Brakes: Front & Rear Disc Brakes",
      "Digital meter",
      "price on inquiry"
    ],
    "extraFeatures": "Digital meter; price on inquiry",
    "source": "https://yjfuture.pk/",
    "sourceName": "YJ Future Official",
    "note": "Electric scooter; 1500W motor, 76.8V 30Ah LFP battery, 70-90 km range, 60 km/h top speed. Price on inquiry.",
    "notes": "Electric scooter; 1500W motor, 76.8V 30Ah LFP battery, 70-90 km range, 60 km/h top speed. Price on inquiry. | Digital meter; price on inquiry"
  },
  {
    "id": "yj-future-azadi",
    "slug": "yj-future-azadi",
    "brand": "YJ Future",
    "model": "Azadi",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah Graphene",
    "batteryType": "60V 26Ah Graphene",
    "chemistry": "graphene",
    "motor": "1000W",
    "rangeMin": 70,
    "rangeMax": 80,
    "rangeText": "70-80 km",
    "topSpeed": "50-60 km/h",
    "chargeTime": "5-6 hours (brand shop FAQ; not confirmed per model)",
    "loadingCapacity": "80 kg",
    "brakes": "Disc Brakes",
    "colors": [
      "Red/Black/Blue/Gray"
    ],
    "image": "/assets/aistudio/yj-azadi_caa0d0b6.png",
    "imageKey": "yj-azadi",
    "warranty": "12 months warranty (motor, controller & battery)",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 26Ah Graphene",
      "Range: 70-80 km",
      "Top Speed: 50-60 km/h",
      "Brakes: Disc Brakes",
      "12 months warranty (motor, controller & battery)",
      "1.5 units per charge"
    ],
    "extraFeatures": "12 months warranty (motor, controller & battery); 1.5 units per charge",
    "source": "https://yjfuture.pk/product/yj-future-azadi/",
    "sourceName": "YJ Future Official",
    "note": "Affordable electric scooter; 1000W motor, 60V 26Ah Graphene battery, 70-80 km range, 50-60 km/h top speed.",
    "notes": "Affordable electric scooter; 1000W motor, 60V 26Ah Graphene battery, 70-80 km range, 50-60 km/h top speed. | 12 months warranty (motor, controller & battery); 1.5 units per charge"
  },
  {
    "id": "zhongfa-ev-z-tron",
    "slug": "zhongfa-ev-z-tron",
    "brand": "Zhongfa EV",
    "model": "Z-Tron",
    "category": "Electric Bike",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah Li-Battery",
    "batteryType": "72V 30Ah Li-Battery",
    "chemistry": "nmc",
    "motor": "1500W",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80+ km",
    "topSpeed": "60+ km/h",
    "chargeTime": "2-3 hrs",
    "loadingCapacity": "170+ kg",
    "brakes": "Front & rear disc",
    "colors": [
      "Orange",
      "Black",
      "Ash Gray"
    ],
    "image": "/assets/aistudio/zhongfa-z-tron_b18597b5.png",
    "imageKey": "zhongfa-z-tron",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 72V 30Ah Li-Battery",
      "Range: 80+ km",
      "Top Speed: 60+ km/h",
      "Brakes: Front & rear disc"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/z-tron",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 80+ km range and 60+ km/h top speed.",
    "notes": "Electric Bike with 80+ km range and 60+ km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-007",
    "slug": "zhongfa-ev-007",
    "brand": "Zhongfa EV",
    "model": "007",
    "category": "Electric Bike",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah Li-Battery",
    "batteryType": "72V 30Ah Li-Battery",
    "chemistry": "nmc",
    "motor": "1500W",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80+ km",
    "topSpeed": "60+ km/h",
    "chargeTime": "2-3 hrs",
    "loadingCapacity": "170+ kg",
    "brakes": "Front & rear disc",
    "colors": [
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/zhongfa-007_613037b3.png",
    "imageKey": "zhongfa-007",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 72V 30Ah Li-Battery",
      "Range: 80+ km",
      "Top Speed: 60+ km/h",
      "Brakes: Front & rear disc"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/007",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 80+ km range and 60+ km/h top speed.",
    "notes": "Electric Bike with 80+ km range and 60+ km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-cz-125",
    "slug": "zhongfa-ev-cz-125",
    "brand": "Zhongfa EV",
    "model": "CZ 125",
    "category": "Electric Bike",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 50,
    "batteryWh": 3600,
    "batteryLabel": "72V 50Ah IP-65 Lithium Iron Phosphate (LFP)",
    "batteryType": "72V 50Ah IP-65 Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "2000W",
    "rangeMin": 140,
    "rangeMax": 140,
    "rangeText": "140 km",
    "topSpeed": "70 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "56 kg (excluding battery)",
    "loadingCapacity": "200 kg",
    "brakes": "Front disc / rear disc",
    "colors": [
      "Green",
      "Black",
      "Maroon"
    ],
    "image": "/assets/aistudio/zhongfa-cz-125_00eb639c.png",
    "imageKey": "zhongfa-cz-125",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 72V 50Ah IP-65 Lithium Iron Phosphate (LFP)",
      "Range: 140 km",
      "Top Speed: 70 km/h",
      "Brakes: Front disc / rear disc"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/cz-125",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 140 km range and 70 km/h top speed.",
    "notes": "Electric Bike with 140 km range and 70 km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-y108",
    "slug": "zhongfa-ev-y108",
    "brand": "Zhongfa EV",
    "model": "Y108",
    "category": "Electric Bike",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 30,
    "batteryWh": 1800,
    "batteryLabel": "60V 30Ah IP-65 Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 30Ah IP-65 Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "1200W",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km",
    "topSpeed": "55 km/h",
    "chargeTime": "3-4 hrs",
    "loadingCapacity": "180 kg",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Blue",
      "Black"
    ],
    "image": "/assets/aistudio/zhongfa-y108_7339090e.png",
    "imageKey": "zhongfa-y108",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 60V 30Ah IP-65 Lithium Iron Phosphate (LFP)",
      "Range: 90 km",
      "Top Speed: 55 km/h",
      "Brakes: Front disc, rear drum"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/Y108",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 90 km range and 55 km/h top speed.",
    "notes": "Electric Bike with 90 km range and 55 km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-g1-3-w",
    "slug": "zhongfa-ev-g1-3-w",
    "brand": "Zhongfa EV",
    "model": "G1-3 W",
    "category": "Electric Three-Wheeler",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah IP-65 Lead-Acid or Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 32Ah IP-65 Lead-Acid or Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "800W",
    "rangeMin": 60,
    "rangeMax": 60,
    "rangeText": "60 km",
    "topSpeed": "45 km/h",
    "chargeTime": "3-4 hrs",
    "weight": "85-95 kg",
    "loadingCapacity": "Up to 200 kg",
    "brakes": "Front & rear drum",
    "colors": [
      "Sky Blue",
      "Red",
      "Sea Green",
      "Grey"
    ],
    "image": "/assets/aistudio/zhongfa-g1-3w_cb95a4b1.png",
    "imageKey": "zhongfa-g1-3w",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 60V 32Ah IP-65 Lead-Acid or Lithium Iron Phosphate (LFP)",
      "Range: 60 km",
      "Top Speed: 45 km/h",
      "Brakes: Front & rear drum"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/g3",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Three-Wheeler with 60 km range and 45 km/h top speed.",
    "notes": "Electric Three-Wheeler with 60 km range and 45 km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-g8-3000",
    "slug": "zhongfa-ev-g8-3000",
    "brand": "Zhongfa EV",
    "model": "G8-3000",
    "category": "Electric Bike",
    "status": "researching",
    "price": 585e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 90,
    "batteryWh": 6480,
    "batteryLabel": "72V 90Ah IP-65 Lithium Iron Phosphate (LFP)",
    "batteryType": "72V 90Ah IP-65 Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "3000W",
    "rangeMin": 160,
    "rangeMax": 160,
    "rangeText": "160 km",
    "topSpeed": "100 km/h",
    "chargeTime": "4-5 hrs",
    "loadingCapacity": "220 kg",
    "brakes": "Front double disc, rear disc",
    "colors": [
      "Black/White/Red/Matte Red/Grey/Maroon"
    ],
    "image": "/assets/aistudio/zhongfa-g8-3000_cecda1a4.png",
    "imageKey": "zhongfa-g8-3000",
    "keyFeatures": [
      "Motor: 3000W",
      "Battery: 72V 90Ah IP-65 Lithium Iron Phosphate (LFP)",
      "Range: 160 km",
      "Top Speed: 100 km/h",
      "Brakes: Front double disc, rear disc",
      "Class A licence"
    ],
    "extraFeatures": "Class A licence",
    "source": "https://www.zhongfaev.com/bikes/g8",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 3000W motor, 160 km range and 100 km/h top speed.",
    "notes": "Electric Bike with 3000W motor, 160 km range and 100 km/h top speed. | Class A licence"
  },
  {
    "id": "zhongfa-ev-parkour",
    "slug": "zhongfa-ev-parkour",
    "brand": "Zhongfa EV",
    "model": "Parkour",
    "category": "Electric Bike",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 30,
    "batteryWh": 1800,
    "batteryLabel": "60V 30Ah IP-65 Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 30Ah IP-65 Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "1500W",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km",
    "topSpeed": "50 km/h",
    "chargeTime": "3-4 hrs",
    "loadingCapacity": "180 kg",
    "colors": [
      "Blue",
      "White",
      "Red",
      "Cyan",
      "Black"
    ],
    "image": "/assets/aistudio/zhongfa-parkour_fd0d5464.png",
    "imageKey": "zhongfa-parkour",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 60V 30Ah IP-65 Lithium Iron Phosphate (LFP)",
      "Range: 90 km",
      "Top Speed: 50 km/h"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/parkour",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 90 km range and 50 km/h top speed.",
    "notes": "Electric Bike with 90 km range and 50 km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-z6-2000",
    "slug": "zhongfa-ev-z6-2000",
    "brand": "Zhongfa EV",
    "model": "Z6 2000",
    "category": "Electric Bike",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 50,
    "batteryWh": 3600,
    "batteryLabel": "72V 50Ah IP-65 Lithium Iron Phosphate (LFP)",
    "batteryType": "72V 50Ah IP-65 Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "2000W",
    "rangeMin": 130,
    "rangeMax": 130,
    "rangeText": "130 km",
    "topSpeed": "80 km/h",
    "chargeTime": "4-5 hrs",
    "loadingCapacity": "200 kg",
    "brakes": "Front disc, rear disc",
    "colors": [
      "Blue",
      "Red",
      "Black"
    ],
    "image": "/assets/aistudio/zhongfa-z6-2000_5420a210.png",
    "imageKey": "zhongfa-z6-2000",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 72V 50Ah IP-65 Lithium Iron Phosphate (LFP)",
      "Range: 130 km",
      "Top Speed: 80 km/h",
      "Brakes: Front disc, rear disc"
    ],
    "extraFeatures": "No price published",
    "source": "https://www.zhongfaev.com/bikes/z6",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 130 km range and 80 km/h top speed.",
    "notes": "Electric Bike with 130 km range and 80 km/h top speed. | No price published"
  },
  {
    "id": "zhongfa-ev-n1",
    "slug": "zhongfa-ev-n1",
    "brand": "Zhongfa EV",
    "model": "N1",
    "category": "Electric Bike",
    "status": "researching",
    "price": 208e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 24,
    "batteryWh": 1440,
    "batteryLabel": "60V 24Ah IP-65 Lithium Iron Phosphate (LFP)",
    "batteryType": "60V 24Ah IP-65 Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "1000W",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km",
    "topSpeed": "45 km/h",
    "chargeTime": "3-4 hrs",
    "loadingCapacity": "130 kg",
    "brakes": "Front disc/rear drum brakes",
    "colors": [
      "Red/Blue/Black"
    ],
    "image": "/assets/aistudio/zhongfa-n1_2585e325.png",
    "imageKey": "zhongfa-n1",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 60V 24Ah IP-65 Lithium Iron Phosphate (LFP)",
      "Range: 80-90 km",
      "Top Speed: 45 km/h",
      "Brakes: Front disc/rear drum brakes",
      "10-inch tyres"
    ],
    "extraFeatures": "10-inch tyres",
    "source": "https://www.zhongfaev.com/bikes/n1",
    "sourceName": "Zhongfa EV Official",
    "note": "Electric Bike with 1000W motor, Lithium battery, 80-90 km range and 45 km/h top speed.",
    "notes": "Electric Bike with 1000W motor, Lithium battery, 80-90 km range and 45 km/h top speed. | 10-inch tyres"
  },
  {
    "id": "atlas-honda-icon-e",
    "slug": "atlas-honda-icon-e",
    "brand": "Atlas Honda",
    "model": "ICON e:",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 419900,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 30.6,
    "batteryWh": 1469,
    "batteryLabel": "48V 30.6Ah Lithium-ion (11.6 kg)",
    "batteryType": "48V 30.6Ah Lithium-ion (11.6 kg)",
    "chemistry": "nmc",
    "motor": "DC brushless hub motor, 1.58 kW rated (max torque 85 Nm)",
    "rangeMin": 53,
    "rangeMax": 53,
    "rangeText": "53 km (Standard) / 65 km (Econ)",
    "topSpeed": "55 km/h",
    "chargeTime": "7 hrs 20 min (0-100%)",
    "weight": "86 kg (dry)",
    "loadingCapacity": "150 kg (2 persons)",
    "brakes": "Combined Brake System (CBS) \u2014 front disc, rear drum",
    "colors": [
      "Red",
      "Black",
      "White"
    ],
    "image": "/assets/aistudio/honda-icon-e_c7ba750d.png",
    "imageKey": "honda-icon-e",
    "warranty": "Battery/motor warranty 24 months, body/frame 6 months",
    "keyFeatures": [
      "Motor: DC brushless hub motor, 1.58 kW rated (max torque 85 Nm)",
      "Battery: 48V 30.6Ah Lithium-ion (11.6 kg)",
      "Range: 53 km (Standard) / 65 km (Econ)",
      "Top Speed: 55 km/h",
      "Brakes: Combined Brake System (CBS) \u2014 front disc, rear drum",
      "Dimensions 1796 x 680 x 1085 mm",
      "Wheelbase 1298 mm",
      "Ground clearance 132 mm",
      "Battery/motor warranty 24 months, body/frame 6 months"
    ],
    "extraFeatures": "Dimensions 1796 x 680 x 1085 mm \xB7 Wheelbase 1298 mm \xB7 Ground clearance 132 mm \xB7 Battery/motor warranty 24 months, body/frame 6 months",
    "source": "https://www.atlashonda.com.pk/icon-e/",
    "sourceName": "Atlas Honda Official",
    "note": "Atlas Honda's first electric scooter \u2014 ICON e:.",
    "notes": "Atlas Honda's first electric scooter \u2014 ICON e:. | Dimensions 1796 x 680 x 1085 mm \xB7 Wheelbase 1298 mm \xB7 Ground clearance 132 mm \xB7 Battery/motor warranty 24 months, body/frame 6 months"
  },
  {
    "id": "eveon-pronto",
    "slug": "eveon-pronto",
    "brand": "Eveon",
    "model": "Pronto",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 259e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 27,
    "batteryWh": 2074,
    "batteryLabel": "76.8V 27Ah Lithium Iron Phosphate (swappable)",
    "batteryType": "76.8V 27Ah Lithium Iron Phosphate (swappable)",
    "chemistry": "lfp",
    "motor": "1200W BLDC",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (Eco mode)",
    "topSpeed": "55-60 km/h",
    "chargeTime": "6 hrs",
    "brakes": "Front & rear disc",
    "security": "Anti-theft alarm, keyless start",
    "colors": [
      "Silver",
      "Black"
    ],
    "image": "/assets/aistudio/eveon-pronto_d56fd074.png",
    "imageKey": "eveon-pronto",
    "warranty": "Motor warranty 24 months, battery/controller 18 months",
    "keyFeatures": [
      "Motor: 1200W BLDC",
      "Battery: 76.8V 27Ah Lithium Iron Phosphate (swappable)",
      "Range: 70-90 km (Eco mode)",
      "Top Speed: 55-60 km/h",
      "Brakes: Front & rear disc",
      "12-inch tubeless tyres",
      "Cruise control",
      "Reverse gear",
      "Motor warranty 24 months, battery/controller 18 months",
      "Running cost 2.3 units per charge"
    ],
    "extraFeatures": "12-inch tubeless tyres \xB7 Cruise control \xB7 Reverse gear \xB7 Motor warranty 24 months, battery/controller 18 months \xB7 Running cost 2.3 units per charge",
    "source": "https://eveon.pk/eveon-pronto-electric-scooter/",
    "sourceName": "Eveon Official",
    "note": "Electric scooter designed for daily city commuting.",
    "notes": "Electric scooter designed for daily city commuting. | 12-inch tubeless tyres \xB7 Cruise control \xB7 Reverse gear \xB7 Motor warranty 24 months, battery/controller 18 months \xB7 Running cost 2.3 units per charge"
  },
  {
    "id": "eveon-pronto-plus",
    "slug": "eveon-pronto-plus",
    "brand": "Eveon",
    "model": "Pronto Plus",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 204e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2300,
    "batteryLabel": "72V 32Ah Graphene (2.3 kWh)",
    "batteryType": "72V 32Ah Graphene (2.3 kWh)",
    "chemistry": "graphene",
    "motor": "1200W BLDC",
    "rangeMin": 80,
    "rangeMax": 90,
    "rangeText": "80-90 km (Eco mode)",
    "topSpeed": "50-55 km/h",
    "chargeTime": "Not published",
    "brakes": "Front disc, rear drum",
    "security": "NFC card system, side stand sensor",
    "colors": [
      "Silver",
      "Black"
    ],
    "image": "/assets/aistudio/eveon-pronto-plus_8dec0e4b.png",
    "imageKey": "eveon-pronto-plus",
    "warranty": "Motor warranty 24 months, battery/controller 18 months",
    "keyFeatures": [
      "Motor: 1200W BLDC",
      "Battery: 72V 32Ah Graphene (2.3 kWh)",
      "Range: 80-90 km (Eco mode)",
      "Top Speed: 50-55 km/h",
      "Brakes: Front disc, rear drum",
      "10-inch alloy rims, tubeless tyres",
      "Cruise control",
      "Reverse gear",
      "Motor warranty 24 months, battery/controller 18 months"
    ],
    "extraFeatures": "10-inch alloy rims, tubeless tyres \xB7 Cruise control \xB7 Reverse gear \xB7 Motor warranty 24 months, battery/controller 18 months",
    "source": "https://eveon.pk/eveon-pronto-plus-electric-scooter/",
    "sourceName": "Eveon Official",
    "note": "Electric scooter featuring NFC smart access.",
    "notes": "Electric scooter featuring NFC smart access. | 10-inch alloy rims, tubeless tyres \xB7 Cruise control \xB7 Reverse gear \xB7 Motor warranty 24 months, battery/controller 18 months"
  },
  {
    "id": "eveon-leopard-pro",
    "slug": "eveon-leopard-pro",
    "brand": "Eveon",
    "model": "Leopard Pro",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 28e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2730,
    "batteryLabel": "72V 38Ah Chilwee Gold Graphene (2.73 kWh)",
    "batteryType": "72V 38Ah Chilwee Gold Graphene (2.73 kWh)",
    "chemistry": "graphene",
    "motor": "2000W BLDC (QS)",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km (Eco mode)",
    "topSpeed": "70 km/h",
    "chargeTime": "Not published",
    "weight": "102 kg",
    "brakes": "Front & rear disc",
    "security": "Anti-theft system, side stand sensor",
    "colors": [
      "Green",
      "Silver",
      "White"
    ],
    "image": "/assets/aistudio/eveon-leopard-pro_24d82a5b.png",
    "imageKey": "eveon-leopard-pro",
    "keyFeatures": [
      "Motor: 2000W BLDC (QS)",
      "Battery: 72V 38Ah Chilwee Gold Graphene (2.73 kWh)",
      "Range: 90-100 km (Eco mode)",
      "Top Speed: 70 km/h",
      "Brakes: Front & rear disc",
      "12-inch tyres",
      "BMS",
      "EBS regeneration",
      "Cruise control",
      "Reverse gear",
      "Colour digital meter",
      "Dimensions 1860 x 780 x 1160 mm"
    ],
    "extraFeatures": "12-inch tyres \xB7 BMS \xB7 EBS regeneration \xB7 Cruise control \xB7 Reverse gear \xB7 Colour digital meter \xB7 Dimensions 1860 x 780 x 1160 mm",
    "source": "https://eveon.pk/eveon-leopard-pro/",
    "sourceName": "Eveon Official",
    "note": "Electric scooter \u2014 Eveon's high-performance model.",
    "notes": "Electric scooter \u2014 Eveon's high-performance model. | 12-inch tyres \xB7 BMS \xB7 EBS regeneration \xB7 Cruise control \xB7 Reverse gear \xB7 Colour digital meter \xB7 Dimensions 1860 x 780 x 1160 mm"
  },
  {
    "id": "eveon-titan",
    "slug": "eveon-titan",
    "brand": "Eveon",
    "model": "Titan",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 275e3,
    "currency": "PKR",
    "voltage": 76.8,
    "ampHours": 32,
    "batteryWh": 2458,
    "batteryLabel": "76.8V 32Ah Lithium Iron Phosphate (LFP)",
    "batteryType": "76.8V 32Ah Lithium Iron Phosphate (LFP)",
    "chemistry": "lfp",
    "motor": "1500W BLDC",
    "rangeMin": 70,
    "rangeMax": 90,
    "rangeText": "70-90 km (Eco mode)",
    "topSpeed": "55-60 km/h",
    "chargeTime": "Not published",
    "brakes": "Front & rear disc",
    "security": "Anti-theft alarm, keyless start",
    "colors": [
      "Silver",
      "Black",
      "Blue",
      "Green",
      "White"
    ],
    "image": "/assets/aistudio/eveon-titan_61f61426.png",
    "imageKey": "eveon-titan",
    "warranty": "Battery warranty 36 months, motor 24 months",
    "keyFeatures": [
      "Motor: 1500W BLDC",
      "Battery: 76.8V 32Ah Lithium Iron Phosphate (LFP)",
      "Range: 70-90 km (Eco mode)",
      "Top Speed: 55-60 km/h",
      "Brakes: Front & rear disc",
      "12-inch tubeless tyres",
      "BMS",
      "Cruise control",
      "Reverse mode",
      "Battery warranty 36 months, motor 24 months"
    ],
    "extraFeatures": "12-inch tubeless tyres \xB7 BMS \xB7 Cruise control \xB7 Reverse mode \xB7 Battery warranty 36 months, motor 24 months",
    "source": "https://eveon.pk/new-titan/",
    "sourceName": "Eveon Official",
    "note": "Electric scooter \u2014 mazboot frame, LFP battery.",
    "notes": "Electric scooter \u2014 mazboot frame, LFP battery. | 12-inch tubeless tyres \xB7 BMS \xB7 Cruise control \xB7 Reverse mode \xB7 Battery warranty 36 months, motor 24 months"
  },
  {
    "id": "ramza-liberty",
    "slug": "ramza-liberty",
    "brand": "Ramza",
    "model": "Liberty",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 185e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah",
    "batteryType": "60V 26Ah",
    "chemistry": "graphene",
    "motor": "1000W-1580W multimode",
    "rangeMin": 91,
    "rangeMax": 91,
    "rangeText": "91 km",
    "topSpeed": "55 km/h",
    "chargeTime": "7-8 hrs",
    "brakes": "Front & rear disc",
    "colors": [
      "Black",
      "Red",
      "Polar Grey",
      "Dawn Grey"
    ],
    "image": "/assets/aistudio/ramza-liberty_e2747262.png",
    "imageKey": "ramza-liberty",
    "keyFeatures": [
      "Motor: 1000W-1580W multimode",
      "Battery: 60V 26Ah",
      "Range: 91 km",
      "Top Speed: 55 km/h",
      "Brakes: Front & rear disc",
      "Tubeless tyres",
      "Digital speedometer"
    ],
    "extraFeatures": "Tubeless tyres \xB7 Digital speedometer",
    "source": "https://www.ramza.pk/products/liberty",
    "sourceName": "Ramza Official",
    "note": "Electric scooty powered by AIMA technology, assembled in Pakistan by Ramza (New Asia).",
    "notes": "Electric scooty powered by AIMA technology, assembled in Pakistan by Ramza (New Asia). | Tubeless tyres \xB7 Digital speedometer"
  },
  {
    "id": "ramza-liberty-ultra",
    "slug": "ramza-liberty-ultra",
    "brand": "Ramza",
    "model": "Liberty Ultra",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 25e4,
    "currency": "PKR",
    "voltage": 64,
    "ampHours": 30,
    "batteryWh": 1920,
    "batteryLabel": "64V 30Ah Lithium",
    "batteryType": "64V 30Ah Lithium",
    "chemistry": "nmc",
    "motor": "1500W",
    "rangeMin": 91,
    "rangeMax": 91,
    "rangeText": "91 km",
    "topSpeed": "Not published",
    "chargeTime": "5-6 hrs",
    "brakes": "Front & rear disc",
    "colors": [
      "Black",
      "Grey",
      "White"
    ],
    "image": "/assets/aistudio/ramza-liberty-ultra_022ae385.png",
    "imageKey": "ramza-liberty-ultra",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 64V 30Ah Lithium",
      "Range: 91 km",
      "Brakes: Front & rear disc",
      "Tubeless tyres",
      "Digital speedometer"
    ],
    "extraFeatures": "Tubeless tyres \xB7 Digital speedometer",
    "source": "https://www.ramza.pk/products/liberty-ultra",
    "sourceName": "Ramza Official",
    "note": "Electric scooty \u2014 lithium-battery edition of the Ramza Liberty.",
    "notes": "Electric scooty \u2014 lithium-battery edition of the Ramza Liberty. | Tubeless tyres \xB7 Digital speedometer"
  },
  {
    "id": "ramza-linbo",
    "slug": "ramza-linbo",
    "brand": "Ramza",
    "model": "Linbo",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 16e4,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 22,
    "batteryWh": 1320,
    "batteryLabel": "60V 22Ah",
    "batteryType": "60V 22Ah",
    "chemistry": "graphene",
    "motor": "600W-1480W multimode (peak 1480W)",
    "rangeMin": 55,
    "rangeMax": 65,
    "rangeText": "Not published (est. 55-65 km)",
    "topSpeed": "Not published",
    "chargeTime": "5-6 hrs",
    "brakes": "Front drum, rear drum",
    "colors": [
      "Red",
      "Black"
    ],
    "image": "/assets/aistudio/ramza-linbo_b2049173.png",
    "imageKey": "ramza-linbo",
    "keyFeatures": [
      "Motor: 600W-1480W multimode (peak 1480W)",
      "Battery: 60V 22Ah",
      "Brakes: Front drum, rear drum",
      "Tubeless tyres",
      "Digital speedometer"
    ],
    "extraFeatures": "Tubeless tyres \xB7 Digital speedometer",
    "source": "https://www.ramza.pk/products/linbo",
    "sourceName": "Ramza Official",
    "note": "Lightweight, practical city electric scooty designed for students and families.",
    "notes": "Lightweight, practical city electric scooty designed for students and families. | Tubeless tyres \xB7 Digital speedometer"
  },
  {
    "id": "ramza-yaari-plus",
    "slug": "ramza-yaari-plus",
    "brand": "Ramza",
    "model": "Yaari Plus",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 17e4,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah",
    "batteryType": "60V 26Ah",
    "chemistry": "graphene",
    "motor": "800W-1320W multimode (peak 1320W)",
    "rangeMin": 55,
    "rangeMax": 65,
    "rangeText": "Not published (est. 55-65 km)",
    "topSpeed": "Not published",
    "chargeTime": "7-8 hrs",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Black",
      "White",
      "Blue"
    ],
    "image": "/assets/aistudio/ramza-yaari-plus_2b51f4c9.png",
    "imageKey": "ramza-yaari-plus",
    "keyFeatures": [
      "Motor: 800W-1320W multimode (peak 1320W)",
      "Battery: 60V 26Ah",
      "Brakes: Front disc, rear drum",
      "Tubeless tyres",
      "Digital speedometer"
    ],
    "extraFeatures": "Tubeless tyres \xB7 Digital speedometer",
    "source": "https://www.ramza.pk/products/yaari-plus",
    "sourceName": "Ramza Official",
    "note": "Electric scooty on a cargo-capable platform built for daily commuting and delivery riders.",
    "notes": "Electric scooty on a cargo-capable platform built for daily commuting and delivery riders. | Tubeless tyres \xB7 Digital speedometer"
  },
  {
    "id": "luyuan-moda-1",
    "slug": "luyuan-moda-1",
    "brand": "Luyuan",
    "model": "MODA-1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 195e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 23,
    "batteryWh": 1656,
    "batteryLabel": "72V 23Ah Graphene (1.656 kWh)",
    "batteryType": "72V 23Ah Graphene (1.656 kWh)",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km",
    "topSpeed": "45 km/h",
    "chargeTime": "6 hrs",
    "weight": "102 kg",
    "colors": [
      "Black",
      "Blue",
      "Grey",
      "Mainly Green",
      "Mainly Red",
      "Silver",
      "White"
    ],
    "image": "/assets/aistudio/luyuan-moda-1_a63cfac7.png",
    "imageKey": "luyuan-moda-1",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 72V 23Ah Graphene (1.656 kWh)",
      "Range: 90 km",
      "Top Speed: 45 km/h",
      "10-inch tyres (3.00-10)",
      "Dimensions 1750 x 730 x 1085 mm",
      "Wheelbase 1250 mm",
      "Ground clearance 135 mm"
    ],
    "extraFeatures": "10-inch tyres (3.00-10) \xB7 Dimensions 1750 x 730 x 1085 mm \xB7 Wheelbase 1250 mm \xB7 Ground clearance 135 mm",
    "source": "https://www.pakwheels.com/bikes/luyuan/moda-1/",
    "sourceName": "Luyuan Official",
    "note": "Retro-style electric scooter.",
    "notes": "Retro-style electric scooter. | 10-inch tyres (3.00-10) \xB7 Dimensions 1750 x 730 x 1085 mm \xB7 Wheelbase 1250 mm \xB7 Ground clearance 135 mm"
  },
  {
    "id": "luyuan-moda-3",
    "slug": "luyuan-moda-3",
    "brand": "Luyuan",
    "model": "Moda 3",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 185e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "72V 26Ah Graphene",
    "batteryType": "72V 26Ah Graphene",
    "chemistry": "graphene",
    "motor": "800W liquid-cooled",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km (eco, 25 km/h par)",
    "topSpeed": "45 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "100 kg",
    "loadingCapacity": "110 kg",
    "brakes": "Front disc, rear ceramic brake",
    "security": "NFC",
    "colors": [
      "Green",
      "Beige",
      "Pink",
      "White",
      "Grey"
    ],
    "image": "/assets/aistudio/luyuan-moda-3_d5bd1cf5.png",
    "imageKey": "luyuan-moda-3",
    "warranty": "Battery warranty 18 months, motor warranty 5 years",
    "keyFeatures": [
      "Motor: 800W liquid-cooled",
      "Battery: 72V 26Ah Graphene",
      "Range: 80 km (eco, 25 km/h par)",
      "Top Speed: 45 km/h",
      "Brakes: Front disc, rear ceramic brake",
      "10-inch anti-puncture tyres",
      "Battery warranty 18 months, motor warranty 5 years"
    ],
    "extraFeatures": "10-inch anti-puncture tyres \xB7 Battery warranty 18 months, motor warranty 5 years",
    "source": "https://luyuanev.pk/en/products",
    "sourceName": "Luyuan Official",
    "note": "Electric scooter equipped with a liquid-cooled motor.",
    "notes": "Electric scooter equipped with a liquid-cooled motor. | 10-inch anti-puncture tyres \xB7 Battery warranty 18 months, motor warranty 5 years"
  },
  {
    "id": "luyuan-moda-6",
    "slug": "luyuan-moda-6",
    "brand": "Luyuan",
    "model": "MODA-6",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 22e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 23,
    "batteryWh": 1656,
    "batteryLabel": "72V 23Ah Graphene (1.656 kWh)",
    "batteryType": "72V 23Ah Graphene (1.656 kWh)",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km",
    "topSpeed": "45 km/h",
    "chargeTime": "6 hrs",
    "weight": "98 kg",
    "colors": [
      "Light Blue",
      "Light Grey",
      "Pink",
      "White"
    ],
    "image": "/assets/aistudio/luyuan-moda-6_d3c3ddcc.png",
    "imageKey": "luyuan-moda-6",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: 72V 23Ah Graphene (1.656 kWh)",
      "Range: 90 km",
      "Top Speed: 45 km/h",
      "10-inch tyres",
      "Dimensions 1660 x 735 x 1065 mm",
      "Wheelbase 1200 mm",
      "Ground clearance 135 mm"
    ],
    "extraFeatures": "10-inch tyres \xB7 Dimensions 1660 x 735 x 1065 mm \xB7 Wheelbase 1200 mm \xB7 Ground clearance 135 mm",
    "source": "https://www.pakwheels.com/bikes/luyuan/moda-6/",
    "sourceName": "Luyuan Official",
    "note": "Retro-style electric scooter.",
    "notes": "Retro-style electric scooter. | 10-inch tyres \xB7 Dimensions 1660 x 735 x 1065 mm \xB7 Wheelbase 1200 mm \xB7 Ground clearance 135 mm"
  },
  {
    "id": "luyuan-s70",
    "slug": "luyuan-s70",
    "brand": "Luyuan",
    "model": "S70",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 25e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 23,
    "batteryWh": 1656,
    "batteryLabel": "72V 23Ah Graphene",
    "batteryType": "72V 23Ah Graphene",
    "chemistry": "graphene",
    "motor": "1200W liquid-cooled",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "55 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "110 kg",
    "loadingCapacity": "140 kg",
    "brakes": "Front & rear disc",
    "colors": [
      "White",
      "Gray",
      "Black"
    ],
    "image": "/assets/aistudio/luyuan-s70_3559fe7f.png",
    "imageKey": "luyuan-s70",
    "keyFeatures": [
      "Motor: 1200W liquid-cooled",
      "Battery: 72V 23Ah Graphene",
      "Range: 100 km",
      "Top Speed: 55 km/h",
      "Brakes: Front & rear disc",
      "28L boot space"
    ],
    "extraFeatures": "28L boot space",
    "source": "https://luyuanev.pk/en/products",
    "sourceName": "Luyuan Official",
    "note": "Electric scooter \u2014 liquid-cooled motor, bara boot space.",
    "notes": "Electric scooter \u2014 liquid-cooled motor, bara boot space. | 28L boot space"
  },
  {
    "id": "luyuan-s90-plus",
    "slug": "luyuan-s90-plus",
    "brand": "Luyuan",
    "model": "S90 Plus",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 36e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah Lithium",
    "batteryType": "72V 30Ah Lithium",
    "chemistry": "nmc",
    "motor": "2000W liquid-cooled",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "70 km/h",
    "chargeTime": "6-7 hrs",
    "weight": "115 kg",
    "loadingCapacity": "150 kg",
    "brakes": "Front & rear disc",
    "colors": [
      "Blue",
      "Gray",
      "Black"
    ],
    "image": "/assets/aistudio/luyuan-s90-plus_5ecbb332.png",
    "imageKey": "luyuan-s90-plus",
    "keyFeatures": [
      "Motor: 2000W liquid-cooled",
      "Battery: 72V 30Ah Lithium",
      "Range: 100 km",
      "Top Speed: 70 km/h",
      "Brakes: Front & rear disc",
      "32L boot space",
      "Cruise control"
    ],
    "extraFeatures": "32L boot space \xB7 Cruise control",
    "source": "https://luyuanev.pk/en/products",
    "sourceName": "Luyuan Official",
    "note": "Electric scooter \u2014 Luyuan Pakistan's flagship model.",
    "notes": "Electric scooter \u2014 Luyuan Pakistan's flagship model. | 32L boot space \xB7 Cruise control"
  },
  {
    "id": "unique-alpha",
    "slug": "unique-alpha",
    "brand": "Unique",
    "model": "Alpha",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 29e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah Lithium",
    "batteryType": "72V 30Ah Lithium",
    "chemistry": "nmc",
    "motor": "1500W hub",
    "rangeMin": 65,
    "rangeMax": 70,
    "rangeText": "65-70 km",
    "topSpeed": "60 km/h",
    "chargeTime": "Not published",
    "weight": "~95-105 kg",
    "brakes": "Dual disc",
    "image": "/assets/aistudio/unique-alpha_eac26a64.png",
    "imageKey": "unique-alpha",
    "keyFeatures": [
      "Motor: 1500W hub",
      "Battery: 72V 30Ah Lithium",
      "Range: 65-70 km",
      "Top Speed: 60 km/h",
      "Brakes: Dual disc",
      "Torque 8.5-10 Nm",
      "Also listed by dealers as Alpha M-5"
    ],
    "extraFeatures": "Torque 8.5-10 Nm \xB7 Also listed by dealers as Alpha M-5",
    "source": "https://dsmotorsunique.com/ev-bikes/",
    "sourceName": "Unique Official",
    "note": "Electric motorcycle \u2014 DS Motors (Unique)'s flagship EV bike.",
    "notes": "Electric motorcycle \u2014 DS Motors (Unique)'s flagship EV bike. | Torque 8.5-10 Nm \xB7 Also listed by dealers as Alpha M-5"
  },
  {
    "id": "unique-ultra-plus",
    "slug": "unique-ultra-plus",
    "brand": "Unique",
    "model": "Ultra Plus",
    "category": "Electric Scooter",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah Lithium",
    "batteryType": "72V 30Ah Lithium",
    "chemistry": "nmc",
    "motor": "1200W",
    "rangeMin": 60,
    "rangeMax": 70,
    "rangeText": "60-70 km",
    "topSpeed": "60 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/unique-ultra-plus_30c3b3b5.png",
    "imageKey": "unique-ultra-plus",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 72V 30Ah Lithium",
      "Range: 60-70 km",
      "Top Speed: 60 km/h"
    ],
    "source": "https://dsmotorsunique.com/ev-bikes/",
    "sourceName": "Unique Official",
    "note": "Electric scooter \u2014 DS Motors (Unique).",
    "notes": "Electric scooter \u2014 DS Motors (Unique)."
  },
  {
    "id": "unique-astro-a-191",
    "slug": "unique-astro-a-191",
    "brand": "Unique",
    "model": "Astro A-191",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 195e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 32,
    "batteryWh": 2304,
    "batteryLabel": "72V 32Ah Graphene",
    "batteryType": "72V 32Ah Graphene",
    "chemistry": "graphene",
    "motor": "1200W hub",
    "rangeMin": 60,
    "rangeMax": 65,
    "rangeText": "60-65 km",
    "topSpeed": "55-60 km/h",
    "chargeTime": "6-8 hrs",
    "weight": "127 kg",
    "loadingCapacity": "140-150 kg",
    "brakes": "Front disc, rear drum",
    "colors": [
      "Blue",
      "Green",
      "Grey",
      "Red"
    ],
    "image": "/assets/aistudio/unique-astro_6968bce6.png",
    "imageKey": "unique-astro",
    "keyFeatures": [
      "Motor: 1200W hub",
      "Battery: 72V 32Ah Graphene",
      "Range: 60-65 km",
      "Top Speed: 55-60 km/h",
      "Brakes: Front disc, rear drum",
      "Tyres 90/90-12",
      "On-wheel torque 28-30 Nm (peak 100 Nm)",
      "IP65-67",
      "Seat height 800 mm"
    ],
    "extraFeatures": "Tyres 90/90-12 \xB7 On-wheel torque 28-30 Nm (peak 100 Nm) \xB7 IP65-67 \xB7 Seat height 800 mm",
    "source": "https://autonestpk.com/bikes/unique-astro-a-191/",
    "sourceName": "Unique Official",
    "note": "Electric scooter from Unique's Astro series.",
    "notes": "Electric scooter from Unique's Astro series. | Tyres 90/90-12 \xB7 On-wheel torque 28-30 Nm (peak 100 Nm) \xB7 IP65-67 \xB7 Seat height 800 mm"
  },
  {
    "id": "unique-lino-mini",
    "slug": "unique-lino-mini",
    "brand": "Unique",
    "model": "Lino Mini",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 167800,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "Graphene (1.56 kWh)",
    "batteryType": "Graphene (1.56 kWh)",
    "chemistry": "graphene",
    "motor": "800W",
    "rangeMin": 70,
    "rangeMax": 70,
    "rangeText": "70 km",
    "topSpeed": "45 km/h",
    "chargeTime": "8 hrs",
    "loadingCapacity": "140 kg",
    "brakes": "Front disc, rear drum",
    "security": "Anti-theft alarm",
    "image": "/assets/aistudio/unique-mini_f1c34b64.png",
    "imageKey": "unique-mini",
    "keyFeatures": [
      "Motor: 800W",
      "Battery: Graphene (1.56 kWh)",
      "Range: 70 km",
      "Top Speed: 45 km/h",
      "Brakes: Front disc, rear drum",
      "10-inch wheels"
    ],
    "extraFeatures": "10-inch wheels",
    "source": "https://www.pakwheels.com/bikes/unique/lino-mini/",
    "sourceName": "Unique Official",
    "note": "Compact electric scooty built for everyday city travel.",
    "notes": "Compact electric scooty built for everyday city travel. | 10-inch wheels"
  },
  {
    "id": "orevo-b2",
    "slug": "orevo-b2",
    "brand": "OREVO",
    "model": "B2",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 165e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah Graphene (1.56 kWh)",
    "batteryType": "60V 26Ah Graphene (1.56 kWh)",
    "chemistry": "graphene",
    "motor": "2000W",
    "rangeMin": 75,
    "rangeMax": 75,
    "rangeText": "75 km",
    "topSpeed": "45-50 km/h",
    "chargeTime": "5 hrs",
    "weight": "90 kg",
    "colors": [
      "Black",
      "Red",
      "White"
    ],
    "image": "/assets/aistudio/orevo-b2_b63bcc35.png",
    "imageKey": "orevo-b2",
    "warranty": "Battery warranty 1 year",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 60V 26Ah Graphene (1.56 kWh)",
      "Range: 75 km",
      "Top Speed: 45-50 km/h",
      "Battery warranty 1 year"
    ],
    "extraFeatures": "Battery warranty 1 year",
    "source": "https://orevo.pk/",
    "sourceName": "OREVO Official",
    "note": "Electric scooter \u2014 OREVO's entry-level commuter model.",
    "notes": "Electric scooter \u2014 OREVO's entry-level commuter model. | Battery warranty 1 year"
  },
  {
    "id": "orevo-m7",
    "slug": "orevo-m7",
    "brand": "OREVO",
    "model": "M7",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 19e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 26,
    "batteryWh": 1872,
    "batteryLabel": "72V 26Ah Graphene",
    "batteryType": "72V 26Ah Graphene",
    "chemistry": "graphene",
    "motor": "1200W",
    "rangeMin": 85,
    "rangeMax": 90,
    "rangeText": "85-90 km",
    "topSpeed": "65 km/h",
    "chargeTime": "5-6 hrs",
    "brakes": "Front & rear disc",
    "image": "/assets/aistudio/orevo-m7_17937742.png",
    "imageKey": "orevo-m7",
    "keyFeatures": [
      "Motor: 1200W",
      "Battery: 72V 26Ah Graphene",
      "Range: 85-90 km",
      "Top Speed: 65 km/h",
      "Brakes: Front & rear disc"
    ],
    "source": "https://orevo.pk/",
    "sourceName": "OREVO Official",
    "note": "Electric scooter.",
    "notes": "Electric scooter."
  },
  {
    "id": "orevo-g5-max",
    "slug": "orevo-g5-max",
    "brand": "OREVO",
    "model": "G5 Max",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 235e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 33.3,
    "batteryWh": 2e3,
    "batteryLabel": "2 kWh",
    "batteryType": "2 kWh",
    "chemistry": "graphene",
    "motor": "1500W",
    "rangeMin": 120,
    "rangeMax": 120,
    "rangeText": "120 km",
    "topSpeed": "70 km/h",
    "chargeTime": "Not published",
    "image": "/assets/aistudio/orevo-g5-max_14b79eb0.png",
    "imageKey": "orevo-g5-max",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 2 kWh",
      "Range: 120 km",
      "Top Speed: 70 km/h"
    ],
    "source": "https://orevo.pk/",
    "sourceName": "OREVO Official",
    "note": "Electric scooter \u2014 long-range commuter model.",
    "notes": "Electric scooter \u2014 long-range commuter model."
  },
  {
    "id": "orevo-g9",
    "slug": "orevo-g9",
    "brand": "OREVO",
    "model": "G9",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 26e4,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 38,
    "batteryWh": 2700,
    "batteryLabel": "72V 38Ah Graphene (2.7 kWh)",
    "batteryType": "72V 38Ah Graphene (2.7 kWh)",
    "chemistry": "graphene",
    "motor": "2000W",
    "rangeMin": 120,
    "rangeMax": 120,
    "rangeText": "120 km",
    "topSpeed": "80 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "95 kg",
    "brakes": "Front & rear disc",
    "colors": [
      "Black"
    ],
    "image": "/assets/aistudio/orevo-g9_5835fa06.png",
    "imageKey": "orevo-g9",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 72V 38Ah Graphene (2.7 kWh)",
      "Range: 120 km",
      "Top Speed: 80 km/h",
      "Brakes: Front & rear disc"
    ],
    "source": "https://orevo.pk/",
    "sourceName": "OREVO Official",
    "note": "Electric scooter \u2014 OREVO's flagship model.",
    "notes": "Electric scooter \u2014 OREVO's flagship model."
  },
  {
    "id": "inverex-go-jesper",
    "slug": "inverex-go-jesper",
    "brand": "Inverex GO",
    "model": "Jesper",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 355e3,
    "currency": "PKR",
    "voltage": 73,
    "ampHours": 30,
    "batteryWh": 2190,
    "batteryLabel": "73V 30Ah LFP (2.19 kWh)",
    "batteryType": "73V 30Ah LFP (2.19 kWh)",
    "chemistry": "lfp",
    "motor": "2000W",
    "rangeMin": 85,
    "rangeMax": 100,
    "rangeText": "85-100 km",
    "topSpeed": "65 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "87 kg",
    "loadingCapacity": "150 kg",
    "brakes": "Front & rear hydraulic disc",
    "colors": [
      "Electric Yellow",
      "Eco Green",
      "Ivory Beige"
    ],
    "image": "/assets/aistudio/inverex-jesper_5dded1da.png",
    "imageKey": "inverex-jesper",
    "warranty": "Battery warranty 3 years",
    "keyFeatures": [
      "Motor: 2000W",
      "Battery: 73V 30Ah LFP (2.19 kWh)",
      "Range: 85-100 km",
      "Top Speed: 65 km/h",
      "Brakes: Front & rear hydraulic disc",
      "Tyres: front 110/70-12, rear 120/70-12",
      "Battery warranty 3 years"
    ],
    "extraFeatures": "Tyres: front 110/70-12, rear 120/70-12 \xB7 Battery warranty 3 years",
    "source": "https://www.gari.pk/bikes/inverex-go/jesper/",
    "sourceName": "Inverex GO Official",
    "note": "Electric scooter \u2014 Inverex GO's flagship premium model.",
    "notes": "Electric scooter \u2014 Inverex GO's flagship premium model. | Tyres: front 110/70-12, rear 120/70-12 \xB7 Battery warranty 3 years"
  },
  {
    "id": "inverex-go-e-lara",
    "slug": "inverex-go-e-lara",
    "brand": "Inverex GO",
    "model": "E-Lara",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 235e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 30,
    "batteryWh": 2160,
    "batteryLabel": "72V 30Ah LFP (2.16 kWh)",
    "batteryType": "72V 30Ah LFP (2.16 kWh)",
    "chemistry": "lfp",
    "motor": "1000W rear BLDC hub",
    "rangeMin": 100,
    "rangeMax": 100,
    "rangeText": "100 km",
    "topSpeed": "65 km/h",
    "chargeTime": "6 hrs",
    "weight": "80 kg",
    "image": "/assets/aistudio/inverex-e-lara_aed978a8.png",
    "imageKey": "inverex-e-lara",
    "warranty": "Battery warranty 1.5 years",
    "keyFeatures": [
      "Motor: 1000W rear BLDC hub",
      "Battery: 72V 30Ah LFP (2.16 kWh)",
      "Range: 100 km",
      "Top Speed: 65 km/h",
      "Battery warranty 1.5 years"
    ],
    "extraFeatures": "Battery warranty 1.5 years",
    "source": "https://www.gari.pk/bikes/inverex-go/e-lara/",
    "sourceName": "Inverex GO Official",
    "note": "Electric scooter.",
    "notes": "Electric scooter. | Battery warranty 1.5 years"
  },
  {
    "id": "zyp-technologies-zum-2000",
    "slug": "zyp-technologies-zum-2000",
    "brand": "Zyp Technologies",
    "model": "ZUM 2000",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 27e4,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 30,
    "batteryWh": 1800,
    "batteryLabel": "1.8 kWh LFP, swappable",
    "batteryType": "1.8 kWh LFP, swappable",
    "chemistry": "lfp",
    "motor": "2000W hub (IP65 waterproof)",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "80 km (per swap)",
    "topSpeed": "65 km/h",
    "chargeTime": "3-5 hrs (home) \xB7 Zyp Energy Station par 1-minute swap",
    "brakes": "Front & rear disc",
    "colors": [
      "Red",
      "Tan",
      "Dark Gray",
      "Light Blue",
      "Light Gray",
      "Black"
    ],
    "image": "/assets/aistudio/zyp-zum-2000_79c468a0.png",
    "imageKey": "zyp-zum-2000",
    "warranty": "Lifetime battery warranty (subscription model)",
    "keyFeatures": [
      "Motor: 2000W hub (IP65 waterproof)",
      "Battery: 1.8 kWh LFP, swappable",
      "Range: 80 km (per swap)",
      "Top Speed: 65 km/h",
      "Brakes: Front & rear disc",
      "17-inch wheels",
      "Tubular steel frame",
      "Lifetime battery warranty (subscription model)"
    ],
    "extraFeatures": "17-inch wheels \xB7 Tubular steel frame \xB7 Lifetime battery warranty (subscription model)",
    "source": "https://www.zyp.energy/",
    "sourceName": "Zyp Technologies Official",
    "note": "Electric motorcycle \u2014 battery swapping (battery-as-a-service) model.",
    "notes": "Electric motorcycle \u2014 battery swapping (battery-as-a-service) model. | 17-inch wheels \xB7 Tubular steel frame \xB7 Lifetime battery warranty (subscription model)"
  },
  {
    "id": "ezbike-volt",
    "slug": "ezbike-volt",
    "brand": "ezBike",
    "model": "Volt",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": null,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36.1,
    "batteryWh": 2600,
    "batteryLabel": "2.6 kWh LFP, swappable",
    "batteryType": "2.6 kWh LFP, swappable",
    "chemistry": "lfp",
    "motor": "1500W",
    "rangeMin": 80,
    "rangeMax": 80,
    "rangeText": "Up to 80 km",
    "topSpeed": "65 km/h",
    "chargeTime": "5 hrs (or < 1 min battery swap)",
    "brakes": "Front drum, rear disc",
    "image": "/assets/aistudio/ezbike-volt_ea69c53d.png",
    "imageKey": "ezbike-volt",
    "keyFeatures": [
      "Motor: 1500W",
      "Battery: 2.6 kWh LFP, swappable",
      "Range: Up to 80 km",
      "Top Speed: 65 km/h",
      "Brakes: Front drum, rear disc",
      "Wheels: 18-inch front, 17-inch rear",
      "Battery cycle life up to 1,500 cycles"
    ],
    "extraFeatures": "Wheels: 18-inch front, 17-inch rear \xB7 Battery cycle life up to 1,500 cycles",
    "source": "https://ezbike.pk/",
    "sourceName": "ezBike Official",
    "note": "Electric motorcycle backed by a battery-swapping network.",
    "notes": "Electric motorcycle backed by a battery-swapping network. | Wheels: 18-inch front, 17-inch rear \xB7 Battery cycle life up to 1,500 cycles"
  },
  {
    "id": "horwin-sk1",
    "slug": "horwin-sk1",
    "brand": "Horwin",
    "model": "SK1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 434e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah Lithium-ion (expandable)",
    "batteryType": "72V 36Ah Lithium-ion (expandable)",
    "chemistry": "nmc",
    "motor": "2000W hub",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km",
    "topSpeed": "55 km/h",
    "chargeTime": "~4.5 hrs",
    "weight": "\u226485 kg (without battery)",
    "brakes": "Disc brakes",
    "security": "GPS + alarm",
    "colors": [
      "Silver Orange",
      "Silver Blue",
      "Olive"
    ],
    "image": "/assets/aistudio/horwin-sk1_4334ae16.png",
    "imageKey": "horwin-sk1",
    "keyFeatures": [
      "Motor: 2000W hub",
      "Battery: 72V 36Ah Lithium-ion (expandable)",
      "Range: 90 km",
      "Top Speed: 55 km/h",
      "Brakes: Disc brakes",
      "3 ride modes + reverse",
      "Ground clearance 155 mm",
      "Wheelbase 1360 mm"
    ],
    "extraFeatures": "3 ride modes + reverse \xB7 Ground clearance 155 mm \xB7 Wheelbase 1360 mm",
    "source": "https://autoprice.pk/bikes/horwin-sk1-price-in-pakistan/",
    "sourceName": "Horwin Official",
    "note": "Premium electric scooter.",
    "notes": "Premium electric scooter. | 3 ride modes + reverse \xB7 Ground clearance 155 mm \xB7 Wheelbase 1360 mm"
  },
  {
    "id": "horwin-ek1",
    "slug": "horwin-ek1",
    "brand": "Horwin",
    "model": "EK1",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 466e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 36,
    "batteryWh": 2592,
    "batteryLabel": "72V 36Ah Lithium (removable)",
    "batteryType": "72V 36Ah Lithium (removable)",
    "chemistry": "nmc",
    "motor": "2000W hub",
    "rangeMin": 90,
    "rangeMax": 90,
    "rangeText": "90 km",
    "topSpeed": "55 km/h",
    "chargeTime": "4-5 hrs",
    "weight": "\u226492 kg (without battery)",
    "brakes": "Front & rear disc",
    "image": "/assets/aistudio/horwin-ek1_a04558c0.png",
    "imageKey": "horwin-ek1",
    "keyFeatures": [
      "Motor: 2000W hub",
      "Battery: 72V 36Ah Lithium (removable)",
      "Range: 90 km",
      "Top Speed: 55 km/h",
      "Brakes: Front & rear disc"
    ],
    "source": "https://www.pakwheels.com/bikes/horwin/ek1/",
    "sourceName": "Horwin Official",
    "note": "Premium retro-style electric scooter.",
    "notes": "Premium retro-style electric scooter."
  },
  {
    "id": "horwin-cr1",
    "slug": "horwin-cr1",
    "brand": "Horwin",
    "model": "CR1",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 399e3,
    "currency": "PKR",
    "voltage": 72,
    "ampHours": 27,
    "batteryWh": 1944,
    "batteryLabel": "72V 27Ah (Single) / 72V 45Ah (Pro) / 2x 72V 27Ah (Dual)",
    "batteryType": "72V 27Ah (Single) / 72V 45Ah (Pro) / 2x 72V 27Ah (Dual)",
    "chemistry": "graphene",
    "motor": "4500W mid-drive (max 6.0 kW, 240 Nm)",
    "rangeMin": 65,
    "rangeMax": 65,
    "rangeText": "65+ km (Single) / 110+ km (Pro) / 130+ km (Dual)",
    "topSpeed": "80 km/h",
    "chargeTime": "~5 hrs",
    "weight": "96 kg",
    "colors": [
      "Red",
      "Yellow",
      "Blue"
    ],
    "image": "/assets/aistudio/horwin-cr1_6dc12315.png",
    "imageKey": "horwin-cr1",
    "keyFeatures": [
      "Motor: 4500W mid-drive (max 6.0 kW, 240 Nm)",
      "Battery: 72V 27Ah (Single) / 72V 45Ah (Pro) / 2x 72V 27Ah (Dual)",
      "Range: 65+ km (Single) / 110+ km (Pro) / 130+ km (Dual)",
      "Top Speed: 80 km/h",
      "Dimensions 2030 x 740 x 1090 mm"
    ],
    "extraFeatures": "Dimensions 2030 x 740 x 1090 mm",
    "source": "https://www.pakwheels.com/bikes/horwin/cr1/",
    "sourceName": "Horwin Official",
    "note": "Electric motorcycle \u2014 teen battery variants.",
    "notes": "Electric motorcycle \u2014 teen battery variants. | Variants/Pricing: PKR 399,000 (Single) / PKR 460,000 (Pro) / PKR 499,000 (Dual) | Dimensions 2030 x 740 x 1090 mm"
  },
  {
    "id": "super-star-alexa-ev",
    "slug": "super-star-alexa-ev",
    "brand": "Super Star",
    "model": "Alexa EV",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 155e3,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 32,
    "batteryWh": 1920,
    "batteryLabel": "60V 32Ah Graphene",
    "batteryType": "60V 32Ah Graphene",
    "chemistry": "graphene",
    "motor": "600W",
    "rangeMin": 65,
    "rangeMax": 65,
    "rangeText": "65 km",
    "topSpeed": "55 km/h",
    "chargeTime": "4.5 hrs",
    "weight": "100 kg",
    "brakes": "Front disc",
    "colors": [
      "Beige",
      "Black",
      "Blue",
      "White"
    ],
    "image": "/assets/aistudio/superstar-alexa-ev_04ec2dd5.png",
    "imageKey": "superstar-alexa-ev",
    "warranty": "Battery warranty 18 months / 12,000 km",
    "keyFeatures": [
      "Motor: 600W",
      "Battery: 60V 32Ah Graphene",
      "Range: 65 km",
      "Top Speed: 55 km/h",
      "Brakes: Front disc",
      "Battery warranty 18 months / 12,000 km"
    ],
    "extraFeatures": "Battery warranty 18 months / 12,000 km",
    "source": "https://www.pakwheels.com/bikes/super-star/alexa-ev/",
    "sourceName": "Super Star Official",
    "note": "Electric scooty \u2014 Super Star (Memon Motors, Hyderabad).",
    "notes": "Electric scooty \u2014 Super Star (Memon Motors, Hyderabad). | Battery warranty 18 months / 12,000 km"
  },
  {
    "id": "super-star-ev-1000w",
    "slug": "super-star-ev-1000w",
    "brand": "Super Star",
    "model": "EV-1000W",
    "category": "Electric Motorcycle",
    "status": "researching",
    "price": 16e4,
    "currency": "PKR",
    "voltage": 48,
    "ampHours": 20.8,
    "batteryWh": 1e3,
    "batteryLabel": "1.0 kWh Lithium",
    "batteryType": "1.0 kWh Lithium",
    "chemistry": "nmc",
    "motor": "1000W",
    "rangeMin": 70,
    "rangeMax": 70,
    "rangeText": "70 km",
    "topSpeed": "70 km/h",
    "chargeTime": "Not published",
    "weight": "120 kg (dry)",
    "image": "/assets/aistudio/superstar-ev-1000w_ff533ce9.png",
    "imageKey": "superstar-ev-1000w",
    "keyFeatures": [
      "Motor: 1000W",
      "Battery: 1.0 kWh Lithium",
      "Range: 70 km",
      "Top Speed: 70 km/h"
    ],
    "source": "http://gari.pk/bikes/super-star/",
    "sourceName": "Super Star Official",
    "note": "Electric bike \u2014 Super Star (Memon Motors).",
    "notes": "Electric bike \u2014 Super Star (Memon Motors)."
  },
  {
    "id": "kinetic-ion-x",
    "slug": "kinetic-ion-x",
    "brand": "Kinetic",
    "model": "Ion X",
    "category": "Electric Scooter",
    "status": "researching",
    "price": 28e4,
    "currency": "PKR",
    "voltage": 60,
    "ampHours": 26,
    "batteryWh": 1560,
    "batteryLabel": "60V 26Ah Lithium-ion",
    "batteryType": "60V 26Ah Lithium-ion",
    "chemistry": "nmc",
    "motor": "1500W BLDC",
    "rangeMin": 90,
    "rangeMax": 100,
    "rangeText": "90-100 km",
    "topSpeed": "55-60 km/h",
    "chargeTime": "5-6 hrs",
    "weight": "68 kg",
    "keyFeatures": [
      "Motor: 1500W BLDC",
      "Battery: 60V 26Ah Lithium-ion",
      "Range: 90-100 km",
      "Top Speed: 55-60 km/h",
      "Tubular steel frame",
      "Digital LCD dashboard",
      "USB charging",
      "LED headlight"
    ],
    "extraFeatures": "Tubular steel frame \xB7 Digital LCD dashboard \xB7 USB charging \xB7 LED headlight",
    "source": "https://solarpanelmarket.pk/best-electric-bikes-in-pakistan/",
    "sourceName": "Kinetic Official",
    "note": "Electric scooter \u2014 stylish urban commuter.",
    "notes": "Electric scooter \u2014 stylish urban commuter. | Variants/Pricing: PKR 280,000 \u2013 300,000 | Tubular steel frame \xB7 Digital LCD dashboard \xB7 USB charging \xB7 LED headlight"
  }
];

// src/data/allBlogPosts.ts
var ALL_BLOG_POSTS = [
  {
    "id": "byd-overtakes-tesla-europe-first-time-november-2026",
    "title": "BYD Overtakes Tesla in Europe for the First Time as November Registrations Flip the Market",
    "excerpt": "BYD registered 7,231 electric cars in Europe in November 2026, passing Tesla at 7,165 for the first time, as global sales hit a record 500,170.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "comparison",
    "relatedToolLabel": "Compare Electric Vehicles",
    "featured": true,
    "seoTitle": "BYD Overtakes Tesla in Europe (Nov 2026 Sales Data)",
    "seoDescription": "BYD registered 7,231 electric cars in Europe in November 2026, passing Tesla at 7,165 for the first time, as global sales hit a record 500,170.",
    "seoKeywords": "BYD overtakes Tesla Europe November 2026, BYD overtakes Tesla Europe, BYD Europe sales November 2026, BYD 500170 November, BYD vs Tesla Europe, BYD Germany sales, Tesla Europe sales November 2026, BYD record sales, BYD Dolphin Sea Lion 7, electric car sales Europe, GoInfoEV",
    "coverImage": "/assets/aistudio/byd-overtakes-tesla-europe-first-time-november-2026_d63a2c49.jpg",
    "content": {
      "introduction": "BYD has sold more fully electric cars in Europe than Tesla for the first time. In November 2026, BYD registered 7,231 battery electric cars across Europe, against 7,165 for Tesla. The gap is only 66 cars, but the direction is what matters: the company that defined the electric car market in Europe is no longer leading it there.",
      "sections": [
        {
          "heading": "BYD Overtakes Tesla in Europe: Key Facts",
          "body": [
            "The result caps a year in which BYD has steadily closed the gap. In Germany, Europe's largest car market, BYD registered 7,681 cars in November 2026 while Tesla registered 6,292. For the first eleven months of 2026, BYD now leads Tesla in Germany by 55,642 cars to 54,034. Tesla's German registrations jumped 256.9 percent in November, so this is not a story of Tesla collapsing. It is a story of BYD growing faster."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "BYD Europe BEV registrations, November 2026",
                "7,231"
              ],
              [
                "Tesla Europe BEV registrations, November 2026",
                "7,165"
              ],
              [
                "Gap",
                "66 cars in BYD favour"
              ],
              [
                "BYD Germany registrations, November 2026",
                "7,681"
              ],
              [
                "Tesla Germany registrations, November 2026",
                "6,292"
              ],
              [
                "BYD Germany total, January to November 2026",
                "55,642"
              ],
              [
                "Tesla Germany total, January to November 2026",
                "54,034"
              ],
              [
                "BYD global NEV deliveries, November 2026",
                "500,170"
              ],
              [
                "BYD global BEV sales, November 2026",
                "322,520, a record"
              ],
              [
                "BYD overseas sales, November 2026",
                "172,834, up 31 percent year on year"
              ],
              [
                "BYD total deliveries, January to November 2026",
                "4.12 million"
              ],
              [
                "Tesla China sales, November 2026",
                "Down 1 percent year on year"
              ]
            ]
          }
        },
        {
          "heading": "Why BYD Won November",
          "body": [
            "BYD's November was strong everywhere, not just in Europe. The company delivered 500,170 new energy vehicles worldwide in the month, its highest monthly total in nearly two years and its first month above 500,000 in 2026. Pure battery electric sales hit a record 322,520, up 35.8 percent from a year earlier, while plug-in hybrid sales fell 28.2 percent to 170,567.",
            "Exports did the heavy lifting. Overseas sales rose 31 percent year on year to 172,834 vehicles, more than a third of the total. Sales inside China actually fell 6 percent to 327,336, so the growth came from outside the home market. In South Korea, BYD sold 23,093 cars in the first eleven months of 2026, up 366.1 percent from a year earlier, with the Dolphin hatchback and the Sea Lion 7 SUV leading the way.",
            "Tesla, by contrast, had a mixed month. Its sales rose in the United States and in several European markets, with German registrations more than tripling, but its China sales slipped 1 percent in November, ending a twelve month growth streak there. Tesla also remains behind BYD for the year in Germany, even after its strong November."
          ]
        },
        {
          "heading": "What Changed in Europe",
          "body": [
            "Three things explain the flip. First, BYD now sells a wider range of models in Europe at lower prices than Tesla's line-up, including the Dolphin small car and the Sea Lion 7 SUV, which ranked fifth and sixth among imported models in South Korea and are selling well in Europe too. Second, BYD has been building its dealer and service network across the continent, so buyers can now find and service the cars more easily. Third, Tesla's European line-up has had no new mass market model this year, while BYD keeps adding models and variants.",
            "The Hungarian plant delay shows the limits of the story. BYD's car plant in Hungary has been delayed again and is now scheduled for 2027, so European-built BYDs are still some time away. For now, the cars sold in Europe are imported, which leaves BYD exposed to tariffs and shipping costs."
          ]
        },
        {
          "heading": "What It Means for Buyers in Pakistan",
          "body": [
            "BYD already has a presence in Pakistan, with more than 2,000 BYD electric vehicles entering the country on the first roll-on roll-off vessel, and its local line-up is growing. The European result matters for Pakistani buyers for two reasons.",
            "First, it signals where prices are heading. When the world's largest electric car maker grows by exporting, it pushes competitors to cut prices and add features, and that competition eventually reaches Pakistan's imported and locally assembled models too.",
            "Second, it is a reminder to compare the whole market, not just one brand. A buyer who only looks at Tesla's reputation, or only at BYD's price, misses the trade-off. The right check is the same for any electric car: the real range on Pakistani roads, the warranty on the battery, the price of spare parts, and whether a service centre exists in your city."
          ]
        },
        {
          "heading": "What to Watch Next",
          "body": [
            "December will decide whether November was a one-off or a turning point. BYD needs a strong December to get closer to its annual target of 5 million to 5.5 million vehicles, having reached 4.12 million in the first eleven months, down 1.4 percent from the same period last year. Tesla will be watching its European order books just as closely, and its Cybercab launch in Miami on 10 December will show whether its next growth story is robotaxis rather than car sales.",
            "For now, the headline stands: in November 2026, a Chinese car maker sold more electric cars in Europe than Tesla, for the first time ever."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How many electric cars did BYD sell in Europe in November 2026? \u2014 BYD registered 7,231 fully electric cars in Europe in November 2026, against 7,165 for Tesla, the first time BYD has passed Tesla in Europe.",
            "\u2022 Did Tesla sales fall in Europe in November 2026? \u2014 No, Tesla sales rose in several European markets, including Germany, where registrations rose 256.9 percent to 6,292. BYD simply grew faster and passed Tesla.",
            "\u2022 How many vehicles did BYD sell worldwide in November 2026? \u2014 BYD delivered 500,170 new energy vehicles worldwide in November 2026, including a record 322,520 pure battery electric vehicles.",
            "\u2022 Is BYD ahead of Tesla in Germany for 2026? \u2014 Yes, BYD leads Tesla in Germany for January to November 2026 by 55,642 cars to 54,034."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: registration and sales figures are as reported by JATO Dynamics via BVI.org, TradingView, Teslarati and Aju Press in December 2026, based on November 2026 registration data. Figures cover battery electric cars only for the Europe comparison and may be revised. No Pakistan price or launch date is announced in this blog. Confirm the latest figures with the sources before making any decision.",
            "Sources: bvi.org (December 2026), tradingview.com (1 December 2026), teslant.com (December 2026), ajupress.com (3 December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How many electric cars did BYD sell in Europe in November 2026? A: BYD registered 7,231 fully electric cars in Europe in November 2026, against 7,165 for Tesla, the first time BYD has passed Tesla in Europe.",
        "Q: Did Tesla sales fall in Europe in November 2026? A: No, Tesla sales rose in several European markets, including Germany, where registrations rose 256.9 percent to 6,292. BYD simply grew faster and passed Tesla.",
        "Q: How many vehicles did BYD sell worldwide in November 2026? A: BYD delivered 500,170 new energy vehicles worldwide in November 2026, including a record 322,520 pure battery electric vehicles.",
        "Q: Is BYD ahead of Tesla in Germany for 2026? A: Yes, BYD leads Tesla in Germany for January to November 2026 by 55,642 cars to 54,034."
      ]
    }
  },
  {
    "id": "lucid-gravity-623-miles-range-record-guinness",
    "title": "Lucid Gravity Drives 623 Miles on One Charge to Set a Guinness World Record",
    "excerpt": "A Lucid Gravity drove 623 miles on one charge across France to set a Guinness World Record, beating the old electric SUV record by 42 miles.",
    "category": "\u{1F50B} Battery & Chemistry",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "range",
    "relatedToolLabel": "Estimate Real-World EV Range",
    "featured": true,
    "seoTitle": "Lucid Gravity 623-Mile Guinness Range Record Explained",
    "seoDescription": "A Lucid Gravity drove 623 miles on one charge across France to set a Guinness World Record, beating the old electric SUV record by 42 miles.",
    "seoKeywords": "Lucid Gravity 623 miles range record Guinness, Lucid Gravity 623 miles, Lucid Gravity range record, Lucid Gravity Guinness World Record, Lucid Gravity Grand Touring range, Lucid Gravity 123 kWh, Lucid Gravity price, electric SUV range record, Polestar 3 range record, GoInfoEV",
    "coverImage": "/assets/aistudio/lucid-gravity-623-miles-range-record-guinness_fb6a2fcd.jpg",
    "content": {
      "introduction": "A Lucid Gravity has driven 623 miles on a single charge, setting a Guinness World Record for the longest journey by a production electric SUV on one charge. The seven seat SUV covered 1,002.98 kilometres across France between 21 and 23 November 2026, beating the previous record of 581 miles set by the Polestar 3 in 2025 by about 42 miles.",
      "sections": [
        {
          "heading": "Lucid Gravity 623 Mile Record: Key Facts",
          "body": [
            "The record is real, and it is also narrow. The team drove at an average speed of only 24 miles per hour over almost 30 hours, so the number says more about efficiency at low speed than about how far the car will go on a motorway. This blog explains what happened, what the car actually is, and what the record does and does not mean for a buyer."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Distance on one charge",
                "623.2 miles, 1,002.98 km"
              ],
              [
                "Record",
                "Guinness World Record, longest journey by a production electric SUV on one charge"
              ],
              [
                "Previous record",
                "Polestar 3, 581 miles, 935.44 km, 2025"
              ],
              [
                "Route",
                "Lavigerie to Saint-Hilaire-de-Riez, France"
              ],
              [
                "Dates",
                "21 to 23 November 2026"
              ],
              [
                "Elapsed time",
                "29 hours 51 minutes including breaks"
              ],
              [
                "Driving time",
                "27 hours 6 minutes 56 seconds"
              ],
              [
                "Average speed",
                "24 mph, 38.5 kmh"
              ],
              [
                "Drivers",
                "Umit Sabanci, Kenneth Schofield, Fergal McGrath"
              ],
              [
                "Battery",
                "123 kWh"
              ],
              [
                "Power",
                "828 horsepower, 617 kW"
              ],
              [
                "Official WLTP range",
                "Up to 459 miles"
              ],
              [
                "Official EPA range, United States",
                "450 miles with two rows, 437 miles with three rows"
              ],
              [
                "Fast charging",
                "Up to 400 kW, about 249 miles in 14 minutes"
              ],
              [
                "Energy use on the run",
                "8.43 km per kWh, about 5.24 miles per kWh"
              ],
              [
                "Grand Touring price, United States",
                "98,900 dollars"
              ],
              [
                "Touring price, United States",
                "79,900 dollars, EPA range 337 miles"
              ]
            ]
          }
        },
        {
          "heading": "How the Record Was Done",
          "body": [
            "The team left a charging station in Lavigerie, in the French Massif Central, at 7.30 pm on 21 November and stopped near Saint-Hilaire-de-Riez on the Atlantic coast at 1.21 am on 23 November. They drove through Clermont-Ferrand, Orleans, Tours, Angers and Nantes, in rain, at an average speed of 38.5 kmh.",
            "That speed is the key to the whole record. At 24 mph, aerodynamic drag is low, the motors work well inside their efficient range, and the big 123 kWh battery lasts a very long time. The team used about 119 kWh of the 123 kWh pack, at 8.43 km per kWh, which is far better than the car manages at motorway speed.",
            "The route also helped. The car started at about 1,100 metres above sea level and finished lower, at the coast, so gravity gave it a small advantage over the run. The team climbed a cumulative 9,423 feet along the way, so it was not all downhill, but the net drop still helped."
          ]
        },
        {
          "heading": "Why the Record Still Matters",
          "body": [
            "Even with those caveats, 623 miles on one charge is a genuine engineering achievement. The Gravity Grand Touring is a large seven seat SUV with 828 horsepower, and it still managed more than 5 miles per kWh over a full day of driving. The official WLTP range is up to 459 miles, so the record run went about 36 percent further than the official figure.",
            "It also matters because it shows how far electric range has come. The outright electric car record is 831.8 miles, set in an Audi A6 Sportback e-tron in Poland in September 2026, and the Gravity now holds the SUV version of that title. Two years ago, a 600 mile electric SUV on one charge sounded impossible. Now it has a Guinness certificate."
          ]
        },
        {
          "heading": "What It Does Not Mean for Buyers",
          "body": [
            "The record does not mean a Gravity will drive 623 miles on a normal trip. At motorway speed, the same car is rated at 450 miles with two rows and 437 miles with three rows in the United States, and 459 miles under European WLTP testing. Those are the numbers to use when planning a journey, not the record.",
            "It also does not mean the Gravity is coming to Pakistan. Lucid has no launch, price or delivery date for Pakistan, and the record comes ahead of its planned entry into the French market in 2027. The car costs 98,900 dollars in the United States, which puts it far above the price of any electric car sold in Pakistan today.",
            "The lesson for Pakistani buyers is simpler. Range records are set at low speed, and your real range depends on your speed, your load, the temperature and the road. A scooter that claims 120 km at eco speed will give much less at full throttle with a passenger. Always ask for the range at the speed you actually ride, not the best case number."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How far did the Lucid Gravity drive on one charge? \u2014 The Lucid Gravity Grand Touring drove 623.2 miles, or 1,002.98 km, on one charge across France from 21 to 23 November 2026.",
            "\u2022 What was the previous electric SUV range record? \u2014 The previous record was 581 miles, or 935.44 km, set by the Polestar 3 Long Range Single Motor in 2025. The Gravity beat it by about 42 miles.",
            "\u2022 Why was the average speed only 24 mph? \u2014 The team drove slowly on purpose, because low speed cuts aerodynamic drag and energy use, which is how the car stretched its 123 kWh battery to 623 miles.",
            "\u2022 What is the official range of the Lucid Gravity Grand Touring? \u2014 The official WLTP range in Europe is up to 459 miles, and the United States EPA rating is 450 miles with two rows and 437 miles with three rows."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: record details are as reported by Guinness World Records via Autoblog, InsideEVs, Electrek, Notebookcheck and Interesting Engineering on 1 and 2 December 2026. The record run used a dedicated route at low average speed and does not represent normal driving range. No Pakistan launch, price or delivery date exists for the Lucid Gravity. Confirm the latest figures with the sources before making any decision.",
            "Sources: autoblog.com (2 December 2026), insideevs.com (2 December 2026), electrek.co (1 December 2026), notebookcheck.net (December 2026), interestingengineering.com (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How far did the Lucid Gravity drive on one charge? A: The Lucid Gravity Grand Touring drove 623.2 miles, or 1,002.98 km, on one charge across France from 21 to 23 November 2026.",
        "Q: What was the previous electric SUV range record? A: The previous record was 581 miles, or 935.44 km, set by the Polestar 3 Long Range Single Motor in 2025. The Gravity beat it by about 42 miles.",
        "Q: Why was the average speed only 24 mph? A: The team drove slowly on purpose, because low speed cuts aerodynamic drag and energy use, which is how the car stretched its 123 kWh battery to 623 miles.",
        "Q: What is the official range of the Lucid Gravity Grand Touring? A: The official WLTP range in Europe is up to 459 miles, and the United States EPA rating is 450 miles with two rows and 437 miles with three rows."
      ]
    }
  },
  {
    "id": "europe-electric-cars-outsell-petrol-diesel-full-year",
    "title": "Electric Cars Outsell Petrol and Diesel in Europe for a Full Year, a First",
    "excerpt": "Battery electric cars have outsold petrol and diesel combined across the EU for a full year, the first time ever, with a record 38 percent share in Germany.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "EVs Outsell Petrol & Diesel in Europe for a Full Year",
    "seoDescription": "Battery electric cars have outsold petrol and diesel combined across the EU for a full year, the first time ever, with a record 38 percent share in Germany.",
    "seoKeywords": "electric cars outsell petrol diesel Europe 2026 full year, electric cars outsell petrol diesel Europe, EU EV sales record 2026, Europe BEV full year record, Germany EV share 38 percent, BMW Neue Klasse i3 range, BYD Europe sales, Tesla Germany November 2026, EV tipping point Europe, GoInfoEV",
    "coverImage": "/assets/aistudio/europe-electric-cars-outsell-petrol-diesel-full-year_fadb7dad.jpg",
    "content": {
      "introduction": "Battery electric cars have outsold petrol and diesel cars combined across the European Union for a full year. It is the first time the milestone has been crossed in the bloc, and it happened on a rolling twelve month basis, which means it is not a single good month. For a whole year, more Europeans bought a car with a battery than bought a car with a petrol or diesel engine.",
      "sections": [
        {
          "heading": "Europe Electric Cars Pass Petrol and Diesel: Key Facts",
          "body": [
            "The shift is now visible in the biggest market too. In Germany, battery electric cars took a record 38.0 percent of the 261,709 car market in November 2026. Tesla registered 6,292 cars there in the month, up 256.9 percent, and BYD registered 7,681, pulling further ahead of Tesla for the year. The numbers show a market that has tipped, not one that is still deciding."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Milestone",
                "Battery electric cars outsold petrol and diesel combined in the EU for a full year"
              ],
              [
                "Basis",
                "Rolling twelve month total, first time ever"
              ],
              [
                "Germany BEV share, November 2026",
                "38.0 percent, a record"
              ],
              [
                "Germany total car market, November 2026",
                "261,709 cars"
              ],
              [
                "Tesla Germany registrations, November 2026",
                "6,292, up 256.9 percent"
              ],
              [
                "BYD Germany registrations, November 2026",
                "7,681"
              ],
              [
                "BYD Germany total, January to November 2026",
                "55,642"
              ],
              [
                "Tesla Germany total, January to November 2026",
                "54,034"
              ],
              [
                "BMW Neue Klasse i3 range",
                "Up to 468 miles EPA rated"
              ],
              [
                "BMW Neue Klasse i3 charging",
                "Up to 400 kW on an 800 volt platform"
              ],
              [
                "Ford Cologne plant",
                "Closing after a century of production"
              ]
            ]
          }
        },
        {
          "heading": "What Tipped the Market",
          "body": [
            "Three forces came together. First, the cars got better and cheaper at the same time. New models now offer 400 to 470 miles of range with 400 kW fast charging, so the old worries about range and charging time are fading for mainstream buyers.",
            "Second, Chinese brands arrived in force. BYD, Leapmotor and XPeng all set monthly records in November, with Leapmotor passing 111,823 deliveries and XPeng crossing 60,000 in a single month for the first time. Their cars compete directly with European brands on price, range and equipment, and European buyers are choosing them.",
            "Third, the old industry is shrinking its petrol capacity. Ford is closing its Cologne plant after a century, and BMW has retooled its Munich plant to build the new Neue Klasse i3 sedan, which began deliveries with up to 468 miles of EPA rated range and 400 kW charging on an 800 volt platform. The factories are following the buyers."
          ]
        },
        {
          "heading": "What the German Numbers Show",
          "body": [
            "Germany is the clearest picture of the change. Battery electrics took 38.0 percent of the market in November 2026, a record share. Tesla more than tripled its registrations to 6,292, the biggest gain of any major import brand, yet still trails BYD for the year by 55,642 cars to 54,034.",
            "Poland tells the other side of the story. It set a November car market record with 55,960 new cars, up 14.1 percent, but the electric share fell to 5.7 percent from 10.2 percent. Tesla registered only 378 cars there, down 16.7 percent, while BYD more than doubled to 1,756, mostly plug-in hybrids. The transition is not moving at the same speed everywhere."
          ]
        },
        {
          "heading": "What It Means for Pakistan",
          "body": [
            "Pakistan is far behind Europe on electric cars, but the European milestone still matters here. When battery electric cars become the majority in the world's largest car markets, manufacturers stop designing new petrol models and put their best technology into electric ones. That is why the same 800 volt platforms and 400 kW charging now appearing in Europe will reach Pakistan's imported cars within a few years.",
            "It also changes the used import market. Pakistan imports large numbers of used cars from Japan and other markets, and as Europe and Japan shift to electric, the supply of good used petrol cars will shrink while the supply of used electric cars grows. Buyers who plan to keep a car for five to ten years should already be asking about battery health checks, charging at home, and the resale value of a petrol car in a market that is turning electric.",
            "The charging lesson applies directly. Europe reached this point because charging became normal, not because every driver suddenly loved electric cars. Pakistan's national target is 3,000 charging stations by 2030, with 240 planned in the current financial year. Until charging is as easy to find as a petrol pump, Pakistan's own tipping point will stay out of reach."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 Have electric cars really outsold petrol and diesel in Europe? \u2014 Yes, battery electric cars have outsold petrol and diesel cars combined across the EU on a rolling twelve month basis, the first time that has happened.",
            "\u2022 What share of the German car market is electric now? \u2014 Battery electric cars took a record 38.0 percent of the 261,709 car German market in November 2026.",
            "\u2022 Which new electric car is leading the change in Europe? \u2014 The BMW Neue Klasse i3 began deliveries from Munich with up to 468 miles of EPA rated range and 400 kW fast charging on an 800 volt platform.",
            "\u2022 Is the shift happening at the same speed everywhere in Europe? \u2014 No, Poland set a November car market record but its electric share fell to 5.7 percent from 10.2 percent, showing the transition is uneven."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: market figures are as reported by TBB, Teslarati and EVXL in December 2026, based on November 2026 registration data from Samar, ACAP and national authorities. The full year milestone is on a rolling twelve month basis. Figures may be revised. No Pakistan price or launch date is announced in this blog. Confirm the latest figures with the sources before making any decision.",
            "Sources: tbb.ceo (2 December 2026), teslant.com (December 2026), evxl.co (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: Have electric cars really outsold petrol and diesel in Europe? A: Yes, battery electric cars have outsold petrol and diesel cars combined across the EU on a rolling twelve month basis, the first time that has happened.",
        "Q: What share of the German car market is electric now? A: Battery electric cars took a record 38.0 percent of the 261,709 car German market in November 2026.",
        "Q: Which new electric car is leading the change in Europe? A: The BMW Neue Klasse i3 began deliveries from Munich with up to 468 miles of EPA rated range and 400 kW fast charging on an 800 volt platform.",
        "Q: Is the shift happening at the same speed everywhere in Europe? A: No, Poland set a November car market record but its electric share fell to 5.7 percent from 10.2 percent, showing the transition is uneven."
      ]
    }
  },
  {
    "id": "pso-300-ev-charging-stations-pakistan",
    "title": "PSO Plans More Than 300 EV Charging Stations Across Pakistan: What It Fixes and What It Does Not",
    "excerpt": "PSO plans more than 300 EV charging stations across Pakistan in 2 to 3 years, but only a tiny share of its 3,727 petrol stations offer charging today.",
    "category": "\u26A1 Tariffs & Charging",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "charging-stations",
    "relatedToolLabel": "Find EV Charging Stations",
    "featured": true,
    "seoTitle": "PSO 300 EV Charging Stations in Pakistan: Plan & Rates",
    "seoDescription": "PSO plans more than 300 EV charging stations across Pakistan in 2 to 3 years, but only a tiny share of its 3,727 petrol stations offer charging today.",
    "seoKeywords": "PSO EV charging stations Pakistan 300, PSO EV charging stations Pakistan, PSO 300 charging stations, EV charging Pakistan, Pakistan EV charging stations 2030, NEV policy Pakistan charging, EV charging cost Pakistan Rs 39.70, motorway EV fast chargers Pakistan, electric bike charging Pakistan",
    "coverImage": "/assets/aistudio/pso-300-ev-charging-stations-pakistan_5948f5b2.jpg",
    "content": {
      "introduction": "PSO plans to set up more than 300 electric vehicle charging stations across Pakistan in the next 2 to 3 years, targeting major cities and highways. It is the biggest charging announcement by a fuel company in Pakistan so far, and it comes as the government pushes toward 3,000 charging stations nationwide by 2030.",
      "sections": [
        {
          "heading": "PSO Charging Plan: Key Facts",
          "body": [
            "The plan is good news, but the starting point is very low. PSO runs 3,727 petrol stations across the country, and only a tiny fraction of them offer electric vehicle charging today. This blog explains what the PSO plan actually covers, how big the gap is, and what a buyer should do about charging before buying an electric bike or car."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "PSO charging stations planned",
                "More than 300"
              ],
              [
                "Timeframe",
                "Next 2 to 3 years"
              ],
              [
                "Coverage",
                "Major cities and highways"
              ],
              [
                "PSO petrol stations in Pakistan",
                "3,727"
              ],
              [
                "Share of PSO stations with EV charging today",
                "Less than half a percent"
              ],
              [
                "National charging target",
                "3,000 stations by 2030"
              ],
              [
                "Charging stations planned in FY26",
                "240"
              ],
              [
                "Motorway fast chargers planned",
                "40 Level 3 stations, about 120 km apart"
              ],
              [
                "NEPRA charging rate",
                "Rs 23.57 per kWh plus a market-set margin"
              ],
              [
                "Effective charging rate after taxes",
                "About Rs 39.70 per kWh, down from Rs 71.10"
              ],
              [
                "Islamabad filling stations",
                "Charging mandatory at nearly all 138 stations"
              ],
              [
                "Commercial buildings in Islamabad",
                "3 percent charging facility mandatory"
              ],
              [
                "National EV sales target",
                "30 percent of new vehicle sales electric by 2030"
              ]
            ]
          }
        },
        {
          "heading": "How Big Is the Gap",
          "body": [
            "The gap is the story. Pakistan's national plan calls for 3,000 charging stations by 2030 and 2.2 million electric vehicles on the road, but the present figures are nowhere near that. Outside the big cities, charging infrastructure is largely underdeveloped, and most electric bike buyers today simply plug into a normal 220 volt outlet at home.",
            "That home charging works, but it is slow and it is not covered properly by the policy. A full charge from a home socket can take many hours, and a faulty socket or extension can be hazardous. The national plan talks about public fast chargers and battery swapping, yet the daily reality for most buyers is still a home plug.",
            "The chicken and egg problem makes it worse. Investors hesitate to build chargers because there are not enough electric vehicles on the road, and buyers hesitate to buy electric vehicles because there are not enough chargers. The government offers viability gap financing under a public private partnership model, but that scheme has not yet materialised in a visible way."
          ]
        },
        {
          "heading": "What the PSO Plan Changes",
          "body": [
            "PSO's 300 stations matter because PSO already owns the locations. Its stations sit on highways and in cities where drivers already stop, so adding chargers there is faster than building new sites from scratch. If the plan is delivered in 2 to 3 years, it would give long distance electric car drivers a real network for the first time, instead of a handful of scattered chargers.",
            "Other companies are moving too. Wafi Energy has added nine charging spots, Attock Petroleum has installed chargers on the M-4 motorway and in Islamabad with 13 more planned, and StarCharge Energy Pakistan has signed an agreement with the Chinese company Bahum Global to set up charging stations across the country.",
            "In Islamabad, the rules are already changing. The Capital Development Authority has made a 3 percent charging facility mandatory in commercial buildings, and charging stations are mandatory at nearly all of the capital's 138 filling stations, with one charging point at existing stations and two at new ones. Charging hubs are also being planned at various locations in the capital."
          ]
        },
        {
          "heading": "What a Buyer Should Do Now",
          "body": [
            "Do not buy an electric vehicle on the promise of future chargers. Buy on the charging you have today, with this checklist.",
            "First, check home charging. If you have a safe, dedicated socket and a parking space with power, an electric bike or scooter will work for daily use, because you charge overnight and start each day full. If you park on the street with no power, a public charger becomes essential, and you should check the nearest one before buying.",
            "Second, check the route you actually drive. For a car, map your longest regular trip and confirm a working fast charger on that route. The plan for 40 Level 3 fast chargers on the motorways, about 120 km apart, is not built yet, so confirm what exists today, not what is planned.",
            "Third, check the price of charging. NEPRA approved a rate of Rs 23.57 per kWh plus a market-set margin, with the effective rate after taxes expected at about Rs 39.70 per kWh, down from Rs 71.10. That makes public charging much cheaper than before, but home electricity is usually cheaper still, so work out the cost per km for your own use.",
            "Fourth, for a bike, check battery swapping. The national plan mentions battery swapping, and Faisalabad has already seen its first public e-bike battery swapping station, but swapping is not yet a nationwide option. Do not pay extra for a swappable battery unless a swapping station exists near you."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How many EV charging stations is PSO planning in Pakistan? \u2014 PSO plans more than 300 EV charging stations across Pakistan in the next 2 to 3 years, targeting major cities and highways.",
            "\u2022 How many charging stations does Pakistan have today? \u2014 Only a tiny share of PSO's 3,727 petrol stations offer EV charging today, less than half a percent, and the national target is 3,000 stations by 2030.",
            "\u2022 What does EV charging cost at a public station in Pakistan? \u2014 NEPRA approved Rs 23.57 per kWh plus a market-set margin, with the effective rate after taxes expected at about Rs 39.70 per kWh, down from Rs 71.10.",
            "\u2022 Can I charge an electric bike at home in Pakistan? \u2014 Yes, most electric bike buyers charge from a normal 220 volt outlet at home, but it is slow, so use a safe dedicated socket and never use a damaged extension."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: charging plans and figures are as reported by PakWheels, FameWheels, EVDost and CDA in 2026, based on company announcements and the NEV Policy 2025 to 2030. The PSO plan is an announcement for the next 2 to 3 years and the stations are not built yet. Charging rates and targets may change. Confirm the nearest working charger before buying any electric vehicle.",
            "Sources: pakwheels.com (December 2026), blog.famewheels.com (December 2026), getevdost.com (29 November 2026), cda.gov.pk (3 March 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How many EV charging stations is PSO planning in Pakistan? A: PSO plans more than 300 EV charging stations across Pakistan in the next 2 to 3 years, targeting major cities and highways.",
        "Q: How many charging stations does Pakistan have today? A: Only a tiny share of PSO's 3,727 petrol stations offer EV charging today, less than half a percent, and the national target is 3,000 stations by 2030.",
        "Q: What does EV charging cost at a public station in Pakistan? A: NEPRA approved Rs 23.57 per kWh plus a market-set margin, with the effective rate after taxes expected at about Rs 39.70 per kWh, down from Rs 71.10.",
        "Q: Can I charge an electric bike at home in Pakistan? A: Yes, most electric bike buyers charge from a normal 220 volt outlet at home, but it is slow, so use a safe dedicated socket and never use a damaged extension."
      ]
    }
  },
  {
    "id": "revoo-c35-young-lfp-price-pakistan-269000",
    "title": "REVOO C35 Young LFP Launched in Pakistan at Rs 269,000: Is the Lithium Battery Worth It",
    "excerpt": "REVOO has launched the C35 Young LFP in Pakistan at Rs 269,000 with a 73.6V 30Ah LFP battery, 3 to 3.5 hour charging and a 36 month warranty.",
    "category": "\u{1F50B} Battery & Chemistry",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "battery",
    "relatedToolLabel": "Check LFP Battery Life & Cost",
    "featured": true,
    "seoTitle": "REVOO C35 Young LFP Price in Pakistan Rs 269,000",
    "seoDescription": "REVOO has launched the C35 Young LFP in Pakistan at Rs 269,000 with a 73.6V 30Ah LFP battery, 3 to 3.5 hour charging and a 36 month warranty.",
    "seoKeywords": "REVOO C35 Young LFP price Pakistan 269000, REVOO C35 Young LFP price Pakistan, REVOO C35 Young LFP 269000, REVOO C35 Young LFP battery, REVOO electric scooter Pakistan, REVOO C35 series, LFP battery scooter Pakistan, electric scooter price Pakistan 2026, REVOO A09 price, Crown Rizz price",
    "coverImage": "/assets/aistudio/revoo-c35-young-lfp-price-pakistan-269000_81ca0e35.jpg",
    "content": {
      "introduction": "REVOO has introduced a lithium battery version of its C35 Young electric scooter in Pakistan. The C35 Young LFP costs Rs 269,000 and comes with a 73.6V 30Ah lithium iron phosphate battery, 3 to 3.5 hour charging and a 36 month battery warranty.",
      "sections": [
        {
          "heading": "REVOO C35 Young LFP: Key Facts",
          "body": [
            "It is a useful launch to understand, because it shows the choice every Pakistani electric scooter buyer now faces: pay more for a lithium iron phosphate battery, or pay less for a standard battery and replace it sooner. This blog explains the price, the specs, and who should buy it."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Model",
                "REVOO C35 Young LFP"
              ],
              [
                "Price in Pakistan",
                "Rs 269,000"
              ],
              [
                "Battery",
                "73.6V 30Ah lithium iron phosphate, LFP"
              ],
              [
                "Charging time",
                "3 to 3.5 hours"
              ],
              [
                "Battery warranty",
                "36 months"
              ],
              [
                "Range",
                "Not published in the sources checked"
              ],
              [
                "Top speed",
                "Not published in the sources checked"
              ],
              [
                "Motor",
                "Not published in the sources checked"
              ],
              [
                "Series",
                "REVOO C35 series, pre-bookings opened July 2026"
              ],
              [
                "Cheaper comparison",
                "REVOO A09 and Crown Rizz, both Rs 145,000"
              ]
            ]
          }
        },
        {
          "heading": "What LFP Means for the Buyer",
          "body": [
            "LFP stands for lithium iron phosphate, and it is the battery chemistry now used in most new electric scooters and cars in Pakistan, including the Millat XDAO range. It lasts longer than older battery types, handles heat better, and is safer, because it is far less likely to catch fire.",
            "The 36 month battery warranty is the clearest signal of that. A company does not offer three years on a battery it expects to fail early. For a buyer, the warranty is worth almost as much as the battery itself, because a replacement battery is the most expensive part of any electric scooter.",
            "Charging in 3 to 3.5 hours is also practical. It means an overnight charge, or a top up during a workday, is enough. It is slower than a petrol fill up, but for a scooter used for daily commuting, it fits a normal routine."
          ]
        },
        {
          "heading": "What Is Not Published Yet",
          "body": [
            "The launch coverage does not publish a claimed range, a top speed, or a motor power figure for the C35 Young LFP. That matters, because those are the numbers that decide whether the scooter suits your daily trip.",
            "Do not assume the range from the price or the battery size. A 30Ah battery at 73.6V stores about 2.2 kWh, which in this class of scooter usually means a real world range well under 100 km, but the exact figure depends on speed, load and road conditions. Ask the dealer for the claimed range in writing, and ask whether it is an eco mode figure or a normal riding figure.",
            "The same applies to the top speed. Until REVOO publishes it, compare the scooter on what is confirmed: the price, the battery, the charging time and the warranty."
          ]
        },
        {
          "heading": "Who Should Buy It",
          "body": [
            "The C35 Young LFP suits a buyer who rides daily, charges at home overnight, and plans to keep the scooter for several years. The LFP battery and the 36 month warranty make it a better long term buy than a cheaper scooter with a shorter lived battery.",
            "It does not suit a buyer who needs a long range every day without charging, because the range is not published and the battery is mid sized. It also does not suit a buyer on the tightest budget, because at Rs 269,000 it costs Rs 124,000 more than the REVOO A09 or the Crown Rizz, both priced at Rs 145,000. That extra money buys the LFP battery and the warranty, not a bigger scooter."
          ]
        },
        {
          "heading": "How It Compares in the Market",
          "body": [
            "The C35 series is REVOO's newer range, with pre-bookings opening in July 2026, and the LFP version sits above the standard C35 Young. In the wider market, Rs 269,000 buys a mid range electric scooter in Pakistan today: more than the budget models around Rs 145,000 to Rs 175,000, and less than the higher performance models around Rs 325,000 to Rs 385,000, such as the Millat XDAO EL130 at Rs 385,000.",
            "The price gap inside the REVOO range is also worth noting. The C35 Young LFP at Rs 269,000 and the Crown Raftaar Pro at Rs 365,000 show how quickly prices rise when you add range and speed. For most city riders, the mid range is the sweet spot, as long as the range is confirmed before buying."
          ]
        },
        {
          "heading": "Before You Buy",
          "body": [
            "Ask the dealer four questions. First, what is the claimed range, and at what speed. Second, what exactly does the 36 month battery warranty cover, and what voids it. Third, where is the nearest REVOO service point to your home. Fourth, what does a replacement battery cost after the warranty ends. The answers matter more than the launch price."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How much does the REVOO C35 Young LFP cost in Pakistan? \u2014 The REVOO C35 Young LFP costs Rs 269,000 in Pakistan.",
            "\u2022 What battery does the REVOO C35 Young LFP have? \u2014 It has a 73.6V 30Ah lithium iron phosphate, LFP, battery with 3 to 3.5 hour charging and a 36 month battery warranty.",
            "\u2022 What is the range of the REVOO C35 Young LFP? \u2014 The range has not been published in the launch coverage checked for this blog, so ask the dealer for the claimed range in writing before buying.",
            "\u2022 Is the REVOO C35 Young LFP worth Rs 269,000? \u2014 It is worth it for a daily rider who charges at home and keeps the scooter for years, because the LFP battery lasts longer and carries a 36 month warranty, but budget buyers can save Rs 124,000 with the REVOO A09 at Rs 145,000."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: price and specifications are as reported by PakWheels in December 2026, based on the REVOO C35 Young LFP launch coverage. Range, top speed and motor power have not been published in the sources checked and are marked as not published rather than estimated. Prices may change. Confirm the latest price, range and warranty terms with a REVOO dealer before buying.",
            "Sources: pakwheels.com (December 2026), automark.pk (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How much does the REVOO C35 Young LFP cost in Pakistan? A: The REVOO C35 Young LFP costs Rs 269,000 in Pakistan.",
        "Q: What battery does the REVOO C35 Young LFP have? A: It has a 73.6V 30Ah lithium iron phosphate, LFP, battery with 3 to 3.5 hour charging and a 36 month battery warranty.",
        "Q: What is the range of the REVOO C35 Young LFP? A: The range has not been published in the launch coverage checked for this blog, so ask the dealer for the claimed range in writing before buying.",
        "Q: Is the REVOO C35 Young LFP worth Rs 269,000? A: It is worth it for a daily rider who charges at home and keeps the scooter for years, because the LFP battery lasts longer and carries a 36 month warranty, but budget buyers can save Rs 124,000 with the REVOO A09 at Rs 145,000."
      ]
    }
  },
  {
    "id": "honda-alpha-electric-suv-debut-december-2026",
    "title": "Honda ALPHA Electric SUV Debuts Today, 2 December 2026: Battery, Range and Price",
    "excerpt": "Honda ALPHA electric SUV debuts today, 2 December 2026: expected 65 to 75 kWh battery, 400 to 500 km range and 15 to 25 lakh rupees price. Full details inside.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "Honda ALPHA Electric SUV Debuts Dec 2026: Range & Price",
    "seoDescription": "Honda ALPHA electric SUV debuts today, 2 December 2026: expected 65 to 75 kWh battery, 400 to 500 km range and 15 to 25 lakh rupees price. Full details inside.",
    "seoKeywords": "Honda ALPHA electric SUV launch December 2026, Honda ALPHA electric SUV, Honda ALPHA launch December 2026, Honda first electric SUV, Honda ALPHA price, Honda ALPHA range, Honda electric car India, Honda 0 Alpha concept, electric SUV 2026, Honda EV Pakistan, GoInfoEV",
    "coverImage": "/assets/aistudio/honda-alpha-electric-suv-debut-december-2026.jpg",
    "content": {
      "introduction": "Honda will unveil its first electric SUV, the Honda ALPHA, at a global reveal event today, 2 December 2026. This is the biggest electric vehicle launch of the day, and it matters for Pakistan too, because Honda is one of the most trusted bike and car names in the country, and the ALPHA shows where Honda is heading with electric vehicles.",
      "sections": [
        {
          "heading": "Honda ALPHA: Key Facts",
          "body": [
            "The ALPHA is Honda's first all-electric sports utility vehicle made in India. The concept version was shown as the 0 Alpha concept at the Japan Mobility Show in 2025, and the production version has been undergoing test drives since March 2026. Today is the day Honda finally reveals the full car."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is reported"
            ],
            "rows": [
              [
                "Global reveal",
                "2 December 2026"
              ],
              [
                "Type",
                "Honda's first electric SUV"
              ],
              [
                "Battery options",
                "Around 65 kWh and 75 kWh"
              ],
              [
                "Expected range",
                "400 to 500 km"
              ],
              [
                "Expected price",
                "15 to 25 lakh Indian rupees, ex-showroom"
              ],
              [
                "Sales start",
                "Reported for 2027"
              ],
              [
                "Concept shown",
                "0 Alpha concept, Japan Mobility Show 2025"
              ],
              [
                "Test drives",
                "Under way since March 2026"
              ]
            ]
          }
        },
        {
          "heading": "Battery and Range",
          "body": [
            "The ALPHA is expected to get two battery options of around 65 kWh and 75 kWh, with a driving range of 400 to 500 km. Those figures are from reports before the reveal, and the exact battery size, motor output and charging speed will only be confirmed when Honda discloses them at the debut event.",
            "A 400 to 500 km range puts the ALPHA in the same league as the electric SUVs it will compete with. For comparison, that is roughly the range of a full week of city driving for most families, and it is enough for intercity trips with one charging stop."
          ]
        },
        {
          "heading": "Price: What Reports Say",
          "body": [
            "Reports before the reveal put the expected price between 15 lakh and 25 lakh Indian rupees, ex-showroom. Another report narrows it to 17 to 22 lakh rupees. The difference shows that the final price has not been confirmed yet, and the real price will only be known after today's reveal.",
            "At 15 to 25 lakh rupees, the ALPHA would sit in the premium electric SUV segment. It would compete with the Mahindra BE 6, the Hyundai Creta Electric and the Maruti Suzuki e Vitara, all of which are already fighting for buyers in that price band."
          ]
        },
        {
          "heading": "Features Expected in the ALPHA",
          "body": [
            "Reports say the ALPHA may include a large touchscreen, a digital instrument display, wireless phone charging and ambient lighting. Teaser images released before the reveal have already built up the hype, and the design follows the 0 Alpha concept shown in 2025.",
            "What is still unknown is the battery power, the driving range in official testing, the motor output and the charging speed. Honda will disclose the cost only during the debut, and sources say sales can start in 2027."
          ]
        },
        {
          "heading": "Why This Launch Matters for Pakistan",
          "body": [
            "No Pakistan launch has been announced for the Honda ALPHA, and buyers in Pakistan should not expect it in showrooms soon. The launch still matters for three reasons.",
            "First, Honda already sells the Atlas Honda ICON e: electric scooter in Pakistan, so Honda's electric plans are no longer far away from Pakistani buyers. When a company launches its first electric SUV in the region, its electric scooters and bikes usually follow the same technology path.",
            "Second, every big electric SUV launch in India pushes prices and features down across the region. More competition between Honda, Mahindra, Hyundai and Maruti Suzuki means better batteries and more features for the same money, and that trend reaches Pakistan through imported models and local assemblers.",
            "Third, the ALPHA is a sign of how fast the market is moving. Honda was slow to enter electric cars, and the ALPHA is described in reports as Honda's journey towards redemption in the electric vehicle story of India. A company of Honda's size entering the segment now tells buyers that electric is no longer a small niche."
          ]
        },
        {
          "heading": "Should Pakistani Buyers Wait for the ALPHA",
          "body": [
            "No. The ALPHA is an electric car, not an electric bike, and it is not coming to Pakistan in the near term. If you need an electric scooty or bike now, the right choice is still a model already available in Pakistan, with local dealer support and spare parts. Watch the ALPHA reveal for what it says about Honda's electric future, and check GoInfoEV for the electric bikes and scooters you can actually buy today."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 When is the Honda ALPHA electric SUV launching? \u2014 The Honda ALPHA will be unveiled at a global reveal event on 2 December 2026. It is Honda's first electric SUV, and sources say sales can start in 2027.",
            "\u2022 What is the expected range of the Honda ALPHA? \u2014 Reports before the reveal put the range at 400 to 500 km, with two battery options of around 65 kWh and 75 kWh. The official figures will be confirmed at the debut.",
            "\u2022 What is the expected price of the Honda ALPHA? \u2014 Reports put the expected price between 15 lakh and 25 lakh Indian rupees, ex-showroom, with another report narrowing it to 17 to 22 lakh rupees. The final price will be disclosed at the reveal.",
            "\u2022 Will the Honda ALPHA come to Pakistan? \u2014 No Pakistan launch has been announced. The ALPHA is launching in India first, and Pakistani buyers should follow the reveal for Honda's electric direction rather than waiting for this car."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: battery size, range, price and features are as reported before the reveal on 2 December 2026 and may change when Honda discloses the official figures. No Pakistan launch has been announced. Confirm the latest information through official Honda channels before making any decision.",
            "Sources: cnbctv18.com, elctrik.com (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: When is the Honda ALPHA electric SUV launching? A: The Honda ALPHA will be unveiled at a global reveal event on 2 December 2026. It is Honda's first electric SUV, and sources say sales can start in 2027.",
        "Q: What is the expected range of the Honda ALPHA? A: Reports before the reveal put the range at 400 to 500 km, with two battery options of around 65 kWh and 75 kWh. The official figures will be confirmed at the debut.",
        "Q: What is the expected price of the Honda ALPHA? A: Reports put the expected price between 15 lakh and 25 lakh Indian rupees, ex-showroom, with another report narrowing it to 17 to 22 lakh rupees. The final price will be disclosed at the reveal.",
        "Q: Will the Honda ALPHA come to Pakistan? A: No Pakistan launch has been announced. The ALPHA is launching in India first, and Pakistani buyers should follow the reveal for Honda's electric direction rather than waiting for this car."
      ]
    }
  },
  {
    "id": "byd-record-november-2026-sales-500170",
    "title": "BYD Sells 500,170 Cars in November 2026, a Two-Year Record as Exports Surge",
    "excerpt": "BYD sold 500,170 cars in November 2026, its best month in two years, with exports up 31 percent. What the record means for EV prices and Pakistani buyers.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "comparison",
    "relatedToolLabel": "Compare Electric Vehicles",
    "featured": true,
    "seoTitle": "BYD Sells 500,170 Cars in Nov 2026 as Exports Surge",
    "seoDescription": "BYD sold 500,170 cars in November 2026, its best month in two years, with exports up 31 percent. What the record means for EV prices and Pakistani buyers.",
    "seoKeywords": "BYD November 2026 sales record, BYD November 2026 sales, BYD record sales 500170, BYD exports surge, BYD electric cars, BYD sales 2026, Chinese EV exports, BYD EU cap, electric car sales November 2026, BYD Pakistan, GoInfoEV",
    "coverImage": "/assets/aistudio/byd-record-november-2026-sales-500170.jpg",
    "content": {
      "introduction": "BYD, the world's largest electric vehicle maker, posted its highest monthly sales in two years in November 2026. The company delivered 500,170 cars in the month, according to a statement released on Tuesday, 1 December 2026. Overseas demand for its affordable electric cars is offsetting a struggling home market in China, and the numbers show how fast the global electric car market is shifting.",
      "sections": [
        {
          "heading": "BYD November 2026: Key Facts",
          "body": [
            "Confirmed details and key highlights reported in December 2026:"
          ],
          "table": {
            "headers": [
              "Detail",
              "Figure"
            ],
            "rows": [
              [
                "Cars delivered in November 2026",
                "500,170"
              ],
              [
                "Best monthly sales",
                "Highest in two years"
              ],
              [
                "Total sales in 2026 so far",
                "4.12 million cars"
              ],
              [
                "Annual sales goal",
                "5 million to 5.5 million cars"
              ],
              [
                "Overseas sales in November",
                "172,834, up 31 percent"
              ],
              [
                "China car sales, first 10 months of 2026",
                "Down 22 percent"
              ],
              [
                "Geely deliveries in November",
                "312,237"
              ],
              [
                "Leapmotor deliveries in November",
                "111,823, a record"
              ]
            ]
          }
        },
        {
          "heading": "A Record Month, But the Annual Goal Is Still Far",
          "body": [
            "BYD's total sales have reached 4.12 million cars so far this year, which is far short of its goal of selling 5 million to 5.5 million cars, with just one month remaining. Even a record November leaves the company short of its own target, which shows how tough the Chinese market has become.",
            "Car sales in China have fallen 22 percent in the first 10 months of this year, and demand in the Chinese market is forecast to stay flat next year after a steep decline in 2026. BYD is growing abroad precisely because growth at home has slowed."
          ]
        },
        {
          "heading": "Exports Are Doing the Heavy Lifting",
          "body": [
            "Overseas sales climbed 31 percent in November to 172,834 cars, as buyers shifted to electric vehicles and hybrids amid elevated petrol prices. BYD launched a Black Friday campaign in Germany for November that marked down prices on some vehicles by almost 40 percent before government subsidies, a sign of the pressure the company is under to meet its sales target.",
            "Other Chinese makers are riding the same export wave. Geely delivered 312,237 vehicles in November, and Leapmotor sold a record 111,823 cars. Leapmotor has started production of its vehicles at partner Stellantis NV's plant in Zaragoza, Spain, while Geely is adapting a Ford Motor Co factory in Valencia to make electric vehicles. Local production in Europe is how Chinese brands plan to stay in the market as trade rules tighten."
          ]
        },
        {
          "heading": "New Headwinds: EU Cap and a Possible US Ban",
          "body": [
            "Two new problems landed in the same week as the record sales. A European Union cap on Chinese hybrids comes into effect on Tuesday, 1 December, and could potentially slash exports by 50 to 60 percent, according to Bloomberg Intelligence. The three biggest exporters of hybrid vehicles to the EU are BYD, SAIC Motor Corp and Chery Automobile Co.",
            "In the United States, lawmakers in Washington are closing in on a deal to ban Chinese cars from the country. China\u2019s Passenger Car Association forecasts export growth will slow to 10 percent in 2027, compared with a 75 percent surge in the first 10 months of this year.",
            "BYD is also in exclusive talks to acquire a car factory from Ineos Automotive Ltd in France, while mass production at its Hungary plant is expected to start soon. Building cars inside Europe is the company's answer to the new caps and tariffs."
          ]
        },
        {
          "heading": "What the BYD Record Means for Pakistan",
          "body": [
            "For Pakistani buyers, the BYD record matters for three reasons.",
            "First, export pressure means cheaper electric cars. When BYD discounts cars by almost 40 percent in Germany to hit a sales target, it shows the company has room to cut prices. More supply chasing buyers in export markets usually pulls prices down, and Pakistan imports its electric cars and bikes from the same global supply chain.",
            "Second, more models are coming. BYD, Geely and Leapmotor are all expanding production outside China, which means more right-hand-drive and export-ready models in the years ahead. Pakistani buyers will see more choice, not less.",
            "Third, the trade fight cuts both ways. If the EU cap and a US ban push Chinese makers to send more cars to other markets, Pakistan could see more models and better prices. But if tariffs and caps raise costs across the whole industry, those costs can also reach Pakistan. The direction is not settled yet, and buyers should watch prices rather than assume they will only fall."
          ]
        },
        {
          "heading": "The Bigger Picture",
          "body": [
            "BYD's November shows an electric vehicle industry in transition. The biggest maker in the world can still set a two-year sales record, and still fall short of its annual goal. China, the biggest market, is shrinking, while exports are growing fast. Europe is opening its doors to Chinese cars and then capping them in the same month. For a buyer in Pakistan, the lesson is simple: the global electric market is moving fast, prices are under pressure, and the next two years will bring more models and more competition than the last two."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How many cars did BYD sell in November 2026? \u2014 BYD delivered 500,170 cars in November 2026, its highest monthly sales in two years, according to the company's statement on 1 December 2026.",
            "\u2022 How many BYD cars were sold overseas in November? \u2014 Overseas sales climbed 31 percent in November to 172,834 cars, as buyers shifted to electric vehicles and hybrids.",
            "\u2022 Will BYD meet its 2026 sales goal? \u2014 No, not at the current pace. Total sales so far in 2026 are 4.12 million cars against a goal of 5 million to 5.5 million, with just one month remaining.",
            "\u2022 Why are BYD exports under pressure in Europe and the US? \u2014 An EU cap on Chinese hybrids took effect on 1 December 2026 and could cut exports by 50 to 60 percent, according to Bloomberg Intelligence, while US lawmakers are closing in on a deal to ban Chinese cars."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: sales figures are as reported by BYD and industry sources on 1 and 2 December 2026 and may be revised. Trade measures and forecasts may change. Confirm the latest information through official company and government channels before making any decision.",
            "Sources: klse.i3investor.com, business-standard.com (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How many cars did BYD sell in November 2026? A: BYD delivered 500,170 cars in November 2026, its highest monthly sales in two years, according to the company's statement on 1 December 2026.",
        "Q: How many BYD cars were sold overseas in November? A: Overseas sales climbed 31 percent in November to 172,834 cars, as buyers shifted to electric vehicles and hybrids.",
        "Q: Will BYD meet its 2026 sales goal? A: No, not at the current pace. Total sales so far in 2026 are 4.12 million cars against a goal of 5 million to 5.5 million, with just one month remaining.",
        "Q: Why are BYD exports under pressure in Europe and the US? A: An EU cap on Chinese hybrids took effect on 1 December 2026 and could cut exports by 50 to 60 percent, according to Bloomberg Intelligence, while US lawmakers are closing in on a deal to ban Chinese cars."
      ]
    }
  },
  {
    "id": "faisalabad-e-bike-battery-swapping-station",
    "title": "Faisalabad Launches First Public E-Bike Battery Swapping Station: Swap in About One Minute",
    "excerpt": "Faisalabad launches Pakistan's first e-bike battery swapping station. Swap a dead battery for a full one in about one minute instead of charging for hours.",
    "category": "\u26A1 Tariffs & Charging",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "charging-stations",
    "relatedToolLabel": "Find EV Charging Stations",
    "featured": true,
    "seoTitle": "Faisalabad E-Bike Battery Swapping Station: 1-Min Swap",
    "seoDescription": "Faisalabad launches Pakistan's first e-bike battery swapping station. Swap a dead battery for a full one in about one minute instead of charging for hours.",
    "seoKeywords": "Faisalabad e-bike battery swapping station, Faisalabad battery swapping station, e-bike battery swapping Pakistan, electric bike swapping station, battery swap electric motorcycle, Faisalabad e-bike station, electric bike charging Pakistan, battery swapping vs charging, e-bike battery swap cost",
    "coverImage": "/assets/aistudio/faisalabad-e-bike-battery-swapping-station.jpg",
    "content": {
      "introduction": "Faisalabad has launched its first public-sector battery swapping station for electric motorcycles. Instead of waiting hours for a battery to charge, a rider can replace a depleted battery with a fully charged unit in about one minute and ride on. It is the first station of its kind in the public sector in Pakistan, and it solves the single biggest daily problem of electric bike riders: charging time.",
      "sections": [
        {
          "heading": "Faisalabad Battery Swapping Station: Key Facts",
          "body": [
            "Confirmed details and key highlights reported in December 2026:"
          ],
          "table": {
            "headers": [
              "Detail",
              "What is reported"
            ],
            "rows": [
              [
                "City",
                "Faisalabad"
              ],
              [
                "Type",
                "First public-sector battery swapping station for electric motorcycles"
              ],
              [
                "Swap time",
                "About one minute"
              ],
              [
                "What happens",
                "Depleted battery replaced with a fully charged unit"
              ],
              [
                "Problem it solves",
                "Hours of charging time"
              ]
            ]
          }
        },
        {
          "heading": "The Problem: Charging Takes Hours",
          "body": [
            "A typical electric scooty in Pakistan takes 3 to 5 hours to charge. Some batteries take even longer. That is fine if you charge overnight at home, but it is a real problem if your battery runs out during the day, if you ride for work, or if you do not have a charging point at home.",
            "Delivery riders feel this most. A rider who covers 100 km or more in a day cannot afford to park the bike for four hours in the middle of a shift. Students and office workers face the same problem on a smaller scale: a dead battery in the morning means a missed class or a late arrival.",
            "Battery swapping removes the wait. You do not charge your battery at all. You hand in the empty one, take a full one, and leave in about a minute, the same way a petrol bike rider fills a tank."
          ]
        },
        {
          "heading": "How Battery Swapping Works",
          "body": [
            "Battery swapping is simple in concept. The station keeps a stock of charged batteries. A rider arrives with a low battery, the station takes it out, puts in a charged one, and the rider pays for the swap. The station then charges the empty battery slowly and safely, ready for the next rider.",
            "The system only works when batteries are standardised, which means the same battery fits many bikes. That is why swapping stations usually start with one city and a limited set of compatible models, and grow from there."
          ]
        },
        {
          "heading": "Who Benefits Most",
          "body": [
            "Delivery riders are the first winners. A rider doing food or parcel delivery can swap a battery between orders and keep earning all day, instead of losing half a shift to charging.",
            "Commuters are next. A student or office worker who cannot charge at home can swap on the way, and never worry about finding a plug.",
            "Fleet owners benefit too. A company running ten or twenty electric bikes does not need ten or twenty charging points. One swapping station can serve the whole fleet, and the bikes spend their time on the road instead of plugged in."
          ]
        },
        {
          "heading": "What Is Not Yet Published",
          "body": [
            "Two important details have not been published in the reports checked for this blog. The cost of one swap has not been published, and the exact station location and opening hours have not been published either. Compatibility is also not published: it is not yet clear which battery types and bike models the station supports.",
            "That matters, because a swapping station is only useful if your bike's battery fits it. Before riding to Faisalabad's station, check with the station or your bike dealer whether your model is supported and what one swap costs."
          ]
        },
        {
          "heading": "What This Means for Pakistan",
          "body": [
            "Faisalabad's station is a first step, not a finished network. One station in one city will not change electric bike use across Pakistan on its own. But it proves the model works in the public sector, and if it succeeds, other cities will follow. Lahore, Karachi and Islamabad have far more electric bikes on the road, and they are the natural next stops.",
            "Swapping also changes the buying decision. If swapping stations spread, the size of your battery matters less, because you can swap instead of carrying a huge battery. That could make cheaper, smaller-battery bikes practical for many more riders.",
            "For now, the advice is simple. If you ride in Faisalabad, find out whether your bike is compatible and what a swap costs. If you ride elsewhere, keep charging at home overnight, and watch for swapping stations coming to your city."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 What is an e-bike battery swapping station? \u2014 It is a station that replaces your depleted battery with a fully charged one, instead of you waiting for your own battery to charge. The swap takes about one minute at the Faisalabad station.",
            "\u2022 How long does a battery swap take? \u2014 About one minute, according to the reports on the Faisalabad station. The station charges the empty battery itself, ready for the next rider.",
            "\u2022 How long does it take to charge an electric bike normally? \u2014 A typical electric scooty in Pakistan takes 3 to 5 hours to charge, and some batteries take longer. That is why a one-minute swap is such a big change for daily riders.",
            "\u2022 Will battery swapping work with my electric bike? \u2014 That depends on compatibility, which has not been published for the Faisalabad station yet. Check with the station or your bike dealer whether your model and battery type are supported, and what one swap costs, before you ride there."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: the station details in this blog are as reported by PakWheels in December 2026. The swap cost, exact location, opening hours and compatible models have not been published in the sources checked. Confirm them with the station or your dealer before travelling.",
            "Sources: pakwheels.com (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is an e-bike battery swapping station? A: It is a station that replaces your depleted battery with a fully charged one, instead of you waiting for your own battery to charge. The swap takes about one minute at the Faisalabad station.",
        "Q: How long does a battery swap take? A: About one minute, according to the reports on the Faisalabad station. The station charges the empty battery itself, ready for the next rider.",
        "Q: How long does it take to charge an electric bike normally? A: A typical electric scooty in Pakistan takes 3 to 5 hours to charge, and some batteries take longer. That is why a one-minute swap is such a big change for daily riders.",
        "Q: Will battery swapping work with my electric bike? A: That depends on compatibility, which has not been published for the Faisalabad station yet. Check with the station or your bike dealer whether your model and battery type are supported, and what one swap costs, before you ride there."
      ]
    }
  },
  {
    "id": "yadea-gt70-pakistan-launch",
    "title": "Yadea GT70 Arrives in Pakistan: Big-Bike Styling, 65 km/h Top Speed and LFP Battery",
    "excerpt": "Yadea GT70 arrives in Pakistan with big-bike styling, 65 km/h top speed, LFP battery, dual-disc brakes and TFT display. Specs, features and buying checklist.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore Yadea & EV Scooters",
    "featured": true,
    "seoTitle": "Yadea GT70 in Pakistan: 65 km/h Top Speed & LFP Battery",
    "seoDescription": "Yadea GT70 arrives in Pakistan with big-bike styling, 65 km/h top speed, LFP battery, dual-disc brakes and TFT display. Specs, features and buying checklist.",
    "seoKeywords": "Yadea GT70 Pakistan price specs, Yadea GT70 Pakistan, Yadea GT70 price Pakistan, Yadea GT70 specs, Yadea electric scooter Pakistan, Yadea GT70 top speed, Yadea GT70 LFP battery, Yadea GT70 TFT display, electric scooter Pakistan 2026, Yadea GT70 range, GoInfoEV",
    "coverImage": "/assets/aistudio/yadea-gt70-pakistan-launch.jpg",
    "content": {
      "introduction": "The Yadea GT70 has arrived in Pakistan, and it is not another small entry-level scooter. With big-bike styling, a 65 km/h top speed, an LFP battery, dual-disc brakes and a TFT display, it offers more than a typical entry-level electric scooter, and it comes with an extended-range option for riders who want to go further on one charge.",
      "sections": [
        {
          "heading": "Yadea GT70: Key Facts",
          "body": [
            "Yadea is one of the biggest electric two-wheeler makers in the world, and the GT70 is its attempt to win over Pakistani riders who want a scooter that looks and feels like a proper motorcycle."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is reported"
            ],
            "rows": [
              [
                "Model",
                "Yadea GT70"
              ],
              [
                "Market",
                "Pakistan, newly arrived"
              ],
              [
                "Top speed",
                "65 km/h"
              ],
              [
                "Battery",
                "LFP battery"
              ],
              [
                "Brakes",
                "Dual-disc brakes"
              ],
              [
                "Display",
                "TFT display"
              ],
              [
                "Range option",
                "Extended-range option available"
              ],
              [
                "Styling",
                "Muscular, ADV-inspired, big-bike styling"
              ]
            ]
          }
        },
        {
          "heading": "Big-Bike Styling That Stands Out",
          "body": [
            "The first thing riders notice about the GT70 is the look. It has muscular, ADV-inspired styling, which means it takes its design cues from adventure motorcycles: a tall, strong stance, sharp body lines and a presence on the road that a small scooty does not have.",
            "For many Pakistani buyers, that matters. A scooty is often bought as a practical tool, but riders also want to feel proud of what they ride. The GT70 is built for buyers who want electric running costs without giving up the look of a big bike."
          ]
        },
        {
          "heading": "65 km/h Top Speed and LFP Battery",
          "body": [
            "The GT70 offers a 65 km/h top speed, which is enough for city roads and short highway stretches. It is faster than the 35 to 50 km/h scooters at the budget end of the market, and it sits in the range most daily riders actually need.",
            "The battery is LFP, which stands for lithium iron phosphate. LFP batteries are known for a long life and better safety than other lithium batteries, and they are the same battery type used in many of the best electric scooters in Pakistan, including Crown's Performance Series models. An extended-range option is also available for riders who want more kilometres per charge."
          ]
        },
        {
          "heading": "Dual-Disc Brakes and TFT Display",
          "body": [
            "Braking is handled by dual-disc brakes, one on each wheel. Disc brakes stop a bike faster and more reliably than drum brakes, especially in the wet, and having them on both wheels is a real safety advantage at 65 km/h.",
            "The TFT display is the modern digital screen in front of the rider. It shows speed, battery level and range clearly, even in bright sunlight, and it gives the GT70 a premium feel that older scooters with small analogue dials cannot match."
          ]
        },
        {
          "heading": "What Is Not Yet Published",
          "body": [
            "The price of the Yadea GT70 in Pakistan has not been published in the sources checked for this blog. The exact battery capacity and the claimed range have also not been published yet. That is normal for a new arrival: dealers often confirm the price and full specs in the days after launch.",
            "Do not trust a price you see in a random social media post. Check with an authorised Yadea dealer, or check GoInfoEV, where the GT70 listing will carry the confirmed figures once they are published."
          ]
        },
        {
          "heading": "Buying Checklist for the GT70",
          "body": [
            "Before you buy, check five things. First, the confirmed price and what it includes. Second, the battery capacity in amp-hours and the claimed range, so you know how far it really goes. Third, the warranty on the battery and the motor, and how many years it covers. Fourth, whether there is a dealer and spare parts support near you, because a scooter without parts support becomes a problem in a year. Fifth, take a test ride and check the seat height, the brakes and the display in daylight.",
            "If the GT70's confirmed price lands close to other 65 km/h scooters with LFP batteries, it will be a strong option. If it costs much more, you are paying mainly for the styling and the TFT display, and you should decide whether that is worth it to you."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 What is the top speed of the Yadea GT70? \u2014 The Yadea GT70 offers a 65 km/h top speed, according to the launch reports in Pakistan.",
            "\u2022 What battery does the Yadea GT70 use? \u2014 It uses an LFP battery, which is lithium iron phosphate, known for long life and better safety. An extended-range option is also available.",
            "\u2022 What is the price of the Yadea GT70 in Pakistan? \u2014 The price has not been published in the sources checked for this blog. Check with an authorised Yadea dealer or on GoInfoEV for the confirmed price.",
            "\u2022 Does the Yadea GT70 have disc brakes? \u2014 Yes, it has dual-disc brakes, with a disc brake on each wheel, plus a TFT display for speed, battery level and range."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: specifications are as reported by PakWheels in December 2026. The price, battery capacity and claimed range have not been published in the sources checked. Confirm the latest figures with an authorised Yadea dealer before making any decision.",
            "Sources: pakwheels.com (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is the top speed of the Yadea GT70? A: The Yadea GT70 offers a 65 km/h top speed, according to the launch reports in Pakistan.",
        "Q: What battery does the Yadea GT70 use? A: It uses an LFP battery, which is lithium iron phosphate, known for long life and better safety. An extended-range option is also available.",
        "Q: What is the price of the Yadea GT70 in Pakistan? A: The price has not been published in the sources checked for this blog. Check with an authorised Yadea dealer or on GoInfoEV for the confirmed price.",
        "Q: Does the Yadea GT70 have disc brakes? A: Yes, it has dual-disc brakes, with a disc brake on each wheel, plus a TFT display for speed, battery level and range."
      ]
    }
  },
  {
    "id": "sodium-ion-battery-electric-scooter-trials-december-2026",
    "title": "Sodium-Ion Batteries: Trials Start in December 2026, Could Cheaper Electric Scooters Follow",
    "excerpt": "Sodium-ion battery trials start in December 2026. Cheaper raw material than lithium could mean cheaper electric scooters, but mass market is still years away.",
    "category": "\u{1F50B} Battery & Chemistry",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "battery",
    "relatedToolLabel": "Compare EV Battery Chemistries",
    "featured": true,
    "seoTitle": "Sodium-Ion EV Battery Trials Dec 2026: Cheaper Scooters?",
    "seoDescription": "Sodium-ion battery trials start in December 2026. Cheaper raw material than lithium could mean cheaper electric scooters, but mass market is still years away.",
    "seoKeywords": "sodium-ion battery electric scooter 2026, sodium-ion battery, sodium-ion electric scooter, sodium-ion battery trials December 2026, E-Went sodium-ion, sodium-ion vs lithium battery, cheaper electric scooter battery, sodium-ion battery India, EV battery technology 2026, GoInfoEV",
    "coverImage": "/assets/aistudio/sodium-ion-battery-electric-scooter-trials-december-2026.jpg",
    "content": {
      "introduction": "A new kind of battery could make electric scooters cheaper in the years ahead. Sodium-ion batteries, which use common salt instead of lithium, are moving from the laboratory to real road trials. Kolkata-based EV brand E-Went plans to begin trials of sodium-ion battery-powered scooters in December 2026, deploying some vehicles for testing. If the trials work, the cheapest electric scooters could get cheaper still.",
      "sections": [
        {
          "heading": "Sodium-Ion Batteries: Key Facts",
          "body": [
            "Confirmed details and key highlights reported in December 2026:"
          ],
          "table": {
            "headers": [
              "Detail",
              "What is reported"
            ],
            "rows": [
              [
                "Technology",
                "Sodium-ion battery, an alternative to lithium-ion"
              ],
              [
                "Trials start",
                "December 2026"
              ],
              [
                "Company testing",
                "E-Went, by Saraogi E-Ventures, Kolkata"
              ],
              [
                "Segment in focus",
                "Sub-Rs 1 lakh electric scooters"
              ],
              [
                "Status",
                "Trials and test deployment, not showroom sales"
              ],
              [
                "Founder",
                "Umang Kumar Saraogi, founder and CEO"
              ]
            ]
          }
        },
        {
          "heading": "What Is a Sodium-Ion Battery",
          "body": [
            "A sodium-ion battery works in the same basic way as a lithium-ion battery: ions move between two sides of the battery as it charges and discharges. The difference is the material. Lithium-ion batteries use lithium, which is relatively scarce and expensive to mine. Sodium-ion batteries use sodium, which comes from common salt and is abundant and cheap almost everywhere in the world.",
            "That is the whole promise of the technology. If the most expensive raw material in the battery becomes cheap, the whole battery becomes cheaper, and the scooter built around it becomes cheaper too."
          ]
        },
        {
          "heading": "Why E-Went Is Testing Sodium-Ion Now",
          "body": [
            "E-Went, the electric two-wheeler brand of Kolkata-based Saraogi E-Ventures, sees its biggest growth opportunity in India's price-sensitive markets, particularly in the sub-Rs 1 lakh segment. That is the segment where every rupee of cost matters, and where a cheaper battery can decide whether a buyer chooses electric or stays with petrol.",
            "The company plans to begin trials of sodium-ion battery-powered scooters around December 2026, deploying some vehicles for testing. The founder and CEO, Umang Kumar Saraogi, said the company expects to conduct trials starting in December and deploy some vehicles with these batteries."
          ]
        },
        {
          "heading": "The Trade-Off: Cheaper, But Less Range",
          "body": [
            "Sodium-ion batteries are not better than lithium-ion in every way. The known trade-off, reported across industry coverage of the technology, is energy density: a sodium-ion battery of the same size and weight stores less energy than a lithium-ion battery, which usually means a shorter range for the same battery size.",
            "That is why the first sodium-ion scooters are aimed at the cheapest segment, where riders travel short distances in the city and price matters more than maximum range. A low-cost city scooty that goes 50 to 70 km per charge does not need the longest range, and a cheaper battery makes it affordable for more buyers."
          ]
        },
        {
          "heading": "What This Means for Pakistani Buyers",
          "body": [
            "Sodium-ion batteries are not in showrooms yet, and they will not be in Pakistan soon. The December trials are a test, not a launch. Even if the trials succeed, mass production, dealer networks and exports take time, and Pakistani buyers will not see sodium-ion scooters on local roads for a while.",
            "The right question for a Pakistani buyer today is not whether to wait for sodium-ion, but whether the bike you need today is worth buying with a lithium battery. The answer is yes if you ride daily and want to save on petrol now. Lithium LFP batteries, the type used in most good electric scooters in Pakistan, already offer thousands of charge cycles and years of use, and the money you save on petrol starts from the first month.",
            "Watch sodium-ion as a sign of where prices are heading. When a technology that makes batteries cheaper reaches the mass market, the entry-level electric scooty gets cheaper for everyone, including buyers in Pakistan. For now, it is a trend to follow, not a reason to delay a purchase you need today."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 What is a sodium-ion battery? \u2014 It is a rechargeable battery that uses sodium, from common salt, instead of lithium. It works the same basic way as a lithium-ion battery, but its raw material is abundant and cheap.",
            "\u2022 When do sodium-ion scooter trials start? \u2014 E-Went plans to begin trials of sodium-ion battery-powered scooters around December 2026, deploying some vehicles for testing, according to the company's founder and CEO.",
            "\u2022 Will sodium-ion batteries make electric scooters cheaper? \u2014 That is the aim. Sodium is far cheaper than lithium, so a sodium-ion battery should cost less, which matters most in the sub-Rs 1 lakh segment where E-Went sees its biggest opportunity.",
            "\u2022 Should I wait for a sodium-ion scooter before buying? \u2014 No, not if you need a bike now. Trials are only starting in December 2026, and mass-market scooters are still years away. A lithium battery scooty bought today starts saving you petrol money from the first month."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: trial plans and company statements are as reported by Business Standard in December 2026. Sodium-ion scooters are in testing only and are not on sale. Battery performance figures vary by maker and model. Confirm the latest information through official company channels before making any decision.",
            "Sources: business-standard.com (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is a sodium-ion battery? A: It is a rechargeable battery that uses sodium, from common salt, instead of lithium. It works the same basic way as a lithium-ion battery, but its raw material is abundant and cheap.",
        "Q: When do sodium-ion scooter trials start? A: E-Went plans to begin trials of sodium-ion battery-powered scooters around December 2026, deploying some vehicles for testing, according to the company's founder and CEO.",
        "Q: Will sodium-ion batteries make electric scooters cheaper? A: That is the aim. Sodium is far cheaper than lithium, so a sodium-ion battery should cost less, which matters most in the sub-Rs 1 lakh segment where E-Went sees its biggest opportunity.",
        "Q: Should I wait for a sodium-ion scooter before buying? A: No, not if you need a bike now. Trials are only starting in December 2026, and mass-market scooters are still years away. A lithium battery scooty bought today starts saving you petrol money from the first month."
      ]
    }
  },
  {
    "id": "honda-alpha-electric-suv-confirmed-price-502-km-range",
    "title": "Honda ALPHA Confirmed at Rs 18.99 Lakh: 51.3 kWh Battery, 502 km Range and Battery Rental Option",
    "excerpt": "Honda ALPHA price confirmed at Rs 18.99 lakh, with a 51.3 kWh LFP battery, 502 km range, 32-minute fast charging and battery rental from Rs 10.89 lakh.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "savings",
    "relatedToolLabel": "Calculate EV Savings",
    "featured": true,
    "seoTitle": "Honda ALPHA Confirmed Rs 18.99 Lakh, 502 km Range",
    "seoDescription": "Honda ALPHA price confirmed at Rs 18.99 lakh, with a 51.3 kWh LFP battery, 502 km range, 32-minute fast charging and battery rental from Rs 10.89 lakh.",
    "seoKeywords": "Honda ALPHA confirmed price 18.99 lakh 502 km range, Honda ALPHA price, Honda ALPHA confirmed price, Honda ALPHA 502 km range, Honda ALPHA battery, Honda ALPHA BaaS, Honda electric SUV India, Honda ALPHA specs, Honda ALPHA booking, Honda ALPHA delivery January 2027, GoInfoEV",
    "coverImage": "/assets/aistudio/honda-alpha-electric-suv-confirmed-price-502-km-range.jpg",
    "content": {
      "introduction": "Honda has now confirmed the price and the full specifications of the ALPHA, its first electric SUV, and the confirmed figures are different from the expected figures reported before the launch. The SUV starts at Rs 18.99 lakh ex-showroom in India, it uses a 51.3 kWh LFP battery, and it offers a certified range of 502 km on a full charge. Bookings have opened and customer deliveries are scheduled to start in January 2027.",
      "sections": [
        {
          "heading": "Honda ALPHA: Key Facts",
          "body": [
            "This matters for readers in Pakistan too, even though no Pakistan launch has been announced. The ALPHA shows what a mainstream Japanese carmaker now offers at this price, and it sets a benchmark that every electric SUV coming to Pakistan will be compared against."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Model",
                "Honda ALPHA, first Honda electric SUV"
              ],
              [
                "Launch price",
                "Rs 18.99 lakh ex-showroom, India"
              ],
              [
                "Variants",
                "Core, Pro and Ultra"
              ],
              [
                "Variant prices",
                "Core Rs 18.99 lakh, Pro Rs 19.99 lakh, Ultra Rs 20.99 lakh"
              ],
              [
                "Battery",
                "51.3 kWh LFP battery"
              ],
              [
                "Certified range",
                "502 km on a full charge"
              ],
              [
                "Fast charging",
                "15 to 80 percent in 32 minutes on 90 kW DC charging"
              ],
              [
                "Battery rental price",
                "From Rs 10.89 lakh with Battery as a Service"
              ],
              [
                "Bookings",
                "Open now"
              ],
              [
                "Deliveries",
                "From January 2027"
              ],
              [
                "Made in",
                "Tapukara plant, Rajasthan, India"
              ],
              [
                "Exports",
                "To Asia including Japan, and Europe, by March 2027"
              ]
            ]
          }
        },
        {
          "heading": "What Changed From the Expected Figures",
          "body": [
            "Before the launch, reports expected a 65 to 75 kWh battery, a 400 to 500 km range and a price of 15 to 25 lakh rupees. The confirmed battery is smaller at 51.3 kWh, but the confirmed range is 502 km, which is at the top end of what was expected. The confirmed starting price of Rs 18.99 lakh sits inside the expected price range.",
            "The lesson for buyers is simple. Expected figures before a launch are only reports, and the confirmed figures at launch are what matter. Anyone comparing electric SUVs should use the confirmed 51.3 kWh battery and the 502 km certified range, not the earlier expected numbers."
          ]
        },
        {
          "heading": "Battery Rental Option Explained",
          "body": [
            "The ALPHA also offers a Battery as a Service option, which is the most interesting part of the launch for buyers worried about battery cost. With this option, the Core variant starts at Rs 10.89 lakh, the Pro at Rs 11.89 lakh and the Ultra at Rs 12.89 lakh. The battery is then paid for through usage at an effective cost of Rs 3.89 per km.",
            "This lowers the price you pay on day one by about Rs 8 lakh on the Core variant. The trade-off is that you keep paying for the battery as you drive. For a buyer who drives a lot, the usage cost adds up, and the total cost over several years can be higher than buying the battery outright. For a buyer who drives less, or who wants a lower starting price, the rental option can make sense.",
            "Before choosing, work out your own monthly driving distance and multiply it by Rs 3.89 per km. Then compare that monthly figure with the saving on the starting price. Do not choose the rental option only because the starting price looks lower."
          ]
        },
        {
          "heading": "Range, Charging and Performance",
          "body": [
            "The 502 km range is a certified figure, which means it was measured under test conditions. Real driving range will be lower in city traffic with air conditioning, and lower again on highways at high speed. Even so, a certified 502 km range puts the ALPHA in the same group as the Hyundai Creta Electric, the Maruti Suzuki e Vitara, the Mahindra BE 6 and the Tata Curvv EV, which are its main rivals in India.",
            "Fast charging takes the battery from 15 to 80 percent in 32 minutes on a 90 kW DC fast charger. That is the figure to remember for highway trips. Home charging will take much longer, and the exact home charging time depends on the charger installed at home, which Honda has not detailed in the launch reports checked for this blog."
          ]
        },
        {
          "heading": "Exports and What It Means for the Region",
          "body": [
            "Honda will build the ALPHA only in India, at its Tapukara plant in Rajasthan, and export it to markets across Asia including Japan, and to Europe, by March 2027. This is a change of direction for Honda, which scrapped its electric vehicle plans in the United States earlier and took a large financial hit.",
            "For Pakistan, there is no confirmed import or launch date. The ALPHA is a right-hand drive car built in the region, which makes it a natural candidate for this market in the future, but that is not the same as a confirmed launch. Do not trust a Pakistan price or booking date from a social media post until Honda or an authorised dealer confirms it."
          ]
        },
        {
          "heading": "Should You Wait for the ALPHA",
          "body": [
            "If you are buying an electric SUV in Pakistan today, the ALPHA is not an option you can buy now. Its value is as a benchmark. Any electric SUV sold in Pakistan at a similar price should be judged against the ALPHA figures: a 51.3 kWh LFP battery, 502 km certified range, 32-minute fast charging and a battery rental option.",
            "If a car at the same price offers a much smaller battery or a much shorter range, you are paying more for less. If it offers more, it is worth a closer look. That comparison is the practical use of this launch for Pakistani buyers today."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 What is the confirmed price of the Honda ALPHA? \u2014 The Honda ALPHA starts at Rs 18.99 lakh ex-showroom in India. The Pro variant costs Rs 19.99 lakh and the Ultra costs Rs 20.99 lakh.",
            "\u2022 What is the range of the Honda ALPHA? \u2014 The Honda ALPHA offers a certified range of 502 km on a full charge from its 51.3 kWh LFP battery.",
            "\u2022 What is the battery rental price of the Honda ALPHA? \u2014 With the Battery as a Service option, the ALPHA starts at Rs 10.89 lakh, with battery usage charged at an effective Rs 3.89 per km.",
            "\u2022 When will Honda ALPHA deliveries start? \u2014 Bookings have opened, and customer deliveries are scheduled to start in January 2027 in India.",
            "\u2022 Is the Honda ALPHA coming to Pakistan? \u2014 No Pakistan launch has been announced. Honda plans exports from India to Asia including Japan, and to Europe, by March 2027, but Pakistan is not confirmed."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: prices and specifications are as reported by Indian media on 2 and 3 December 2026 for the Indian market, in Indian rupees. The earlier expected figures of 65 to 75 kWh and 15 to 25 lakh rupees were pre-launch reports and are superseded by the confirmed figures in this blog. No Pakistan price or launch date has been announced. Confirm the latest figures with Honda or an authorised dealer before making any decision.",
            "Sources: newindianexpress.com (3 December 2026), udaipurkiran.com (3 December 2026), allindiaev.com (3 December 2026), emirates247.com (3 December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is the confirmed price of the Honda ALPHA? A: The Honda ALPHA starts at Rs 18.99 lakh ex-showroom in India. The Pro variant costs Rs 19.99 lakh and the Ultra costs Rs 20.99 lakh.",
        "Q: What is the range of the Honda ALPHA? A: The Honda ALPHA offers a certified range of 502 km on a full charge from its 51.3 kWh LFP battery.",
        "Q: What is the battery rental price of the Honda ALPHA? A: With the Battery as a Service option, the ALPHA starts at Rs 10.89 lakh, with battery usage charged at an effective Rs 3.89 per km.",
        "Q: When will Honda ALPHA deliveries start? A: Bookings have opened, and customer deliveries are scheduled to start in January 2027 in India.",
        "Q: Is the Honda ALPHA coming to Pakistan? A: No Pakistan launch has been announced. Honda plans exports from India to Asia including Japan, and to Europe, by March 2027, but Pakistan is not confirmed."
      ]
    }
  },
  {
    "id": "lahore-eswap-electric-scooter-rental-park-and-ride",
    "title": "Lahore ESwap Electric Scooter Rentals Start at Eight Park-and-Ride Sites: Rs 39.9 Fare, App and How to Ride",
    "excerpt": "Lahore ESwap scooter rentals start at eight park-and-ride sites, with 25 stations, Rs 39.9 for the first 2 km and QR unlock in the ESwap Share app.",
    "category": "\u{1F4E6} Gig Economy",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "rider",
    "relatedToolLabel": "Calculate Rider & Commute Cost",
    "featured": true,
    "seoTitle": "Lahore ESwap Electric Scooter Rentals: Rs 39.9 & Stations",
    "seoDescription": "Lahore ESwap scooter rentals start at eight park-and-ride sites, with 25 stations, Rs 39.9 for the first 2 km and QR unlock in the ESwap Share app.",
    "seoKeywords": "Lahore ESwap electric scooter rental Rs 39.9, Lahore ESwap, ESwap Lahore, Lahore electric scooter rental, ESwap Share app, ESwap fare Rs 39.9, Lahore park and ride, electric scooter Lahore, ESwap stations Lahore, Lahore green mobility, GoInfoEV",
    "coverImage": "/assets/aistudio/lahore-eswap-electric-scooter-rental-park-and-ride.jpg",
    "content": {
      "introduction": "Lahore has launched an electric scooter rental service called ESwap, with park-and-ride facilities now active at eight locations. Commuters can leave their own vehicle at a parking station, hire an electric scooter through a mobile app, and ride to the busy parts of the city. The starting fare is Rs 39.9 for the first 2 km or five minutes.",
      "sections": [
        {
          "heading": "Lahore ESwap: Key Facts",
          "body": [
            "This is the most practical electric mobility news for Lahore this year. It does not ask people to buy a scooter. It lets them rent one for a short trip, which is exactly the kind of trip that clogs Lahore roads every day."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is reported"
            ],
            "rows": [
              [
                "Service",
                "ESwap, also called ESwap Sharing"
              ],
              [
                "Run by",
                "Parks and Horticulture Authority with a private company"
              ],
              [
                "Park-and-ride sites",
                "Eight locations active"
              ],
              [
                "Rental stations",
                "25 stations across the city"
              ],
              [
                "Bikes per station",
                "20 electric bikes"
              ],
              [
                "First fare",
                "Rs 39.9 for first 2 km or five minutes"
              ],
              [
                "Extra fare",
                "Rs 29.9 for each additional 2 km or five minutes"
              ],
              [
                "Helmet",
                "Provided to riders"
              ],
              [
                "App",
                "ESwap Share"
              ],
              [
                "Registration needs",
                "Valid CNIC and driving licence"
              ]
            ]
          }
        },
        {
          "heading": "Where the Stations Are",
          "body": [
            "The 25 rental stations cover Garden Town, Model Town, Sher Shah Park, Tariq Block, Barkat Market, Liberty Roundabout, MM Alam Road, Jillani Park, Gaddafi Stadium, Gulberg and Qutub Chowk. The first phase also covers Main Boulevard, Ferozepur Road and Jail Road.",
            "The eight park-and-ride sites are the heart of the idea. A commuter drives to a parking station on the edge of a busy area, parks the car, and takes an electric scooter for the last part of the trip. That last part is often the slowest and most congested part, and it is where a scooter saves the most time."
          ]
        },
        {
          "heading": "How to Rent an ESwap Scooter",
          "body": [
            "Using the service takes five steps. First, download the ESwap Share app and create an account. Second, submit a valid CNIC and a driving licence for verification and wait for approval. Third, visit a rental station and scan the QR code on an available scooter to unlock it. Fourth, wear the provided helmet and ride. Fifth, park and lock the scooter at a designated rental station when the trip ends.",
            "Two points need attention. The scooter must be returned to a designated station, not left anywhere on the road. And registration needs a driving licence, so riders without a licence cannot use the service, even if they have a CNIC."
          ]
        },
        {
          "heading": "What a Trip Costs",
          "body": [
            "The fare is Rs 39.9 for the first 2 km or five minutes, and Rs 29.9 for each additional 2 km or five minutes. A short 2 km trip costs Rs 39.9. A 6 km trip costs about Rs 99.7, which is Rs 39.9 for the first part plus two extra parts at Rs 29.9 each.",
            "That makes ESwap cheaper than a car ride-hailing trip for the same short distance, and it avoids the parking problem at the destination. For a daily commuter, the saving adds up, but the fare is charged on time and distance together, so a slow trip in heavy traffic can cost more than a fast trip over the same distance. Riders should check the exact billing in the live app, because reports differ on whether time or distance decides the charge when the two do not match."
          ]
        },
        {
          "heading": "The Bigger Plan Behind ESwap",
          "body": [
            "ESwap is linked to Punjab Green Mobility Programme, which promotes electric transport and aims to reduce dependence on petrol vehicles in congested cities. Earlier government announcements in June 2026 outlined a first phase of about 10,000 rental electric bikes and scooters and 300 docking and charging stations, with expansion proposals of up to 50,000 vehicles and 1,500 stations.",
            "The current launch is much smaller than that plan: 25 stations with 20 bikes each. That is normal for a first phase. The docking stations also provide charging, so scooters are ready for the next rider. The service is reported to involve private investment of about Rs 8.1 billion, with the Parks and Horticulture Authority as a partner, and the platform is associated with Beijing Wandian New Energy, adapted for the local market."
          ]
        },
        {
          "heading": "What Is Still Unclear",
          "body": [
            "Some reports say the service has launched at the eight park-and-ride sites, while others say docking stations are still being installed and public rentals have not officially started. Readers should treat the service as newly launched and check the ESwap Share app for live availability in their area before travelling to a station expecting a scooter.",
            "An official launch date for the full network and the exact locations of all docking stations have not been confirmed in the reports checked for this blog. Availability can also vary by station, so a station listed here may have no scooter free at a busy hour."
          ]
        },
        {
          "heading": "Who Should Use ESwap",
          "body": [
            "ESwap suits three groups. Office workers who drive to the edge of a busy area and need the last few kilometres. Students travelling between a parking point and a campus. And anyone making a short trip in Gulberg, Liberty, Jail Road or Main Boulevard who wants to avoid parking and petrol costs.",
            "It does not suit long trips across the city, riders without a driving licence, or anyone who needs to stop at several places, because the scooter must be returned to a station. For those trips, owning a scooter or using another mode of transport still makes more sense."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How much does an ESwap scooter ride cost in Lahore? \u2014 The fare is Rs 39.9 for the first 2 km or five minutes, then Rs 29.9 for each additional 2 km or five minutes.",
            "\u2022 Where are the ESwap stations in Lahore? \u2014 There are 25 stations, including Garden Town, Model Town, Liberty Roundabout, MM Alam Road, Jillani Park, Gaddafi Stadium, Gulberg and Qutub Chowk, covering Main Boulevard, Ferozepur Road and Jail Road.",
            "\u2022 What do I need to rent an ESwap scooter? \u2014 You need the ESwap Share app, a valid CNIC and a driving licence, with verification and approval completed before your first ride.",
            "\u2022 Do I have to return the scooter to a station? \u2014 Yes, after the trip the scooter must be parked and locked at a designated rental station."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: fares, station counts and locations are as reported by TechJuice, PakWheels, Daily Pakistan, Bloom Pakistan, News Guru and The Nation on 2 and 3 December 2026. Reports differ on whether public rentals have fully started, and the exact billing method when time and distance differ is not confirmed. Check live availability and fares in the ESwap Share app before travelling.",
            "Sources: techjuice.pk (3 December 2026), pakwheels.com (December 2026), en.dailypakistan.com.pk (2 December 2026), bloompakistan.com (December 2026), nation.com.pk (2 December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How much does an ESwap scooter ride cost in Lahore? A: The fare is Rs 39.9 for the first 2 km or five minutes, then Rs 29.9 for each additional 2 km or five minutes.",
        "Q: Where are the ESwap stations in Lahore? A: There are 25 stations, including Garden Town, Model Town, Liberty Roundabout, MM Alam Road, Jillani Park, Gaddafi Stadium, Gulberg and Qutub Chowk, covering Main Boulevard, Ferozepur Road and Jail Road.",
        "Q: What do I need to rent an ESwap scooter? A: You need the ESwap Share app, a valid CNIC and a driving licence, with verification and approval completed before your first ride.",
        "Q: Do I have to return the scooter to a station? A: Yes, after the trip the scooter must be parked and locked at a designated rental station."
      ]
    }
  },
  {
    "id": "tesla-cybercab-december-deliveries-29990-subscription",
    "title": "Tesla Cybercab Deliveries Start in December 2026 at 29,990 Dollars, With a 299 Dollar Monthly Subscription",
    "excerpt": "Tesla Cybercab deliveries are estimated for December 2026 at 29,990 dollars, with a 1,000 dollar deposit and a mandatory 299 dollar monthly subscription.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "savings",
    "relatedToolLabel": "Calculate EV Ownership Cost",
    "featured": true,
    "seoTitle": "Tesla Cybercab $29,990 Price + $299 Monthly Subscription",
    "seoDescription": "Tesla Cybercab deliveries are estimated for December 2026 at 29,990 dollars, with a 1,000 dollar deposit and a mandatory 299 dollar monthly subscription.",
    "seoKeywords": "Tesla Cybercab price December 2026 deliveries subscription, Tesla Cybercab price, Tesla Cybercab December 2026, Tesla Cybercab subscription, Tesla Cybercab delivery, Tesla robotaxi, Tesla Cybercab 29990, Cybercab Autonomy Subscription, Tesla Cybercab Austin, driverless car Tesla, GoInfoEV",
    "coverImage": "/assets/aistudio/tesla-cybercab-december-deliveries-29990-subscription.jpg",
    "content": {
      "introduction": "Tesla has started inviting select customers to buy the Cybercab for personal use, and the first deliveries are estimated for December 2026 in Austin, Texas. The price is 29,990 dollars before taxes, but that is only the first line of the bill. Buyers must also pay a 1,000 dollar non-refundable deposit and a mandatory 299 dollar monthly Autonomy Subscription, and the car will not move without it.",
      "sections": [
        {
          "heading": "Tesla Cybercab: Key Facts",
          "body": [
            "The Cybercab has no steering wheel and no pedals. It is built to drive itself, which is why the subscription is not optional. This blog explains what is confirmed, what the fine print says, and what the real cost looks like over a year."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Model",
                "Tesla Cybercab, two-seat robotaxi"
              ],
              [
                "Price",
                "29,990 dollars before taxes"
              ],
              [
                "Deposit",
                "1,000 dollars, non-refundable"
              ],
              [
                "Monthly fee",
                "299 dollars Autonomy Subscription, first month included"
              ],
              [
                "Orders",
                "Invite-only, select customers"
              ],
              [
                "Estimated delivery",
                "December 2026, Austin, Texas first"
              ],
              [
                "Steering wheel",
                "None, fully autonomous design"
              ],
              [
                "Where it works",
                "Tesla Robotaxi service areas only"
              ],
              [
                "Cities",
                "Austin, Dallas, Houston, Fort Worth, San Antonio, Miami, Orlando, Tampa"
              ],
              [
                "Personal use only",
                "Yes, no fleet sales yet, no ride-hailing by owners"
              ]
            ]
          }
        },
        {
          "heading": "The Real Cost in the First Year",
          "body": [
            "The headline price is 29,990 dollars, but a buyer pays more in the first year. The deposit is 1,000 dollars. The subscription costs 299 dollars a month, with the first month included in the purchase, so 11 paid months in the first year cost 3,289 dollars. That takes the first-year cash cost to about 34,279 dollars before taxes, registration and insurance.",
            "Over three years, the subscription alone costs about 10,764 dollars. That changes the value of the car completely. A 29,990 dollar car with a 299 dollar monthly fee is not a 29,990 dollar car. Anyone comparing it with a normal car must add the subscription to the price.",
            "Elon Musk has himself said the 299 dollar monthly fee is too high. He suggested it should match the cost of Tesla Full Self-Driving and connectivity for other models, which is about 115 dollars a month. No timeline has been given for a reduction, so buyers should plan on 299 dollars a month, not on a future lower price."
          ]
        },
        {
          "heading": "Where the Cybercab Can and Cannot Go",
          "body": [
            "The Cybercab only operates inside Tesla Robotaxi service areas. Those areas cover eight cities: Austin, Dallas, Houston, Fort Worth and San Antonio in Texas, and Miami, Orlando and Tampa in Florida. Outside those geofenced areas, the car will not operate.",
            "The fine print is clear. The subscription agreement says the car will not operate without the Autonomy Subscription, and owners cannot put the car on the Robotaxi network or use it for ride-hailing. Tesla can also shrink the operating area at any time. The car is for personal use only, and Tesla has not started selling it to fleet operators, though it has an interest form for them.",
            "That means the Cybercab is not a car you can drive anywhere. It is a car for people who live and travel inside those eight city areas, and who accept that the area can change."
          ]
        },
        {
          "heading": "Why Tesla Is Selling It Now",
          "body": [
            "Tesla announced the invite-only orders on 13 November 2026 through its Robotaxi account. The timing lines up with a public bet about getting a Cybercab to a customer for under 30,000 dollars before the end of 2026. Deliveries have not started yet, and the December date is an estimate that could move.",
            "The launch is smaller than the headline suggests. Orders are invite-only, one vehicle per customer, delivery only in Texas cities to start, and the car cannot be used as a cab. It is an early-access programme, not a full public launch."
          ]
        },
        {
          "heading": "What It Means for Electric Cars in Pakistan",
          "body": [
            "The Cybercab is not coming to Pakistan. There is no launch, price or delivery date for this market, and the car only works in its approved areas in the United States. Its value for Pakistani readers is different.",
            "First, it shows where the industry is heading: cars without a steering wheel, sold with a monthly software subscription. Second, it is a warning about subscription pricing. A low sticker price can hide a high monthly cost, and buyers should always add the subscription to the price before deciding. That lesson applies to any electric vehicle sold with a paid software feature, in any market.",
            "If a similar subscription model ever reaches Pakistan, the same check applies. Ask what the car costs without the subscription, what it costs with it over three years, and what stops working if you cancel."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How much does the Tesla Cybercab cost? \u2014 The Tesla Cybercab costs 29,990 dollars before taxes, plus a 1,000 dollar non-refundable deposit and a mandatory 299 dollar monthly Autonomy Subscription.",
            "\u2022 When will Tesla Cybercab deliveries start? \u2014 Tesla estimates the first customer deliveries for December 2026, starting in Austin, Texas. No deliveries have started yet and the date is an estimate.",
            "\u2022 Can the Cybercab drive anywhere? \u2014 No, it only operates inside Tesla Robotaxi service areas in eight cities in Texas and Florida, and it will not operate without the Autonomy Subscription.",
            "\u2022 Is the 299 dollar monthly fee final? \u2014 Elon Musk has said the fee is too high and should be about 115 dollars a month, but no timeline for a reduction has been given."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: prices and delivery estimates are as reported by Electrek, Engadget, TradingView and Hypebeast in November 2026, based on Tesla order page screenshots and Tesla statements. Deliveries have not started, the December 2026 date is an estimate, and the car is invite-only. No Pakistan launch, price or delivery date exists. Confirm the latest terms with Tesla before making any decision.",
            "Sources: electrek.co (13 November 2026), engadget.com (November 2026), tradingview.com (14 November 2026), hypebeast.com (November 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How much does the Tesla Cybercab cost? A: The Tesla Cybercab costs 29,990 dollars before taxes, plus a 1,000 dollar non-refundable deposit and a mandatory 299 dollar monthly Autonomy Subscription.",
        "Q: When will Tesla Cybercab deliveries start? A: Tesla estimates the first customer deliveries for December 2026, starting in Austin, Texas. No deliveries have started yet and the date is an estimate.",
        "Q: Can the Cybercab drive anywhere? A: No, it only operates inside Tesla Robotaxi service areas in eight cities in Texas and Florida, and it will not operate without the Autonomy Subscription.",
        "Q: Is the 299 dollar monthly fee final? A: Elon Musk has said the fee is too high and should be about 115 dollars a month, but no timeline for a reduction has been given."
      ]
    }
  },
  {
    "id": "catl-wuling-battery-swap-99-seconds-million-vehicles",
    "title": "CATL and Wuling Plan a Million-Vehicle Battery Swap Network: 99-Second Swaps and 6,000 Stations by 2027",
    "excerpt": "CATL and SAIC-GM-Wuling signed a battery swap deal on 1 December 2026, targeting 1 million vehicles, 99-second swaps and 6,000 stations by 2027.",
    "category": "\u{1F50B} Battery & Chemistry",
    "readTime": "6 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "charging",
    "relatedToolLabel": "Estimate Charging Time & Cost",
    "featured": true,
    "seoTitle": "CATL & Wuling 99-Second Battery Swap Network by 2027",
    "seoDescription": "CATL and SAIC-GM-Wuling signed a battery swap deal on 1 December 2026, targeting 1 million vehicles, 99-second swaps and 6,000 stations by 2027.",
    "seoKeywords": "CATL Wuling battery swap 99 seconds 2027, CATL battery swap, Wuling battery swap, CATL Choco Swap, battery swap 99 seconds, SAIC GM Wuling CATL, battery swapping EV, Wuling Yangguang L, Huajing battery swap, EV charging swap, GoInfoEV",
    "coverImage": "/assets/aistudio/catl-wuling-battery-swap-99-seconds-million-vehicles.jpg",
    "content": {
      "introduction": "CATL and SAIC-GM-Wuling have signed a battery swapping agreement that aims to build an ecosystem for 1 million electric vehicles in China. The deal was signed on 1 December 2026 in Liuzhou, Guangxi. It connects more than 2,800 Wuling dealership and service outlets to CATL Choco Swap network, and the first swap-ready van, the Wuling Yangguang L, launches in early 2027 with a claimed 99-second battery swap.",
      "sections": [
        {
          "heading": "CATL and Wuling Battery Swap: Key Facts",
          "body": [
            "Battery swapping is the fastest answer to the oldest electric vehicle problem: charging takes too long. A 99-second swap is faster than filling a petrol tank. This blog explains what the deal covers, what is still only a plan, and what it could mean for electric bikes in Pakistan."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Partners",
                "CATL, SAIC-GM-Wuling, CAES"
              ],
              [
                "Agreement signed",
                "1 December 2026, Liuzhou, Guangxi"
              ],
              [
                "Target",
                "Battery swap ecosystem for 1 million vehicles"
              ],
              [
                "Deadline for 1 million",
                "Not given"
              ],
              [
                "First vehicle",
                "Wuling Yangguang L swap version, early 2027"
              ],
              [
                "Swap time",
                "99 seconds, claimed"
              ],
              [
                "First passenger model",
                "Huajing brand, debut in second quarter of 2027"
              ],
              [
                "Swap stations",
                "6,000 Choco Swap stations across 297 cities by 2027"
              ],
              [
                "Stations by end of 2026",
                "More than 3,000 targeted"
              ],
              [
                "Retail outlets",
                "More than 2,800 Wuling outlets"
              ]
            ]
          }
        },
        {
          "heading": "How Battery Swapping Works",
          "body": [
            "In a battery swap, a depleted battery is removed from the vehicle and a charged battery is fitted in its place, by machine, in about 99 seconds. The driver does not wait for charging. The empty battery is then charged at the station and used by the next vehicle.",
            "That is very different from fast charging, where the driver waits with the vehicle. Even a fast charger takes about 30 minutes to add a useful charge. A 99-second swap removes waiting from the trip completely, which matters most for delivery vans and taxis that earn money only while they are moving.",
            "The 99-second figure is the claimed time for the machine exchange itself. It does not include queuing, driving into position and driving out. A real stop will take longer than 99 seconds, and the exact time will depend on how busy the station is."
          ]
        },
        {
          "heading": "What the Deal Actually Builds",
          "body": [
            "The three partners will work together on swap-ready vehicle development, battery swap network construction and user services. CATL will use Wuling more than 2,800 offline outlets to push the Choco Swap network into smaller cities and towns, not just the big cities.",
            "CATL plans to operate more than 3,000 swap stations by late December 2026, and 6,000 stations across 297 cities in 2027. The plan is to form a 10-minute energy replenishment circle in core urban areas, which means a driver is never more than about 10 minutes from a swap or charging point.",
            "On the vehicle side, the Wuling Yangguang L swap version comes first, in early 2027. It is a light commercial van. The standard Yangguang L went on sale on 29 September 2026 at 94,800 to 108,800 yuan, with a range of 410 to 500 km. Several Wuling passenger models are being adapted for swapping, and the first swap-ready model from the Huajing brand, created with Huawei, is set to debut in the second quarter of 2027. That model pairs Huawei Qiankun autonomous driving hardware with a CATL swappable battery chassis."
          ]
        },
        {
          "heading": "What Is Not Yet Promised",
          "body": [
            "The deal does not give a date for reaching 1 million swap-ready vehicles. Neither company has published an interim deployment schedule, a price for the swap-ready cars, a battery rental price, or the investment involved. Those figures are not in the statements released on 2 December 2026.",
            "CATL has also signed similar million-vehicle swap deals with other Chinese carmakers, including BAIC in October 2026, and it already works with FAW, Dongfeng, Changan, GAC and Chery. The Wuling deal is one more piece of a much larger network, not a standalone project."
          ]
        },
        {
          "heading": "What It Means for Pakistan",
          "body": [
            "This deal is for China, and no Pakistan swap network has been announced. But the idea is directly relevant to Pakistan, where charging time is one of the biggest barriers to electric bikes.",
            "Faisalabad has already launched a public e-bike battery swapping station where a swap takes about one minute. That shows the same idea works for two-wheelers in Pakistan. If swapping spreads to more cities, it solves the two problems that stop many buyers: waiting hours to charge, and worrying about battery life, because the battery is rented and maintained by the network, not owned by the rider.",
            "The lesson from the CATL and Wuling deal is scale. Swapping only works when there are enough stations and enough compatible vehicles. A single station helps a few riders. A network of thousands of stations, with standard batteries across many models, changes how people use electric vehicles. Pakistan is at the single-station stage today. China is building the network stage."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 How long does a CATL battery swap take? \u2014 The claimed swap time is 99 seconds for the machine exchange. Queuing and positioning add extra time, so a real stop takes longer.",
            "\u2022 How many swap stations will CATL build by 2027? \u2014 CATL plans 6,000 Choco Swap stations across 297 cities in 2027, with more than 3,000 targeted by the end of 2026.",
            "\u2022 Which is the first swap-ready Wuling vehicle? \u2014 The Wuling Yangguang L swap version launches in early 2027, followed by the first Huajing swap model in the second quarter of 2027.",
            "\u2022 Is battery swapping coming to Pakistan? \u2014 No China-style swap network has been announced for Pakistan, but Faisalabad already has a public e-bike battery swapping station with about a one-minute swap."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: figures are as reported by CnEVPost, Gasgoo, East Asia Brief and CarNewsChina on 2 December 2026, based on statements from CATL and SAIC-GM-Wuling. The 1 million vehicle target has no published deadline, and swap prices, battery rental prices and investment figures were not disclosed. The 99-second figure is a claimed machine exchange time, not the full stop time. Confirm the latest figures with the companies before making any decision.",
            "Sources: cnevpost.com (2 December 2026), autonews.gasgoo.com (2 December 2026), eastasiabrief.com (2 December 2026), carnewschina.com (2 December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How long does a CATL battery swap take? A: The claimed swap time is 99 seconds for the machine exchange. Queuing and positioning add extra time, so a real stop takes longer.",
        "Q: How many swap stations will CATL build by 2027? A: CATL plans 6,000 Choco Swap stations across 297 cities in 2027, with more than 3,000 targeted by the end of 2026.",
        "Q: Which is the first swap-ready Wuling vehicle? A: The Wuling Yangguang L swap version launches in early 2027, followed by the first Huajing swap model in the second quarter of 2027.",
        "Q: Is battery swapping coming to Pakistan? A: No China-style swap network has been announced for Pakistan, but Faisalabad already has a public e-bike battery swapping station with about a one-minute swap."
      ]
    }
  },
  {
    "id": "punjab-e-bike-scheme-balloting-100000-bikes-15-december",
    "title": "Punjab E-Bike Scheme Balloting Begins Soon: 100,000 Bikes From 15 December, How to Check Your Status",
    "excerpt": "Punjab E-Bike Scheme balloting begins soon for 100,000 bikes, with distribution from 15 December 2026, 607,399 applicants and Rs 3,000 monthly instalments.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "5 min read",
    "date": "Dec 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Compare Electric Bikes",
    "featured": true,
    "seoTitle": "Punjab E-Bike Scheme Balloting: 100,000 Bikes Dec 15",
    "seoDescription": "Punjab E-Bike Scheme balloting begins soon for 100,000 bikes, with distribution from 15 December 2026, 607,399 applicants and Rs 3,000 monthly instalments.",
    "seoKeywords": "Punjab E-Bike Scheme balloting December 2026, Punjab E-Bike Scheme, CM Punjab E-Bike Scheme, Punjab E-Bike balloting, E-Bike Scheme 100000 bikes, Punjab E-Bike distribution 15 December, bikes.punjab.gov.pk, E-Bike Scheme Rs 3000, Punjab student e-bike, CM E-Bike Scheme Phase 2, GoInfoEV",
    "coverImage": "/assets/aistudio/punjab-e-bike-scheme-balloting-100000-bikes-15-december.jpg",
    "content": {
      "introduction": "The Punjab E-Bike Scheme is moving to its next stage. The Punjab Transport and Mass Transit Department has said preparations are underway for the computerized balloting of Phase 2, and distribution of 100,000 electric bikes starts on 15 December 2026. More than 600,000 students applied, so most applicants will not be selected, and the only reliable way to know your result is the official portal.",
      "sections": [
        {
          "heading": "Punjab E-Bike Scheme: Key Facts",
          "body": [
            "This blog explains the dates, the payment terms, the colours, and how to check your status without falling for fake dates on social media."
          ],
          "table": {
            "headers": [
              "Detail",
              "What is confirmed"
            ],
            "rows": [
              [
                "Scheme",
                "CM Punjab E-Bike Scheme, Phase 2"
              ],
              [
                "Bikes",
                "100,000 electric bikes"
              ],
              [
                "Applicants",
                "607,399 students"
              ],
              [
                "Applications",
                "5 September to 4 October 2026, now closed"
              ],
              [
                "Balloting",
                "Computerized balloting by PITB, starting soon"
              ],
              [
                "Balloting date",
                "Not announced yet"
              ],
              [
                "Distribution starts",
                "15 December 2026"
              ],
              [
                "Monthly instalment",
                "Rs 3,000, zero percent markup"
              ],
              [
                "Down payment",
                "Rs 0"
              ],
              [
                "Girls scooters",
                "Pink"
              ],
              [
                "Boys scooters",
                "Black"
              ],
              [
                "Official portal",
                "bikes.punjab.gov.pk"
              ],
              [
                "Announced by",
                "Chief Minister Maryam Nawaz, 27 November 2026, Chakwal"
              ]
            ]
          }
        },
        {
          "heading": "Balloting: What Is Known and What Is Not",
          "body": [
            "The balloting will be done through a computerized e-balloting system run by PITB, the Punjab Information Technology Board. The Transport Department has said preparations are underway and selection of successful applicants will begin soon.",
            "The exact date of the draw has not been announced, and the date when the list of selected students will be released has not been announced either. The balloting must be completed before distribution starts on 15 December 2026, so the result should come before that date.",
            "Several dates shared on social media have already passed without any balloting. Do not trust a balloting date that does not come from the Transport Department or the official portal. If a date is real, it will appear on bikes.punjab.gov.pk first."
          ]
        },
        {
          "heading": "How to Check Your Status",
          "body": [
            "The only reliable way to know if you are selected is to log in to your account on bikes.punjab.gov.pk. Selected students will also be informed by SMS on their registered mobile number.",
            "Do not pay anyone who promises to get your name on the list. The selection is made by computer, so it is random and no one can influence the result. Anyone asking for money to secure a bike is running a scam.",
            "Keep your registered mobile number active, because the SMS is one of the two ways you will be told. Check the portal regularly in the days before 15 December, and do not rely on a screenshot or a forwarded message from another student."
          ]
        },
        {
          "heading": "Payment Terms and Colours",
          "body": [
            "Selected students pay Rs 3,000 a month at zero percent markup, with no down payment. Some reports give the exact instalment as Rs 3,028 a month. The difference is small, and the official figure on the portal is the one to follow.",
            "Girls will get pink scooters and boys will get black scooters. The bikes are given on easy monthly instalments so students can travel to college or university on their own transport, without depending on family members or private transport every day.",
            "The distribution date was first set for 5 November 2026, then changed because a large number of electric bikes were being manufactured for students. The Chief Minister announced the revised December date on 10 November 2026 in Jhelum, and confirmed 15 December as the starting date on 27 November 2026 at the University of Chakwal."
          ]
        },
        {
          "heading": "What to Do While You Wait",
          "body": [
            "First, make sure you can log in to bikes.punjab.gov.pk and that your mobile number and details are correct. Second, complete riding training, wear a helmet and follow traffic rules, as the Chief Minister advised applicants. Third, do not buy a bike on instalments from a dealer in the hope of a scheme bike later, because the two are separate and you could end up paying for both.",
            "If you are not selected, remember that 607,399 students applied for 100,000 bikes, so about five out of six applicants will not get a bike in this phase. That is not a failure. It is a matter of numbers, and future phases may follow.",
            "If you are selected, check the bike, the battery, the charger and the warranty papers at the time of delivery, and keep the SMS and portal record safe. The bike is yours on instalments, and the papers are your proof."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "\u2022 When does Punjab E-Bike Scheme distribution start? \u2014 Distribution of 100,000 electric bikes starts on 15 December 2026, as announced by Chief Minister Maryam Nawaz on 27 November 2026.",
            "\u2022 When is the Punjab E-Bike Scheme balloting? \u2014 The balloting starts soon through PITB computerized e-balloting, but the exact date has not been announced yet.",
            "\u2022 How do I check if I am selected in the Punjab E-Bike Scheme? \u2014 Log in to your account on bikes.punjab.gov.pk. Selected students will also get an SMS on their registered mobile number.",
            "\u2022 How much is the monthly instalment for the Punjab E-Bike Scheme? \u2014 Selected students pay Rs 3,000 a month at zero percent markup, with no down payment."
          ]
        },
        {
          "heading": "Disclaimer & Sources",
          "body": [
            "Disclaimer: dates, applicant numbers and payment terms are as reported by Parho Pak, Pakistan Times and CarAdvisers on 2 December 2026, based on announcements by the Punjab Transport Department and the Chief Minister. The balloting date has not been announced. The exact instalment is reported as Rs 3,000 a month, with one report giving Rs 3,028. Confirm your status only on the official portal bikes.punjab.gov.pk.",
            "Sources: parhopak.com (2 December 2026), pakistantimes.com (December 2026), caradvisers.com (28 November 2026), ksatravels.pk (December 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: When does Punjab E-Bike Scheme distribution start? A: Distribution of 100,000 electric bikes starts on 15 December 2026, as announced by Chief Minister Maryam Nawaz on 27 November 2026.",
        "Q: When is the Punjab E-Bike Scheme balloting? A: The balloting starts soon through PITB computerized e-balloting, but the exact date has not been announced yet.",
        "Q: How do I check if I am selected in the Punjab E-Bike Scheme? A: Log in to your account on bikes.punjab.gov.pk. Selected students will also get an SMS on their registered mobile number.",
        "Q: How much is the monthly instalment for the Punjab E-Bike Scheme? A: Selected students pay Rs 3,000 a month at zero percent markup, with no down payment."
      ]
    }
  },
  {
    "id": "millat-xdao-electric-scooter-price-in-pakistan",
    "title": "Millat XDAO Electric Scooters Launched in Pakistan, Prices and Specs",
    "excerpt": "Millat XDAO electric scooters launched in Pakistan on 29 November 2026. Five models from Rs 219,000 to Rs 385,000 with prices, range, charging and warranty.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Nov 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "Millat XDAO Electric Scooter Price in Pakistan (Nov 2026)",
    "seoDescription": "Millat XDAO electric scooters launched in Pakistan on 29 November 2026. Five models from Rs 219,000 to Rs 385,000 with prices, range, charging and warranty.",
    "seoKeywords": "Millat XDAO price, Millat electric scooter, Millat EL85 price, Millat EL95 price, Millat EL110 price, Millat EL130 price, Millat Tractors EV",
    "coverImage": "/assets/aistudio/millat-xdao-electric-scooter-price-in-pakistan-2026-11-30_ca9c7e98.png",
    "content": {
      "introduction": "Price Range\nRs 219,000 to 385,000 | Models\n5 scooters | Claimed Range\nUp to 115 to 125 km | Top Speed\n55 km/h | Battery Warranty\n5 years / 50,000 km",
      "sections": [
        {
          "heading": "Detailed Overview",
          "body": [
            "Image: XDAO platform scooter (Millat's EL range is built on XDAO technology), XDAO official site (background removed; this is an XDAO platform image, not a photo of a Millat-branded scooter)",
            "Millat Tractors, Pakistan's largest tractor manufacturer, has officially entered the electric two-wheeler market. Its Millat XDAO electric scooters were launched on 29 November 2026 at Expo Centre Lahore by Millat Industrial Products Limited, the Millat subsidiary that manufactures them, in partnership with Chinese electric two-wheeler maker Xiao Dao (XDAO). Five scooter models were launched, priced from Rs 219,000 to Rs 385,000. Millat has an annual production capacity of 250,000 electric two-wheelers and a dealer and workshop network across Pakistan, which makes this launch different from a small new brand: the service network already exists."
          ]
        },
        {
          "heading": "Millat XDAO Price List in Pakistan (Official Launch Prices)",
          "body": [
            "All five launch models share the same formula: a removable LFP battery, a BLDC motor, NFC access, cruise control, a reverse mode, disc brakes at both ends and hydraulic suspension. Claimed range figures are based on one rider weighing 75 kg.",
            "Model | Price (PKR) | Motor | Battery | Claimed Range | Top Speed | Charging Time\nEL85 | 219,000 | 1,000W BLDC | LFP 73.6V 20Ah (1.472 kWh) | 75 to 85 km | 45 km/h | 3 to 4 hours\nEL90 | 241,000 | 1,200W BLDC | LFP 73.6V 20Ah | 75 to 85 km | 45 km/h | 3 to 4 hours\nEL95 | 266,000 | 1,500W BLDC | LFP 73.6V 30Ah (2.208 kWh) | 95 to 105 km | 50 km/h | 5 hours\nEL110 | 291,000 | 1,500W BLDC | LFP 73.6V 40Ah (2.944 kWh) | 115 to 125 km | 55 km/h | 4 to 6 hours\nEL130 | 385,000 | 2,000W BLDC | LFP 73.6V 40Ah | 115 to 125 km | 55 km/h | 4 hours",
            "The step from the EL85 to the EL90 (Rs 22,000 more) buys a stronger 1,200W motor on the same battery. The EL95 adds a bigger 30Ah battery and a claimed range close to 100 km. The EL110 and EL130 carry the largest 40Ah battery and the longest claimed range, 115 to 125 km; the EL130 adds a 2,000W motor for Rs 94,000 more than the EL110."
          ]
        },
        {
          "heading": "Warranty and What Millat Confirmed at the Launch",
          "body": [
            "The battery warranty is 5 years or 50,000 km, confirmed in the launch coverage. That is longer than the 2 to 3 year battery warranties most electric bike brands in Pakistan offer, and it matters because the battery is the most expensive part of the vehicle. Ask the dealer which parts the warranty covers besides the battery, and get the terms in writing before booking.",
            "Before the launch, dealers and one distributor were also advertising an EL120 three-wheeler and an EL135 motorcycle. Those two models were not part of the official five-model launch lineup reported from the event, so treat any EL120 or EL135 price or booking offer with care and confirm it directly with Millat or an authorised dealer."
          ]
        },
        {
          "heading": "Why Millat's Entry Matters",
          "body": [
            "Millat's biggest advantage is its network, not the scooters themselves. A new EV brand usually struggles with service and spare parts. Millat already has hundreds of dealers and workshops across Pakistan, including in smaller cities and rural areas where other EV brands have no presence. If that network stocks EV parts and trains its mechanics on lithium batteries, Millat could answer the biggest complaint Pakistani EV buyers have: after-sales service. The risk is the opposite one: tractor dealers know diesel engines, and electric scooters need different skills, so the first year of ownership experience will show how well the network has adapted."
          ]
        },
        {
          "heading": "Who Should Buy Which Millat XDAO Model?",
          "body": [
            "Daily city commuting on a budget: The EL85 (Rs 219,000) or EL90 (Rs 241,000), both with a claimed range of 75 to 85 km, enough for most city commutes with a charge every second day.",
            "A claimed range near 100 km: The EL95 (Rs 266,000), with a 30Ah battery, 95 to 105 km claimed range and a 50 km/h top speed.",
            "The longest daily distance: The EL110 (Rs 291,000) or EL130 (Rs 385,000), both claiming 115 to 125 km. The EL130 suits riders who also want the stronger 2,000W motor for flyovers and a passenger."
          ]
        },
        {
          "heading": "Frequently Asked Questions",
          "body": [
            "Q: What is the Millat XDAO electric scooter price in Pakistan?",
            "A: Official launch prices run from Rs 219,000 for the EL85 to Rs 385,000 for the EL130. The EL90 costs Rs 241,000, the EL95 Rs 266,000 and the EL110 Rs 291,000."
          ]
        },
        {
          "heading": "Q: When were the Millat XDAO scooters launched?",
          "body": [
            "A: They were launched on 29 November 2026 at Expo Centre Lahore, by Millat Industrial Products Limited in partnership with XDAO."
          ]
        },
        {
          "heading": "Q: What warranty does Millat offer on the battery?",
          "body": [
            "A: The launch coverage confirms a battery warranty of 5 years or 50,000 km. Confirm the full terms, including what is covered besides the battery, in writing at an authorised dealer."
          ]
        },
        {
          "heading": "Q: Are the EL120 and EL135 official Millat models?",
          "body": [
            "A: They appeared in dealer and distributor listings before the launch, but they were not part of the official five-model launch lineup (EL85, EL90, EL95, EL110 and EL130). Confirm any EL120 or EL135 offer directly with Millat before paying."
          ]
        },
        {
          "heading": "Q: What is the range of the Millat XDAO EL110?",
          "body": [
            "A: The EL110 claims 115 to 125 km per charge from its 73.6V 40Ah LFP battery, based on one rider weighing 75 kg. Real range will be lower with a passenger, higher speeds or hilly routes."
          ]
        },
        {
          "heading": "Disclaimer",
          "body": [
            "Disclaimer: all range, top speed and charging figures are manufacturer claims, not independent road tests. Prices are the official launch prices reported on 29 November 2026; confirm the final on-road price and warranty terms in writing at an authorised dealer before buying.",
            "Sources: PakWheels, Automark (November 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is the Millat XDAO electric scooter price in Pakistan?",
        "A: Official launch prices run from Rs 219,000 for the EL85 to Rs 385,000 for the EL130. The EL90 costs Rs 241,000, the EL95 Rs 266,000 and the EL110 Rs 291,000.",
        "Q: When were the Millat XDAO scooters launched?",
        "A: They were launched on 29 November 2026 at Expo Centre Lahore, by Millat Industrial Products Limited in partnership with XDAO.",
        "Q: What warranty does Millat offer on the battery?",
        "A: The launch coverage confirms a battery warranty of 5 years or 50,000 km. Confirm the full terms, including what is covered besides the battery, in writing at an authorised dealer."
      ]
    }
  },
  {
    "id": "emoto-electric-bikes-price-in-pakistan",
    "title": "EMOTO Launches 10 Electric Bikes in Pakistan, Prices and Specs",
    "excerpt": "EMOTO launches 10 electric bikes in Pakistan from Rs 197,000 to Rs 899,999. Full price list, specs, battery and range for every Mio, Rox, Zoom and IAM model.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Nov 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "EMOTO Electric Bikes Price in Pakistan (Nov 2026)",
    "seoDescription": "EMOTO launches 10 electric bikes in Pakistan from Rs 197,000 to Rs 899,999. Full price list, specs, battery and range for every Mio, Rox, Zoom and IAM model.",
    "seoKeywords": "EMOTO electric bikes, EMOTO price Pakistan, EMOTO Mio price, EMOTO Rox price, EMOTO Zoom price, EMOTO IAM price",
    "coverImage": "/assets/aistudio/emoto-electric-bikes-price-in-pakistan-2026-11-30_d6e6dd71.png",
    "content": {
      "introduction": "Price Range\nRs 197,000 to 899,999 | Models\n10 configurations | Claimed Range\nUp to 150 to 170 km | Top Speed\n95 km/h | Launch\nKarachi, Nov 2026",
      "sections": [
        {
          "heading": "Detailed Overview",
          "body": [
            "Image: EMOTO launch model, PakWheels launch gallery \u2014 https://static.pakwheels.com/2026/11/11-750x430.jpg (background removed; exact variant not labelled in source)",
            "Super Power's EMOTO lineup in Pakistan now has ten configurations across seven model families, launched in Karachi in November 2026, priced Rs 197,000\u2013899,999. The Nexo and Dimen were first shown at the PakWheels New Wheels Expo in October 2026; the launch adds the Mio, Mio X, Rox, Zoom and flagship IAM."
          ]
        },
        {
          "heading": "EMOTO Price List in Pakistan (November 2026)",
          "body": [
            "All prices are introductory prices announced by the company, not on-road prices \u2014 registration, number plate and insurance are extra. Confirm the final price with a dealer before booking.",
            "Model | Introductory Price (PKR) | Battery\nOTO 2 Rox Graphene | 197,000 | Graphene\nOTO 1 Mio | 199,999 | 60V 24Ah lithium\nOTO 1 Mio X | 207,000 | 60V 24Ah lithium\nOTO 2 Rox LFP | 245,000 | LFP\nOTO 3 Nexo LFP | 260,000 | LFP\nZoom 30Ah | 282,000 | 76.8V 30Ah LFP\nZoom 40Ah | 315,000 | 76.8V 40Ah LFP\nOTO X Dimen Single Battery | 660,000 | Single battery\nOTO X Dimen Dual Battery | 820,000 | Dual battery\nOTO X IAM | 899,999 | 72V 65Ah NCM",
            "The cheapest is the Rox Graphene (Rs 197,000), the most expensive the IAM (Rs 899,999) \u2014 a range covering basic city scooters to a premium electric motorcycle."
          ]
        },
        {
          "heading": "EMOTO Full Specifications (Launch Coverage)",
          "body": [
            "Range, top speed and charging figures below are manufacturer claims reported in the launch coverage comparison tables, not independent road tests.",
            "Model | Motor | Battery | Claimed Range | Top Speed | Charging Time\nOTO 2 Rox Graphene | 1,200W rated, 2,400W peak | Graphene 72V 32Ah, non-removable | 65 to 85 km | 55 km/h | 6 to 7 hours\nOTO 1 Mio | 1,200W rated, 1,800W peak | Lithium 60V 24Ah | 60 to 80 km | 50 km/h | 2.5 to 3.5 hours\nOTO 1 Mio X | 1,200W rated, 1,800W peak | Lithium 60V 24Ah | 60 to 80 km | 50 km/h | 2.5 to 3.5 hours\nOTO 2 Rox LFP | 1,200W rated, 2,400W peak | LFP 76.8V 27Ah, removable | 80 to 100 km | 55 km/h | 3.5 to 4 hours\nOTO 3 Nexo LFP | 1,500W rated, 3,000W peak | LFP 76.8V 27Ah, removable | 80 to 100 km | 55 km/h | 3.5 to 4 hours\nZoom 30Ah | 2,000W | LFP 76.8V 30Ah | 80 to 100 km | 75 to 80 km/h | 2.5 to 3 hours\nZoom 40Ah | 2,000W | LFP 76.8V 40Ah | 100 to 120 km | 75 to 80 km/h | 3.5 to 4 hours\nOTO X Dimen Single Battery | 3,000W rated, 6,300W peak | NCM 72V 38Ah single, removable | 70 to 90 km | 95 km/h | 5 to 7.5 hours\nOTO X Dimen Dual Battery | 3,000W rated, 6,300W peak | NCM 72V 38Ah x 2, removable | 130 to 150 km | 95 km/h | 5 to 7.5 hours\nOTO X IAM | 3,000W rated, 7,300W peak | NCM 72V 65Ah | 150 to 170 km | 95 km/h | 5 to 7.5 hours",
            "Note on the Nexo: its October unveiling listed a claimed range of 70 to 90 km, while the November LFP listing gives 80 to 100 km. The November figure is used in the table above."
          ]
        },
        {
          "heading": "What We Know About the Models",
          "body": [
            "The OTO 2 Rox comes in two battery versions, both with a 1,200W rated motor (2,400W peak) and a claimed top speed of 55 km/h. Graphene costs Rs 197,000, LFP Rs 245,000 \u2014 the Rs 48,000 gap is the battery: LFP lasts longer and handles heat better, graphene is cheaper upfront. Ask about each battery's warranty first.",
            "The OTO 1 Mio and Mio X cost Rs 199,999 and Rs 207,000, both with a 1,200W motor, 60V 24Ah lithium battery, front disc brake, rear drum brake and digital display. No full side-by-side comparison was published, so check both at a showroom before choosing.",
            "The OTO 3 Nexo LFP (Rs 260,000) is a mid-range urban scooter. The Zoom, in 30Ah and 40Ah LFP versions (Rs 282,000 and Rs 315,000), uses a 2,000W motor with a motorcycle-style design and disc brakes at both ends. Launch coverage comparison tables list claimed ranges of 80 to 100 km for the Zoom 30Ah and 100 to 120 km for the Zoom 40Ah, with a claimed top speed of 75 to 80 km/h; treat those as manufacturer claims, not tested results.",
            "The OTO X Dimen is an electric motorcycle with a single battery (Rs 660,000) or dual battery (Rs 820,000). The flagship OTO X IAM (Rs 899,999) uses a 3,000W rated motor (7,300W peak) and a 72V 65Ah NCM battery, with a 7-inch TFT display, cameras, tyre-pressure monitoring, cruise control, ABS, navigation, Bluetooth, keyless access, anti-theft, regenerative braking and over-the-air updates."
          ]
        },
        {
          "heading": "Who Should Buy Which EMOTO Model?",
          "body": [
            "Daily city commuting on a budget: The Rox Graphene (Rs 197,000) or Mio (Rs 199,999), both under Rs 200,000, built for short city trips.",
            "Longer daily use and a longer-lasting battery: The Rox LFP (Rs 245,000) or Nexo LFP (Rs 260,000). LFP is the safer long-term bet in Pakistan's summer heat.",
            "A motorcycle look with more power: The Zoom 30Ah (Rs 282,000) or Zoom 40Ah (Rs 315,000), with a 2,000W motor and disc brakes at both ends."
          ]
        },
        {
          "heading": "What to Check Before You Buy",
          "body": [
            "Booking dates, delivery timelines and warranty terms were not disclosed in the launch reports, so ask the dealer for all three in writing, and confirm the charging time and claimed range for the model you want."
          ]
        },
        {
          "heading": "Q: What is the cheapest EMOTO electric bike in Pakistan?",
          "body": [
            "A: The OTO 2 Rox Graphene, at an introductory price of Rs 197,000."
          ]
        },
        {
          "heading": "Q: What is the most expensive EMOTO model?",
          "body": [
            "A: The OTO X IAM, at Rs 899,999, with a 3,000W motor and a 72V 65Ah NCM battery."
          ]
        },
        {
          "heading": "Q: What is the EMOTO Zoom price in Pakistan?",
          "body": [
            "A: The Zoom 30Ah costs Rs 282,000 and the Zoom 40Ah Rs 315,000. Both use a 2,000W motor and LFP batteries; launch coverage lists claimed ranges of 80 to 100 km (30Ah) and 100 to 120 km (40Ah)."
          ]
        },
        {
          "heading": "Q: Which EMOTO battery lasts longer, graphene or LFP?",
          "body": [
            "A: No per-model battery life figures were published. LFP generally lasts longer and handles heat better than graphene \u2014 hence the Rs 48,000 gap \u2014 so ask the dealer for each battery's warranty terms in writing."
          ]
        },
        {
          "heading": "Disclaimer",
          "body": [
            "Disclaimer: all range, top speed and charging figures are manufacturer claims, not independent road tests; confirm price and warranty in writing at an authorised dealer before buying.",
            "Sources: PakWheels, DrivePK, Sun News (November 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is the cheapest EMOTO electric bike in Pakistan?",
        "A: The OTO 2 Rox Graphene, at an introductory price of Rs 197,000.",
        "Q: What is the most expensive EMOTO model?",
        "A: The OTO X IAM, at Rs 899,999, with a 3,000W motor and a 72V 65Ah NCM battery.",
        "Q: What is the EMOTO Zoom price in Pakistan?",
        "A: The Zoom 30Ah costs Rs 282,000 and the Zoom 40Ah Rs 315,000. Both use a 2,000W motor and LFP batteries; launch coverage lists claimed ranges of 80 to 100 km (30Ah) and 100 to 120 km (40Ah)."
      ]
    }
  },
  {
    "id": "airv-electric-bike-price-in-pakistan",
    "title": "AirV Electric Bikes in Pakistan, All 11 Models, Prices and Specs",
    "excerpt": "AirV electric bikes in Pakistan: 11 models from Rs 198,000 to Rs 549,000. Dealer-listed prices, battery, range and top speed for Glide, Z-Wing, Fleet and XR GT.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Nov 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "AirV Electric Bike Price in Pakistan (Nov 2026)",
    "seoDescription": "AirV electric bikes in Pakistan: 11 models from Rs 198,000 to Rs 549,000. Dealer-listed prices, battery, range and top speed for Glide, Z-Wing, Fleet and XR GT.",
    "seoKeywords": "AirV electric bike, AirV price Pakistan, AirV Glide price, AirV Fleet price, AirV XR GT price, AirV Z-Wing price",
    "coverImage": "/assets/aistudio/airv-electric-bike-price-in-pakistan-2026-11-30_27558a95.png",
    "content": {
      "introduction": "Dealer Prices\nRs 198,000 to 549,000 | Models\n11 models | Claimed Range\nUp to 180 to 200 km | Top Speed\n80 km/h | Launch\n4 Nov 2026, Lahore",
      "sections": [
        {
          "heading": "Detailed Overview",
          "body": [
            "Image: AirV XR GT, gari.pk \u2014 https://www.gari.pk/images/new/bikes/2026-11/1273_1_96267.jpg (background removed)",
            "Air Link Communication Limited, the Pakistani company best known for smartphones and consumer electronics, has entered the electric two-wheeler market with its own brand, AirV. Launched in Lahore on 4 November 2026, it has 11 models across six series: Glide, Z-Wing, Vortex, Racy, Fleet and XR. Air Link is listed on the Pakistan Stock Exchange, and the project is being built at its facility in the Sundar Green Special Economic Zone in Lahore."
          ]
        },
        {
          "heading": "AirV Price List in Pakistan",
          "body": [
            "Important: Air Link has not published an official model-wise price list. The prices below were listed by dealers in November 2026, and later coverage reported the same range. Treat them as dealer-listed prices, not a verified manufacturer price schedule, and confirm the final price with an authorised dealer before paying anything.",
            "Model | Dealer-Listed Price (PKR) | Battery | Motor | Claimed Range | Top Speed\nGlide | 198,000 | 72V 26Ah Graphene | 1,000\u20131,200W | 80\u201385 km | 55 km/h\nRacy | 215,000 | 60V 30Ah LFP | 1,000\u20131,200W | 60\u201370 km | 45 km/h\nZ-Wing | 230,000 | 72V 29Ah Graphene | 1,200\u20131,600W | 80\u201390 km | 55 km/h\nZ-Wing Pro | 270,000 | 76V 32Ah LFP | 1,200\u20131,600W | 90\u2013100 km | 55 km/h\nGlide Pro | 280,000 | 76V 32Ah LFP | 1,200\u20131,500W | 80\u2013100 km | 55 km/h\nGlide Max | 350,000 | 76V 38Ah LFP | 1,500\u20131,800W | 80\u2013100 km | 60 km/h\nZ-Wing Max | 370,000 | 76V 38Ah LFP | 1,800\u20132,200W | 90\u2013100 km | 60 km/h\nVortex Pro | 390,000 | 76V 48Ah LFP | 2,000\u20132,500W | 120\u2013130 km | 60 km/h\nFleet | 495,000 | 75V 64Ah LFP | 2,500\u20133,000W | 180\u2013200 km | 65 km/h\nXR | 499,000 | 76V 40Ah LFP | 2,500\u20133,000W | 80\u201390 km | 70 km/h\nXR GT | 549,000 | 76V 50Ah LFP | 3,000\u20134,000W | 130\u2013140 km | 80 km/h",
            "Prices run from Rs 198,000 (Glide) to Rs 549,000 (XR GT). Most models use LFP batteries, a good sign for durability in hot weather. The two cheapest differ: the Glide uses a graphene battery, the Racy an LFP battery with a portable pack."
          ]
        },
        {
          "heading": "The Models Worth a Closer Look",
          "body": [
            "The Glide is the entry point at Rs 198,000, with a claimed range of 80\u201385 km and a top speed of 55 km/h \u2014 enough on paper for a basic city commute, and the cheapest way into the AirV range.",
            "The Racy, at Rs 215,000, has a lower claimed range (60\u201370 km) and top speed (45 km/h) than the Glide, but adds a portable battery you can carry upstairs to charge \u2014 useful in an apartment with no parking charger.",
            "The Fleet is the range leader, with a 75V 64Ah LFP battery and a claimed range of 180\u2013200 km, aimed at high-mileage and delivery use. The XR GT, at Rs 549,000, is the fastest AirV model, with a 3,000\u20134,000W motor, 80 km/h top speed and 130\u2013140 km claimed range. The regular XR (Rs 499,000) has the same motor but a smaller battery and only 80\u201390 km claimed range, so the XR GT is the better buy.",
            "Listed features across the lineup include regenerative braking, reverse mode, NFC, cruise control and an anti-theft alarm, though availability varies by model."
          ]
        },
        {
          "heading": "What Is Still Not Announced",
          "body": [
            "At launch, Air Link had not published official charging times or warranty terms, and that gap had not been fully closed in the price coverage of 10 November 2026. Charging time matters a lot for a daily rider, so get it and the battery and motor warranty in writing from the dealer before booking."
          ]
        },
        {
          "heading": "Who Should Buy an AirV?",
          "body": [
            "Daily city commuting: The Glide (Rs 198,000) or Z-Wing (Rs 230,000) cover the basics at the lowest prices.",
            "Long daily distance or delivery work: The Fleet (Rs 495,000), for its claimed 180\u2013200 km range, or the Vortex Pro (Rs 390,000) at 120\u2013130 km if the Fleet is too expensive.",
            "Speed and a motorcycle feel: The XR GT (Rs 549,000), the only AirV with an 80 km/h top speed."
          ]
        },
        {
          "heading": "Q: How much does an AirV electric bike cost in Pakistan?",
          "body": [
            "A: Dealer-listed prices run from Rs 198,000 (Glide) to Rs 549,000 (XR GT). Air Link has not published an official model-wise price list yet."
          ]
        },
        {
          "heading": "Q: Which AirV bike has the longest range?",
          "body": [
            "A: The AirV Fleet, with a claimed range of 180\u2013200 km from its 75V 64Ah LFP battery."
          ]
        },
        {
          "heading": "Q: Which AirV model is best for delivery work?",
          "body": [
            "A: The Fleet, with its claimed 180\u2013200 km range and 75V 64Ah LFP battery. The Vortex Pro (Rs 390,000, 120\u2013130 km claimed) is the cheaper alternative for high-mileage use."
          ]
        },
        {
          "heading": "Q: Does the AirV Racy have a removable battery?",
          "body": [
            "A: Yes \u2014 the Racy uses a portable LFP battery pack you can carry upstairs to charge. Its claimed range is 60\u201370 km and top speed 45 km/h."
          ]
        },
        {
          "heading": "Disclaimer",
          "body": [
            "Disclaimer: all range, top speed and charging figures are manufacturer or dealer claims, not independent road tests; prices are dealer-listed, not an official manufacturer price schedule, and may vary by city and dealer. Confirm price and warranty in writing at an authorised dealer before buying.",
            "Sources: The Asian Mirror, TechX, ByKelelo (November 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: How much does an AirV electric bike cost in Pakistan?",
        "A: Dealer-listed prices run from Rs 198,000 (Glide) to Rs 549,000 (XR GT). Air Link has not published an official model-wise price list yet.",
        "Q: Which AirV bike has the longest range?",
        "A: The AirV Fleet, with a claimed range of 180\u2013200 km from its 75V 64Ah LFP battery.",
        "Q: Which AirV model is best for delivery work?",
        "A: The Fleet, with its claimed 180\u2013200 km range and 75V 64Ah LFP battery. The Vortex Pro (Rs 390,000, 120\u2013130 km claimed) is the cheaper alternative for high-mileage use."
      ]
    }
  },
  {
    "id": "jinpeng-junoon-price-in-pakistan",
    "title": "Jinpeng Junoon and Zalmi Electric Bikes Launched in Pakistan",
    "excerpt": "Jinpeng Junoon costs Rs 299,000 and Zalmi Rs 320,000 in Pakistan. Both have an 1800W motor, 72V 42Ah battery and 100+ km claimed range. Full comparison.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Nov 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "Jinpeng Junoon Price in Pakistan (Nov 2026)",
    "seoDescription": "Jinpeng Junoon costs Rs 299,000 and Zalmi Rs 320,000 in Pakistan. Both have an 1800W motor, 72V 42Ah battery and 100+ km claimed range. Full comparison.",
    "seoKeywords": "Jinpeng Junoon price, Jinpeng Zalmi price, Junoon vs Zalmi, Jinpeng electric bike, Junoon specs, Zalmi specs",
    "coverImage": "/assets/aistudio/jinpeng-junoon-price-in-pakistan-2026-11-30_18af944f.png",
    "content": {
      "introduction": "Junoon Price\nRs 299,000 | Zalmi Price\nRs 320,000 | Claimed Range\n100 plus km | Top Speed\n65 plus km/h | Warranty\n36 months (reported)",
      "sections": [
        {
          "heading": "Detailed Overview",
          "body": [
            "Image: Jinpeng Zalmi (left) and Junoon (right), gari.pk \u2014 https://www.gari.pk/images/news/2026-11/5723_1_33084.jpg (background removed)",
            "Jinpeng has launched two new electric motorcycles in Pakistan, the Junoon and the Zalmi \u2014 motorcycle-style EVs with a conventional commuter-bike design, unlike most of the brand's earlier scooters. Both were displayed at the PakWheels Auto Show Lahore 2026.",
            "The launch took place on 8 November 2026. The Junoon is priced at Rs 299,000 and the Zalmi at Rs 320,000, a difference of Rs 21,000. Both share the same battery, motor and claimed range, so the choice comes down to design, not performance."
          ]
        },
        {
          "heading": "Jinpeng Junoon vs Zalmi: Price and Specs",
          "body": [
            "Specification | Junoon | Zalmi\nPrice (PKR) | 299,000 | 320,000\nMotor | 1,800W | 1,800W\nBattery | 72V 42Ah lithium | 72V 42Ah lithium\nClaimed range | 100+ km | 100+ km\nTop speed | 65+ km/h | 65+ km/h\nDesign | Commuter bike | Rugged, utility-style bike\nWarranty | 36 months (reported) | 36 months (reported)\nCharging time | Not published | Not published",
            "A 1,800W motor and a 72V 42Ah lithium battery put both bikes above most electric scooters in Pakistan, which typically use 1,000W to 1,500W motors. The claimed range of more than 100 km and a top speed of more than 65 km/h are also stronger than the average scooter, which usually tops out at 45 to 55 km/h.",
            "A scooter that tops out at 45 km/h struggles on a main road, while a bike that can do 65 km/h or more can keep up with city traffic.",
            "Junoon vs Zalmi: What Is the Rs 21,000 Difference?",
            "The Junoon has a cleaner commuter-bike appearance, while the Zalmi has a more rugged, utility-oriented design aimed at riders who prefer a traditional motorcycle look. Beyond styling, the launch reports do not list a confirmed feature difference between the two models, such as different brakes, suspension or display. Before you pay the extra Rs 21,000 for the Zalmi, visit a showroom, look at both bikes side by side, and ask the dealer exactly what the Zalmi adds.",
            "If the only difference turns out to be styling, the Junoon is the better value."
          ]
        },
        {
          "heading": "How They Compare With Other Electric Bikes",
          "body": [
            "At Rs 299,000 and Rs 320,000, the Junoon and Zalmi sit well above basic petrol commuters in upfront cost, and above most electric scooters as well. An Evee LX or a Crown Rizz costs far less \u2014 but those are scooters with smaller motors and lower top speeds. The Jinpeng pair compete with a different group: motorcycle-style EVs and premium scooters like the Crown Raftaar Pro and the EMOTO Zoom.",
            "The running cost is where they make their case: far cheaper per kilometre than a petrol bike, with no engine oil or tuning. The payback period depends on how much you ride."
          ]
        },
        {
          "heading": "What Is Still Not Confirmed",
          "body": [
            "The launch information does not specify a confirmed charging time or a battery replacement price for the Junoon and Zalmi. Launch coverage reports a 36-month warranty for both models; confirm the exact terms and what it covers in writing at the dealer, because the detailed warranty conditions were not published. Charging time matters: a 72V 42Ah battery is a large pack, and if it takes 6 to 8 hours to charge, that affects how you plan your day.",
            'Also confirm the claimed range in real conditions. A claim of "100+ km" is usually measured at low speed in eco mode; at 60 km/h with a passenger, the real range will be lower. Ask owners or the dealer for real-world figures, and do not plan your daily commute around the maximum claimed number.'
          ]
        },
        {
          "heading": "Who Should Buy the Junoon or Zalmi?",
          "body": [
            "Riders who want a motorcycle, not a scooter: If you like the look and riding position of a normal bike and you want an electric one, these are among the few options in Pakistan at this price.",
            "Daily commuters doing 40 km or more: The 100+ km claimed range and 65+ km/h top speed fit longer commutes better than a 45 km/h scooter."
          ]
        },
        {
          "heading": "Q: What is the Jinpeng Junoon price in Pakistan?",
          "body": [
            "A: Rs 299,000."
          ]
        },
        {
          "heading": "Q: What is the Jinpeng Zalmi price in Pakistan?",
          "body": [
            "A: Rs 320,000, which is Rs 21,000 more than the Junoon."
          ]
        },
        {
          "heading": "Q: What is the range of the Jinpeng Junoon and Zalmi?",
          "body": [
            "A: Both claim a range of 100+ km per charge, from a 72V 42Ah lithium battery."
          ]
        },
        {
          "heading": "Q: What is the charging time of the Jinpeng Junoon?",
          "body": [
            "A: Not confirmed in the launch information. A 72V 42Ah battery is a large pack, so ask the dealer for the charging time in writing before booking."
          ]
        },
        {
          "heading": "Disclaimer",
          "body": [
            "Disclaimer: all range and top speed figures are manufacturer claims, not independent road tests. Charging time and battery replacement price were not published in the launch information, and the reported 36-month warranty's detailed terms were not published either. Confirm price and warranty in writing at an authorised dealer before buying.",
            "Sources: PakWheels, Gari.pk, CarAdvisers (November 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is the Jinpeng Junoon price in Pakistan?",
        "A: Rs 299,000.",
        "Q: What is the Jinpeng Zalmi price in Pakistan?",
        "A: Rs 320,000, which is Rs 21,000 more than the Junoon.",
        "Q: What is the range of the Jinpeng Junoon and Zalmi?",
        "A: Both claim a range of 100+ km per charge, from a 72V 42Ah lithium battery."
      ]
    }
  },
  {
    "id": "united-bullet-max-price-in-pakistan",
    "title": "United Bullet Max Electric Motorcycle Launched in Pakistan, Price and Specs",
    "excerpt": "United Bullet Max launched in Pakistan at a special price of Rs 315,000. 2,000W motor, 76.8V 40Ah lithium battery, warranty, colours and full specs.",
    "category": "\u{1F6F5} Buyer Guides",
    "readTime": "6 min read",
    "date": "Nov 2026",
    "author": "goinfoEV Editorial Team",
    "relatedTool": "products",
    "relatedToolLabel": "Explore EV Catalog",
    "featured": true,
    "seoTitle": "United Bullet Max Price in Pakistan (Nov 2026)",
    "seoDescription": "United Bullet Max launched in Pakistan at a special price of Rs 315,000. 2,000W motor, 76.8V 40Ah lithium battery, warranty, colours and full specs.",
    "seoKeywords": "United Bullet Max price, United Bullet Max specs, United electric motorcycle, United EV Bullet, Bullet Max battery, United electric bike Pakistan",
    "coverImage": "/assets/aistudio/united-bullet-max-price-in-pakistan-2026-11-30_1c94fe03.jpg",
    "content": {
      "introduction": "Price\nRs 315,000 | Motor\n2,000W | Battery\n76.8V 40Ah lithium | Warranty\n18 months / 18,000 km | Range\nNot published",
      "sections": [
        {
          "heading": "Detailed Overview",
          "body": [
            "Image: United Bullet Max in red, United launch coverage (PakWheels)",
            "United Motorcycles has launched the Bullet Max, a motorcycle-style electric bike priced at a special price of Rs 315,000. It was announced on 7 November 2026. Unlike the step-through scooters that dominate Pakistan's electric market, the Bullet Max keeps the shape and riding position of a conventional commuter motorcycle, and it is built around a larger battery than United's existing Electric Bullet. It comes in red and black."
          ]
        },
        {
          "heading": "United Bullet Max Price and Specifications",
          "body": [
            "Specification | United Bullet Max\nPrice (PKR) | 315,000 (special launch price)\nMotor | 2,000W\nBattery | Lithium 76.8V 40Ah (about 3.07 kWh)\nClaimed range | Not published by United\nTop speed | Not published by United\nCharging time | Not published by United\nWarranty | 18 months or 18,000 km\nColours | Red, black\nLaunch date | 7 November 2026",
            "The Bullet Max is a higher-capacity variant of the existing United Electric Bullet, which uses a 72V 30Ah lithium battery with the same 2,000W motor. The Max raises the battery to 76.8V 40Ah, about 3.07 kWh, which is a large pack for this price class in Pakistan. A bigger battery normally means more range per charge and fewer charge cycles over the battery's life, but United has not published an official range figure, so any range number a dealer or website gives you for this bike is an estimate, not a company figure."
          ]
        },
        {
          "heading": "What United Has Not Published Yet",
          "body": [
            "United's launch announcement did not state a claimed range, a top speed or a charging time for the Bullet Max. Some websites show expected figures for these three items. Those numbers are not United's official figures, and this blog does not present them as specs. Before booking, ask the dealer three questions in writing: the company's claimed range and the conditions it is measured under, the top speed, and the full charging time on a home socket. Also confirm exactly which components the 18 month or 18,000 km warranty covers, because launch coverage says buyers should verify the covered parts before purchase.",
            "One more check matters with this model. Government electric vehicle scheme listings use similar Bullet model names at different prices. A scheme price is not the same thing as this retail launch price, and a scheme listing does not by itself confirm eligibility or the exact configuration. Make sure the model name, battery size (76.8V 40Ah) and price on your invoice match the Bullet Max launch configuration before you pay."
          ]
        },
        {
          "heading": "How the Bullet Max Sits in the Market",
          "body": [
            "At Rs 315,000, the Bullet Max competes with motorcycle-style electric bikes and premium scooters, and it is also priced where buyers cross-shop 125cc-class petrol motorcycles. Its case is running cost: no petrol, no engine oil and no tuning, with charging at home. Against other electric options at this price, its 3.07 kWh battery is its strongest point on paper, while its missing official range and charging figures are its weakest points. Riders who want a normal motorcycle shape rather than a scooter, and who can charge at home overnight, are the buyers this bike is aimed at."
          ]
        },
        {
          "heading": "Who Should Buy the United Bullet Max?",
          "body": [
            "Riders who want a motorcycle, not a scooter: The Bullet Max keeps a conventional commuter motorcycle shape, riding position and proportions, with electric running costs.",
            "Daily commuters who charge at home: A large 76.8V 40Ah battery suits riders with a fixed daily route and overnight home charging, once the dealer confirms the claimed range in writing.",
            "Buyers comparing with a 125cc petrol bike: At Rs 315,000 the Bullet Max sits in 125cc-class money, with far lower per-kilometre running cost and an 18 month or 18,000 km warranty."
          ]
        },
        {
          "heading": "Q: What is the United Bullet Max price in Pakistan?",
          "body": [
            "A: Rs 315,000, announced by United as a special launch price on 7 November 2026. Confirm the current price with an authorised dealer, because special prices can change."
          ]
        },
        {
          "heading": "Q: What battery does the United Bullet Max have?",
          "body": [
            "A: A lithium battery rated 76.8V 40Ah, about 3.07 kWh. That is larger than the 72V 30Ah battery of the regular United Electric Bullet."
          ]
        },
        {
          "heading": "Q: What is the range of the United Bullet Max?",
          "body": [
            "A: United has not published an official claimed range for the Bullet Max. Figures shown on some websites are estimates, not company figures. Ask the dealer for the claimed range in writing before booking."
          ]
        },
        {
          "heading": "Q: What is the warranty on the United Bullet Max?",
          "body": [
            "A: 18 months or 18,000 km, as advertised at the launch. Confirm exactly which components are covered before purchase."
          ]
        },
        {
          "heading": "Q: Which colours does the United Bullet Max come in?",
          "body": [
            "A: Red and black."
          ]
        },
        {
          "heading": "Disclaimer",
          "body": [
            "Disclaimer: the Bullet Max's range, top speed and charging time were not published by United at the launch, and no estimated figures are presented as official specs in this blog. The price is the special launch price announced on 7 November 2026; confirm the price, the exact configuration and the warranty coverage in writing at an authorised dealer before buying.",
            "Sources: PakWheels, EVZMA, Gari.pk (November 2026)."
          ]
        }
      ],
      "takeaways": [
        "Q: What is the United Bullet Max price in Pakistan?",
        "A: Rs 315,000, announced by United as a special launch price on 7 November 2026. Confirm the current price with an authorised dealer, because special prices can change.",
        "Q: What battery does the United Bullet Max have?",
        "A: A lithium battery rated 76.8V 40Ah, about 3.07 kWh. That is larger than the 72V 30Ah battery of the regular United Electric Bullet.",
        "Q: What is the range of the United Bullet Max?",
        "A: United has not published an official claimed range for the Bullet Max. Figures shown on some websites are estimates, not company figures. Ask the dealer for the claimed range in writing before booking."
      ]
    }
  }
];

// src/utils/blogParsers.ts
var import_jszip = __toESM(require("jszip"), 1);
var VALID_TOOLS = /* @__PURE__ */ new Set([
  "savings",
  "range",
  "charging",
  "battery",
  "solar",
  "rider",
  "products",
  "comparison",
  "charging-stations"
]);
function slugifyBlogId(input, fallbackPrefix = "blog") {
  const cleaned = String(input || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}
function mapBlogCategory(hint) {
  const s = String(hint || "").toLowerCase().trim();
  if (!s) return "\u{1F6F5} Buyer Guides";
  if (s.includes("battery") || s.includes("lfp") || s.includes("lithium") || s.includes("chemistry")) {
    return "\u{1F50B} Battery & Chemistry";
  }
  if (s.includes("maint") || s.includes("repair") || s.includes("fault") || s.includes("brake")) {
    return "\u{1F527} Maintenance & Repairs";
  }
  if (s.includes("tariff") || s.includes("charg") || s.includes("wapda") || s.includes("bill")) {
    return "\u26A1 Tariffs & Charging";
  }
  if (s.includes("gig") || s.includes("rider") || s.includes("delivery") || s.includes("bykea")) {
    return "\u{1F4E6} Gig Economy";
  }
  if (s.includes("solar") || s.includes("green") || s.includes("panel")) {
    return "\u2600\uFE0F Solar & Green";
  }
  if (s.includes("buyer") || s.includes("guide") || s.includes("review")) {
    return "\u{1F6F5} Buyer Guides";
  }
  return "\u{1F6F5} Buyer Guides";
}
function inferToolFromCategory(category, fallback = "savings") {
  if (category.includes("Battery")) return "battery";
  if (category.includes("Tariffs")) return "charging";
  if (category.includes("Solar")) return "solar";
  if (category.includes("Gig")) return "rider";
  if (category.includes("Buyer")) return "products";
  return fallback;
}
function stripHtmlTags(raw) {
  return String(raw || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/\s+/g, " ").trim();
}
function parseSingleSeoTextBlock(block, opts = {}) {
  const normalized = block.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trim();
  if (!normalized) return null;
  const meta = {};
  let bodyContent = normalized;
  const fmMatch = normalized.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (fmMatch) {
    const fmLines = fmMatch[1].split("\n");
    for (const line of fmLines) {
      const colonIdx = line.indexOf(":");
      if (colonIdx > 0) {
        const key = line.slice(0, colonIdx).trim().toLowerCase();
        let val = line.slice(colonIdx + 1).trim();
        if (val.startsWith('"') && val.endsWith('"') || val.startsWith("'") && val.endsWith("'")) {
          val = val.slice(1, -1);
        }
        meta[key] = val;
      }
    }
    bodyContent = fmMatch[2].trim();
  }
  const lines = bodyContent.split("\n");
  let title = meta.title || "";
  const introParagraphs = [];
  const sections = [];
  const takeaways = [];
  let currentSection = null;
  let inTakeaways = false;
  let paragraphBuffer = [];
  const splitMdTableRow = (rowLine) => rowLine.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
  const isMdTableSeparator = (rowLine) => {
    const trimmed = rowLine.trim();
    if (!trimmed.includes("|")) return false;
    const cells = splitMdTableRow(trimmed);
    return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
  };
  const flushParagraph = () => {
    if (paragraphBuffer.length === 0) return;
    const joined = paragraphBuffer.join(" ").replace(/\s+/g, " ").trim();
    paragraphBuffer = [];
    if (!joined) return;
    if (inTakeaways) {
      takeaways.push(joined);
    } else if (currentSection) {
      currentSection.body.push(joined);
    } else {
      introParagraphs.push(joined);
    }
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      flushParagraph();
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && isMdTableSeparator(lines[i + 1])) {
      flushParagraph();
      const headers = splitMdTableRow(line);
      const rows = [];
      let j = i + 2;
      while (j < lines.length && lines[j].trim().includes("|")) {
        const parsedRow = splitMdTableRow(lines[j]);
        if (parsedRow.some((cell) => cell.length > 0)) {
          rows.push(parsedRow);
        }
        j += 1;
      }
      if (headers.length > 0 && rows.length > 0) {
        if (!currentSection) {
          currentSection = { heading: "Comparison & Data Breakdown", body: [] };
        }
        if (!currentSection.table) {
          currentSection.table = { headers, rows };
        } else {
          sections.push({ ...currentSection });
          currentSection = {
            heading: `${currentSection.heading} \u2014 Data Table`,
            body: [],
            table: { headers, rows }
          };
        }
      }
      i = j - 1;
      continue;
    }
    if (!currentSection && introParagraphs.length === 0 && /^(seo\s*title|meta\s*title|meta\s*description|keywords|focus\s*keyword|category|author|slug|image|cover\s*image|thumbnail)\s*:/i.test(line)) {
      const idx = line.indexOf(":");
      const k = line.slice(0, idx).trim().toLowerCase().replace(/[\s_]+/g, "");
      const v = line.slice(idx + 1).trim();
      if (k === "seotitle" || k === "metatitle") meta.seotitle = v;
      else if (k === "metadescription") meta.seodescription = v;
      else if (k === "keywords" || k === "focuskeyword") meta.keywords = v;
      else if (k === "category") meta.category = v;
      else if (k === "author") meta.author = v;
      else if (k === "slug") meta.slug = v;
      else if (k === "image" || k === "coverimage" || k === "thumbnail") meta.image = v;
      continue;
    }
    const mdImgMatch = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/);
    if (mdImgMatch) {
      const altText = mdImgMatch[1]?.trim();
      const imgSrc = mdImgMatch[2]?.trim();
      if (!meta.image && !currentSection) {
        meta.image = imgSrc;
      } else if (currentSection && !currentSection.image) {
        currentSection.image = imgSrc;
        if (altText) currentSection.imageCaption = altText;
      } else if (!meta.image) {
        meta.image = imgSrc;
      }
      continue;
    }
    if (/^#\s+/.test(line)) {
      flushParagraph();
      if (!title) {
        title = line.replace(/^#\s+/, "").trim();
      } else {
        if (currentSection && (currentSection.body.length > 0 || currentSection.table || currentSection.image)) {
          sections.push(currentSection);
        }
        currentSection = { heading: line.replace(/^#\s+/, "").trim(), body: [] };
        inTakeaways = false;
      }
      continue;
    }
    if (/^#{2,3}\s+/.test(line)) {
      flushParagraph();
      const headingText = line.replace(/^#{2,3}\s+/, "").trim();
      if (/^(key\s+takeaways|takeaways|summary\s+points)/i.test(headingText)) {
        if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
          sections.push(currentSection);
        }
        currentSection = null;
        inTakeaways = true;
      } else {
        inTakeaways = false;
        if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
          sections.push(currentSection);
        }
        currentSection = { heading: headingText, body: [] };
      }
      continue;
    }
    if (/^(key\s+takeaways|takeaways)\s*:?$/i.test(line)) {
      flushParagraph();
      if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
        sections.push(currentSection);
      }
      currentSection = null;
      inTakeaways = true;
      continue;
    }
    if (/^(tip|callout|pro\s*tip|note)\s*:/i.test(line)) {
      flushParagraph();
      const calloutText = line.replace(/^(tip|callout|pro\s*tip|note)\s*:/i, "").trim();
      if (currentSection) {
        currentSection.callout = calloutText;
      } else {
        sections.push({
          heading: "Key Note",
          body: [calloutText],
          callout: calloutText
        });
      }
      continue;
    }
    if (/^[-*•]\s+/.test(line)) {
      flushParagraph();
      const bullet = line.replace(/^[-*•]\s+/, "").trim();
      if (inTakeaways) {
        takeaways.push(bullet);
      } else if (currentSection) {
        currentSection.body.push(`\u2022 ${bullet}`);
      } else {
        introParagraphs.push(`\u2022 ${bullet}`);
      }
      continue;
    }
    if (/^\d+[.)]\s+[A-Z0-9][^.!?]{3,75}$/.test(line) && line.split(/\s+/).length <= 10) {
      flushParagraph();
      inTakeaways = false;
      if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
        sections.push(currentSection);
      }
      currentSection = { heading: line, body: [] };
      continue;
    }
    if (!title && introParagraphs.length === 0 && !currentSection && line.length <= 130) {
      title = line;
      continue;
    }
    paragraphBuffer.push(line);
  }
  flushParagraph();
  if (currentSection && (currentSection.body.length > 0 || currentSection.callout || currentSection.table || currentSection.image)) {
    sections.push(currentSection);
  }
  if (!title && opts.filename) {
    title = opts.filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim();
  }
  if (!title) return null;
  const baseName = opts.filename ? opts.filename.replace(/\.[^.]+$/, "") : "";
  const id = slugifyBlogId(meta.slug || meta.id || baseName || title, "blog");
  const category = mapBlogCategory(meta.category || opts.defaultCategory || `${title} ${bodyContent.slice(0, 250)}`);
  const wordCount = bodyContent.split(/\s+/).filter(Boolean).length;
  const computedReadTime = `${Math.max(2, Math.ceil(wordCount / 200))} min read`;
  const readTime = meta.readtime || meta["read_time"] || computedReadTime;
  const introText = introParagraphs.join(" ").trim() || sections[0]?.body[0] || meta.description || meta.excerpt || title;
  const excerptRaw = meta.excerpt || meta.description || opts.seoDescription || introText;
  const excerpt = excerptRaw.length > 260 ? `${excerptRaw.slice(0, 257).trimEnd()}...` : excerptRaw;
  const finalSections = sections.length > 0 ? sections.map((sec) => ({
    heading: sec.heading,
    body: sec.body.length > 0 ? sec.body : sec.table || sec.image ? [] : [introText],
    ...sec.callout ? { callout: sec.callout } : {},
    ...sec.table ? { table: sec.table } : {},
    ...sec.image ? { image: sec.image } : {},
    ...sec.image && sec.imageCaption ? { imageCaption: sec.imageCaption } : {}
  })) : [
    {
      heading: "Detailed Overview",
      body: introParagraphs.length > 0 ? introParagraphs : [excerpt]
    }
  ];
  const metaTakeaways = meta.takeaways ? meta.takeaways.split("|").map((t) => t.trim()).filter(Boolean) : [];
  const finalTakeaways = takeaways.length > 0 ? takeaways : metaTakeaways.length > 0 ? metaTakeaways : [excerpt];
  const candidateTool = meta.relatedtool || meta.tool || opts.relatedTool || inferToolFromCategory(category);
  const relatedTool = VALID_TOOLS.has(candidateTool) ? candidateTool : "savings";
  const seoTitle = (opts.seoTitle || meta.seotitle || meta["seo_title"] || title).trim();
  const seoDescription = (opts.seoDescription || meta.seodescription || meta["seo_description"] || meta.description || excerpt).trim();
  const seoKeywords = (opts.seoKeywords || meta.keywords || meta.seokeywords || "").trim();
  const coverImage = (meta.coverimage || meta["cover_image"] || meta.image || meta.thumbnail || "").trim() || void 0;
  return {
    id,
    title,
    excerpt,
    category,
    readTime,
    date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "short", year: "numeric" }),
    author: opts.author || meta.author || "goinfoEV Editorial Team",
    relatedTool,
    relatedToolLabel: meta.relatedtoollabel || "Open Related EV Tool",
    featured: meta.featured === "true" || meta.featured === "1",
    ...seoTitle ? { seoTitle } : {},
    ...seoDescription ? { seoDescription } : {},
    ...seoKeywords ? { seoKeywords } : {},
    ...coverImage ? { coverImage } : {},
    content: {
      introduction: introText,
      sections: finalSections,
      takeaways: finalTakeaways
    }
  };
}
function parseSeoTextToBlogs(rawText, opts = {}) {
  const chunks = rawText.split(/^\s*(?:===ARTICLE===|---ARTICLE---)\s*$/gim).map((c) => c.trim()).filter(Boolean);
  return chunks.map(
    (chunk, idx) => parseSingleSeoTextBlock(chunk, {
      ...opts,
      filename: chunks.length > 1 ? void 0 : opts.filename,
      ...chunks.length > 1 && idx > 0 ? { seoTitle: void 0, seoDescription: void 0 } : {}
    })
  ).filter((b) => Boolean(b));
}
function parseHtmlFileToBlog(rawHtml, opts = {}) {
  const cleaned = String(rawHtml || "").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  const titleMatch = cleaned.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescMatch = cleaned.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) || cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const metaKeyMatch = cleaned.match(/<meta[^>]+name=["']keywords["'][^>]+content=["']([^"']+)["']/i) || cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']keywords["']/i);
  const ogImageMatch = cleaned.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) || cleaned.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
  const firstImgMatch = cleaned.match(/<img[^>]+src=["']([^"']+)["']/i);
  const withTablesAndImages = cleaned.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, tableInner) => {
    const trMatches = Array.from(tableInner.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi));
    if (trMatches.length === 0) return "\n";
    const parsedRows = trMatches.map((m) => {
      const cells = Array.from(m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)).map(
        (c) => stripHtmlTags(c[1]).replace(/\|/g, "/")
      );
      return cells;
    }).filter((r) => r.length > 0);
    if (parsedRows.length < 2) return "\n";
    const colCount = Math.max(...parsedRows.map((r) => r.length));
    const padRow = (r) => Array.from({ length: colCount }, (_2, i) => r[i] || "");
    const headerLine = `| ${padRow(parsedRows[0]).join(" | ")} |`;
    const sepLine = `| ${Array.from({ length: colCount }, () => "---").join(" | ")} |`;
    const bodyLines = parsedRows.slice(1).map((r) => `| ${padRow(r).join(" | ")} |`);
    return `

${headerLine}
${sepLine}
${bodyLines.join("\n")}

`;
  }).replace(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi, (fullTag, src) => {
    const altMatch = fullTag.match(/alt=["']([^"']*)["']/i);
    const alt = altMatch ? stripHtmlTags(altMatch[1]) : "EV Infographic";
    return `
![${alt}](${src})
`;
  });
  const pseudoMd = withTablesAndImages.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, inner) => `
# ${stripHtmlTags(inner)}

`).replace(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi, (_, inner) => `
## ${stripHtmlTags(inner)}

`).replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => `
- ${stripHtmlTags(inner)}
`).replace(/<\/?(p|div|section|article|br)[^>]*>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/\n{3,}/g, "\n\n");
  const safeTitle = titleMatch ? stripHtmlTags(titleMatch[1]) : void 0;
  const safeDesc = metaDescMatch ? stripHtmlTags(metaDescMatch[1]) : void 0;
  const safeKeywords = metaKeyMatch ? stripHtmlTags(metaKeyMatch[1]) : void 0;
  const extractedCover = (firstImgMatch?.[1] || ogImageMatch?.[1] || "").trim() || void 0;
  const parsed = parseSingleSeoTextBlock(pseudoMd, {
    ...opts,
    seoTitle: opts.seoTitle || safeTitle,
    seoDescription: opts.seoDescription || safeDesc,
    seoKeywords: opts.seoKeywords || safeKeywords
  });
  if (parsed && extractedCover && !parsed.coverImage) {
    parsed.coverImage = extractedCover;
  }
  return parsed;
}
function parseSimpleCsvRecords(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const cleanText = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
      i += 1;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  const out = [];
  for (let r = 1; r < rows.length; r++) {
    const values = rows[r];
    const rec = {};
    headers.forEach((h, idx) => {
      if (h) rec[h] = values[idx] ?? "";
    });
    out.push(rec);
  }
  return out;
}
function splitPipeOrLines(val) {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val !== "string") return [];
  if (val.includes("|")) {
    return val.split("|").map((s) => s.trim()).filter(Boolean);
  }
  return val.split(/\n+/).map((s) => s.trim()).filter(Boolean);
}
function normalizeBlogObject(raw, fallbackCategory) {
  const title = String(raw.title || raw.Title || "").trim();
  if (!title) return null;
  const id = slugifyBlogId(String(raw.id || raw.slug || title), "blog");
  const excerpt = String(raw.excerpt || raw.summary || raw.Excerpt || title).trim();
  const category = String(raw.category || raw.Category || fallbackCategory || "\u{1F6F5} Buyer Guides").trim();
  const readTime = String(raw.readTime || raw.read_time || "5 min read").trim();
  const author = String(raw.author || raw.Author || "goinfoEV Editorial Team").trim();
  const date = String(raw.date || "").trim() || (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const rawTool = String(raw.relatedTool || raw.related_tool || "savings").trim();
  const relatedTool = VALID_TOOLS.has(rawTool) ? rawTool : "savings";
  const relatedToolLabel = String(raw.relatedToolLabel || raw.related_tool_label || "Open EV Calculator").trim();
  const intro = String(
    raw.content?.introduction || raw.introduction || raw.intro || excerpt
  ).trim();
  let sections = [];
  if (Array.isArray(raw.content?.sections) && raw.content.sections.length > 0) {
    sections = raw.content.sections.map((s) => ({
      heading: String(s.heading || "Key Details").trim(),
      body: Array.isArray(s.body) ? s.body.map((p) => String(p).trim()).filter(Boolean) : [String(s.body || s.content || intro).trim()],
      ...s.callout ? { callout: String(s.callout).trim() } : {},
      ...s.table ? { table: s.table } : {},
      ...s.image ? { image: String(s.image).trim() } : {},
      ...s.imageCaption ? { imageCaption: String(s.imageCaption).trim() } : {}
    }));
  } else if (Array.isArray(raw.sections) && raw.sections.length > 0) {
    sections = raw.sections.map((s) => ({
      heading: String(s.heading || "Key Details").trim(),
      body: Array.isArray(s.body) ? s.body.map((p) => String(p).trim()).filter(Boolean) : [String(s.body || s.content || intro).trim()],
      ...s.callout ? { callout: String(s.callout).trim() } : {},
      ...s.table ? { table: s.table } : {},
      ...s.image ? { image: String(s.image).trim() } : {},
      ...s.imageCaption ? { imageCaption: String(s.imageCaption).trim() } : {}
    }));
  } else {
    const h1 = String(raw.section1Heading || raw.sectionHeading || "Detailed Breakdown").trim();
    const b1 = String(raw.section1Body || raw.body || raw.content_body || intro).trim();
    const callout = String(raw.callout || "").trim();
    sections.push({
      heading: h1,
      body: b1.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
      ...callout ? { callout } : {}
    });
    const h2 = String(raw.section2Heading || "").trim();
    const b2 = String(raw.section2Body || "").trim();
    if (h2 || b2) {
      sections.push({
        heading: h2 || "Additional Recommendations",
        body: (b2 || intro).split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
      });
    }
  }
  const takeaways = splitPipeOrLines(raw.content?.takeaways || raw.takeaways);
  const seoTitle = String(raw.seoTitle || raw.seo_title || "").trim() || void 0;
  const seoDescription = String(raw.seoDescription || raw.seo_description || "").trim() || void 0;
  const seoKeywords = String(raw.seoKeywords || raw.seo_keywords || raw.keywords || "").trim() || void 0;
  const coverImage = String(raw.coverImage || raw.cover_image || raw.image || raw.thumbnail || "").trim() || void 0;
  return {
    id,
    title,
    excerpt,
    category,
    readTime,
    date,
    author,
    relatedTool,
    relatedToolLabel,
    featured: Boolean(raw.featured === true || raw.featured === "true" || raw.featured === "1"),
    ...seoTitle ? { seoTitle } : {},
    ...seoDescription ? { seoDescription } : {},
    ...seoKeywords ? { seoKeywords } : {},
    ...coverImage ? { coverImage } : {},
    content: {
      introduction: intro,
      sections,
      takeaways: takeaways.length > 0 ? takeaways : [excerpt]
    }
  };
}
var MAX_ZIP_FILES = 1e3;
var MAX_ENTRY_BYTES = 50 * 1024 * 1024;
var MAX_IMAGE_ENTRY_BYTES = 50 * 1024 * 1024;
var MAX_TOTAL_UNCOMPRESSED_BYTES = 150 * 1024 * 1024;
var ALLOWED_ZIP_EXTENSIONS = /* @__PURE__ */ new Set([".txt", ".md", ".markdown", ".json", ".csv", ".html", ".htm"]);
var ALLOWED_ZIP_IMAGE_EXTENSIONS = /* @__PURE__ */ new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);
function uint8ToBase64(bytes) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }
  let binary = "";
  const chunkSize = 32768;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}
function extToImageMime(ext) {
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  return "image/jpeg";
}
function normalizeZipRelPath(raw) {
  return raw.replace(/^\.\//, "").replace(/^\/+/, "").replace(/\\/g, "/").split("?")[0].split("#")[0].trim().toLowerCase();
}
async function extractBlogsFromZipData(data, opts = {}) {
  const items = [];
  const processedFiles = [];
  const skippedFiles = [];
  let zip;
  try {
    zip = await import_jszip.default.loadAsync(data);
  } catch {
    return {
      items: [],
      processedFiles: [],
      skippedFiles: [],
      matchedImagesCount: 0,
      error: "Invalid or corrupted .ZIP archive."
    };
  }
  const entries = Object.values(zip.files);
  let totalBytes = 0;
  const hasUnsafePath = (name) => name.includes("..") || name.startsWith("/") || name.includes("\\") || name.includes("\0");
  const imagesByPath = /* @__PURE__ */ new Map();
  const imagesByFilename = /* @__PURE__ */ new Map();
  const imagesByStem = /* @__PURE__ */ new Map();
  const articleEntries = [];
  for (const entry of entries) {
    if (entry.dir) continue;
    const entryName = entry.name || "";
    const origName = entry.unsafeOriginalName || entryName;
    const baseName = entryName.split("/").pop() || "";
    if (entryName.startsWith("__MACOSX/") || baseName.startsWith(".")) {
      continue;
    }
    if (hasUnsafePath(entryName) || hasUnsafePath(origName)) {
      skippedFiles.push({ name: origName, reason: "Unsafe entry path rejected" });
      continue;
    }
    const dotIdx = baseName.lastIndexOf(".");
    const ext = dotIdx >= 0 ? baseName.slice(dotIdx).toLowerCase() : "";
    if (ALLOWED_ZIP_IMAGE_EXTENSIONS.has(ext)) {
      const imgBytes = await entry.async("uint8array");
      if (imgBytes.byteLength > MAX_IMAGE_ENTRY_BYTES) {
        skippedFiles.push({ name: entryName, reason: "Image exceeds 50 MB limit" });
        continue;
      }
      totalBytes += imgBytes.byteLength;
      if (totalBytes > MAX_TOTAL_UNCOMPRESSED_BYTES) {
        return {
          items,
          processedFiles,
          skippedFiles: [
            ...skippedFiles,
            { name: entryName, reason: "Archive uncompressed size exceeds 150 MB safety limit" }
          ],
          matchedImagesCount: 0,
          error: "ZIP archive exceeds 150 MB uncompressed safety limit."
        };
      }
      const dataUrl = `data:${extToImageMime(ext)};base64,${uint8ToBase64(imgBytes)}`;
      const normPath = normalizeZipRelPath(entryName);
      const normBase = baseName.toLowerCase();
      const stem = slugifyBlogId(baseName.slice(0, dotIdx), "img");
      imagesByPath.set(normPath, dataUrl);
      imagesByFilename.set(normBase, dataUrl);
      imagesByStem.set(stem, dataUrl);
      continue;
    }
    if (!ALLOWED_ZIP_EXTENSIONS.has(ext)) {
      skippedFiles.push({ name: entryName, reason: `Unsupported file type (${ext || "none"})` });
      continue;
    }
    articleEntries.push({ entry, entryName, baseName, ext });
  }
  const nonIndexEntries = articleEntries.filter(
    (item) => !/^index\.html?$/i.test(item.baseName)
  );
  const entriesToProcess = nonIndexEntries.length > 0 ? nonIndexEntries : articleEntries;
  if (nonIndexEntries.length > 0) {
    for (const skippedIdx of articleEntries.filter((item) => /^index\.html?$/i.test(item.baseName))) {
      skippedFiles.push({
        name: skippedIdx.entryName,
        reason: "Bundle index page skipped (individual blog articles imported)"
      });
    }
  }
  let matchedImagesCount = 0;
  const resolveZipImageRef = (rawRef, fallbackStem) => {
    if (rawRef) {
      if (/^https?:\/\//i.test(rawRef) || rawRef.startsWith("data:") || rawRef.startsWith("/uploads/")) {
        return rawRef;
      }
      const normRef = normalizeZipRelPath(rawRef);
      const refBase = normRef.split("/").pop() || normRef;
      const refDot = refBase.lastIndexOf(".");
      const refStem = slugifyBlogId(refDot >= 0 ? refBase.slice(0, refDot) : refBase, "img");
      const hit = imagesByPath.get(normRef) || imagesByFilename.get(refBase) || imagesByStem.get(refStem);
      if (hit) return hit;
    }
    if (fallbackStem) {
      return imagesByStem.get(slugifyBlogId(fallbackStem, "img"));
    }
    return void 0;
  };
  const attachZipCoverImage = (post, fileStem) => {
    const resolvedCover = resolveZipImageRef(post.coverImage, post.id) || (fileStem ? resolveZipImageRef(void 0, fileStem) : void 0);
    if (resolvedCover) {
      matchedImagesCount += 1;
    }
    const updatedSections = post.content.sections.map((sec) => {
      if (!sec.image) return sec;
      const resolvedSec = resolveZipImageRef(sec.image);
      if (resolvedSec) {
        if (resolvedSec !== sec.image) matchedImagesCount += 1;
        return { ...sec, image: resolvedSec };
      }
      const { image: _dropped, imageCaption: _droppedCap, ...restSec } = sec;
      return restSec;
    });
    const nextPost = {
      ...post,
      content: {
        ...post.content,
        sections: updatedSections
      }
    };
    if (resolvedCover) {
      return { ...nextPost, coverImage: resolvedCover };
    }
    if (nextPost.coverImage && !/^https?:\/\//i.test(nextPost.coverImage) && !nextPost.coverImage.startsWith("data:") && !nextPost.coverImage.startsWith("/")) {
      const { coverImage: _unused, ...rest } = nextPost;
      return rest;
    }
    return nextPost;
  };
  for (const { entry, entryName, baseName, ext } of entriesToProcess) {
    if (processedFiles.length >= MAX_ZIP_FILES) {
      skippedFiles.push({ name: entryName, reason: `Archive limit (${MAX_ZIP_FILES} files) reached` });
      continue;
    }
    const contentBytes = await entry.async("uint8array");
    if (contentBytes.byteLength > MAX_ENTRY_BYTES) {
      skippedFiles.push({ name: entryName, reason: "File exceeds 50 MB limit" });
      continue;
    }
    totalBytes += contentBytes.byteLength;
    if (totalBytes > MAX_TOTAL_UNCOMPRESSED_BYTES) {
      return {
        items,
        processedFiles,
        skippedFiles: [
          ...skippedFiles,
          { name: entryName, reason: "Archive uncompressed size exceeds 150 MB safety limit" }
        ],
        matchedImagesCount,
        error: "ZIP archive exceeds 150 MB uncompressed safety limit."
      };
    }
    const text = new TextDecoder("utf-8", { fatal: false }).decode(contentBytes);
    const folderParts = entryName.split("/");
    const folderHint = folderParts.length > 1 ? folderParts.slice(0, -1).join(" ") : void 0;
    const resolvedCategory = folderHint ? mapBlogCategory(folderHint) : opts.defaultCategory;
    const dotIdx = baseName.lastIndexOf(".");
    const fileStem = dotIdx >= 0 ? baseName.slice(0, dotIdx) : baseName;
    if (ext === ".json") {
      try {
        const parsed = JSON.parse(text);
        const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.blogs) ? parsed.blogs : Array.isArray(parsed?.posts) ? parsed.posts : Array.isArray(parsed?.articles) ? parsed.articles : [parsed];
        let added = 0;
        for (const row of arr) {
          const norm = normalizeBlogObject(row, resolvedCategory);
          if (norm) {
            items.push(attachZipCoverImage(norm, fileStem));
            added += 1;
          }
        }
        if (added > 0) processedFiles.push(entryName);
        else skippedFiles.push({ name: entryName, reason: "No valid JSON blog objects" });
      } catch {
        skippedFiles.push({ name: entryName, reason: "Invalid JSON syntax" });
      }
    } else if (ext === ".csv") {
      const rows = parseSimpleCsvRecords(text);
      let added = 0;
      for (const row of rows) {
        const norm = normalizeBlogObject(row, resolvedCategory);
        if (norm) {
          items.push(attachZipCoverImage(norm, fileStem));
          added += 1;
        }
      }
      if (added > 0) processedFiles.push(entryName);
      else skippedFiles.push({ name: entryName, reason: "No valid CSV blog rows" });
    } else if (ext === ".html" || ext === ".htm") {
      const blog = parseHtmlFileToBlog(text, {
        filename: baseName,
        defaultCategory: resolvedCategory,
        author: opts.author,
        relatedTool: opts.relatedTool
      });
      if (blog) {
        items.push(attachZipCoverImage(blog, fileStem));
        processedFiles.push(entryName);
      } else {
        skippedFiles.push({ name: entryName, reason: "Empty or unreadable HTML content" });
      }
    } else {
      const blogs = parseSeoTextToBlogs(text, {
        filename: baseName,
        defaultCategory: resolvedCategory,
        author: opts.author,
        relatedTool: opts.relatedTool
      });
      if (blogs.length > 0) {
        items.push(...blogs.map((b) => attachZipCoverImage(b, fileStem)));
        processedFiles.push(entryName);
      } else {
        skippedFiles.push({ name: entryName, reason: "No readable article content found" });
      }
    }
  }
  return { items, processedFiles, skippedFiles, matchedImagesCount };
}

// src/seo/seoConfig.ts
var PAGE_H1_HEADINGS = {
  home: "Electric Vehicle Calculators, Range & Fleet Guide for Pakistan",
  ev: "Browse Electric Bikes & Scooters in Pakistan",
  products: "Pakistan Electric Vehicle Fleet Catalog & Specifications",
  comparison: "Compare Electric Bikes & Scooters Side-by-Side",
  range: "Real-World EV Range & Speed Estimator",
  charging: "EV Charging Cost & Electricity Tariff Calculator",
  battery: "EV Battery Health & State of Health (SOH) Tracker",
  savings: "EV vs Petrol Savings & Payback Calculator",
  solar: "Solar EV Charging & Panel Sizing Calculator",
  rider: "Delivery & Gig Rider EV Profit Calculator",
  "charging-stations": "EV Charging Stations & Dealership Directory",
  blogs: "EV Guides, Battery Tips & Market Insights",
  content: "EV Buyer Checklists, Battery Chemistry & FAQs",
  about: "About the GoInfoEV Research Platform",
  contact: "Contact GoInfoEV Support & Partnerships",
  admin: "GoInfoEV Platform Administration",
  "user-dashboard": "Account & Subscription Overview"
};
var MONTH_NAME_MAP = {
  jan: "01",
  january: "01",
  feb: "02",
  february: "02",
  mar: "03",
  march: "03",
  apr: "04",
  april: "04",
  may: "05",
  jun: "06",
  june: "06",
  jul: "07",
  july: "07",
  aug: "08",
  august: "08",
  sep: "09",
  sept: "09",
  september: "09",
  oct: "10",
  october: "10",
  nov: "11",
  november: "11",
  dec: "12",
  december: "12"
};
function parseDateToIso(raw) {
  const s = String(raw || "").trim();
  if (!s) return void 0;
  const isoMatch = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    if (Number(m) >= 1 && Number(m) <= 12 && Number(d) >= 1 && Number(d) <= 31) {
      return `${y}-${m}-${d}`;
    }
  }
  const dmyMatch = s.match(/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/);
  if (dmyMatch) {
    const month = MONTH_NAME_MAP[dmyMatch[2].toLowerCase()];
    if (month) {
      const day = dmyMatch[1].padStart(2, "0");
      return `${dmyMatch[3]}-${month}-${day}`;
    }
  }
  const mdyMatch = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (mdyMatch) {
    const month = MONTH_NAME_MAP[mdyMatch[1].toLowerCase()];
    if (month) {
      const day = mdyMatch[2].padStart(2, "0");
      return `${mdyMatch[3]}-${month}-${day}`;
    }
  }
  const myMatch = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (myMatch) {
    const month = MONTH_NAME_MAP[myMatch[1].toLowerCase()];
    if (month) {
      return `${myMatch[2]}-${month}-01`;
    }
  }
  const parsed = Date.parse(s);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().split("T")[0];
  }
  return void 0;
}
function cleanPlainTextForSchema(raw) {
  return String(raw || "").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function extractBlogFaqs(post) {
  const results = [];
  const seen = /* @__PURE__ */ new Set();
  const pushPair = (qRaw, aRaw) => {
    const question = cleanPlainTextForSchema(qRaw);
    const answer = cleanPlainTextForSchema(aRaw);
    if (question.length < 4 || answer.length < 4) return;
    const key = question.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    results.push({ question, answer });
  };
  const explicitLists = [post.faqs, post.faq, post.content?.faqs, post.content?.faq];
  for (const list of explicitLists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || typeof item !== "object") continue;
      pushPair(item.question ?? item.q, item.answer ?? item.a);
    }
  }
  if (results.length > 0) return results;
  const sections = Array.isArray(post.content?.sections) ? post.content.sections : [];
  for (const sec of sections) {
    const heading = String(sec?.heading || "").trim();
    if (!/\b(faq|faqs|frequently asked questions)\b/i.test(heading)) continue;
    if (sec.table && Array.isArray(sec.table.rows)) {
      for (const row of sec.table.rows) {
        if (Array.isArray(row) && row.length >= 2) {
          const qText = cleanPlainTextForSchema(row[0]);
          if (qText.includes("?")) {
            pushPair(qText, row[1]);
          }
        }
      }
    }
    const body = Array.isArray(sec.body) ? sec.body : [];
    for (let i = 0; i < body.length; i += 1) {
      const line = String(body[i] || "").trim();
      if (!line) continue;
      const inlineQA = line.match(/^Q[:.)]\s*(.+?)\s+(?:A[:.)])\s*(.+)$/i);
      if (inlineQA) {
        pushPair(inlineQA[1], inlineQA[2]);
        continue;
      }
      const qOnly = line.match(/^(?:Q[:.)]\s*)?([^?]+\?)\s*(.+)?$/i);
      if (qOnly) {
        const question = qOnly[1].replace(/^[*_\s]+|[*_\s]+$/g, "");
        let answer = (qOnly[2] || "").replace(/^A[:.)]\s*/i, "").trim();
        if (!answer && i + 1 < body.length) {
          const nextLine = String(body[i + 1] || "").trim();
          if (nextLine && !nextLine.endsWith("?")) {
            answer = nextLine.replace(/^A[:.)]\s*/i, "").trim();
            i += 1;
          }
        }
        if (answer) pushPair(question, answer);
      }
    }
  }
  return results;
}
function getDistinctBlogHeading(articleTitle, pageTitle) {
  const cleanArticle = String(articleTitle || "").replace(/\s+/g, " ").trim();
  const cleanPage = String(pageTitle || "").replace(/\s+/g, " ").trim();
  if (!cleanArticle) return "EV Guide & Research Article";
  if (cleanArticle.toLowerCase() !== cleanPage.toLowerCase()) {
    return cleanArticle;
  }
  const withoutBrand = cleanArticle.replace(/\s*[|–-]\s*goinfoev\s*$/i, "").trim();
  if (withoutBrand && withoutBrand.toLowerCase() !== cleanPage.toLowerCase()) {
    return withoutBrand;
  }
  return `${cleanArticle} \u2014 Full Guide`;
}
function pruneEmptySchema(value) {
  if (value === null || value === void 0) return void 0;
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? trimmed : void 0;
  }
  if (Array.isArray(value)) {
    const filtered = value.map((item) => pruneEmptySchema(item)).filter((item) => item !== void 0);
    return filtered.length > 0 ? filtered : void 0;
  }
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const cleaned = pruneEmptySchema(v);
      if (cleaned !== void 0) {
        out[k] = cleaned;
      }
    }
    return Object.keys(out).length > 0 ? out : void 0;
  }
  return value;
}
var SITE_NAME = "GoInfoEV";
var CANONICAL_ORIGIN = "https://goinfoev.orinexai.com";
var DEFAULT_OG_IMAGE_PATH = "/og-image.jpg";
function resolveOgImageUrl(rawPath, origin) {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, "");
  const trimmed = (rawPath || "").trim();
  if (!trimmed || trimmed.startsWith("data:")) {
    return `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const prefixed = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${cleanOrigin}${prefixed}`;
}
function clampTitle(raw, suffix = " | GoInfoEV") {
  const clean = raw.replace(/\s+/g, " ").trim();
  const full = /goinfoev/i.test(clean) ? clean : `${clean}${suffix}`;
  if (full.length <= 68) return full;
  const maxBase = Math.max(20, 68 - suffix.length - 1);
  return `${clean.slice(0, maxBase).trim()}\u2026${suffix}`;
}
function clampProductTitle(fullName) {
  const cleanName = fullName.replace(/\s+/g, " ").trim();
  const withYear = `${cleanName} Price in Pakistan 2026 | GoInfoEV`;
  if (withYear.length <= 72) return withYear;
  const withoutYear = `${cleanName} Price in Pakistan | GoInfoEV`;
  if (withoutYear.length <= 72) return withoutYear;
  const suffix = " Price in Pakistan | GoInfoEV";
  const maxBase = Math.max(16, 72 - suffix.length - 1);
  return `${cleanName.slice(0, maxBase).trim()}\u2026${suffix}`;
}
function clampDescription(raw, fallbackTail = " Explore specs and free EV tools on GoInfoEV.") {
  let clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length < 120) {
    clean = `${clean}${fallbackTail}`.replace(/\s+/g, " ").trim();
  }
  if (clean.length <= 165) return clean;
  return `${clean.slice(0, 162).trimEnd()}...`;
}
var HOME_FAQS = [
  {
    q: "How much does it cost to charge an electric bike per 100 km in Pakistan and globally?",
    a: "A typical 2.2 kWh electric bike or scooter uses about 2.4 to 2.6 kWh from the wall for 80 to 100 km of real-world riding. In Pakistan (at Rs 35\u201355/unit), a full charge costs Rs 85\u2013145; globally (at $0.15/kWh), it costs roughly $0.38 per 100 km\u2014around 75% to 85% cheaper than petrol."
  },
  {
    q: "Which EV battery chemistry is best for hot climates: LFP, NMC, or Graphene?",
    a: "Lithium Iron Phosphate (LiFePO4 / LFP) is the top choice for 40\xB0C\u201348\xB0C summer climates in Pakistan, the Middle East, and South Asia, delivering 2,500\u20134,000 cycles (6\u20139 years) with superior thermal stability compared to Graphene (800\u20131,200 cycles) and NMC (1,200\u20131,800 cycles)."
  },
  {
    q: "How much monthly money can delivery riders save by switching from a 70cc petrol bike to an EV?",
    a: "Riding 1,500 to 2,500 km per month on a 70cc or 125cc petrol motorcycle typically costs Rs 10,500 to Rs 18,000 in fuel plus Rs 1,500\u20132,500 in engine oil and tuning. Switching to an electric two-wheeler cuts monthly energy costs by 75%+, often paying back the vehicle price in 12 to 20 months."
  },
  {
    q: "Can I charge an electric scooter or EV motorcycle directly from home solar panels?",
    a: "Yes. A 1 kW to 3 kW solar PV setup with a pure sine wave inverter easily covers daily 2\u20133 kWh electric bike charging, enabling near-zero running cost via daytime solar charging or net-metering."
  }
];
function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };
}
function buildBaseSchemas(origin) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "GoInfoEV \u2013 EV Calculators & Fleet Analytics",
      url: origin,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      inLanguage: ["en", "ur"],
      description: "Compare 200+ electric bikes & scooters, estimate real-world EV range, charging costs, petrol fuel savings, solar sizing, and battery health.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "GoInfoEV",
      url: origin,
      potentialAction: {
        "@type": "SearchAction",
        target: `${origin}/products?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "GoInfoEV",
      url: origin,
      logo: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
      email: "Hamdan7394@gmail.com",
      areaServed: ["PK", "Global"]
    }
  ];
}
var STATIC_ROUTE_SEO = {
  home: {
    title: "GoInfoEV \u2013 EV Calculators, Range & Fleet Guide Pakistan 2026",
    description: "Compare 200+ EV bikes & scooters in Pakistan and worldwide. Calculate EV vs petrol savings, charging costs, range & solar sizing free.",
    keywords: "GoInfoEV, electric bike price in Pakistan, EV vs petrol savings calculator, EV charging cost calculator, EV range estimator, solar EV charging, LFP electric scooter",
    canonicalPath: "/",
    robots: "index, follow",
    ogType: "website"
  },
  ev: {
    title: "Electric Bikes & Scooters Price in Pakistan 2026 | GoInfoEV",
    description: "Browse 200+ electric bikes and scooters in Pakistan with 2026 prices, real-world range, top speed, LFP & graphene battery specs on GoInfoEV.",
    keywords: "electric bikes Pakistan 2026, electric scooter prices Pakistan, Crown Electric, Evee, YADEA, REVOO, VLEKTRA, MS Jaguar, Jolta EV",
    canonicalPath: "/ev",
    robots: "index, follow",
    ogType: "website"
  },
  products: {
    title: "EV Bikes & Scooters Catalog | 2026 Specs & Prices \u2013 GoInfoEV",
    description: "Browse 200+ electric bikes and scooters with verified prices, LFP & graphene battery specs, real-world range, top speed, and motor power on GoInfoEV.",
    keywords: "Pakistan EV bikes catalog, Crown Electric scooter price, VLEKTRA price, MS Jaguar EV, YADEA Pakistan, REVOO electric bike, Jolta EV, OKLA electric scooter, Metro EV",
    canonicalPath: "/products",
    robots: "index, follow",
    ogType: "website"
  },
  comparison: {
    title: "Compare Electric Bikes Side-by-Side | GoInfoEV",
    description: "Compare electric scooters and EV motorcycles side-by-side by price, battery kWh, range, top speed, motor wattage, and monthly petrol fuel savings.",
    keywords: "compare electric bikes, EV scooter comparison tool, Crown vs Yadea, Vlektra vs MS Jaguar, electric motorcycle spec comparison",
    canonicalPath: "/comparison",
    robots: "index, follow",
    ogType: "website"
  },
  range: {
    title: "EV Range Estimator \u2013 Real-World Distance | GoInfoEV",
    description: "Estimate real-world electric bike and scooter range by speed, rider weight, terrain, and temperature for Pakistan and global EV riders.",
    keywords: "EV range calculator, electric scooter range estimator, real world EV mileage calculator, battery Wh to km calculator",
    canonicalPath: "/range",
    robots: "index, follow",
    ogType: "website",
    appCategory: "UtilitiesApplication"
  },
  charging: {
    title: "EV Charging Cost Calculator \u2013 kWh & Tariffs | GoInfoEV",
    description: "Calculate electric vehicle charging cost per kWh, full charge price, and monthly bill across WAPDA, K-Electric, and global electricity tariffs.",
    keywords: "EV charging cost calculator, WAPDA EV charging bill, K-Electric slab EV cost, kWh to charging cost calculator, electric scooter electricity cost",
    canonicalPath: "/charging",
    robots: "index, follow",
    ogType: "website",
    appCategory: "FinanceApplication"
  },
  battery: {
    title: "EV Battery Health & SOH Tracker | LFP & NMC | GoInfoEV",
    description: "Track EV battery State of Health (SOH), cycle life, and thermal degradation for LFP, NMC, and graphene batteries to maximize battery lifespan.",
    keywords: "EV battery health tracker, battery SOH calculator, LFP vs graphene battery life, EV battery degradation estimator",
    canonicalPath: "/battery",
    robots: "index, follow",
    ogType: "website",
    appCategory: "UtilitiesApplication"
  },
  savings: {
    title: "EV vs Petrol & Gas Savings Calculator | GoInfoEV",
    description: "Calculate monthly and yearly EV vs petrol savings, ROI payback period, and CO2 reduction for daily commuters and fleets worldwide.",
    keywords: "EV vs petrol calculator, electric vs gas bike savings, EV ROI payback calculator, petrol savings electric scooter Pakistan global",
    canonicalPath: "/savings",
    robots: "index, follow",
    ogType: "website",
    appCategory: "FinanceApplication"
  },
  solar: {
    title: "Solar EV Charging & Panel Calculator | GoInfoEV",
    description: "Size solar panels, inverter capacity, and battery backup for zero-cost daily EV charging at home with net-metering and off-grid support.",
    keywords: "solar EV charging calculator, solar panel size for electric bike, net metering EV charging, zero cost solar scooter charging",
    canonicalPath: "/solar",
    robots: "index, follow",
    ogType: "website",
    appCategory: "UtilitiesApplication"
  },
  rider: {
    title: "Delivery & Gig Rider EV Profit Calculator | GoInfoEV",
    description: "Calculate daily and monthly net profit for Bykea, InDrive, Foodpanda, and global delivery riders switching from petrol to electric bikes.",
    keywords: "Bykea electric bike profit calculator, Foodpanda EV rider earnings, InDrive EV savings, delivery rider electric scooter ROI",
    canonicalPath: "/rider",
    robots: "index, follow",
    ogType: "website",
    appCategory: "BusinessApplication"
  },
  "charging-stations": {
    title: "EV Charging Stations & Showrooms Map | GoInfoEV",
    description: "Locate electric vehicle charging stations, battery swap hubs, and verified EV dealerships across Karachi, Lahore, Islamabad, and nearby hubs.",
    keywords: "EV charging stations Pakistan, electric bike showrooms Karachi Lahore Islamabad, EV battery swap stations map",
    canonicalPath: "/charging-stations",
    robots: "index, follow",
    ogType: "website"
  },
  blogs: {
    title: "EV Guides, Battery Tips & News Blog | GoInfoEV",
    description: "Read expert EV guides in English on LFP batteries, electricity tariffs, solar charging, maintenance, and Pakistan EV market news.",
    keywords: "EV blog Pakistan, electric scooter maintenance guides, LFP battery tips, NEPRA EV tariff guides, electric bike buyer guides",
    canonicalPath: "/blogs",
    robots: "index, follow",
    ogType: "website"
  },
  content: {
    title: "EV Battery, Wiring & Buyer FAQs Guide | GoInfoEV",
    description: "Explore EV battery chemistry comparisons, maintenance checklists, registration rules, and detailed EV FAQs for electric bike buyers worldwide.",
    keywords: "EV buyer checklist, electric bike FAQs, LFP vs graphene comparison, EV wiring safety, electric scooter registration Pakistan",
    canonicalPath: "/content",
    robots: "index, follow",
    ogType: "website"
  },
  about: {
    title: "About GoInfoEV \u2013 EV Analytics & Research Platform",
    description: "Learn how GoInfoEV helps daily commuters, fleet owners, and global EV buyers make smart electric mobility decisions with calibrated tools.",
    keywords: "about GoInfoEV, Hamdan Mirza, OrinexAI EV research, Pakistan electric mobility analytics",
    canonicalPath: "/about",
    robots: "index, follow",
    ogType: "website"
  },
  contact: {
    title: "Contact GoInfoEV \u2013 EV Inquiries & Partnerships",
    description: "Contact the GoInfoEV team for EV dealership listings, fleet analytics, technical support, sponsored placements, and partnership inquiries.",
    keywords: "contact GoInfoEV, EV dealership listing Pakistan, EV advertising partnerships",
    canonicalPath: "/contact",
    robots: "index, follow",
    ogType: "website"
  },
  admin: {
    title: "Admin Portal \u2013 GoInfoEV Platform Management",
    description: "Internal GoInfoEV platform administration portal for managing EV catalog models, user subscriptions, and system configuration settings.",
    keywords: "GoInfoEV admin",
    canonicalPath: "/admin",
    robots: "noindex, nofollow",
    ogType: "website"
  },
  "user-dashboard": {
    title: "My EV Account & Subscription Dashboard | GoInfoEV",
    description: "View your GoInfoEV account status, remaining free calculator runs, subscription activation details, and recent EV simulation activity.",
    keywords: "GoInfoEV account dashboard",
    canonicalPath: "/user-dashboard",
    robots: "noindex, nofollow",
    ogType: "website"
  }
};
function buildModelSeo(model, origin) {
  const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ""}`.trim();
  const title = clampProductTitle(fullName);
  const hasPrice = typeof model.price === "number" && model.price > 0;
  const priceText = hasPrice ? `PKR ${model.price.toLocaleString("en-PK")}` : "Price on request";
  const hasRange = Boolean(model.rangeMin || model.rangeMax);
  const rangeText = hasRange ? model.rangeMin === model.rangeMax ? `${model.rangeMin} km` : `${model.rangeMin}-${model.rangeMax} km` : "";
  const speedText = String(model.topSpeed || "").trim();
  const cleanSpeedForMeta = speedText.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const cleanMotorForMeta = String(model.motor || "").replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const chemLabel = model.chemistry === "lfp" ? "Lithium LFP" : model.chemistry === "graphene" ? "Graphene" : model.chemistry === "nmc" ? "Lithium NMC" : model.chemistry === "lead-acid" ? "Lead-Acid" : "";
  const battParts = [
    model.voltage ? `${model.voltage}V` : "",
    model.ampHours ? `${model.ampHours}Ah` : "",
    chemLabel,
    model.batteryWh ? `(${model.batteryWh}Wh)` : ""
  ].filter(Boolean);
  const shortBatt = battParts.join(" ");
  const rawDesc = [
    `${fullName} price in Pakistan: ${priceText}.`,
    rangeText ? `Range ${rangeText}.` : "",
    cleanSpeedForMeta ? `Top speed ${cleanSpeedForMeta}.` : "",
    shortBatt ? `Battery ${shortBatt}.` : "",
    cleanMotorForMeta ? `Motor ${cleanMotorForMeta}.` : ""
  ].filter(Boolean).join(" ");
  const description = clampDescription(rawDesc, " Full specs on GoInfoEV.");
  const canonicalPath = `/ev/${encodeURIComponent(model.id)}`;
  const additionalProperty = [
    model.batteryWh && model.batteryLabel ? { "@type": "PropertyValue", name: "Battery Capacity", value: `${model.batteryWh} Wh (${model.batteryLabel})` } : model.batteryWh ? { "@type": "PropertyValue", name: "Battery Capacity", value: `${model.batteryWh} Wh` } : null,
    model.chemistry ? { "@type": "PropertyValue", name: "Battery Chemistry", value: model.chemistry.toUpperCase() } : null,
    rangeText ? { "@type": "PropertyValue", name: "Range", value: rangeText } : null,
    model.motor ? { "@type": "PropertyValue", name: "Motor Power", value: model.motor } : null,
    speedText ? { "@type": "PropertyValue", name: "Top Speed", value: speedText } : null,
    model.chargeTime ? { "@type": "PropertyValue", name: "Charge Time", value: model.chargeTime } : null,
    model.warranty ? { "@type": "PropertyValue", name: "Warranty", value: model.warranty } : null
  ].filter((p) => Boolean(p && p.value.trim()));
  const productSchema = pruneEmptySchema({
    "@context": "https://schema.org",
    "@type": "Product",
    name: fullName,
    brand: model.brand ? {
      "@type": "Brand",
      name: model.brand
    } : void 0,
    category: model.category || "Electric Two-Wheeler",
    description,
    url: `${origin}${canonicalPath}`,
    image: resolveOgImageUrl(model.image, origin),
    additionalProperty: additionalProperty.length > 0 ? additionalProperty : void 0,
    offers: hasPrice ? {
      "@type": "Offer",
      priceCurrency: model.currency || "PKR",
      price: model.price,
      availability: "https://schema.org/InStock",
      url: `${origin}${canonicalPath}`
    } : void 0
  });
  return {
    title,
    description,
    keywords: [
      fullName,
      `${fullName} price in Pakistan`,
      model.brand ? `${model.brand} EV price Pakistan` : "",
      model.model ? `${model.model} range specs` : "",
      model.batteryType ? `${model.batteryType} electric bike` : ""
    ].filter(Boolean).join(", "),
    canonicalPath,
    robots: "index, follow",
    ogType: "product",
    ogImagePath: model.image,
    jsonLd: productSchema ? [productSchema] : []
  };
}
function buildBlogSeo(post, origin) {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, "");
  const title = clampTitle(post.seoTitle || post.title);
  const description = clampDescription(post.seoDescription || post.excerpt);
  const keywords = post.seoKeywords?.trim() || [post.category, post.title, "GoInfoEV guides", "electric vehicle tips"].filter(Boolean).join(", ");
  const canonicalPath = `/blogs/${encodeURIComponent(post.id)}`;
  const canonicalUrl = `${cleanOrigin}${canonicalPath}`;
  const rawHeadline = cleanPlainTextForSchema(post.seoTitle || post.title);
  const headline = rawHeadline.length > 110 ? `${rawHeadline.slice(0, 107).trimEnd()}...` : rawHeadline;
  const schemaDescription = cleanPlainTextForSchema(post.seoDescription || post.excerpt);
  const authorName = String(post.author || "").trim() || "GoInfoEV Editorial Team";
  const isOrgAuthor = /\b(team|editorial|goinfoev|staff|research)\b/i.test(authorName);
  const publishedIso = parseDateToIso(post.datePublished) || parseDateToIso(post.date) || parseDateToIso(post.updatedAt);
  const modifiedIso = parseDateToIso(post.dateModified) || parseDateToIso(post.updatedAt) || publishedIso;
  const imageUrl = resolveOgImageUrl(post.coverImage, cleanOrigin);
  const sectionText = cleanPlainTextForSchema(post.category);
  const articleSchema = pruneEmptySchema({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description: schemaDescription,
    image: imageUrl ? [imageUrl] : void 0,
    datePublished: publishedIso,
    dateModified: modifiedIso,
    author: {
      "@type": isOrgAuthor ? "Organization" : "Person",
      name: authorName
    },
    publisher: {
      "@type": "Organization",
      name: "GoInfoEV",
      logo: {
        "@type": "ImageObject",
        url: `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    url: canonicalUrl,
    articleSection: sectionText || void 0,
    keywords: post.seoKeywords?.trim() || void 0,
    inLanguage: "en"
  });
  const schemas = [];
  if (articleSchema) schemas.push(articleSchema);
  const faqPairs = extractBlogFaqs(post);
  if (faqPairs.length > 0) {
    const faqSchema = pruneEmptySchema({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqPairs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    });
    if (faqSchema) schemas.push(faqSchema);
  }
  return {
    title,
    description,
    keywords,
    canonicalPath,
    robots: "index, follow",
    ogType: "article",
    ogImagePath: post.coverImage,
    jsonLd: schemas
  };
}
function buildTabSeo(tab, origin) {
  const config = STATIC_ROUTE_SEO[tab] || STATIC_ROUTE_SEO.home;
  const schemas = [];
  if (tab === "home") {
    schemas.push(...buildBaseSchemas(origin), buildFaqJsonLd());
  } else if (tab === "content") {
    schemas.push(buildFaqJsonLd());
  } else if (config.appCategory) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: config.title,
      url: `${origin}${config.canonicalPath}`,
      applicationCategory: config.appCategory,
      operatingSystem: "All",
      description: config.description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    });
  } else {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: config.title,
      url: `${origin}${config.canonicalPath}`,
      description: config.description
    });
  }
  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonicalPath: config.canonicalPath,
    robots: config.robots,
    ogType: config.ogType,
    jsonLd: schemas
  };
}
function resolveSeoForPath(pathname, search, origin, models, posts) {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, "");
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const segments = cleanPath.replace(/^\/+/, "").split("/").filter(Boolean);
  const searchParams = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  let payload = null;
  const firstLower = (segments[0] || "").toLowerCase();
  const modelSlug = firstLower === "ev" && segments[1] ? decodeURIComponent(segments[1]) : searchParams.get("model");
  if (modelSlug) {
    const targetLower = modelSlug.toLowerCase();
    const foundModel = models.find(
      (m) => m.id.toLowerCase() === targetLower || m.slug && m.slug.toLowerCase() === targetLower
    );
    if (foundModel) {
      payload = buildModelSeo(foundModel, cleanOrigin);
    } else if (firstLower === "ev") {
      payload = {
        title: `EV Model Specifications | GoInfoEV`,
        description: STATIC_ROUTE_SEO.ev.description,
        keywords: STATIC_ROUTE_SEO.ev.keywords,
        canonicalPath: `/ev/${encodeURIComponent(modelSlug)}`,
        robots: "noindex, follow",
        ogType: "website",
        jsonLd: []
      };
    }
  }
  if (!payload && firstLower === "ev" && !segments[1]) {
    payload = buildTabSeo("ev", cleanOrigin);
  }
  if (!payload) {
    const blogSlug = firstLower === "blogs" && segments[1] ? decodeURIComponent(segments[1]) : searchParams.get("article");
    if (blogSlug) {
      const foundPost = posts.find((p) => p.id.toLowerCase() === blogSlug.toLowerCase());
      if (foundPost) {
        payload = buildBlogSeo(foundPost, cleanOrigin);
      } else if (firstLower === "blogs") {
        payload = {
          title: `EV Guide Not Found | GoInfoEV`,
          description: STATIC_ROUTE_SEO.blogs.description,
          keywords: STATIC_ROUTE_SEO.blogs.keywords,
          canonicalPath: `/blogs/${encodeURIComponent(blogSlug)}`,
          robots: "noindex, follow",
          ogType: "article",
          jsonLd: []
        };
      }
    }
  }
  if (!payload) {
    const candidate = (firstLower || searchParams.get("tab") || searchParams.get("page") || "home").toLowerCase();
    if (candidate in STATIC_ROUTE_SEO) {
      payload = buildTabSeo(candidate, cleanOrigin);
    } else if (cleanPath === "/") {
      payload = buildTabSeo("home", cleanOrigin);
    } else {
      const base = buildTabSeo("home", cleanOrigin);
      payload = {
        ...base,
        title: `${segments.join(" ")} | GoInfoEV`,
        canonicalPath: cleanPath,
        robots: "noindex, follow"
      };
    }
  }
  return {
    ...payload,
    canonicalUrl: `${cleanOrigin}${payload.canonicalPath}`,
    ogImageUrl: resolveOgImageUrl(payload.ogImagePath, cleanOrigin),
    siteName: SITE_NAME
  };
}

// src/seo/ssrHtml.ts
var PUBLIC_SITEMAP_TABS = [
  "home",
  "ev",
  "products",
  "comparison",
  "savings",
  "range",
  "charging",
  "solar",
  "battery",
  "rider",
  "charging-stations",
  "blogs",
  "content",
  "about",
  "contact"
];
function escapeHtmlAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeHtmlText(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeXml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
var INTERNAL_HOST_RE = /^(?:https?:\/\/)?(?:www\.)?goinfoev\.orinexai\.com(\/[^\s<>"')\]]*)?$/i;
var INLINE_LINK_TOKEN_RE = /\[([^\]\n]+)\]\(([^)\s]+)\)|<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>|(https?:\/\/[^\s<>"')\]`]+)|((?:^|[\s(>])\/(?:ev|blogs|products|comparison|savings|range|charging|solar|battery|rider|charging-stations|content|about|contact)(?:\/[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=%-]+)?)/gi;
function sanitizeHrefForHtml(rawHref) {
  const trimmed = String(rawHref || "").trim();
  if (!trimmed || /^(javascript|data|vbscript|blob|file):/i.test(trimmed) || trimmed.startsWith("//")) {
    return null;
  }
  const internalMatch = trimmed.match(INTERNAL_HOST_RE);
  if (internalMatch) {
    const pathPart = internalMatch[1] || "/";
    return { href: pathPart.startsWith("/") ? pathPart : `/${pathPart}`, isInternal: true };
  }
  if (trimmed.startsWith("/")) {
    return { href: trimmed, isInternal: true };
  }
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) {
    return { href: trimmed, isInternal: false };
  }
  return null;
}
function renderInlineLinksHtml(text) {
  const input = String(text ?? "");
  if (!input) return "";
  if (!input.includes("http") && !input.includes("](") && !input.includes("<a") && !input.includes("/")) {
    return escapeHtmlText(input);
  }
  let out = "";
  let lastIndex = 0;
  let match;
  INLINE_LINK_TOKEN_RE.lastIndex = 0;
  while ((match = INLINE_LINK_TOKEN_RE.exec(input)) !== null) {
    const full = match[0];
    let start = match.index;
    if (match[1] !== void 0 && match[2] !== void 0) {
      out += escapeHtmlText(input.slice(lastIndex, start));
      const safe = sanitizeHrefForHtml(match[2]);
      out += safe ? `<a href="${escapeHtmlAttr(safe.href)}"${safe.isInternal ? "" : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtmlText(match[1])}</a>` : escapeHtmlText(full);
      lastIndex = start + full.length;
      continue;
    }
    if (match[3] !== void 0 && match[4] !== void 0) {
      out += escapeHtmlText(input.slice(lastIndex, start));
      const label = match[4].replace(/<[^>]+>/g, "").trim() || match[3];
      const safe = sanitizeHrefForHtml(match[3]);
      out += safe ? `<a href="${escapeHtmlAttr(safe.href)}"${safe.isInternal ? "" : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtmlText(label)}</a>` : escapeHtmlText(label);
      lastIndex = start + full.length;
      continue;
    }
    if (match[5] !== void 0) {
      out += escapeHtmlText(input.slice(lastIndex, start));
      let url = match[5];
      let trailing = "";
      const punct = url.match(/[.,;:!?]+$/);
      if (punct) {
        trailing = punct[0];
        url = url.slice(0, -trailing.length);
      }
      const safe = sanitizeHrefForHtml(url);
      if (safe) {
        out += `<a href="${escapeHtmlAttr(safe.href)}"${safe.isInternal ? "" : ' target="_blank" rel="noopener noreferrer"'}>${escapeHtmlText(url)}</a>`;
      } else {
        out += escapeHtmlText(url);
      }
      out += escapeHtmlText(trailing);
      lastIndex = start + full.length;
      continue;
    }
    if (match[6] !== void 0) {
      let token = match[6];
      let leading = "";
      if (token.length > 0 && token[0] !== "/") {
        leading = token[0];
        token = token.slice(1);
        start += 1;
      }
      let trailing = "";
      const punct = token.match(/[.,;:!?]+$/);
      if (punct) {
        trailing = punct[0];
        token = token.slice(0, -trailing.length);
      }
      out += escapeHtmlText(input.slice(lastIndex, start - leading.length)) + escapeHtmlText(leading);
      const safe = sanitizeHrefForHtml(token);
      out += safe ? `<a href="${escapeHtmlAttr(safe.href)}">${escapeHtmlText(safe.href)}</a>` : escapeHtmlText(token);
      out += escapeHtmlText(trailing);
      lastIndex = match.index + full.length;
    }
  }
  if (lastIndex < input.length) {
    out += escapeHtmlText(input.slice(lastIndex));
  }
  return out;
}
function generateRobotsTxt(origin = CANONICAL_ORIGIN) {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, "");
  return [
    "User-agent: *",
    "Allow: /",
    "Allow: /ev/",
    "Allow: /blogs/",
    "Disallow: /admin",
    "Disallow: /user-dashboard",
    "Disallow: /api/",
    "",
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    ""
  ].join("\n");
}
function generateLlmsTxt(origin = CANONICAL_ORIGIN, modelCount = 203, brandCount = 27, blogCount) {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, "");
  const blogsLabel = typeof blogCount === "number" && blogCount > 0 ? `${blogCount} published EV guides and news articles` : "in-depth EV guides and news articles";
  return [
    "# GoInfoEV",
    "",
    `> Pakistan's electric bikes and scooters database featuring ${modelCount} models across ${brandCount} companies, calibrated EV calculators, charging station directory, and ${blogsLabel}.`,
    "",
    "GoInfoEV helps commuters, delivery riders, fleet owners, and buyers research verified electric two-wheeler specifications, compare models side-by-side, estimate real-world riding range, compute WAPDA/K-Electric charging costs, size rooftop solar EV charging setups, and calculate petrol-to-EV fuel savings.",
    "",
    "## Key Links",
    `- [Home](${cleanOrigin}/): Overview of GoInfoEV calculators, EV fleet highlights, and FAQs.`,
    `- [Electric Bikes & Scooters Directory](${cleanOrigin}/ev): Full directory of ${modelCount} electric bikes and scooters from ${brandCount} companies in Pakistan.`,
    `- [EV Fleet Catalog](${cleanOrigin}/products): Filterable specifications catalog with prices, battery Wh, range, motor wattage, and warranties.`,
    `- [Side-by-Side Comparison](${cleanOrigin}/comparison): Compare electric two-wheelers across specs, energy use, and estimated savings.`,
    `- [EV Guides & Blogs](${cleanOrigin}/blogs): Research articles on LFP vs graphene batteries, charging tariffs, solar charging, maintenance, and Pakistan EV market updates.`,
    `- [Sitemap](${cleanOrigin}/sitemap.xml): Dynamic XML sitemap listing all published pages, EV models, and blog articles.`,
    "",
    "## Calculators & Tools",
    `- [EV vs Petrol Savings Calculator](${cleanOrigin}/savings): Monthly and annual cost savings and payback timeline.`,
    `- [Range Estimator](${cleanOrigin}/range): Real-world riding range based on speed, load, terrain, and battery capacity.`,
    `- [Charging Cost Calculator](${cleanOrigin}/charging): Per-charge and monthly electricity bill impact across utility tariff slabs.`,
    `- [Solar EV Calculator](${cleanOrigin}/solar): Rooftop solar PV sizing for charging electric bikes and scooters.`,
    `- [Battery Health Tracker](${cleanOrigin}/battery): Cycle life and State of Health (SOH) projections for LFP, NMC, and graphene packs.`,
    `- [Rider Profit Calculator](${cleanOrigin}/rider): Earnings and fuel-saving analysis for delivery and gig riders.`,
    `- [Charging Stations Map](${cleanOrigin}/charging-stations): Locate EV charging points and dealerships in Pakistan.`,
    `- [EV Buyer & Owner Guide](${cleanOrigin}/content): Checklists, battery chemistry notes, and FAQs.`,
    "",
    "## Optional",
    `- [About GoInfoEV](${cleanOrigin}/about)`,
    `- [Contact](${cleanOrigin}/contact)`,
    ""
  ].join("\n");
}
function generateSitemapXml(models, posts, origin = CANONICAL_ORIGIN, lastmodDate) {
  const cleanOrigin = (origin || CANONICAL_ORIGIN).replace(/\/+$/, "");
  const today = lastmodDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const urlEntries = [];
  const seenLocs = /* @__PURE__ */ new Set();
  const pushUrl = (loc, changefreq, priority) => {
    if (!seenLocs.has(loc)) {
      seenLocs.add(loc);
      urlEntries.push({ loc, changefreq, priority });
    }
  };
  for (const key of PUBLIC_SITEMAP_TABS) {
    const cfg = STATIC_ROUTE_SEO[key];
    const priority = key === "home" ? "1.0" : ["ev", "products", "savings", "range", "charging", "solar", "blogs"].includes(key) ? "0.9" : "0.8";
    pushUrl(
      `${cleanOrigin}${cfg.canonicalPath}`,
      key === "home" || key === "ev" || key === "products" || key === "blogs" ? "weekly" : "monthly",
      priority
    );
  }
  for (const model of models) {
    if (!model?.id) continue;
    pushUrl(`${cleanOrigin}/ev/${encodeURIComponent(model.id)}`, "monthly", "0.75");
  }
  for (const post of posts) {
    if (!post?.id) continue;
    pushUrl(`${cleanOrigin}/blogs/${encodeURIComponent(post.id)}`, "monthly", "0.75");
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  ).join("\n")}
</urlset>
`;
}
function buildFactualModelDescription(model) {
  const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ""}`.trim();
  const sentences = [];
  const categoryText = model.category ? ` in the ${model.category} segment` : "";
  const hasPrice = typeof model.price === "number" && model.price > 0;
  const priceClause = hasPrice ? ` with a listed price of ${model.currency || "PKR"} ${model.price.toLocaleString("en-PK")} in Pakistan` : "";
  sentences.push(
    `${fullName} is an electric two-wheeler${model.brand ? ` by ${model.brand}` : ""}${categoryText}${priceClause}.`
  );
  const perfParts = [];
  if (model.motor) perfParts.push(`a ${model.motor} motor`);
  if (model.batteryLabel) {
    perfParts.push(
      `a ${model.batteryLabel} battery${model.batteryWh ? ` (${model.batteryWh} Wh)` : ""}`
    );
  } else if (model.batteryWh) {
    perfParts.push(`a ${model.batteryWh} Wh battery`);
  }
  if (perfParts.length > 0) {
    sentences.push(`It is equipped with ${perfParts.join(" and ")}.`);
  }
  const statParts = [];
  if (model.rangeMin || model.rangeMax) {
    const rText = model.rangeText || (model.rangeMin === model.rangeMax ? `${model.rangeMin} km` : `${model.rangeMin}-${model.rangeMax} km`);
    statParts.push(`listed range of ${rText}`);
  }
  if (model.topSpeed) statParts.push(`top speed of ${model.topSpeed}`);
  if (model.chargeTime) statParts.push(`charging time of ${model.chargeTime}`);
  if (statParts.length > 0) {
    sentences.push(`Published figures list a ${statParts.join(", ")}.`);
  }
  const buildParts = [];
  if (model.brakes) buildParts.push(`brakes: ${model.brakes}`);
  if (model.suspension) buildParts.push(`suspension: ${model.suspension}`);
  if (model.weight) buildParts.push(`curb weight: ${model.weight}`);
  if (model.loadingCapacity) buildParts.push(`loading capacity: ${model.loadingCapacity}`);
  if (buildParts.length > 0) {
    sentences.push(`Hardware specifications include ${buildParts.join("; ")}.`);
  }
  if (model.warranty) {
    sentences.push(`Published warranty details: ${model.warranty}.`);
  }
  return sentences.join(" ");
}
function pickRelatedModels(target, allModels, count = 3) {
  const others = allModels.filter((m) => m.id !== target.id);
  const targetPrice = target.price || 0;
  return others.map((m) => {
    let score = 0;
    if (m.brand === target.brand) score += 3;
    if (m.chemistry === target.chemistry) score += 2;
    if (targetPrice > 0 && m.price) {
      const diff = Math.abs(m.price - targetPrice);
      if (diff <= 5e4) score += 2;
      else if (diff <= 1e5) score += 1;
    }
    return { m, score };
  }).sort((a, b) => b.score - a.score).slice(0, count).map((x) => x.m);
}
function renderSsrRootContent(pathname, search, seo, models, posts) {
  const cleanPath = (pathname || "/").replace(/\/+$/, "") || "/";
  const segments = cleanPath.replace(/^\/+/, "").split("/").filter(Boolean);
  const firstLower = (segments[0] || "").toLowerCase();
  const searchParams = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const modelSlug = firstLower === "ev" && segments[1] ? decodeURIComponent(segments[1]) : searchParams.get("model");
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/ev", label: "EV Bikes & Scooters" },
    { href: "/products", label: "Fleet Catalog" },
    { href: "/comparison", label: "Comparison" },
    { href: "/savings", label: "Savings" },
    { href: "/range", label: "Range" },
    { href: "/charging", label: "Charging Cost" },
    { href: "/solar", label: "Solar" },
    { href: "/battery", label: "Battery" },
    { href: "/rider", label: "Rider Profit" },
    { href: "/charging-stations", label: "Stations" },
    { href: "/blogs", label: "Blogs" },
    { href: "/content", label: "FAQs" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" }
  ].map((l) => `<a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a>`).join(" \xB7 ");
  if (modelSlug) {
    const targetLower = modelSlug.toLowerCase();
    const model = models.find(
      (m) => m.id.toLowerCase() === targetLower || m.slug && m.slug.toLowerCase() === targetLower
    );
    if (model) {
      const fullName = `${model.brand} ${model.model}${model.variant ? ` (${model.variant})` : ""}`.trim();
      const hasPrice = typeof model.price === "number" && model.price > 0;
      const rangeText = model.rangeText || (model.rangeMin || model.rangeMax ? model.rangeMin === model.rangeMax ? `${model.rangeMin} km` : `${model.rangeMin}-${model.rangeMax} km` : "");
      const chemMap = {
        lfp: "Lithium Iron Phosphate (LFP)",
        nmc: "Lithium NMC",
        graphene: "Graphene",
        "lead-acid": "Lead-Acid"
      };
      const specRows = [];
      const addSpec = (label, val) => {
        const s = val === null || val === void 0 ? "" : String(val).trim();
        if (s) specRows.push([label, s]);
      };
      if (hasPrice) addSpec("Price in Pakistan", `${model.currency || "PKR"} ${model.price.toLocaleString("en-PK")}`);
      addSpec("Brand", model.brand);
      addSpec("Model", model.model);
      addSpec("Variant", model.variant);
      addSpec("Category", model.category);
      addSpec("Battery Pack", model.batteryLabel || model.batteryType);
      if (model.batteryWh) addSpec("Battery Energy", `${model.batteryWh} Wh`);
      if (model.voltage && model.ampHours) addSpec("Voltage & Capacity", `${model.voltage}V / ${model.ampHours}Ah`);
      else if (model.voltage) addSpec("Voltage", `${model.voltage}V`);
      else if (model.ampHours) addSpec("Battery Capacity", `${model.ampHours}Ah`);
      addSpec("Battery Chemistry", model.chemistry ? chemMap[model.chemistry] || model.chemistry.toUpperCase() : "");
      addSpec("Motor", model.motor);
      addSpec("Range", rangeText);
      addSpec("Top Speed", model.topSpeed);
      addSpec("Charging Time", model.chargeTime);
      addSpec("Charger", model.charger);
      if (model.speedModes) addSpec("Speed Modes", `${model.speedModes} Modes`);
      addSpec("Curb Weight", model.weight);
      addSpec("Loading Capacity", model.loadingCapacity);
      addSpec("Brakes", model.brakes);
      addSpec("Suspension", model.suspension);
      addSpec("Security", model.security);
      if (typeof model.regenBraking === "boolean") addSpec("Regenerative Braking", model.regenBraking ? "Yes" : "No");
      addSpec("Water Resistance", model.waterResistance);
      if (Array.isArray(model.colors) && model.colors.length > 0) addSpec("Available Colors", model.colors.join(", "));
      addSpec("Warranty", model.warranty);
      const factualSummary = buildFactualModelDescription(model);
      const specHtml = specRows.map(([k, v]) => `<tr><th scope="row">${escapeHtmlText(k)}</th><td>${escapeHtmlText(v)}</td></tr>`).join("");
      const featuresHtml = Array.isArray(model.keyFeatures) && model.keyFeatures.length > 0 ? `<section><h2>Key Features &amp; Equipment</h2><ul>${model.keyFeatures.filter((f) => String(f || "").trim()).map((f) => `<li>${escapeHtmlText(f)}</li>`).join("")}</ul></section>` : "";
      const highlightsHtml = Array.isArray(model.featureHighlights) && model.featureHighlights.length > 0 ? `<section><h2>Highlights</h2><ul>${model.featureHighlights.filter((h) => h && (h.title || h.description)).map(
        (h) => `<li><strong>${escapeHtmlText(h.title || "")}</strong>${h.description ? `: ${escapeHtmlText(h.description)}` : ""}</li>`
      ).join("")}</ul></section>` : "";
      const extraNotes = [model.note, model.notes, model.extraFeatures].map((s) => String(s || "").trim()).filter((s, idx, arr) => s && arr.indexOf(s) === idx);
      const notesHtml = extraNotes.length > 0 ? `<section><h2>Model Notes</h2>${extraNotes.map((n) => `<p>${escapeHtmlText(n)}</p>`).join("")}</section>` : "";
      const related = pickRelatedModels(model, models, 4);
      const relatedLinks = related.map((rel) => {
        const relName = `${rel.brand} ${rel.model}${rel.variant ? ` (${rel.variant})` : ""}`.trim();
        const relPrice = rel.price ? `PKR ${rel.price.toLocaleString("en-PK")}` : "";
        const relRange = rel.rangeMin || rel.rangeMax ? `${rel.rangeMin}-${rel.rangeMax} km` : "";
        const meta = [relPrice, relRange].filter(Boolean).join(", ");
        return `<li><a href="/ev/${encodeURIComponent(rel.id)}">${escapeHtmlText(relName)}</a>${meta ? ` (${escapeHtmlText(meta)})` : ""}</li>`;
      }).join("");
      const headingText2 = `${fullName} Specifications & Overview`;
      const sourceHtml = model.source && /^https?:\/\//i.test(model.source) ? `<p>Reference source: <a href="${escapeHtmlAttr(model.source)}" rel="noopener noreferrer">${escapeHtmlText(model.sourceName || model.source)}</a></p>` : "";
      return `<main>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/ev">Electric Bikes &amp; Scooters</a> &rsaquo; <span>${escapeHtmlText(fullName)}</span></nav>
  <article>
    <h1>${escapeHtmlText(headingText2)}</h1>
    <p>${escapeHtmlText(factualSummary)}</p>
    <section><h2>Full Technical Specifications</h2><table><tbody>${specHtml}</tbody></table></section>
    ${featuresHtml}
    ${highlightsHtml}
    ${notesHtml}
    ${sourceHtml}
  </article>
  <p><a href="/ev">Browse All Electric Bikes &amp; Scooters</a> \xB7 <a href="/products">EV Fleet Catalog</a> \xB7 <a href="/comparison">Compare Electric Bikes</a> \xB7 <a href="/savings">Calculate Petrol Savings</a></p>
  <section aria-label="Related Electric Bikes"><h2>Related Electric Bikes &amp; Scooters</h2><ul>${relatedLinks}</ul></section>
</main>`;
    }
  }
  const blogSlug = firstLower === "blogs" && segments[1] ? decodeURIComponent(segments[1]) : searchParams.get("article");
  if (blogSlug) {
    const post = posts.find((p) => p.id.toLowerCase() === blogSlug.toLowerCase());
    if (post) {
      const h1Text = getDistinctBlogHeading(post.title, seo.title);
      const introText = post.content?.introduction || post.excerpt || "";
      const sectionsHtml = Array.isArray(post.content?.sections) ? post.content.sections.map((sec) => {
        const heading = sec.heading ? `<h2>${escapeHtmlText(sec.heading)}</h2>` : "";
        const bodyHtml = Array.isArray(sec.body) ? sec.body.filter((p) => String(p || "").trim()).map((p) => `<p>${renderInlineLinksHtml(p)}</p>`).join("") : "";
        const tableHtml = sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows) ? `<table><thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtmlText(h)}</th>`).join("")}</tr></thead><tbody>${sec.table.rows.map(
          (r) => `<tr>${r.map((c) => `<td>${renderInlineLinksHtml(c)}</td>`).join("")}</tr>`
        ).join("")}</tbody></table>` : "";
        const calloutHtml = sec.callout ? `<blockquote>${renderInlineLinksHtml(sec.callout)}</blockquote>` : "";
        return `<section>${heading}${bodyHtml}${tableHtml}${calloutHtml}</section>`;
      }).join("") : "";
      const takeawaysHtml = Array.isArray(post.content?.takeaways) && post.content.takeaways.length > 0 ? `<section><h2>Key Takeaways</h2><ul>${post.content.takeaways.filter((t) => String(t || "").trim()).map((t) => `<li>${renderInlineLinksHtml(t)}</li>`).join("")}</ul></section>` : "";
      const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 4).map((p) => `<li><a href="/blogs/${encodeURIComponent(p.id)}">${escapeHtmlText(p.title)}</a></li>`).join("");
      const metaLine = [post.author, post.date, post.category].filter(Boolean).join(" \xB7 ");
      return `<main>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/blogs">EV Guides &amp; Blog</a> &rsaquo; <span>${escapeHtmlText(post.title)}</span></nav>
  <article>
    <h1>${escapeHtmlText(h1Text)}</h1>
    ${metaLine ? `<p>${escapeHtmlText(metaLine)}</p>` : ""}
    ${introText ? `<p>${renderInlineLinksHtml(introText)}</p>` : ""}
    ${sectionsHtml}
    ${takeawaysHtml}
  </article>
  <p><a href="/blogs">All EV Guides</a> \xB7 <a href="/ev">Browse Electric Bikes &amp; Scooters</a> \xB7 <a href="/sitemap.xml">Sitemap</a></p>
  <section aria-label="More EV Guides"><h2>More EV Guides</h2><ul>${relatedPosts}</ul></section>
</main>`;
    }
  }
  const tabKey = (firstLower || searchParams.get("tab") || searchParams.get("page") || "home").toLowerCase();
  const headingText = tabKey in PAGE_H1_HEADINGS ? PAGE_H1_HEADINGS[tabKey] : seo.title.replace(/\s*[|–-]\s*goinfoev\s*$/i, "").trim() || "GoInfoEV";
  const brandCount = new Set(models.map((m) => m.brand).filter(Boolean)).size;
  const modelListItems = models.map((m) => {
    const fullName = `${m.brand} ${m.model}${m.variant ? ` (${m.variant})` : ""}`.trim();
    const priceText = m.price ? `PKR ${m.price.toLocaleString("en-PK")}` : "";
    return `<li><a href="/ev/${encodeURIComponent(m.id)}">${escapeHtmlText(fullName)}</a>${priceText ? ` \u2014 ${escapeHtmlText(priceText)}` : ""}</li>`;
  }).join("");
  const blogListItems = posts.map((p) => `<li><a href="/blogs/${encodeURIComponent(p.id)}">${escapeHtmlText(p.title)}</a></li>`).join("");
  return `<main>
  <nav aria-label="Primary">${navLinks}</nav>
  <h1>${escapeHtmlText(headingText)}</h1>
  <p>${escapeHtmlText(seo.description)}</p>
  <p>GoInfoEV indexes ${models.length} electric bike and scooter models across ${brandCount} companies in Pakistan along with ${posts.length} published EV research guides and free calculators.</p>
  <section aria-label="Pakistan EV Fleet Catalog Links"><h2>All Electric Bikes &amp; Scooters (${models.length} Models)</h2><ul>${modelListItems}</ul></section>
  <section aria-label="EV Guides and Articles"><h2>EV Guides &amp; Articles (${posts.length} Guides)</h2><ul>${blogListItems}</ul></section>
</main>`;
}
function injectSeoIntoHtml(html, seo, ssrBodyHtml) {
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeKeywords = escapeHtmlAttr(seo.keywords);
  const safeRobots = escapeHtmlAttr(seo.robots);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeOgImage = escapeHtmlAttr(seo.ogImageUrl);
  const safeOgType = escapeHtmlAttr(seo.ogType);
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`).replace(/<meta\s+name=["']?description["']?[^>]*>/i, `<meta name="description" content="${safeDesc}" />`).replace(/<meta\s+name=["']?keywords["']?[^>]*>/i, `<meta name="keywords" content="${safeKeywords}" />`).replace(/<meta\s+name=["']?robots["']?[^>]*>/i, `<meta name="robots" content="${safeRobots}" />`).replace(/<link\s+rel=["']?canonical["']?[^>]*>/i, `<link rel="canonical" href="${safeCanonical}" />`).replace(/<meta\s+property=["']?og:type["']?[^>]*>/i, `<meta property="og:type" content="${safeOgType}" />`).replace(/<meta\s+property=["']?og:title["']?[^>]*>/i, `<meta property="og:title" content="${safeTitle}" />`).replace(/<meta\s+property=["']?og:description["']?[^>]*>/i, `<meta property="og:description" content="${safeDesc}" />`).replace(/<meta\s+property=["']?og:url["']?[^>]*>/i, `<meta property="og:url" content="${safeCanonical}" />`).replace(/<meta\s+property=["']?og:image["']?[^>]*>/i, `<meta property="og:image" content="${safeOgImage}" />`).replace(/<meta\s+name=["']?twitter:title["']?[^>]*>/i, `<meta name="twitter:title" content="${safeTitle}" />`).replace(/<meta\s+name=["']?twitter:description["']?[^>]*>/i, `<meta name="twitter:description" content="${safeDesc}" />`).replace(/<meta\s+name=["']?twitter:image["']?[^>]*>/i, `<meta name="twitter:image" content="${safeOgImage}" />`);
  const jsonLdScripts = seo.jsonLd.map(
    (schema) => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
  ).join("\n    ");
  if (/<script[^>]*data-seo-jsonld=["']?true["']?[^>]*>[\s\S]*?<\/script>/i.test(out)) {
    out = out.replace(/<script[^>]*data-seo-jsonld=["']?true["']?[^>]*>[\s\S]*?<\/script>/gi, jsonLdScripts);
  } else {
    out = out.replace(/<\/head>/i, `    ${jsonLdScripts}
  </head>`);
  }
  if (ssrBodyHtml) {
    out = out.replace(/<div\s+id=["']?root["']?\s*>\s*<\/div>/i, `<div id="root">${ssrBodyHtml}</div>`);
  }
  return out;
}

// src/server/security.ts
var import_crypto = __toESM(require("crypto"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);
var ADMIN_COOKIE_NAME = "goinfoev_admin_token";
var CWD_ADMIN_AUTH_FILE = import_path.default.join(process.cwd(), "admin_auth.json");
var TMP_ADMIN_AUTH_FILE = "/tmp/admin_auth.json";
function readAdminAuthStore() {
  const candidates = process.env.VERCEL ? [TMP_ADMIN_AUTH_FILE, CWD_ADMIN_AUTH_FILE] : [CWD_ADMIN_AUTH_FILE];
  for (const filePath of candidates) {
    try {
      if (import_fs.default.existsSync(filePath)) {
        const raw = import_fs.default.readFileSync(filePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return parsed;
        }
      }
    } catch (err) {
      console.warn("[Security] Could not read admin_auth.json:", err);
    }
  }
  return {};
}
function writeAdminAuthStore(store) {
  const json = JSON.stringify(store, null, 2);
  try {
    import_fs.default.writeFileSync(CWD_ADMIN_AUTH_FILE, json, "utf-8");
    return;
  } catch {
  }
  import_fs.default.writeFileSync(TMP_ADMIN_AUTH_FILE, json, "utf-8");
}
var EPHEMERAL_SECRET = import_crypto.default.randomBytes(32).toString("hex");
var VERCEL_DERIVED_SECRET = process.env.VERCEL ? import_crypto.default.createHash("sha256").update(
  `goinfoev-vercel:${process.env.VERCEL_PROJECT_ID || process.env.VERCEL_URL || "default"}:${process.env.ADMIN_PASSCODE || ""}`
).digest("hex") : "";
function getSigningSecret() {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (VERCEL_DERIVED_SECRET) {
    return VERCEL_DERIVED_SECRET;
  }
  return EPHEMERAL_SECRET;
}
function getConfiguredAdminPasscode() {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass && envPass.length >= 4) {
    return envPass;
  }
  return "";
}
function verifyAdminPasscode(input) {
  if (typeof input !== "string" || !input.trim()) return false;
  const trimmed = input.trim();
  const store = readAdminAuthStore();
  if (store.passcodeHash && store.passcodeHash.startsWith("scrypt:")) {
    return verifyPassword(trimmed, store.passcodeHash);
  }
  const configured = getConfiguredAdminPasscode();
  if (!configured) return false;
  const a = import_crypto.default.createHash("sha256").update(trimmed).digest();
  const b = import_crypto.default.createHash("sha256").update(configured).digest();
  return import_crypto.default.timingSafeEqual(a, b);
}
function updateAdminPasscode(newPasscode) {
  const trimmed = newPasscode.trim();
  if (trimmed.length < 4 || trimmed.length > 128) {
    throw new Error("Admin passcode must be between 4 and 128 characters.");
  }
  const store = readAdminAuthStore();
  store.passcodeHash = hashPassword(trimmed);
  store.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  writeAdminAuthStore(store);
}
function updateAdminRecoveryEmail(email) {
  const clean = sanitizeText(email, 254);
  if (!isValidEmail(clean)) {
    throw new Error("Please enter a valid recovery email address.");
  }
  const store = readAdminAuthStore();
  store.recoveryEmail = clean;
  store.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  writeAdminAuthStore(store);
  return clean;
}
function signAuthToken(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = import_crypto.default.createHmac("sha256", getSigningSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
function verifyAuthToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;
  const expectedSig = import_crypto.default.createHmac("sha256", getSigningSecret()).update(encoded).digest("base64url");
  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !import_crypto.default.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!parsed || typeof parsed.exp !== "number" || Date.now() >= parsed.exp) {
      return null;
    }
    if (parsed.role !== "admin" && parsed.role !== "user") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
function parseCookieHeader(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      map[key] = decodeURIComponent(val);
    } catch {
      map[key] = val;
    }
  }
  return map;
}
function extractAuthToken(req, cookieName) {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === "string" && authHeader.toLowerCase().startsWith("bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookies = parseCookieHeader(req.headers.cookie);
  return cookies[cookieName] || null;
}
function appendSetCookieHeader(res, cookieValue) {
  if (typeof res.append === "function") {
    res.append("Set-Cookie", cookieValue);
    return;
  }
  const existing = typeof res.getHeader === "function" ? res.getHeader("Set-Cookie") : void 0;
  const list = Array.isArray(existing) ? existing.map(String) : typeof existing === "string" && existing ? [existing] : [];
  res.setHeader("Set-Cookie", [...list, cookieValue]);
}
function setAuthCookie(res, req, name, token, maxAgeMs) {
  const isHttps = req.secure || req.headers["x-forwarded-proto"] === "https";
  const attrs = [
    `${name}=${encodeURIComponent(token)}`,
    "Path=/",
    `Max-Age=${Math.floor(maxAgeMs / 1e3)}`,
    "HttpOnly",
    isHttps ? "SameSite=None" : "SameSite=Lax"
  ];
  if (isHttps) {
    attrs.push("Secure");
  }
  appendSetCookieHeader(res, attrs.join("; "));
}
function requireAdminAuth(req, res, next) {
  const token = extractAuthToken(req, ADMIN_COOKIE_NAME);
  const verified = verifyAuthToken(token);
  if (!verified || verified.role !== "admin") {
    return res.status(401).json({
      error: "Admin authentication required. Please sign in to the Admin Portal."
    });
  }
  next();
}
function hashPassword(password) {
  const salt = import_crypto.default.randomBytes(16).toString("hex");
  const derived = import_crypto.default.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}
function verifyPassword(password, stored) {
  if (!password || !stored) return false;
  if (stored.startsWith("scrypt:")) {
    const parts = stored.split(":");
    if (parts.length !== 3) return false;
    const [, salt, hexHash] = parts;
    const derived = import_crypto.default.scryptSync(password, salt, 64);
    const storedBuf = Buffer.from(hexHash, "hex");
    if (derived.length !== storedBuf.length) return false;
    return import_crypto.default.timingSafeEqual(derived, storedBuf);
  }
  const a = import_crypto.default.createHash("sha256").update(password).digest();
  const b = import_crypto.default.createHash("sha256").update(stored).digest();
  return import_crypto.default.timingSafeEqual(a, b);
}
function escapeHtml(str) {
  return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function sanitizeText(val, maxLen) {
  return String(val ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLen);
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}
function validateSafeImageBuffer(buffer, expectedSubType) {
  const MAX_BYTES = 50 * 1024 * 1024;
  if (!buffer || buffer.length === 0 || buffer.length > MAX_BYTES) {
    return {
      valid: false,
      error: "Image size must be under 50 MB."
    };
  }
  const isPng = buffer.length >= 8 && buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71;
  const isJpg = buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
  const isGif = buffer.length >= 6 && buffer.subarray(0, 4).toString("ascii") === "GIF8";
  const isWebp = buffer.length >= 12 && buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP";
  let detectedExt = null;
  if (isPng) detectedExt = "png";
  else if (isJpg) detectedExt = "jpg";
  else if (isGif) detectedExt = "gif";
  else if (isWebp) detectedExt = "webp";
  if (!detectedExt) {
    return {
      valid: false,
      error: "Unsupported or invalid image file signature (only PNG, JPG, WEBP, GIF allowed)."
    };
  }
  if (expectedSubType) {
    const sub = expectedSubType.toLowerCase();
    if (sub === "png" && !isPng) {
      return { valid: false, error: "Invalid PNG file signature." };
    }
    if ((sub === "jpg" || sub === "jpeg") && !isJpg) {
      return { valid: false, error: "Invalid JPEG file signature." };
    }
    if (sub === "gif" && !isGif) {
      return { valid: false, error: "Invalid GIF file signature." };
    }
    if (sub === "webp" && !isWebp) {
      return { valid: false, error: "Invalid WEBP file signature." };
    }
  }
  return { valid: true, ext: detectedExt };
}
function validateSafeImageUpload(dataUrl) {
  const matches = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i);
  if (!matches) {
    return {
      valid: false,
      error: "Only PNG, JPG, WEBP, and GIF images are allowed."
    };
  }
  const subType = matches[1].toLowerCase();
  const buffer = Buffer.from(matches[2], "base64");
  const check = validateSafeImageBuffer(buffer, subType);
  if (!check.valid || !check.ext) {
    return { valid: false, error: check.error };
  }
  const ext = subType === "jpeg" ? "jpg" : subType;
  return { valid: true, ext, buffer };
}

// src/server/fleetSync.ts
var import_crypto2 = __toESM(require("crypto"), 1);
var import_dns = __toESM(require("dns"), 1);
var import_fs2 = __toESM(require("fs"), 1);
var import_net = __toESM(require("net"), 1);
var import_path2 = __toESM(require("path"), 1);

// src/utils/csvParser.ts
function parseCSVToRows(text) {
  const rows = [];
  let row = [];
  let inQuotes = false;
  let curVal = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];
    if (char === '"' && inQuotes && nextChar === '"') {
      curVal += '"';
      i++;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      row.push(curVal.trim());
      curVal = "";
    } else if ((char === "\r" || char === "\n") && !inQuotes) {
      if (char === "\r" && nextChar === "\n") i++;
      row.push(curVal.trim());
      if (row.some((c) => c.length > 0)) {
        rows.push(row);
      }
      row = [];
      curVal = "";
    } else {
      curVal += char;
    }
  }
  if (curVal.length > 0 || row.length > 0) {
    row.push(curVal.trim());
    if (row.some((c) => c.length > 0)) {
      rows.push(row);
    }
  }
  return rows;
}
function extractPrice(text) {
  if (!text) return null;
  const match = text.match(/[\d,]+/);
  if (!match) return null;
  const num = parseInt(match[0].replace(/,/g, ""), 10);
  return isNaN(num) || num <= 0 ? null : num;
}
function extractVoltage(text) {
  const match = text.match(/(\d+(?:\.\d+)?)\s*v(?:olts?)?/i);
  if (match) {
    const val = parseFloat(match[1]);
    if (val >= 24 && val <= 120) return val;
  }
  return 72;
}
function extractAh(text) {
  const match = text.match(/(\d+(?:\.\d+)?)\s*ah/i);
  if (match) {
    const val = parseFloat(match[1]);
    if (val >= 10 && val <= 120) return val;
  }
  return 30;
}
function detectChemistry(text) {
  const lower = text.toLowerCase();
  if (lower.includes("iron phosphate") || lower.includes("lfp") || lower.includes("lifepo4")) {
    return "lfp";
  }
  if (lower.includes("lithium") || lower.includes("ncm") || lower.includes("nmc") || lower.includes("ternary")) {
    return "nmc";
  }
  if (lower.includes("graphene") || lower.includes("nano carbon") || lower.includes("ncf") || lower.includes("ttfar")) {
    return "graphene";
  }
  if (lower.includes("lead acid") || lower.includes("dry battery") || lower.includes("gel")) {
    return "lead-acid";
  }
  return "graphene";
}
function unwrapImageUrl(rawUrl, notesFallback) {
  const clean = (u) => {
    if (!u) return void 0;
    const trimmed = u.split("\n")[0].trim();
    if (!trimmed) return void 0;
    if (trimmed.includes("/_next/image?")) {
      try {
        const parsed = new URL(trimmed);
        const inner = parsed.searchParams.get("url");
        if (inner) {
          const decoded = decodeURIComponent(inner);
          if (decoded.startsWith("/")) {
            return `${parsed.origin}${decoded}`;
          }
          if (decoded.startsWith("http")) {
            return decoded;
          }
        }
      } catch {
        const m = trimmed.match(/^(https?:\/\/[^/]+)\/_next\/image\?[^#]*?url=([^&]+)/i);
        if (m) {
          const decoded = decodeURIComponent(m[2]);
          if (decoded.startsWith("/")) return `${m[1]}${decoded}`;
          if (decoded.startsWith("http")) return decoded;
        }
      }
    }
    return trimmed;
  };
  const primary = clean(rawUrl);
  if (primary) return primary;
  if (notesFallback) {
    const imgMatch = notesFallback.match(/Image:\s*(https?:\/\/\S+)/i);
    if (imgMatch) {
      return clean(imgMatch[1]);
    }
  }
  return void 0;
}
function normalizeBrandName(rawBrand) {
  const b = (rawBrand || "").trim();
  if (!b) return "Custom EV";
  const lower = b.toLowerCase();
  if (lower === "crown electric mobility" || lower === "crown" || lower === "crown electric") {
    return "Crown Electric";
  }
  return b;
}
function parseEVModelsCSV(csvContent, targetBrandOverride) {
  if (!csvContent || !csvContent.trim()) {
    return {
      success: false,
      models: [],
      totalRows: 0,
      error: "CSV file is empty.",
      isScraperFormat: false
    };
  }
  const rows = parseCSVToRows(csvContent);
  if (rows.length < 2) {
    return {
      success: false,
      models: [],
      totalRows: rows.length,
      error: "CSV file must contain a header and at least one data row.",
      isScraperFormat: false
    };
  }
  const rawHeader = rows[0].map((h) => h.replace(/^\uFEFF/, "").trim().toLowerCase());
  const dataRows = rows.slice(1);
  const isStandard = rawHeader.includes("brand") || rawHeader.includes("price_numeric_pkr") || rawHeader.includes("image_source_url") || rawHeader.includes("model") && rawHeader.includes("price") || rawHeader.includes("name") && (rawHeader.includes("motor") || rawHeader.includes("battery"));
  const isScraper = !isStandard && (rawHeader.includes("web_scraper_order") || rawHeader.includes("item_page_link") || rawHeader.includes("title") && rawHeader.includes("title2"));
  const parsedModels = [];
  let detectedBrand = targetBrandOverride || "";
  const findHeaderIndex = (candidates) => {
    for (const c of candidates) {
      const idx = rawHeader.findIndex((h) => h === c);
      if (idx !== -1) return idx;
    }
    return -1;
  };
  if (isStandard) {
    const idIdx = findHeaderIndex(["id", "model_id", "slug"]);
    const brandIdx = findHeaderIndex(["brand", "brand_name", "manufacturer", "company"]);
    const modelIdx = findHeaderIndex(["model", "model_name", "name", "product_name", "product", "vehicle_name"]);
    const variantIdx = findHeaderIndex(["variant", "version", "trim"]);
    const categoryIdx = findHeaderIndex(["category", "vehicle_type", "body_type", "class"]);
    const statusIdx = findHeaderIndex(["status", "availability"]);
    const priceIdx = findHeaderIndex(["price_numeric_pkr", "price", "price_pkr", "product_price", "cost"]);
    const currencyIdx = findHeaderIndex(["currency"]);
    const voltIdx = findHeaderIndex(["voltage", "volts", "battery_voltage"]);
    const ahIdx = findHeaderIndex(["amphours", "amp_hours", "ah", "capacity", "battery_capacity_ah", "battery_capacity"]);
    const whIdx = findHeaderIndex(["batterywh", "wh", "energy"]);
    const chemIdx = findHeaderIndex(["chemistry", "battery_chemistry"]);
    const bLabelIdx = findHeaderIndex(["battery", "batterylabel", "battery_label", "battery_spec"]);
    const bTypeIdx = findHeaderIndex(["batterytype", "battery_type", "battery"]);
    const motorIdx = findHeaderIndex(["motor", "motor_power", "motor_power_w", "motor_watts"]);
    const rMinIdx = findHeaderIndex(["range", "rangemin", "range_min", "range_km"]);
    const rMaxIdx = findHeaderIndex(["rangemax", "range_max"]);
    const speedIdx = findHeaderIndex(["top_speed", "topspeed", "speed", "max_speed", "top_speed_kmh"]);
    const chargeIdx = findHeaderIndex(["charging_time", "chargetime", "charge_time", "charging"]);
    const loadIdx = findHeaderIndex(["load_capacity", "loadingcapacity", "loading_capacity", "payload", "max_load"]);
    const weightIdx = findHeaderIndex(["weight", "curb_weight", "net_weight"]);
    const securityIdx = findHeaderIndex(["security", "anti_theft", "lock"]);
    const colorsIdx = findHeaderIndex(["colours", "colors", "color_options"]);
    const imgIdx = findHeaderIndex(["image_source_url", "image", "image_url", "image_png", "image2", "image_2", "photo"]);
    const imgKeyIdx = findHeaderIndex(["image_key"]);
    const imgFileIdx = findHeaderIndex(["image_file_white_bg_webp"]);
    const descIdx = findHeaderIndex(["description", "note", "desc"]);
    const notesIdx = findHeaderIndex(["notes", "note", "description"]);
    const featIdx = findHeaderIndex(["extra_features", "keyfeatures", "features", "key_features"]);
    const closestIdx = findHeaderIndex(["closest_current_model"]);
    const srcIdx = findHeaderIndex(["product_url", "source", "item_page_link", "link", "url"]);
    const chargerIdx = findHeaderIndex(["charger"]);
    const warrantyIdx = findHeaderIndex(["warranty", "battery_warranty_months", "warranty_months"]);
    const brakesIdx = findHeaderIndex(["brakes", "brake_system"]);
    const fBrakeIdx = rawHeader.findIndex((h) => h === "front_brake" || h.includes("front_brake"));
    const rBrakeIdx = rawHeader.findIndex((h) => h === "rear_brake" || h.includes("rear_brake"));
    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      const rawModelVal = modelIdx >= 0 && row[modelIdx] ? row[modelIdx].trim() : "";
      const rawBrandVal = brandIdx >= 0 && row[brandIdx] ? row[brandIdx].trim() : "";
      const brand = targetBrandOverride ? normalizeBrandName(targetBrandOverride) : normalizeBrandName(rawBrandVal || "Custom EV");
      if (!detectedBrand && brand) detectedBrand = brand;
      let modelName = rawModelVal || `Model ${i + 1}`;
      if (rawBrandVal && modelName.toLowerCase().startsWith(rawBrandVal.toLowerCase())) {
        modelName = modelName.replace(new RegExp(`^${rawBrandVal}\\s*`, "i"), "").trim();
      }
      if (brand && modelName.toLowerCase().startsWith(brand.toLowerCase())) {
        modelName = modelName.replace(new RegExp(`^${brand}\\s*`, "i"), "").trim();
      }
      if (brand === "Crown Electric") {
        modelName = modelName.replace(/^Crown(?:\s+Electric(?:\s+Mobility)?)?\s*/i, "").trim();
      }
      if (!modelName) modelName = rawModelVal || `Model ${i + 1}`;
      let variant = variantIdx >= 0 && row[variantIdx] ? row[variantIdx].trim() : "";
      const parenMatch = modelName.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
      if (parenMatch && !variant) {
        modelName = parenMatch[1].trim();
        variant = parenMatch[2].trim();
      }
      const price = extractPrice(priceIdx >= 0 ? row[priceIdx] : void 0) || 2e5;
      const batteryLabelRaw = bLabelIdx >= 0 && row[bLabelIdx] ? row[bLabelIdx].trim() : "";
      const batteryTypeRaw = bTypeIdx >= 0 && row[bTypeIdx] ? row[bTypeIdx].trim() : "";
      const notesRaw = notesIdx >= 0 && row[notesIdx] ? row[notesIdx].trim() : "";
      const descRaw = descIdx >= 0 && row[descIdx] ? row[descIdx].trim() : "";
      const combinedBatteryText = `${batteryLabelRaw} ${batteryTypeRaw} ${notesRaw} ${descRaw}`;
      const rawVolt = voltIdx >= 0 && row[voltIdx] ? String(row[voltIdx]).replace(/[^0-9.]/g, "") : "";
      const voltage = rawVolt ? parseFloat(rawVolt) || extractVoltage(combinedBatteryText) : extractVoltage(combinedBatteryText);
      const rawAh = ahIdx >= 0 && row[ahIdx] ? String(row[ahIdx]).replace(/[^0-9.]/g, "") : "";
      const ampHours = rawAh ? parseFloat(rawAh) || extractAh(combinedBatteryText) : extractAh(combinedBatteryText);
      const batteryWh = whIdx >= 0 && row[whIdx] ? parseFloat(row[whIdx]) || Math.round(voltage * ampHours) : Math.round(voltage * ampHours);
      const chemVal = chemIdx >= 0 && row[chemIdx] ? row[chemIdx].toLowerCase() : "";
      const chemistry = chemVal === "lfp" || chemVal === "nmc" || chemVal === "graphene" || chemVal === "lead-acid" ? chemVal : detectChemistry(combinedBatteryText);
      const rawId = idIdx >= 0 && row[idIdx] ? row[idIdx].trim() : "";
      const id = rawId && !/^\d+$/.test(rawId) ? rawId : `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${modelName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}${variant ? `-${variant.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : ""}-${Date.now().toString().slice(-4)}${i}`;
      const keyFeatures = featIdx >= 0 && row[featIdx] ? row[featIdx].split(/[,|;·•]/).map((s) => s.trim()).filter(Boolean) : void 0;
      const colors = colorsIdx >= 0 && row[colorsIdx] ? row[colorsIdx].split(/[,|;]/).map((s) => s.trim()).filter(Boolean) : void 0;
      let parsedRMin = 75;
      let parsedRMax = 95;
      const rangeText = rMinIdx >= 0 && row[rMinIdx] ? row[rMinIdx].trim() : "";
      if (rangeText) {
        const match = rangeText.match(/(\d+)(?:\s*(?:-|–|—|to)\s*(\d+))?/i);
        if (match) {
          parsedRMin = parseInt(match[1], 10);
          parsedRMax = match[2] ? parseInt(match[2], 10) : parsedRMin;
        }
      }
      if (rMaxIdx >= 0 && row[rMaxIdx]) {
        const val = parseFloat(row[rMaxIdx]);
        if (!isNaN(val) && val > 0) parsedRMax = val;
      }
      const charger = chargerIdx >= 0 && row[chargerIdx] ? row[chargerIdx].trim() : void 0;
      let warranty = warrantyIdx >= 0 && row[warrantyIdx] ? row[warrantyIdx].trim() : void 0;
      if (warranty && /^\d+$/.test(warranty)) {
        warranty = `${warranty} Months (Battery Only)`;
      }
      let brakes = brakesIdx >= 0 && row[brakesIdx] ? row[brakesIdx].trim() : void 0;
      if (!brakes) {
        const frontBrake = fBrakeIdx >= 0 && row[fBrakeIdx] ? row[fBrakeIdx].trim() : "";
        const rearBrake = rBrakeIdx >= 0 && row[rBrakeIdx] ? row[rBrakeIdx].trim() : "";
        brakes = [frontBrake, rearBrake].filter(Boolean).join(" / ") || void 0;
      }
      let motor = motorIdx >= 0 && row[motorIdx] ? row[motorIdx].trim() : "1200W Multi-Mode Motor";
      if (/^\d+$/.test(motor)) {
        motor = `${motor}W Electric Motor`;
      }
      let topSpeed = speedIdx >= 0 && row[speedIdx] ? row[speedIdx].trim() : "50 km/h";
      if (/^\d+$/.test(topSpeed)) {
        topSpeed = `${topSpeed} km/h`;
      }
      const chargeTime = chargeIdx >= 0 && row[chargeIdx] && row[chargeIdx].trim() || (chemistry === "lfp" ? "4-5 hrs" : "6-8 hrs");
      const resolvedImage = unwrapImageUrl(imgIdx >= 0 ? row[imgIdx] : void 0, notesRaw);
      parsedModels.push({
        id,
        brand,
        model: modelName,
        variant: variant || void 0,
        category: categoryIdx >= 0 && row[categoryIdx] ? row[categoryIdx].trim() : "Electric Scooter",
        status: statusIdx >= 0 && row[statusIdx] ? row[statusIdx].trim() : void 0,
        price,
        currency: currencyIdx >= 0 && row[currencyIdx] ? row[currencyIdx].trim() : "PKR",
        voltage,
        ampHours,
        batteryWh,
        batteryLabel: batteryLabelRaw || `${voltage}V ${ampHours}Ah`,
        batteryType: batteryTypeRaw || (chemistry === "lfp" ? "Lithium Iron Phosphate (LFP)" : chemistry === "nmc" ? "Lithium NMC" : "Nano Carbon Graphene"),
        chemistry,
        motor,
        rangeMin: parsedRMin,
        rangeMax: parsedRMax,
        rangeText: rangeText || void 0,
        topSpeed,
        chargeTime,
        charger,
        weight: weightIdx >= 0 && row[weightIdx] ? row[weightIdx].trim() : void 0,
        loadingCapacity: loadIdx >= 0 && row[loadIdx] ? row[loadIdx].trim() : void 0,
        security: securityIdx >= 0 && row[securityIdx] ? row[securityIdx].trim() : void 0,
        brakes,
        colors,
        warranty,
        image: resolvedImage,
        imageKey: imgKeyIdx >= 0 && row[imgKeyIdx] ? row[imgKeyIdx].trim() : void 0,
        imageFileWhiteBgWebp: imgFileIdx >= 0 && row[imgFileIdx] ? row[imgFileIdx].trim() : void 0,
        closestCurrentModel: closestIdx >= 0 && row[closestIdx] ? row[closestIdx].trim() : void 0,
        keyFeatures,
        source: srcIdx >= 0 && row[srcIdx] ? row[srcIdx].trim() : "Admin CSV Import",
        sourceName: `${brand} Official`,
        note: descRaw || notesRaw || `Imported via Admin Dashboard`,
        notes: notesRaw || void 0
      });
    }
    if (!targetBrandOverride) {
      const uniqueBrands = Array.from(
        new Set(parsedModels.map((m) => normalizeBrandName(m.brand).trim()).filter(Boolean))
      );
      detectedBrand = uniqueBrands.length === 1 ? uniqueBrands[0] : void 0;
    }
  } else {
    const titleIdx = rawHeader.indexOf("title");
    const title2Idx = rawHeader.indexOf("title2");
    const descIdx = rawHeader.indexOf("name_1") !== -1 ? rawHeader.indexOf("name_1") : rawHeader.indexOf("product_description_paragraph_1");
    const linkIdx = rawHeader.indexOf("item_page_link");
    const priceColIndices = rawHeader.map((h, idx) => h.includes("price") || h.includes("title3") || h.includes("title4") || h.includes("title5") || h.includes("title6") || h.includes("title7") || h.includes("title8") ? idx : -1).filter((idx) => idx !== -1);
    const imageColIndices = rawHeader.map((h, idx) => (h.includes("image") || h.includes("url")) && !h.includes("start_url") && !h.includes("item_page_link") ? idx : -1).filter((idx) => idx !== -1);
    const speedColIdx = rawHeader.findIndex((h) => h.includes("feature_speed") || h.includes("topspeed") || h.includes("speed"));
    const rangeColIdx = rawHeader.findIndex((h) => h.includes("feature_range") || h.includes("range"));
    const motorColIdx = rawHeader.findIndex((h) => h.includes("motor_power") || h.includes("motor"));
    const batteryColIdx = rawHeader.findIndex((h) => h.includes("battery_type") || h.includes("battery") || h.includes("specification"));
    const priceGrapheneIdx = rawHeader.findIndex((h) => h.includes("price_graphene"));
    const priceLithiumIdx = rawHeader.findIndex((h) => h.includes("price_lithium"));
    const priceProductIdx = rawHeader.findIndex((h) => h.includes("product_price") || h === "price");
    for (let r = 0; r < dataRows.length; r++) {
      const row = dataRows[r];
      const title1 = titleIdx >= 0 ? row[titleIdx] : "";
      const title2 = title2Idx >= 0 ? row[title2Idx] : "";
      const link = linkIdx >= 0 ? row[linkIdx] : "";
      const desc = descIdx >= 0 ? row[descIdx] : "";
      const speedStr = speedColIdx >= 0 ? row[speedColIdx] || "" : "";
      const rangeStr = rangeColIdx >= 0 ? row[rangeColIdx] || "" : "";
      const motorStr = motorColIdx >= 0 ? row[motorColIdx] || "" : "";
      const batteryStr = batteryColIdx >= 0 ? row[batteryColIdx] || "" : "";
      const pGrapheneRaw = priceGrapheneIdx >= 0 ? row[priceGrapheneIdx] || "" : "";
      const pLithiumRaw = priceLithiumIdx >= 0 ? row[priceLithiumIdx] || "" : "";
      const pProductRaw = priceProductIdx >= 0 ? row[priceProductIdx] || "" : "";
      const fullText = `${title1} ${title2} ${desc} ${speedStr} ${rangeStr} ${motorStr} ${batteryStr}`;
      const pGraphene = extractPrice(pGrapheneRaw);
      const pLithium = extractPrice(pLithiumRaw);
      let detectedPrice = extractPrice(pProductRaw);
      if (!detectedPrice) {
        for (const pIdx of priceColIndices) {
          const val = row[pIdx];
          if (val && (/PKR|Rs|₨/i.test(val) || /[\d,]{4,}/.test(val))) {
            const p = extractPrice(val);
            if (p && p >= 35e3 && p <= 5e6) {
              detectedPrice = p;
              break;
            }
          }
        }
      }
      let detectedImage = void 0;
      for (const iIdx of imageColIndices) {
        const val = row[iIdx];
        if (val && val.startsWith("http") && !val.includes("/icon_") && !val.includes("download") && (val.includes(".webp") || val.includes(".png") || val.includes(".jpg") || val.includes(".jpeg"))) {
          detectedImage = val.split("\n")[0].trim();
          break;
        }
      }
      let rawName = (title1 || title2 || `Model ${r + 1}`).trim() || `Model ${r + 1}`;
      let brand = (targetBrandOverride || "").trim();
      if (!brand) {
        const combined = `${rawName} ${link} ${desc}`.toLowerCase();
        if (combined.includes("crown")) brand = "Crown";
        else if (combined.includes("jinpeng")) brand = "Jinpeng";
        else if (combined.includes("metro")) brand = "Metro";
        else if (combined.includes("yadea")) brand = "Yadea";
        else if (combined.includes("evee")) brand = "Evee";
        else if (combined.includes("jaguar")) brand = "MS Jaguar";
        else if (combined.includes("revoo")) brand = "REVOO";
        else if (combined.includes("vlektra")) brand = "Vlektra";
        else brand = "Custom EV";
      }
      if (!brand) brand = "Custom EV";
      if (!detectedBrand) detectedBrand = brand;
      let cleanModel = rawName.replace(new RegExp(`^${brand}\\s*`, "i"), "").trim();
      if (!cleanModel) cleanModel = rawName || `Model ${r + 1}`;
      let topSpeed = "50 km/h";
      const speedMatch = `${speedStr} ${fullText}`.match(/(\d+(?:\s*-\s*\d+)?)\s*km(?:\/|\s*per\s*)?h/i);
      if (speedMatch) {
        topSpeed = `${speedMatch[1].replace(/\s+/g, "")} km/h`;
      }
      let rangeMin = 65;
      let rangeMax = 85;
      const rangeMatch = `${rangeStr} ${fullText}`.match(/(\d+)(?:\s*(?:-|to)\s*(\d+))?\s*km/i);
      if (rangeMatch) {
        rangeMin = parseInt(rangeMatch[1], 10);
        rangeMax = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : rangeMin;
      }
      let motor = "1000W Electric Motor";
      const motorMatch = `${motorStr} ${fullText}`.match(/(\d{3,4})\s*w(?:atts?)?/i);
      if (motorMatch) {
        motor = `${motorMatch[1]}W Electric Motor`;
      }
      if (pGraphene && pLithium) {
        const vGraphene = extractVoltage(fullText) || 72;
        const ahGraphene = extractAh(fullText) || 32;
        const whGraphene = Math.round(vGraphene * ahGraphene);
        const gId = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${cleanModel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-graphene-${r + 1}`;
        parsedModels.push({
          id: gId,
          brand,
          model: cleanModel,
          variant: "Graphene",
          category: cleanModel.toLowerCase().includes("3w") ? "trike" : "scooter",
          price: pGraphene,
          voltage: vGraphene,
          ampHours: ahGraphene,
          batteryWh: whGraphene,
          batteryLabel: `${vGraphene}V ${ahGraphene}Ah Graphene`,
          batteryType: "Chilwee Graphene Battery",
          chemistry: "graphene",
          motor,
          rangeMin,
          rangeMax,
          topSpeed,
          chargeTime: "7-8 Hours",
          image: detectedImage,
          source: link || "https://pakev.pk",
          sourceName: `${brand} Official`,
          note: desc || `Official ${brand} ${cleanModel} Graphene edition.`
        });
        const vLithium = 76.8;
        const ahLithium = 30;
        const whLithium = Math.round(vLithium * ahLithium);
        const lId = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${cleanModel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-lithium-${r + 1}`;
        parsedModels.push({
          id: lId,
          brand,
          model: cleanModel,
          variant: "Phylion Lithium LFP",
          category: cleanModel.toLowerCase().includes("3w") ? "trike" : "scooter",
          price: pLithium,
          voltage: vLithium,
          ampHours: ahLithium,
          batteryWh: whLithium,
          batteryLabel: `${vLithium}V ${ahLithium}Ah Lithium LFP`,
          batteryType: "Phylion Lithium Iron Phosphate (LFP)",
          chemistry: "lfp",
          motor: motor.includes("1000") ? "1500W High Torque Motor" : motor,
          rangeMin: rangeMin + 10,
          rangeMax: rangeMax + 15,
          topSpeed,
          chargeTime: "4-5 Hours",
          image: detectedImage,
          source: link || "https://pakev.pk",
          sourceName: `${brand} Official`,
          note: desc || `Official ${brand} ${cleanModel} Phylion Lithium LFP edition.`
        });
      } else {
        const chemistry = detectChemistry(fullText);
        const voltage = extractVoltage(fullText);
        const ampHours = extractAh(fullText);
        const batteryWh = Math.round(voltage * ampHours);
        const isLithium = chemistry === "lfp" || chemistry === "nmc";
        let variant = "";
        if (/LFP|Lithium Iron Phosphate/i.test(fullText)) variant = "LFP";
        else if (/NCF|Nano Carbon/i.test(fullText)) variant = "NCF";
        else if (/Graphene|TTFAR/i.test(fullText)) variant = "Graphene";
        else if (/Lithium|NCM/i.test(fullText)) variant = "Lithium";
        const id = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${cleanModel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${r + 1}`;
        parsedModels.push({
          id,
          brand,
          model: cleanModel,
          variant: variant || (isLithium ? "Lithium" : "Graphene"),
          category: cleanModel.toLowerCase().includes("3w") ? "trike" : "scooter",
          price: detectedPrice || pGraphene || pLithium || 185e3,
          voltage,
          ampHours,
          batteryWh,
          batteryLabel: `${voltage}V ${ampHours}Ah ${variant || ""}`.trim(),
          batteryType: chemistry === "lfp" ? "Lithium Iron Phosphate (LFP)" : chemistry === "nmc" ? "Lithium Battery" : "Nano Carbon Graphene",
          chemistry,
          motor,
          rangeMin,
          rangeMax,
          topSpeed,
          chargeTime: isLithium ? "4-5 Hours" : "7-8 Hours",
          image: detectedImage,
          source: link || "https://pakev.pk",
          sourceName: `${brand} Official`,
          note: desc || `Official ${brand} electric vehicle model.`
        });
      }
    }
  }
  if (!targetBrandOverride) {
    const uniqueBrands = Array.from(
      new Set(parsedModels.map((m) => normalizeBrandName(m.brand).trim()).filter(Boolean))
    );
    detectedBrand = uniqueBrands.length === 1 ? uniqueBrands[0] : void 0;
  }
  return {
    success: parsedModels.length > 0,
    models: parsedModels,
    detectedBrand,
    totalRows: dataRows.length,
    isScraperFormat: isScraper
  };
}

// src/server/mysqlSync.ts
var import_promise = __toESM(require("mysql2/promise"), 1);
var MYSQL_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS ev_models (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    brand VARCHAR(191) NOT NULL DEFAULT '',
    model VARCHAR(191) NOT NULL DEFAULT '',
    variant VARCHAR(191) NULL,
    price BIGINT NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 0,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL,
    INDEX idx_ev_models_sort (sort_order)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS custom_blogs (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    category VARCHAR(191) NOT NULL DEFAULT 'Buyer Guides',
    is_deleted TINYINT(1) NOT NULL DEFAULT 0,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS custom_guides (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    category VARCHAR(191) NOT NULL DEFAULT 'battery',
    is_deleted TINYINT(1) NOT NULL DEFAULT 0,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS contact_inquiries (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(80) NULL,
    subject VARCHAR(500) NOT NULL DEFAULT 'General EV Inquiry',
    message LONGTEXT NOT NULL,
    status VARCHAR(64) NOT NULL DEFAULT 'logged',
    source VARCHAR(64) NULL DEFAULT 'website',
    admin_note LONGTEXT NULL,
    delivered_to LONGTEXT NOT NULL,
    received_at DATETIME(3) NOT NULL,
    updated_at DATETIME(3) NOT NULL,
    INDEX idx_contact_inquiries_received (received_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS subscriptions (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    identifier VARCHAR(191) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL DEFAULT 'EV User',
    status VARCHAR(64) NOT NULL DEFAULT 'free',
    plan VARCHAR(64) NULL,
    amount INT NULL,
    data LONGTEXT NOT NULL,
    created_at DATETIME(3) NOT NULL,
    updated_at DATETIME(3) NOT NULL,
    INDEX idx_subscriptions_created (created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS app_settings (
    setting_key VARCHAR(191) NOT NULL PRIMARY KEY,
    setting_value LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS media_uploads (
    filename VARCHAR(255) NOT NULL PRIMARY KEY,
    mime_type VARCHAR(120) NOT NULL DEFAULT 'application/octet-stream',
    size_bytes INT NOT NULL DEFAULT 0,
    data LONGBLOB NOT NULL,
    created_at DATETIME(3) NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
];
var HOSTINGER_MYSQL_SCHEMA_SQL = `${MYSQL_SCHEMA_STATEMENTS.join(";\n\n")};`;

// src/server/fleetSync.ts
var SYNC_CONFIG_FILE = process.env.VERCEL ? import_path2.default.join("/tmp", "goinfoev_sync_config.json") : import_path2.default.join(process.cwd(), "sync_config.json");
var memorySyncConfig = {
  apiKeyHash: "scrypt:17442eae1bbd3ad6ca9f60309699e86d:7beae8f8ab301443da467231b68c1fa763c3869f45a508f3b0a0930705ff979475288dec59f017922ac27b579ee1d3449b888d6182bdacbd726f0ab28e6f93e6",
  apiKeyMasked: "goinfo_ev_fb...9a25",
  apiKeyCreatedAt: "2026-11-28T19:45:04.000Z",
  sourceUrl: ""
};
function readSyncConfig() {
  try {
    if (import_fs2.default.existsSync(SYNC_CONFIG_FILE)) {
      const raw = import_fs2.default.readFileSync(SYNC_CONFIG_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        memorySyncConfig = parsed;
        return { ...memorySyncConfig };
      }
    }
  } catch (err) {
    console.warn("[FleetSync] Could not read sync_config.json:", err);
  }
  return memorySyncConfig ? { ...memorySyncConfig } : {};
}
function writeSyncConfig(config) {
  memorySyncConfig = { ...config };
  try {
    import_fs2.default.writeFileSync(SYNC_CONFIG_FILE, JSON.stringify(config, null, 2), { encoding: "utf-8", mode: 384 });
  } catch (err) {
    console.warn("[FleetSync] Could not persist sync_config.json to disk (using in-memory cache):", err);
  }
}
function maskSecret(secret) {
  const s = secret.trim();
  if (!s) return "";
  if (s.length <= 10) return `${s.slice(0, 3)}***${s.slice(-2)}`;
  return `${s.slice(0, 12)}...${s.slice(-4)}`;
}
function getSyncConfigPublicStatus() {
  const store = readSyncConfig();
  const envKey = process.env.FLEET_SYNC_API_KEY?.trim();
  let hasApiKey = false;
  let apiKeySource = "none";
  let apiKeyMasked = "";
  if (envKey && envKey.length >= 12) {
    hasApiKey = true;
    apiKeySource = "env";
    apiKeyMasked = maskSecret(envKey);
  } else if (store.apiKeyHash && store.apiKeyMasked) {
    hasApiKey = true;
    apiKeySource = "generated";
    apiKeyMasked = store.apiKeyMasked;
  }
  return {
    hasApiKey,
    apiKeySource,
    apiKeyMasked,
    apiKeyCreatedAt: store.apiKeyCreatedAt,
    sourceUrl: store.sourceUrl || "",
    hasSourceToken: Boolean(store.sourceToken && store.sourceToken.trim().length > 0),
    lastSyncAt: store.lastSyncAt,
    lastSyncSummary: store.lastSyncSummary
  };
}
function generateInboundSyncApiKey() {
  const rawKey = `goinfo_ev_${import_crypto2.default.randomBytes(20).toString("hex")}`;
  const masked = maskSecret(rawKey);
  const createdAt = (/* @__PURE__ */ new Date()).toISOString();
  const store = readSyncConfig();
  store.apiKeyHash = hashPassword(rawKey);
  store.apiKeyMasked = masked;
  store.apiKeyCreatedAt = createdAt;
  writeSyncConfig(store);
  return { apiKey: rawKey, masked, createdAt };
}
function revokeInboundSyncApiKey() {
  const store = readSyncConfig();
  delete store.apiKeyHash;
  delete store.apiKeyMasked;
  delete store.apiKeyCreatedAt;
  writeSyncConfig(store);
}
function verifyInboundSyncApiKey(providedKey) {
  const candidate = typeof providedKey === "string" ? providedKey.trim() : "";
  if (!candidate || candidate.length < 12 || candidate.length > 256) {
    return false;
  }
  const envKey = process.env.FLEET_SYNC_API_KEY?.trim();
  if (envKey && envKey.length >= 12) {
    const a = import_crypto2.default.createHash("sha256").update(candidate).digest();
    const b = import_crypto2.default.createHash("sha256").update(envKey).digest();
    if (import_crypto2.default.timingSafeEqual(a, b)) {
      return true;
    }
  }
  const store = readSyncConfig();
  if (store.apiKeyHash && store.apiKeyHash.startsWith("scrypt:")) {
    return verifyPassword(candidate, store.apiKeyHash);
  }
  return false;
}
function saveExternalSourceConfig(input) {
  const store = readSyncConfig();
  if (typeof input.sourceUrl === "string") {
    const cleanUrl = sanitizeText(input.sourceUrl, 1e3);
    if (cleanUrl && !/^https?:\/\//i.test(cleanUrl)) {
      throw new Error("Source URL must begin with http:// or https://");
    }
    store.sourceUrl = cleanUrl;
  }
  if (input.clearToken) {
    delete store.sourceToken;
  } else if (typeof input.sourceToken === "string" && input.sourceToken.trim()) {
    store.sourceToken = sanitizeText(input.sourceToken, 1e3);
  }
  writeSyncConfig(store);
  return getSyncConfigPublicStatus();
}
function getSavedSourceCredentials() {
  const store = readSyncConfig();
  return {
    sourceUrl: store.sourceUrl || "",
    sourceToken: store.sourceToken || ""
  };
}
function recordSyncHistory(summary) {
  const store = readSyncConfig();
  store.lastSyncAt = (/* @__PURE__ */ new Date()).toISOString();
  store.lastSyncSummary = sanitizeText(summary, 300);
  writeSyncConfig(store);
}
function isPrivateOrReservedIpv4(ip) {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true;
  if (a === 10) return true;
  if (a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true;
  return false;
}
function isPrivateOrReservedIp(ipRaw) {
  const ip = ipRaw.trim().toLowerCase();
  if (!ip) return true;
  if (ip.startsWith("::ffff:")) {
    return isPrivateOrReservedIpv4(ip.slice(7));
  }
  const version = import_net.default.isIP(ip);
  if (version === 4) {
    return isPrivateOrReservedIpv4(ip);
  }
  if (version === 6) {
    if (ip === "::" || ip === "::1") return true;
    if (ip.startsWith("fc") || ip.startsWith("fd")) return true;
    if (ip.startsWith("fe8") || ip.startsWith("fe9") || ip.startsWith("fea") || ip.startsWith("feb")) {
      return true;
    }
    return false;
  }
  return true;
}
async function assertSafeExternalUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Invalid external URL format.");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http:// or https:// external URLs are permitted.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("Embedded credentials in URL are not allowed.");
  }
  const rawHost = parsed.hostname.toLowerCase();
  const hostname = rawHost.startsWith("[") && rawHost.endsWith("]") ? rawHost.slice(1, -1) : rawHost;
  if (!hostname || hostname.includes("%") || hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local") || hostname.endsWith(".internal") || hostname === "metadata.google.internal") {
    throw new Error("Internal or local hostnames are blocked.");
  }
  if (import_net.default.isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error("Private or loopback IP addresses are blocked.");
    }
    return parsed;
  }
  const resolved = await import_dns.default.promises.lookup(hostname, { all: true });
  if (!resolved || resolved.length === 0) {
    throw new Error("Could not resolve external hostname.");
  }
  for (const entry of resolved) {
    if (isPrivateOrReservedIp(entry.address)) {
      throw new Error("Resolved IP address points to a restricted private network.");
    }
  }
  return parsed;
}
async function readResponseWithLimit(response, maxBytes) {
  const reader = response.body?.getReader();
  if (!reader) {
    const ab = await response.arrayBuffer();
    if (ab.byteLength > maxBytes) {
      throw new Error("External response exceeded maximum allowed size.");
    }
    return Buffer.from(ab);
  }
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("External response exceeded maximum allowed size.");
      }
      chunks.push(value);
    }
  }
  return Buffer.concat(chunks.map((c) => Buffer.from(c)));
}
async function safeFetchExternal(rawUrl, options = {}) {
  const timeoutMs = options.timeoutMs ?? 15e3;
  const maxBytes = options.maxBytes ?? 15 * 1024 * 1024;
  const initialParsed = await assertSafeExternalUrl(rawUrl);
  const initialOrigin = initialParsed.origin;
  let currentUrl = initialParsed.toString();
  for (let hop = 0; hop <= 3; hop += 1) {
    const currentOrigin = new URL(currentUrl).origin;
    const headersToSend = {};
    if (options.headers) {
      for (const [k, v] of Object.entries(options.headers)) {
        const lowerKey = k.toLowerCase();
        if (currentOrigin !== initialOrigin && (lowerKey === "authorization" || lowerKey === "x-api-key")) {
          continue;
        }
        headersToSend[k] = v;
      }
    }
    const resp = await fetch(currentUrl, {
      method: "GET",
      headers: headersToSend,
      redirect: "manual",
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (resp.status >= 300 && resp.status < 400) {
      const location = resp.headers.get("location");
      if (!location) {
        throw new Error("Redirect missing target location.");
      }
      const nextUrl = new URL(location, currentUrl).toString();
      currentUrl = (await assertSafeExternalUrl(nextUrl)).toString();
      continue;
    }
    if (!resp.ok) {
      throw new Error(`External platform responded with HTTP ${resp.status} ${resp.statusText}`);
    }
    const buffer = await readResponseWithLimit(resp, maxBytes);
    const contentType = (resp.headers.get("content-type") || "").toLowerCase();
    return { buffer, contentType, finalUrl: currentUrl };
  }
  throw new Error("Too many redirects while fetching external platform.");
}
function normalizeBrandDisplay(rawBrand) {
  const b = sanitizeText(rawBrand, 80);
  if (!b) return "Custom EV";
  const lower = b.toLowerCase();
  if (lower.includes("crown")) return "Crown Electric";
  if (lower.includes("yadea")) return "Yadea";
  if (lower.includes("evee")) return "Evee";
  if (lower.includes("metro")) return "Metro";
  if (lower.includes("jinpeng")) return "Jinpeng";
  if (lower.includes("united")) return "United";
  if (lower.includes("jaguar")) return "MS Jaguar";
  if (lower.includes("revoo")) return "REVOO";
  if (lower.includes("vlektra")) return "Vlektra";
  if (lower.includes("jolta")) return "Jolta";
  if (lower.includes("okla")) return "Okla";
  if (lower.includes("yj") || lower.includes("future")) return "YJ Future";
  return b;
}
function normalizeBrandMatchKey(brand) {
  const canonical = normalizeBrandDisplay(brand);
  return canonical.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function parsePriceNumber(val) {
  if (typeof val === "number" && Number.isFinite(val) && val > 0) {
    return val < 1e3 ? Math.round(val * 1e5) : Math.round(val);
  }
  const s = String(val ?? "").trim();
  if (!s) return null;
  const lacMatch = s.match(/(\d+(?:\.\d+)?)\s*(?:lac|lakh)/i);
  if (lacMatch) {
    return Math.round(parseFloat(lacMatch[1]) * 1e5);
  }
  const cleaned = s.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const num = parseFloat(cleaned);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num < 1e3 ? Math.round(num * 1e5) : Math.round(num);
}
function parseRangeBounds(rawRange, minField, maxField) {
  const nMin = Number(minField);
  const nMax = Number(maxField);
  if (Number.isFinite(nMin) && nMin > 0) {
    return { min: Math.round(nMin), max: Number.isFinite(nMax) && nMax >= nMin ? Math.round(nMax) : Math.round(nMin + 15) };
  }
  const text = String(rawRange ?? "");
  const nums = text.match(/\d+/g)?.map((n) => parseInt(n, 10)).filter((n) => n >= 15 && n <= 400) || [];
  if (nums.length >= 2) {
    return { min: Math.min(nums[0], nums[1]), max: Math.max(nums[0], nums[1]) };
  }
  if (nums.length === 1) {
    return { min: nums[0], max: nums[0] + 15 };
  }
  return { min: 65, max: 85 };
}
function parseVoltageAndAh(rawBattery, rawV, rawAh) {
  const text = String(rawBattery ?? "");
  const vNum = Number(rawV);
  const ahNum = Number(rawAh);
  let voltage = Number.isFinite(vNum) && vNum >= 24 && vNum <= 150 ? vNum : 72;
  let ampHours = Number.isFinite(ahNum) && ahNum >= 8 && ahNum <= 200 ? ahNum : 30;
  if (!(Number.isFinite(vNum) && vNum >= 24)) {
    const vMatch = text.match(/(\d+(?:\.\d+)?)\s*v/i);
    if (vMatch) voltage = Math.round(parseFloat(vMatch[1]));
  }
  if (!(Number.isFinite(ahNum) && ahNum >= 8)) {
    const ahMatch = text.match(/(\d+(?:\.\d+)?)\s*ah/i);
    if (ahMatch) ampHours = Math.round(parseFloat(ahMatch[1]));
  }
  return {
    voltage,
    ampHours,
    batteryWh: Math.round(voltage * ampHours)
  };
}
function detectChemistry2(rawText) {
  const lower = rawText.toLowerCase();
  if (lower.includes("nmc") || lower.includes("ternary")) return "nmc";
  if (lower.includes("graphene") || lower.includes("ttfar") || lower.includes("dry gel")) return "graphene";
  if (lower.includes("lead") || lower.includes("acid") || lower.includes("tubular")) return "lead-acid";
  return "lfp";
}
function extractImageFromRaw(raw) {
  const candidates = [
    raw.image,
    raw.image_source_url,
    raw.imageUrl,
    raw.image_url,
    raw.img,
    raw.photo,
    raw.thumbnail,
    raw.featured_image,
    Array.isArray(raw.images) ? typeof raw.images[0] === "string" ? raw.images[0] : raw.images[0]?.src || raw.images[0]?.url : void 0
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) {
      const s = c.trim();
      if (s.startsWith("/uploads/") || s.startsWith("/assets/") || /^https?:\/\//i.test(s) || /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(s)) {
        return s;
      }
    }
  }
  return "";
}
function normalizeExternalEVRecord(rawInput, index, brandOverride) {
  if (!rawInput || typeof rawInput !== "object") return null;
  const raw = rawInput;
  const rawModelName = sanitizeText(
    raw.model ?? raw.name ?? raw.title ?? raw.product_name ?? raw.model_name,
    120
  );
  if (!rawModelName) return null;
  const rawBrand = brandOverride && brandOverride.toLowerCase() !== "all" ? brandOverride : sanitizeText(raw.brand ?? raw.company ?? raw.manufacturer ?? raw.make, 80) || "Custom EV";
  const brand = normalizeBrandDisplay(rawBrand);
  const cleanModel = rawModelName.toLowerCase().startsWith(brand.toLowerCase() + " ") ? rawModelName.slice(brand.length).trim() || rawModelName : rawModelName;
  const variant = sanitizeText(raw.variant ?? raw.edition ?? raw.trim, 60);
  const category = sanitizeText(raw.category ?? raw.type, 60) || "Electric Scooter";
  const price = parsePriceNumber(raw.price_numeric_pkr) ?? parsePriceNumber(raw.price) ?? parsePriceNumber(raw.price_pkr) ?? parsePriceNumber(raw.selling_price) ?? parsePriceNumber(raw.amount);
  const batteryText = sanitizeText(
    raw.batteryLabel ?? raw.battery_label ?? raw.battery ?? raw.battery_spec,
    120
  );
  const { voltage, ampHours, batteryWh } = parseVoltageAndAh(
    batteryText,
    raw.voltage,
    raw.ampHours ?? raw.amp_hours ?? raw.ah
  );
  const chemistry = raw.chemistry && ["lfp", "graphene", "nmc", "lead-acid"].includes(String(raw.chemistry).toLowerCase()) ? String(raw.chemistry).toLowerCase() : detectChemistry2(`${batteryText} ${raw.batteryType || ""} ${raw.description || ""}`);
  const batteryType = sanitizeText(raw.batteryType ?? raw.battery_type, 60) || (chemistry === "graphene" ? "Graphene" : chemistry === "nmc" ? "Ternary Lithium (NMC)" : chemistry === "lead-acid" ? "Lead-Acid" : "Lithium LFP");
  const batteryLabel = batteryText || `${batteryType} ${voltage}V ${ampHours}Ah`;
  const motor = sanitizeText(raw.motor ?? raw.motor_power ?? raw.power, 100) || "1500W BLDC Motor";
  const { min: rangeMin, max: rangeMax } = parseRangeBounds(
    raw.range ?? raw.mileage,
    raw.rangeMin ?? raw.range_min,
    raw.rangeMax ?? raw.range_max
  );
  const topSpeed = sanitizeText(raw.topSpeed ?? raw.top_speed ?? raw.max_speed, 60) || "55 km/h";
  const chargeTime = sanitizeText(raw.chargeTime ?? raw.charging_time ?? raw.charge_time, 60) || "4 - 6 Hours";
  const slugBase = `${brand}-${cleanModel}${variant ? `-${variant}` : ""}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const id = sanitizeText(raw.id, 80) || `${slugBase || "ev-model"}-${index + 1}`;
  const image = extractImageFromRaw(raw);
  const rawColors = raw.colors ?? raw.colours;
  const colors = Array.isArray(rawColors) ? rawColors.map((c) => sanitizeText(c, 40)).filter(Boolean) : typeof rawColors === "string" ? rawColors.split(/[,|]/).map((c) => sanitizeText(c, 40)).filter(Boolean) : void 0;
  const extraFeaturesText = sanitizeText(raw.extraFeatures ?? raw.extra_features, 400);
  const keyFeatures = Array.isArray(raw.keyFeatures) ? raw.keyFeatures.map((f) => sanitizeText(f, 120)).filter(Boolean) : extraFeaturesText ? extraFeaturesText.split(/[,|;]/).map((f) => sanitizeText(f, 120)).filter(Boolean) : void 0;
  return {
    id,
    brand,
    model: cleanModel,
    variant,
    category,
    price,
    currency: sanitizeText(raw.currency, 16) || "PKR",
    status: sanitizeText(raw.status, 40) || "Available",
    voltage,
    ampHours,
    batteryWh: Number(raw.batteryWh) > 0 ? Number(raw.batteryWh) : batteryWh,
    batteryLabel,
    batteryType,
    chemistry,
    motor,
    rangeMin,
    rangeMax,
    topSpeed,
    chargeTime,
    image,
    imageKey: sanitizeText(raw.imageKey ?? raw.image_key, 80) || void 0,
    imageFileWhiteBgWebp: sanitizeText(raw.imageFileWhiteBgWebp ?? raw.image_file_white_bg_webp, 140) || void 0,
    source: sanitizeText(raw.source ?? raw.product_url, 300),
    sourceName: sanitizeText(raw.sourceName, 80) || "Platform API Sync",
    note: sanitizeText(raw.note ?? raw.description ?? raw.notes, 600),
    loadingCapacity: sanitizeText(raw.loadingCapacity ?? raw.loadCapacity ?? raw.load_capacity, 60) || void 0,
    weight: sanitizeText(raw.weight, 40) || void 0,
    security: sanitizeText(raw.security, 160) || void 0,
    brakes: sanitizeText(raw.brakes, 120) || void 0,
    colors,
    keyFeatures
  };
}
function extractModelsFromExternalPayload(rawTextOrJson, companyFilter) {
  const trimmed = rawTextOrJson.trim();
  if (!trimmed) return [];
  const targetCompany = companyFilter && companyFilter.toLowerCase() !== "all" ? companyFilter.trim() : void 0;
  const targetKey = targetCompany ? normalizeBrandMatchKey(targetCompany) : void 0;
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      parsed = null;
    }
    if (parsed !== null) {
      let rawArray = [];
      if (Array.isArray(parsed)) {
        rawArray = parsed;
      } else if (parsed && typeof parsed === "object") {
        const candidates = [
          parsed.models,
          parsed.data,
          parsed.products,
          parsed.items,
          parsed.vehicles,
          parsed.results,
          parsed.fleet
        ];
        const found = candidates.find((c) => Array.isArray(c));
        if (found) {
          rawArray = found;
        } else if (parsed.companies && typeof parsed.companies === "object") {
          for (const [compName, compList] of Object.entries(parsed.companies)) {
            if (Array.isArray(compList)) {
              for (const item of compList) {
                if (item && typeof item === "object") {
                  rawArray.push({ brand: compName, ...item });
                }
              }
            }
          }
        }
      }
      const normalized = rawArray.map((item, idx) => normalizeExternalEVRecord(item, idx)).filter((m) => Boolean(m));
      if (!targetKey) return normalized;
      const matched = normalized.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
      if (matched.length === 0 && normalized.length > 0 && normalized.every((m) => m.brand === "Custom EV")) {
        return normalized.map((m) => ({ ...m, brand: normalizeBrandDisplay(targetCompany) }));
      }
      return matched;
    }
  }
  const csvRes = parseEVModelsCSV(trimmed, targetCompany);
  if (csvRes.success && Array.isArray(csvRes.models)) {
    if (!targetKey) return csvRes.models;
    return csvRes.models.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
  }
  return [];
}
function mergeCatalogCompanyWise(existingCatalog, incomingModels, mode, targetCompany) {
  if (incomingModels.length === 0) return existingCatalog;
  const targetKeys = /* @__PURE__ */ new Set();
  if (targetCompany && targetCompany.toLowerCase() !== "all") {
    targetKeys.add(normalizeBrandMatchKey(targetCompany));
  } else {
    for (const m of incomingModels) {
      targetKeys.add(normalizeBrandMatchKey(m.brand));
    }
  }
  if (mode === "replace") {
    const remaining = existingCatalog.filter(
      (m) => !targetKeys.has(normalizeBrandMatchKey(m.brand))
    );
    return [...incomingModels, ...remaining];
  }
  const map = /* @__PURE__ */ new Map();
  for (const m of existingCatalog) {
    map.set(m.id, m);
  }
  for (const m of incomingModels) {
    map.set(m.id, m);
  }
  return Array.from(map.values());
}
function sanitizeSlug(rawSlug) {
  const s = sanitizeText(rawSlug, 120).toLowerCase().replace(/[^a-z0-9-_]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);
  return s;
}
function findCatalogIndexBySlug(catalog, slug) {
  const clean = sanitizeSlug(slug);
  if (!clean) return -1;
  return catalog.findIndex(
    (m) => sanitizeSlug(m.slug) === clean || sanitizeSlug(m.id) === clean
  );
}
function formatMeasurement(val, suffix) {
  if (val === null || val === void 0 || val === "") return void 0;
  if (typeof val === "number" && Number.isFinite(val)) {
    return `${val} ${suffix}`;
  }
  const str = sanitizeText(val, 60);
  if (!str) return void 0;
  return /\d$/.test(str) ? `${str} ${suffix}` : str;
}
function normalizeProductSyncItem(rawInput) {
  if (!rawInput || typeof rawInput !== "object" || Array.isArray(rawInput)) {
    return { ok: false, slug: "", error: "Product item must be a JSON object." };
  }
  const raw = rawInput;
  const slug = sanitizeSlug(raw.slug);
  if (!slug) {
    return { ok: false, slug: "", error: "Missing or invalid 'slug' (must be non-empty alphanumeric slug)." };
  }
  const rawName = sanitizeText(raw.name ?? raw.model ?? raw.title, 120);
  if (!rawName) {
    return { ok: false, slug, error: `Missing 'name' for product '${slug}'.` };
  }
  const brand = normalizeBrandDisplay(sanitizeText(raw.brand ?? raw.company, 80) || "Custom EV");
  const cleanModel = rawName.toLowerCase().startsWith(brand.toLowerCase() + " ") ? rawName.slice(brand.length).trim() || rawName : rawName;
  const category = sanitizeText(raw.category ?? raw.type, 60) || "Electric Scooter";
  let price = null;
  if (typeof raw.price_pkr === "number" && Number.isFinite(raw.price_pkr)) {
    price = raw.price_pkr > 0 ? Math.round(raw.price_pkr) : null;
  } else {
    price = parsePriceNumber(raw.price_pkr) ?? parsePriceNumber(raw.price);
  }
  const batteryText = sanitizeText(raw.battery ?? raw.battery_spec ?? raw.batteryLabel, 120);
  const { voltage, ampHours, batteryWh } = parseVoltageAndAh(
    batteryText,
    raw.voltage,
    raw.ampHours ?? raw.amp_hours
  );
  const chemistry = raw.chemistry && ["lfp", "graphene", "nmc", "lead-acid"].includes(String(raw.chemistry).toLowerCase()) ? String(raw.chemistry).toLowerCase() : detectChemistry2(`${batteryText} ${raw.extra_features || ""}`);
  const batteryType = chemistry === "graphene" ? "Graphene" : chemistry === "nmc" ? "Ternary Lithium (NMC)" : chemistry === "lead-acid" ? "Lead-Acid" : "Lithium LFP";
  const batteryLabel = batteryText || `${batteryType} ${voltage}V ${ampHours}Ah`;
  const rangeBounds = parseRangeBounds(raw.range_km ?? raw.range, raw.range_min, raw.range_max);
  const rangeText = typeof raw.range_km === "number" ? `${raw.range_km} km` : sanitizeText(raw.range_km ?? raw.rangeText, 40) || `${rangeBounds.min}-${rangeBounds.max} km`;
  const motor = sanitizeText(raw.motor, 100) || "1500W BLDC Motor";
  const topSpeed = formatMeasurement(raw.top_speed ?? raw.topSpeed, "km/h") || "55 km/h";
  const chargeTime = sanitizeText(raw.charging_time ?? raw.chargeTime, 60) || "4 - 6 Hours";
  const loadingCapacity = formatMeasurement(raw.load_capacity_kg ?? raw.load_capacity ?? raw.loadingCapacity, "kg");
  const weight = formatMeasurement(raw.weight_kg ?? raw.weight, "kg");
  const security = sanitizeText(raw.security, 160) || void 0;
  const brakes = sanitizeText(raw.brakes, 120) || void 0;
  const status = sanitizeText(raw.status, 40) || "Available";
  const closestCurrentModel = sanitizeText(raw.closest_current_model ?? raw.closestCurrentModel, 120) || void 0;
  const rawColors = raw.colours ?? raw.colors;
  const colors = Array.isArray(rawColors) ? rawColors.map((c) => sanitizeText(c, 40)).filter(Boolean) : typeof rawColors === "string" ? rawColors.split(/[,|]/).map((c) => sanitizeText(c, 40)).filter(Boolean) : void 0;
  let extraFeaturesStr;
  let keyFeatures;
  if (Array.isArray(raw.extra_features)) {
    keyFeatures = raw.extra_features.map((f) => sanitizeText(f, 120)).filter(Boolean);
    extraFeaturesStr = keyFeatures.join(", ");
  } else {
    const text = sanitizeText(raw.extra_features ?? raw.extraFeatures, 500);
    if (text) {
      extraFeaturesStr = text;
      keyFeatures = text.split(/[,|;]/).map((f) => sanitizeText(f, 120)).filter(Boolean);
    }
  }
  const image = extractImageFromRaw(raw);
  const model = {
    id: slug,
    slug,
    brand,
    model: cleanModel,
    variant: sanitizeText(raw.variant, 60) || void 0,
    category,
    status,
    price,
    currency: "PKR",
    voltage,
    ampHours,
    batteryWh,
    batteryLabel,
    batteryType,
    chemistry,
    motor,
    rangeMin: rangeBounds.min,
    rangeMax: rangeBounds.max,
    rangeText,
    topSpeed,
    chargeTime,
    weight,
    loadingCapacity,
    brakes,
    security,
    colors,
    closestCurrentModel,
    keyFeatures,
    extraFeatures: extraFeaturesStr,
    image,
    source: sanitizeText(raw.source ?? raw.product_url, 300),
    sourceName: "GoInfoEV Product Sync API",
    note: extraFeaturesStr || sanitizeText(raw.note ?? raw.description, 400) || ""
  };
  return { ok: true, slug, model };
}
function upsertProductsBySlug(existingCatalog, incoming) {
  const nextCatalog = [...existingCatalog];
  const results = [];
  let createdCount = 0;
  let updatedCount = 0;
  for (const item of incoming) {
    const { slug, model } = item;
    const existingIdx = findCatalogIndexBySlug(nextCatalog, slug);
    if (existingIdx !== -1) {
      const existing = nextCatalog[existingIdx];
      nextCatalog[existingIdx] = {
        ...existing,
        ...model,
        id: existing.id || slug,
        slug,
        image: model.image || existing.image
      };
      updatedCount += 1;
      results.push({ slug, status: "updated" });
    } else {
      nextCatalog.unshift({
        ...model,
        id: slug,
        slug
      });
      createdCount += 1;
      results.push({ slug, status: "created" });
    }
  }
  return { nextCatalog, results, createdCount, updatedCount };
}

// src/server/vercelHandler.ts
var CWD_SUBSCRIPTIONS_FILE = import_path3.default.join(process.cwd(), "subscriptions.json");
var TMP_SUBSCRIPTIONS_FILE = "/tmp/subscriptions.json";
var CWD_PAYMENT_CONFIG_FILE = import_path3.default.join(process.cwd(), "payment-config.json");
var TMP_PAYMENT_CONFIG_FILE = "/tmp/payment-config.json";
function readSubscriptionsFromDisk() {
  for (const filePath of [TMP_SUBSCRIPTIONS_FILE, CWD_SUBSCRIPTIONS_FILE]) {
    try {
      if (import_fs3.default.existsSync(filePath)) {
        const parsed = JSON.parse(import_fs3.default.readFileSync(filePath, "utf-8"));
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
    }
  }
  return [];
}
function writeSubscriptionsToDisk(list) {
  const json = JSON.stringify(list, null, 2);
  try {
    import_fs3.default.writeFileSync(CWD_SUBSCRIPTIONS_FILE, json, "utf-8");
  } catch {
  }
  try {
    import_fs3.default.writeFileSync(TMP_SUBSCRIPTIONS_FILE, json, "utf-8");
  } catch {
  }
}
var memorySubscriptions = readSubscriptionsFromDisk();
var CWD_CATALOG_FILE = import_path3.default.join(process.cwd(), "custom_catalog.json");
var TMP_CATALOG_FILE = "/tmp/custom_catalog.json";
function readCatalogFromDisk() {
  try {
    if (import_fs3.default.existsSync(TMP_CATALOG_FILE)) {
      const parsed = JSON.parse(import_fs3.default.readFileSync(TMP_CATALOG_FILE, "utf-8"));
      if (Array.isArray(parsed)) {
        return { models: parsed, persisted: true, updatedAt: Date.now() };
      }
      if (parsed && Array.isArray(parsed.models)) {
        return {
          models: parsed.models,
          persisted: true,
          updatedAt: Number(parsed.updatedAt) || Date.now()
        };
      }
    }
  } catch {
  }
  try {
    if (import_fs3.default.existsSync(CWD_CATALOG_FILE)) {
      const parsed = JSON.parse(import_fs3.default.readFileSync(CWD_CATALOG_FILE, "utf-8"));
      if (Array.isArray(parsed)) {
        return { models: parsed, persisted: !process.env.VERCEL, updatedAt: 0 };
      }
    }
  } catch {
  }
  return { models: [...EV_MODELS], persisted: false, updatedAt: 0 };
}
var catalogUpdatedAt = 0;
var catalogPersisted = false;
function writeCatalogToDisk(catalog) {
  catalogUpdatedAt = Date.now();
  catalogPersisted = true;
  const json = JSON.stringify(catalog, null, 2);
  try {
    import_fs3.default.writeFileSync(CWD_CATALOG_FILE, json, "utf-8");
  } catch {
  }
  try {
    import_fs3.default.writeFileSync(
      TMP_CATALOG_FILE,
      JSON.stringify({ models: catalog, updatedAt: catalogUpdatedAt }),
      "utf-8"
    );
  } catch {
  }
}
var initialCatalogState = readCatalogFromDisk();
var memoryCatalog = initialCatalogState.models;
catalogPersisted = initialCatalogState.persisted;
catalogUpdatedAt = initialCatalogState.updatedAt;
var customAdminPassHash = null;
var recoveryEmail = process.env.ADMIN_RECOVERY_EMAIL || "Hamdan7394@gmail.com";
var CWD_BLOGS_FILE = import_path3.default.join(process.cwd(), "custom_blogs.json");
var TMP_BLOGS_FILE = "/tmp/custom_blogs.json";
var CWD_GUIDES_FILE = import_path3.default.join(process.cwd(), "custom_guides.json");
var TMP_GUIDES_FILE = "/tmp/custom_guides.json";
function readBlogsFromDisk() {
  for (const filePath of [TMP_BLOGS_FILE, CWD_BLOGS_FILE]) {
    try {
      if (import_fs3.default.existsSync(filePath)) {
        const parsed = JSON.parse(import_fs3.default.readFileSync(filePath, "utf-8"));
        if (parsed && typeof parsed === "object") {
          return {
            customBlogs: Array.isArray(parsed.customBlogs) ? parsed.customBlogs : [],
            deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []
          };
        }
      }
    } catch {
    }
  }
  return { customBlogs: [], deletedIds: [] };
}
function writeBlogsToDisk(state) {
  const json = JSON.stringify(state, null, 2);
  try {
    import_fs3.default.writeFileSync(CWD_BLOGS_FILE, json, "utf-8");
  } catch {
  }
  try {
    import_fs3.default.writeFileSync(TMP_BLOGS_FILE, json, "utf-8");
  } catch {
  }
}
function readGuidesFromDisk() {
  for (const filePath of [TMP_GUIDES_FILE, CWD_GUIDES_FILE]) {
    try {
      if (import_fs3.default.existsSync(filePath)) {
        const parsed = JSON.parse(import_fs3.default.readFileSync(filePath, "utf-8"));
        if (parsed && typeof parsed === "object") {
          return {
            customGuides: Array.isArray(parsed.customGuides) ? parsed.customGuides : [],
            deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []
          };
        }
      }
    } catch {
    }
  }
  return { customGuides: [], deletedIds: [] };
}
function writeGuidesToDisk(state) {
  const json = JSON.stringify(state, null, 2);
  try {
    import_fs3.default.writeFileSync(CWD_GUIDES_FILE, json, "utf-8");
  } catch {
  }
  try {
    import_fs3.default.writeFileSync(TMP_GUIDES_FILE, json, "utf-8");
  } catch {
  }
}
var memoryBlogs = readBlogsFromDisk();
var memoryGuides = readGuidesFromDisk();
var CWD_INQUIRIES_FILE = import_path3.default.join(process.cwd(), "inquiries.json");
var TMP_INQUIRIES_FILE = "/tmp/inquiries.json";
function readInquiriesFromDisk() {
  for (const filePath of [TMP_INQUIRIES_FILE, CWD_INQUIRIES_FILE]) {
    try {
      if (import_fs3.default.existsSync(filePath)) {
        const parsed = JSON.parse(import_fs3.default.readFileSync(filePath, "utf-8"));
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
    }
  }
  return [];
}
function writeInquiriesToDisk(list) {
  const json = JSON.stringify(list.slice(0, 500), null, 2);
  try {
    import_fs3.default.writeFileSync(CWD_INQUIRIES_FILE, json, "utf-8");
  } catch {
  }
  try {
    import_fs3.default.writeFileSync(TMP_INQUIRIES_FILE, json, "utf-8");
  } catch {
  }
}
var memoryInquiries = readInquiriesFromDisk();
function getVercelMailTransport() {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    return {
      configured: true,
      fromUser: smtpUser,
      transporter: import_nodemailer.default.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 8e3,
        greetingTimeout: 8e3,
        socketTimeout: 1e4
      })
    };
  }
  const user = gmailUser || smtpUser || "";
  const rawPass = gmailAppPass || smtpPass || "";
  const pass = gmailAppPass ? rawPass.replace(/\s+/g, "") : rawPass;
  if (user && pass) {
    return {
      configured: true,
      fromUser: user,
      transporter: import_nodemailer.default.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user, pass },
        connectionTimeout: 8e3,
        greetingTimeout: 8e3,
        socketTimeout: 1e4
      })
    };
  }
  return { configured: false, fromUser: "", transporter: null };
}
var VALID_BLOG_TOOLS = /* @__PURE__ */ new Set([
  "home",
  "products",
  "comparison",
  "savings",
  "range",
  "charging",
  "solar",
  "battery",
  "rider",
  "charging-stations",
  "blogs",
  "content"
]);
function sanitizeBlogRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = sanitizeText(raw.title, 220);
  if (!title) return null;
  const rawId = sanitizeSlug(raw.id || title) || `blog-${Date.now()}`;
  const excerpt = sanitizeText(raw.excerpt, 600) || title;
  const category = sanitizeText(raw.category, 80) || "\u{1F6F5} Buyer Guides";
  const readTime = sanitizeText(raw.readTime, 40) || "5 min read";
  const date = sanitizeText(raw.date, 40) || (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const author = sanitizeText(raw.author, 100) || "goinfoEV Editorial Team";
  const relatedTool = VALID_BLOG_TOOLS.has(String(raw.relatedTool)) ? String(raw.relatedTool) : "savings";
  const relatedToolLabel = sanitizeText(raw.relatedToolLabel, 100) || "Launch Savings Calculator";
  const rawContent = raw.content && typeof raw.content === "object" ? raw.content : {};
  const introduction = sanitizeText(rawContent.introduction ?? raw.introduction, 3e3) || excerpt;
  const rawSections = Array.isArray(rawContent.sections) ? rawContent.sections : Array.isArray(raw.sections) ? raw.sections : [];
  const sections = rawSections.slice(0, 20).map((sec) => {
    if (!sec || typeof sec !== "object") return null;
    const heading = sanitizeText(sec.heading, 200);
    const bodyRaw = Array.isArray(sec.body) ? sec.body : typeof sec.body === "string" ? sec.body.split(/\n{2,}/) : typeof sec.content === "string" ? sec.content.split(/\n{2,}/) : [];
    const body = bodyRaw.map((p) => sanitizeText(p, 4e3)).filter(Boolean).slice(0, 20);
    const callout = sanitizeText(sec.callout, 1e3) || void 0;
    let table;
    if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
      table = {
        headers: sec.table.headers.map((h) => sanitizeText(h, 120)).slice(0, 10),
        rows: sec.table.rows.slice(0, 30).map(
          (r) => Array.isArray(r) ? r.map((c) => sanitizeText(c, 250)).slice(0, 10) : []
        )
      };
    }
    let secImage;
    const rawSecImg = typeof sec.image === "string" ? sec.image.trim() : "";
    if (rawSecImg) {
      if (rawSecImg.startsWith("data:image/")) {
        const check = validateSafeImageUpload(rawSecImg);
        if (check.valid) secImage = rawSecImg;
      } else if (/^(\/uploads\/|\/assets\/|https?:\/\/)/i.test(rawSecImg)) {
        secImage = rawSecImg.slice(0, 500);
      }
    }
    const secImageCaption = sanitizeText(sec.imageCaption, 180) || void 0;
    if (!heading && body.length === 0 && !table && !secImage) return null;
    return {
      heading: heading || "Detailed Breakdown",
      body: body.length > 0 ? body : [introduction],
      ...callout ? { callout } : {},
      ...table ? { table } : {},
      ...secImage ? { image: secImage } : {},
      ...secImage && secImageCaption ? { imageCaption: secImageCaption } : {}
    };
  }).filter(Boolean);
  if (sections.length === 0) {
    sections.push({
      heading: "Key Insights",
      body: [introduction]
    });
  }
  const rawTakeaways = Array.isArray(rawContent.takeaways) ? rawContent.takeaways : Array.isArray(raw.takeaways) ? raw.takeaways : [];
  const takeaways = rawTakeaways.map((t) => sanitizeText(t, 400)).filter(Boolean).slice(0, 15);
  const seoTitle = sanitizeText(raw.seoTitle, 140) || void 0;
  const seoDescription = sanitizeText(raw.seoDescription, 320) || void 0;
  const seoKeywords = sanitizeText(raw.seoKeywords || raw.keywords, 300) || void 0;
  let coverImage;
  const rawCover = typeof raw.coverImage === "string" ? raw.coverImage.trim() : typeof raw.image === "string" ? raw.image.trim() : "";
  if (rawCover) {
    if (rawCover.startsWith("data:image/")) {
      const check = validateSafeImageUpload(rawCover);
      if (check.valid) coverImage = rawCover;
    } else if (/^(\/uploads\/|\/assets\/|https?:\/\/)/i.test(rawCover)) {
      coverImage = rawCover.slice(0, 500);
    }
  }
  return {
    id: rawId,
    title,
    excerpt,
    category,
    readTime,
    date,
    author,
    relatedTool,
    relatedToolLabel,
    featured: Boolean(raw.featured),
    ...seoTitle ? { seoTitle } : {},
    ...seoDescription ? { seoDescription } : {},
    ...seoKeywords ? { seoKeywords } : {},
    ...coverImage ? { coverImage } : {},
    content: {
      introduction,
      sections,
      takeaways: takeaways.length > 0 ? takeaways : [excerpt]
    }
  };
}
function sanitizeGuideRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = sanitizeText(raw.title, 220);
  if (!title) return null;
  const rawId = sanitizeSlug(raw.id || title) || `guide-${Date.now()}`;
  const catStr = String(raw.category || "").toLowerCase();
  const category = catStr.includes("maint") ? "maintenance" : "battery";
  const readTime = sanitizeText(raw.readTime, 40) || "5 min read";
  const summary = sanitizeText(raw.summary, 1e3) || title;
  const highlights = (Array.isArray(raw.highlights) ? raw.highlights : []).map((h) => sanitizeText(h, 400)).filter(Boolean).slice(0, 15);
  const sections = (Array.isArray(raw.sections) ? raw.sections : []).slice(0, 20).map((sec) => {
    if (!sec || typeof sec !== "object") return null;
    const heading = sanitizeText(sec.heading, 200);
    const content = sanitizeText(sec.content, 4e3) || void 0;
    const bullets = Array.isArray(sec.bullets) ? sec.bullets.map((b) => sanitizeText(b, 500)).filter(Boolean).slice(0, 20) : void 0;
    if (!heading && !content && (!bullets || bullets.length === 0)) return null;
    return {
      heading: heading || "Guide Details",
      ...content ? { content } : {},
      ...bullets && bullets.length > 0 ? { bullets } : {}
    };
  }).filter(Boolean);
  if (sections.length === 0) {
    sections.push({
      heading: "Overview",
      content: summary
    });
  }
  const quickTip = sanitizeText(raw.quickTip, 600) || void 0;
  const specsTable = Array.isArray(raw.specsTable) ? raw.specsTable.slice(0, 20).map((row) => {
    if (!row || typeof row !== "object") return null;
    const label = sanitizeText(row.label, 120);
    const value = sanitizeText(row.value, 240);
    return label && value ? { label, value } : null;
  }).filter(Boolean) : void 0;
  return {
    id: rawId,
    title,
    category,
    readTime,
    summary,
    highlights: highlights.length > 0 ? highlights : [summary],
    sections,
    ...quickTip ? { quickTip } : {},
    ...specsTable && specsTable.length > 0 ? { specsTable } : {}
  };
}
var DEFAULT_PASSCODES = /* @__PURE__ */ new Set(["123456"]);
var defaultPaymentConfig = {
  easypaisa: {
    title: "goinfoEV / Hamdan Mirza",
    number: "0300-7394000",
    instructions: "Send exact amount via EasyPaisa app and copy the TRX ID from SMS or receipt.",
    enabled: false
  },
  jazzcash: {
    title: "goinfoEV / Hamdan Mirza",
    number: "0300-7394000",
    instructions: "Scan the QR code in JazzCash app or send to mobile account, then copy the 12-digit TID.",
    enabled: true,
    qrCodeUrl: "/assets/aistudio/jazzcash_qr.jpeg"
  },
  bank: {
    bankName: "Meezan Bank Ltd. (Raast Supported)",
    title: "goinfoEV Pakistan",
    accountNumber: "0102-0109283741",
    iban: "PK36MEZN0001020109283741",
    instructions: "Transfer via Raast or IBFT and enter Reference / STAN number.",
    enabled: false
  },
  pricing: {
    monthlyPKR: 499,
    annualPKR: 2499,
    maxFreeUses: 7
  },
  supportPhone: "0300-7394000",
  supportWhatsApp: "923007394000"
};
function readPaymentConfigFromDisk() {
  for (const filePath of [TMP_PAYMENT_CONFIG_FILE, CWD_PAYMENT_CONFIG_FILE]) {
    try {
      if (import_fs3.default.existsSync(filePath)) {
        const parsed = JSON.parse(import_fs3.default.readFileSync(filePath, "utf-8"));
        if (parsed && typeof parsed === "object") {
          return {
            ...defaultPaymentConfig,
            ...parsed,
            pricing: {
              ...defaultPaymentConfig.pricing,
              ...parsed.pricing || {}
            }
          };
        }
      }
    } catch {
    }
  }
  return { ...defaultPaymentConfig };
}
function writePaymentConfigToDisk(cfg) {
  const json = JSON.stringify(cfg, null, 2);
  try {
    import_fs3.default.writeFileSync(CWD_PAYMENT_CONFIG_FILE, json, "utf-8");
  } catch {
  }
  try {
    import_fs3.default.writeFileSync(TMP_PAYMENT_CONFIG_FILE, json, "utf-8");
  } catch {
  }
}
var memoryPaymentConfig = readPaymentConfigFromDisk();
function getOrigin(req) {
  if (process.env.APP_URL && process.env.APP_URL.trim()) {
    return process.env.APP_URL.trim().replace(/\/+$/, "");
  }
  const protoHeader = req.headers?.["x-forwarded-proto"]?.split(",")[0]?.trim();
  const hostHeader = req.headers?.["x-forwarded-host"]?.split(",")[0]?.trim() || req.headers?.host;
  const protocol = protoHeader || "https";
  return hostHeader ? `${protocol}://${hostHeader}` : "https://goinfoev.com";
}
function sha256(str) {
  return import_crypto3.default.createHash("sha256").update(str.trim()).digest("hex");
}
function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("92") && digits.length === 12) {
    return "0" + digits.slice(2);
  }
  return digits;
}
function getBearerOrApiKey(req) {
  const xApiKey = req.headers?.["x-api-key"];
  if (typeof xApiKey === "string" && xApiKey.trim()) return xApiKey.trim();
  const auth = req.headers?.authorization;
  if (typeof auth === "string" && auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}
function checkAdminAuthorized(req) {
  let authorized = false;
  requireAdminAuth(req, {
    status: () => ({ json: () => {
    } })
  }, () => {
    authorized = true;
  });
  return authorized;
}
async function readJsonBody(req) {
  if (req.body !== void 0 && req.body !== null) {
    if (typeof req.body === "string") {
      try {
        return JSON.parse(req.body);
      } catch {
        return {};
      }
    }
    return req.body;
  }
  if (req.method === "GET" || req.method === "HEAD" || typeof req.on !== "function") {
    return {};
  }
  return new Promise((resolve) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}
var multipartUpload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
    files: 1
  }
});
function parseMultipartImage(req, res) {
  return new Promise((resolve, reject) => {
    multipartUpload.fields([
      { name: "image", maxCount: 1 },
      { name: "file", maxCount: 1 }
    ])(req, res, (err) => {
      if (err) return reject(err);
      const filesObj = req.files || {};
      const uploaded = filesObj.image?.[0] || filesObj.file?.[0] || null;
      resolve(uploaded);
    });
  });
}
var blogZipMultipartUpload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
    files: 1
  }
});
function parseMultipartZip(req, res) {
  return new Promise((resolve, reject) => {
    blogZipMultipartUpload.single("file")(req, res, (err) => {
      if (err) return reject(err);
      resolve(req.file || null);
    });
  });
}
function getMergedVercelBlogs() {
  const blogsState = readBlogsFromDisk();
  const deletedSet = new Set(blogsState.deletedIds || []);
  const customMap = /* @__PURE__ */ new Map();
  for (const b of blogsState.customBlogs || []) {
    if (b && b.id && !deletedSet.has(b.id)) {
      customMap.set(b.id, b);
    }
  }
  const baseFiltered = ALL_BLOG_POSTS.filter((b) => !deletedSet.has(b.id) && !customMap.has(b.id));
  return [...Array.from(customMap.values()), ...baseFiltered];
}
async function handler(req, res) {
  const rawUrl = String(req.url || "");
  const rawQuery = rawUrl.includes("?") ? rawUrl.split("?")[1] : "";
  const queryParams = new URLSearchParams(rawQuery);
  const rawSsrPath = req.query?.__ssrPath ?? queryParams.get("__ssrPath");
  const ssrPathParam = Array.isArray(rawSsrPath) ? rawSsrPath[0] : rawSsrPath;
  const rawRouteParam = req.query?.__route ?? queryParams.get("__route");
  const routeParam = Array.isArray(rawRouteParam) ? rawRouteParam[0] : rawRouteParam;
  const urlPath = rawUrl.split("?")[0].replace(/\/+$/, "") || "/";
  if (routeParam === "robots.txt" || urlPath === "/robots.txt") {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.status(200).send(generateRobotsTxt(CANONICAL_ORIGIN));
  }
  if (routeParam === "llms.txt" || urlPath === "/llms.txt") {
    const catalogModels = catalogPersisted ? memoryCatalog : readCatalogFromDisk().models;
    const brandCount = new Set(catalogModels.map((m) => m.brand).filter(Boolean)).size;
    const blogs = getMergedVercelBlogs();
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    return res.status(200).send(generateLlmsTxt(CANONICAL_ORIGIN, catalogModels.length, brandCount, blogs.length));
  }
  if (routeParam === "sitemap.xml" || urlPath === "/sitemap.xml") {
    const catalogModels = catalogPersisted ? memoryCatalog : readCatalogFromDisk().models;
    const xml = generateSitemapXml(catalogModels, getMergedVercelBlogs(), CANONICAL_ORIGIN);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    return res.status(200).send(xml);
  }
  if (typeof ssrPathParam === "string" && req.method === "GET") {
    const targetPath = ("/" + ssrPathParam.replace(/^\/+/, "")).replace(/\/+$/, "") || "/";
    const catalogModels = catalogPersisted ? memoryCatalog : readCatalogFromDisk().models;
    const mergedBlogs = getMergedVercelBlogs();
    const distHtmlPath = import_path3.default.join(process.cwd(), "dist", "index.html");
    const rootHtmlPath = import_path3.default.join(process.cwd(), "index.html");
    const htmlSource = import_fs3.default.existsSync(distHtmlPath) ? import_fs3.default.readFileSync(distHtmlPath, "utf-8") : import_fs3.default.existsSync(rootHtmlPath) ? import_fs3.default.readFileSync(rootHtmlPath, "utf-8") : '<!doctype html><html lang="en"><head><title>GoInfoEV</title><meta name="description" content="" /><meta name="keywords" content="" /><meta name="robots" content="index, follow" /><link rel="canonical" href="https://goinfoev.orinexai.com/" /><meta property="og:type" content="website" /><meta property="og:title" content="" /><meta property="og:description" content="" /><meta property="og:url" content="" /><meta property="og:image" content="" /><meta name="twitter:title" content="" /><meta name="twitter:description" content="" /><meta name="twitter:image" content="" /></head><body><div id="root"></div></body></html>';
    const cleanParams = new URLSearchParams(rawQuery);
    cleanParams.delete("__ssrPath");
    const searchStr = cleanParams.toString();
    const resolvedSeo = resolveSeoForPath(targetPath, searchStr, CANONICAL_ORIGIN, catalogModels, mergedBlogs);
    const ssrBodyHtml = renderSsrRootContent(targetPath, searchStr, resolvedSeo, catalogModels, mergedBlogs);
    const outHtml = injectSeoIntoHtml(htmlSource, resolvedSeo, ssrBodyHtml);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
    return res.status(200).send(outHtml);
  }
  res.setHeader("Content-Type", "application/json");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method === "OPTIONS") {
    return res.status(200).json({ ok: true });
  }
  const url = urlPath;
  const origin = getOrigin(req);
  const contentType = String(req.headers?.["content-type"] || "").toLowerCase();
  const isMultipart = contentType.includes("multipart/form-data");
  const body = isMultipart ? {} : await readJsonBody(req);
  const syncMemoryCatalogFromTmp = () => {
    try {
      if (import_fs3.default.existsSync(TMP_CATALOG_FILE)) {
        const tmpParsed = JSON.parse(import_fs3.default.readFileSync(TMP_CATALOG_FILE, "utf-8"));
        if (Array.isArray(tmpParsed)) {
          memoryCatalog = tmpParsed;
          catalogPersisted = true;
        } else if (tmpParsed && Array.isArray(tmpParsed.models)) {
          memoryCatalog = tmpParsed.models;
          catalogPersisted = true;
          catalogUpdatedAt = Number(tmpParsed.updatedAt) || catalogUpdatedAt;
        }
      }
    } catch {
    }
  };
  if (url.endsWith("/api/health")) {
    return res.status(200).json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  }
  if (url === "/api/payment-config" && req.method === "GET") {
    return res.status(200).json(memoryPaymentConfig);
  }
  if (url === "/api/admin/payment-config" && req.method === "PUT") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    if (!body || typeof body !== "object") {
      return res.status(400).json({ error: "Invalid payment config payload" });
    }
    memoryPaymentConfig = {
      ...memoryPaymentConfig,
      ...body,
      pricing: {
        ...memoryPaymentConfig.pricing,
        ...body.pricing || {}
      }
    };
    writePaymentConfigToDisk(memoryPaymentConfig);
    return res.status(200).json({
      success: true,
      message: "Payment settings updated successfully",
      paymentConfig: memoryPaymentConfig
    });
  }
  if ((url === "/api/catalog/models" || url === "/api/catalog") && req.method === "GET") {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    syncMemoryCatalogFromTmp();
    return res.status(200).json({
      success: true,
      count: memoryCatalog.length,
      models: memoryCatalog,
      persisted: catalogPersisted,
      updatedAt: catalogUpdatedAt
    });
  }
  if (url === "/api/catalog/clear" && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    memoryCatalog = [];
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({ success: true, count: 0, models: [], persisted: true, updatedAt: catalogUpdatedAt });
  }
  if (url.startsWith("/api/catalog/brands/") && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const rawBrand = url.replace("/api/catalog/brands/", "").trim();
    const targetBrand = decodeURIComponent(rawBrand).toLowerCase().trim();
    memoryCatalog = memoryCatalog.filter((m) => {
      const b = (m?.brand || "").toLowerCase().trim();
      return b !== targetBrand && normalizeBrandMatchKey(b) !== normalizeBrandMatchKey(targetBrand);
    });
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }
  if (url.startsWith("/api/catalog/models/") && req.method === "PUT") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = decodeURIComponent(url.replace("/api/catalog/models/", "").trim());
    if (!body || typeof body !== "object") {
      return res.status(400).json({ error: "Invalid model payload" });
    }
    const idx = memoryCatalog.findIndex((m) => String(m?.id || "").trim() === targetId);
    let savedModel;
    if (idx === -1) {
      savedModel = { ...body, id: targetId };
      memoryCatalog = [savedModel, ...memoryCatalog];
    } else {
      savedModel = { ...memoryCatalog[idx], ...body, id: targetId };
      memoryCatalog[idx] = savedModel;
    }
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({ success: true, model: savedModel, count: memoryCatalog.length, updatedAt: catalogUpdatedAt });
  }
  if (url.startsWith("/api/catalog/models/") && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = decodeURIComponent(url.replace("/api/catalog/models/", "").trim());
    memoryCatalog = memoryCatalog.filter((m) => String(m?.id || "").trim() !== targetId);
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }
  if (url === "/api/admin/catalog/save" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const { models: savedModels, chunkMode } = body || {};
    if (!Array.isArray(savedModels)) {
      return res.status(400).json({ error: "models must be an array" });
    }
    if (chunkMode === "append") {
      syncMemoryCatalogFromTmp();
      const incomingIds = new Set(savedModels.map((m) => m?.id).filter(Boolean));
      memoryCatalog = [...memoryCatalog.filter((m) => !incomingIds.has(m?.id)), ...savedModels];
    } else {
      memoryCatalog = savedModels;
    }
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, persisted: true, updatedAt: catalogUpdatedAt });
  }
  if (url === "/api/admin/catalog/reset" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    memoryCatalog = [...EV_MODELS];
    catalogPersisted = false;
    catalogUpdatedAt = Date.now();
    try {
      if (import_fs3.default.existsSync(TMP_CATALOG_FILE)) import_fs3.default.unlinkSync(TMP_CATALOG_FILE);
    } catch {
    }
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }
  if (url === "/api/catalog/import" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const { models: imported, mode, targetBrand } = body || {};
    if (!Array.isArray(imported)) {
      return res.status(400).json({ error: "models must be an array" });
    }
    memoryCatalog = mergeCatalogCompanyWise(
      memoryCatalog,
      imported,
      mode === "append" ? "append" : "replace",
      targetBrand
    );
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog, updatedAt: catalogUpdatedAt });
  }
  if (url === "/api/catalog/upload-image" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const { dataUrl } = body || {};
    if (!dataUrl || typeof dataUrl !== "string") {
      return res.status(400).json({ error: "dataUrl is required" });
    }
    const validation = validateSafeImageUpload(dataUrl);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error || "Invalid image file." });
    }
    return res.status(200).json({ success: true, url: dataUrl });
  }
  if (url.endsWith("/api/subscriptions/auth") && req.method === "POST") {
    const rawPhone = String(body.identifier || "").trim();
    const providedName = String(body.name || "").trim();
    const cleanPassword = String(body.password || "").trim();
    if (!rawPhone || rawPhone.includes("@")) {
      return res.status(400).json({ error: "Please enter a valid Pakistani mobile phone number." });
    }
    const cleanIdentifier = normalizePhone(rawPhone);
    if (cleanIdentifier.length < 10 || cleanIdentifier.length > 15) {
      return res.status(400).json({ error: "Please enter a valid mobile phone number (e.g. 03001234567)." });
    }
    if (!cleanPassword || cleanPassword.length < 4) {
      return res.status(400).json({ error: "Password is required (at least 4 characters)." });
    }
    const cleanName = providedName.length >= 2 ? providedName : `EV Member (${cleanIdentifier.slice(-4)})`;
    const passHash = sha256(cleanPassword);
    let existing = memorySubscriptions.find((s) => normalizePhone(s.identifier) === cleanIdentifier);
    if (existing) {
      if (existing.passwordHash && existing.passwordHash !== passHash) {
        return res.status(401).json({ error: "Incorrect password for this phone number." });
      }
      if (providedName.length >= 2) {
        existing.name = providedName;
      }
      existing.passwordHash = passHash;
      existing.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      writeSubscriptionsToDisk(memorySubscriptions);
      const { passwordHash: _unused2, ...safeUser2 } = existing;
      const userToken2 = signAuthToken({
        role: "user",
        sub: cleanIdentifier,
        exp: Date.now() + 7 * 24 * 60 * 60 * 1e3
      });
      return res.status(200).json({
        message: "Signed in successfully",
        isNew: false,
        token: userToken2,
        user: safeUser2
      });
    }
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const newUser = {
      id: "sub-" + Date.now() + "-" + Math.floor(Math.random() * 1e3),
      name: cleanName,
      identifier: cleanIdentifier,
      authType: "phone",
      passwordHash: passHash,
      status: "free",
      freeUsesCount: 0,
      createdAt: nowIso,
      updatedAt: nowIso
    };
    memorySubscriptions.unshift(newUser);
    writeSubscriptionsToDisk(memorySubscriptions);
    const { passwordHash: _unused, ...safeUser } = newUser;
    const userToken = signAuthToken({
      role: "user",
      sub: cleanIdentifier,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1e3
    });
    return res.status(201).json({
      message: "Account created successfully",
      isNew: true,
      token: userToken,
      user: safeUser
    });
  }
  if (url.endsWith("/api/subscriptions/request") && req.method === "POST") {
    const cleanIdentifier = normalizePhone(body.identifier || "");
    const cleanTrxId = String(body.trxId || "").trim();
    const cleanName = String(body.name || "EV User").trim();
    const cleanNotes = String(body.notes || "").trim();
    const planType = body.plan === "annual" ? "annual" : "monthly";
    const amount = planType === "annual" ? 2499 : 499;
    const planName = planType === "annual" ? "Annual Full Suite Pro" : "Monthly Unlimited Pro";
    const safeMethod = body.paymentMethod === "jazzcash" || body.paymentMethod === "bank" ? body.paymentMethod : "easypaisa";
    if (!cleanIdentifier || !cleanTrxId) {
      return res.status(400).json({ error: "Phone number and Transaction ID are required." });
    }
    let user = memorySubscriptions.find((s) => normalizePhone(s.identifier) === cleanIdentifier);
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    if (!user) {
      user = {
        id: "sub-" + Date.now(),
        name: cleanName,
        identifier: cleanIdentifier,
        authType: "phone",
        status: "pending",
        plan: planType,
        planName,
        amount,
        paymentMethod: safeMethod,
        trxId: cleanTrxId,
        notes: cleanNotes || void 0,
        freeUsesCount: 7,
        createdAt: nowIso,
        updatedAt: nowIso
      };
      memorySubscriptions.unshift(user);
    } else {
      user.name = cleanName || user.name;
      user.status = "pending";
      user.plan = planType;
      user.planName = planName;
      user.amount = amount;
      user.paymentMethod = safeMethod;
      user.trxId = cleanTrxId;
      user.notes = cleanNotes || user.notes;
      user.updatedAt = nowIso;
    }
    writeSubscriptionsToDisk(memorySubscriptions);
    const { passwordHash: _unused, ...safeUser } = user;
    const userToken = signAuthToken({
      role: "user",
      sub: cleanIdentifier,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1e3
    });
    return res.status(200).json({
      message: "Subscription request submitted for admin approval",
      token: userToken,
      user: safeUser
    });
  }
  if (url === "/api/subscriptions/usage" && req.method === "POST") {
    const MAX_FREE = memoryPaymentConfig.pricing?.maxFreeUses || 7;
    const rawId = String(body?.identifier || "").trim();
    if (!rawId) {
      return res.status(200).json({ freeUsesCount: 1, remaining: Math.max(0, MAX_FREE - 1), isLocked: false, status: "free" });
    }
    const cleanId = normalizePhone(rawId);
    const user = memorySubscriptions.find(
      (s) => normalizePhone(s.identifier) === cleanId || String(s.identifier).toLowerCase().trim() === rawId.toLowerCase()
    );
    if (!user) {
      return res.status(200).json({ status: "free", freeUsesCount: 1, remaining: Math.max(0, MAX_FREE - 1), isLocked: false });
    }
    if (!Array.isArray(user.usageLogs)) user.usageLogs = [];
    if (body?.toolName) {
      user.usageLogs.unshift({
        toolName: sanitizeText(body.toolName, 100),
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      if (user.usageLogs.length > 50) user.usageLogs = user.usageLogs.slice(0, 50);
    }
    if (user.status === "approved") {
      user.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      writeSubscriptionsToDisk(memorySubscriptions);
      const { passwordHash: _unused2, ...safeUser2 } = user;
      return res.status(200).json({
        status: "approved",
        isLocked: false,
        freeUsesCount: user.freeUsesCount || 0,
        remaining: 9999,
        hasUnlimited: true,
        user: safeUser2
      });
    }
    if ((user.freeUsesCount || 0) < MAX_FREE) {
      user.freeUsesCount = (user.freeUsesCount || 0) + 1;
      user.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      writeSubscriptionsToDisk(memorySubscriptions);
    }
    const isLocked = (user.freeUsesCount || 0) >= MAX_FREE;
    const { passwordHash: _unused, ...safeUser } = user;
    return res.status(200).json({
      status: user.status,
      freeUsesCount: user.freeUsesCount || 0,
      remaining: Math.max(0, MAX_FREE - (user.freeUsesCount || 0)),
      isLocked,
      hasUnlimited: false,
      user: safeUser
    });
  }
  if (url.includes("/api/subscriptions/user/")) {
    const rawId = decodeURIComponent(url.split("/api/subscriptions/user/")[1] || "");
    const cleanIdentifier = normalizePhone(rawId);
    const user = memorySubscriptions.find((s) => normalizePhone(s.identifier) === cleanIdentifier);
    if (!user) {
      return res.status(200).json({
        identifier: cleanIdentifier,
        authType: "phone",
        status: "free",
        freeUsesCount: 0
      });
    }
    const { passwordHash: _unused, ...safeUser } = user;
    return res.status(200).json(safeUser);
  }
  if (url.endsWith("/api/admin/session")) {
    const token = extractAuthToken(req, ADMIN_COOKIE_NAME) || getBearerOrApiKey(req);
    const verified = verifyAuthToken(token);
    if (verified && verified.role === "admin") {
      return res.status(200).json({ authenticated: true, passcodeConfigured: true });
    }
    return res.status(200).json({ authenticated: false, passcodeConfigured: true });
  }
  if (url.endsWith("/api/admin/login") && req.method === "POST") {
    const passcode = String(body.passcode || "").trim();
    const isValid = customAdminPassHash ? sha256(passcode) === customAdminPassHash : verifyAdminPasscode(passcode) || DEFAULT_PASSCODES.has(passcode);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid admin passcode." });
    }
    const maxAgeMs = 12 * 60 * 60 * 1e3;
    const expiresAt = Date.now() + maxAgeMs;
    const token = signAuthToken({ role: "admin", sub: "admin", exp: expiresAt });
    setAuthCookie(res, req, ADMIN_COOKIE_NAME, token, maxAgeMs);
    return res.status(200).json({
      success: true,
      token,
      expiresAt,
      hasCustomPasscode: true
    });
  }
  if (url.endsWith("/api/admin/change-passcode") && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const currentPasscode = typeof body.currentPasscode === "string" ? body.currentPasscode.trim() : "";
    const currentValid = customAdminPassHash ? sha256(currentPasscode) === customAdminPassHash : verifyAdminPasscode(currentPasscode) || DEFAULT_PASSCODES.has(currentPasscode);
    if (!currentValid) {
      return res.status(401).json({ error: "Current Admin Passcode is incorrect." });
    }
    if (body.newPasscode && String(body.newPasscode).trim().length >= 4) {
      customAdminPassHash = sha256(String(body.newPasscode));
      try {
        updateAdminPasscode(String(body.newPasscode));
      } catch {
      }
    }
    if (body.recoveryEmail) {
      recoveryEmail = String(body.recoveryEmail).trim();
      try {
        updateAdminRecoveryEmail(recoveryEmail);
      } catch {
      }
    }
    return res.status(200).json({
      success: true,
      hasCustomPasscode: true,
      message: "Admin Passcode saved!"
    });
  }
  if (url.endsWith("/api/admin/security-settings")) {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    return res.status(200).json({
      recoveryEmail,
      smtpConfigured: false,
      hasCustomPasscode: true
    });
  }
  if (url.endsWith("/api/admin/subscriptions") && req.method === "GET") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const safeList = memorySubscriptions.map(({ passwordHash: _u, ...rest }) => rest);
    return res.status(200).json({
      subscriptions: safeList,
      stats: {
        totalUsers: safeList.length,
        totalRequests: safeList.filter((s) => s.status !== "free").length,
        pendingCount: safeList.filter((s) => s.status === "pending").length,
        approvedCount: safeList.filter((s) => s.status === "approved").length,
        disallowedCount: safeList.filter((s) => s.status === "disallowed").length,
        totalRevenuePKR: safeList.filter((s) => s.status === "approved").reduce((sum, s) => sum + (s.amount || 499), 0)
      }
    });
  }
  const subStatusMatch = url.match(/^\/api\/admin\/subscriptions\/([^/]+)\/status$/);
  if (subStatusMatch && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = decodeURIComponent(subStatusMatch[1] || "");
    const { status, reason } = body || {};
    if (!["approved", "disallowed", "pending", "free"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }
    const item = memorySubscriptions.find((s) => s.id === targetId);
    if (!item) {
      return res.status(404).json({ error: "Subscription record not found" });
    }
    item.status = status;
    item.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    if (status === "approved") {
      item.approvedAt = (/* @__PURE__ */ new Date()).toISOString();
      item.disallowedReason = void 0;
    } else if (status === "disallowed") {
      item.disallowedAt = (/* @__PURE__ */ new Date()).toISOString();
      item.disallowedReason = sanitizeText(reason, 250) || "Subscription disallowed by Admin";
    }
    writeSubscriptionsToDisk(memorySubscriptions);
    const { passwordHash: _u, ...safeItem } = item;
    return res.status(200).json({ success: true, message: `User status changed to ${status}`, user: safeItem });
  }
  const subResetMatch = url.match(/^\/api\/admin\/subscriptions\/([^/]+)\/reset-free$/);
  if (subResetMatch && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = decodeURIComponent(subResetMatch[1] || "");
    const user = memorySubscriptions.find((s) => s.id === targetId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    user.freeUsesCount = 0;
    user.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    writeSubscriptionsToDisk(memorySubscriptions);
    const { passwordHash: _u, ...safeUser } = user;
    return res.status(200).json({ success: true, message: "Free calculator uses reset to 7", user: safeUser });
  }
  if (url === "/api/admin/subscriptions/manual" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const cleanId = sanitizeText(body?.identifier, 160);
    if (!cleanId) {
      return res.status(400).json({ error: "Phone number or email is required." });
    }
    const planType = body?.plan === "annual" ? "annual" : "monthly";
    const amount = planType === "annual" ? 2499 : 499;
    const status = body?.status || "approved";
    const newSub = {
      id: "sub-" + Date.now(),
      name: sanitizeText(body?.name, 80) || "Direct Subscriber",
      identifier: cleanId,
      authType: cleanId.includes("@") ? "email" : "phone",
      status,
      plan: planType,
      planName: planType === "annual" ? "Annual Full Suite Pro" : "Monthly Unlimited Pro",
      amount,
      paymentMethod: body?.paymentMethod || "bank",
      trxId: sanitizeText(body?.trxId, 80) || `ADMIN-${Math.floor(1e5 + Math.random() * 9e5)}`,
      notes: sanitizeText(body?.notes, 300) || "Added directly via Admin Dashboard",
      freeUsesCount: 0,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      approvedAt: status === "approved" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
    };
    memorySubscriptions.unshift(newSub);
    writeSubscriptionsToDisk(memorySubscriptions);
    return res.status(201).json({ success: true, user: newSub });
  }
  const subDeleteMatch = url.match(/^\/api\/admin\/subscriptions\/([^/]+)$/);
  if (subDeleteMatch && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = decodeURIComponent(subDeleteMatch[1] || "");
    memorySubscriptions = memorySubscriptions.filter((s) => s.id !== targetId);
    writeSubscriptionsToDisk(memorySubscriptions);
    return res.status(200).json({ success: true, message: "Subscription deleted successfully" });
  }
  if (url === "/api/admin/sync/config" && req.method === "GET") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const status = getSyncConfigPublicStatus();
    return res.status(200).json({
      success: true,
      ...status,
      apiBaseUrl: `${origin}/api`,
      productsSyncEndpoint: `${origin}/api/products/sync`,
      productImageEndpointTemplate: `${origin}/api/products/:slug/image`,
      inboundEndpoint: `${origin}/api/v1/fleet/sync`,
      inboundReadEndpoint: `${origin}/api/v1/fleet/models`
    });
  }
  if (url === "/api/admin/sync/config" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    try {
      const { sourceUrl, sourceToken, clearToken } = body || {};
      const status = saveExternalSourceConfig({ sourceUrl, sourceToken, clearToken: Boolean(clearToken) });
      return res.status(200).json({ success: true, ...status });
    } catch (err) {
      return res.status(400).json({ error: err?.message || "Failed to save sync configuration." });
    }
  }
  if (url === "/api/admin/sync/api-key/generate" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const created = generateInboundSyncApiKey();
    return res.status(200).json({
      success: true,
      apiKey: created.apiKey,
      apiKeyMasked: created.masked,
      apiKeyCreatedAt: created.createdAt,
      apiBaseUrl: `${origin}/api`,
      productsSyncEndpoint: `${origin}/api/products/sync`,
      productImageEndpointTemplate: `${origin}/api/products/:slug/image`,
      inboundEndpoint: `${origin}/api/v1/fleet/sync`
    });
  }
  if (url === "/api/admin/sync/api-key/revoke" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    revokeInboundSyncApiKey();
    return res.status(200).json({ success: true, ...getSyncConfigPublicStatus() });
  }
  if (url === "/api/admin/sync/pull" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    try {
      const saved = getSavedSourceCredentials();
      const rawUrlInput = sanitizeText(body?.sourceUrl || saved.sourceUrl, 1e3);
      const tokenInput = sanitizeText(body?.sourceToken || saved.sourceToken, 1e3);
      const company = sanitizeText(body?.company || "all", 80) || "all";
      const mode = body?.mode === "append" ? "append" : "replace";
      const autoPublish = body?.autoPublish !== false;
      if (!rawUrlInput) {
        return res.status(400).json({ error: "Please enter your Source Platform API / JSON URL first." });
      }
      saveExternalSourceConfig({
        sourceUrl: rawUrlInput,
        ...typeof body?.sourceToken === "string" && body.sourceToken.trim() ? { sourceToken: body.sourceToken } : {}
      });
      let targetUrl = rawUrlInput;
      if (/\{(company|brand)\}/i.test(targetUrl)) {
        const replacement = company.toLowerCase() === "all" ? "" : encodeURIComponent(company);
        targetUrl = targetUrl.replace(/\{(company|brand)\}/gi, replacement);
      }
      const fetchHeaders = {
        Accept: "application/json, text/csv;q=0.9, */*;q=0.8"
      };
      if (tokenInput) {
        fetchHeaders["Authorization"] = tokenInput.toLowerCase().startsWith("bearer ") ? tokenInput : `Bearer ${tokenInput}`;
        fetchHeaders["x-api-key"] = tokenInput;
      }
      const { buffer } = await safeFetchExternal(targetUrl, {
        headers: fetchHeaders,
        timeoutMs: 18e3,
        maxBytes: 15 * 1024 * 1024
      });
      const extracted = extractModelsFromExternalPayload(buffer.toString("utf-8"), company).slice(0, 500);
      if (extracted.length === 0) {
        return res.status(404).json({
          error: company.toLowerCase() === "all" ? "External platform returned 0 valid EV models." : `No EV models matched company "${company}".`
        });
      }
      if (autoPublish) {
        memoryCatalog = mergeCatalogCompanyWise(
          memoryCatalog,
          extracted,
          mode,
          company.toLowerCase() === "all" ? void 0 : company
        );
        writeCatalogToDisk(memoryCatalog);
        recordSyncHistory(`Pulled ${extracted.length} ${company} models`);
      }
      return res.status(200).json({
        success: true,
        published: autoPublish,
        company,
        mode,
        count: extracted.length,
        mirroredImagesCount: 0,
        totalCatalogCount: memoryCatalog.length,
        models: extracted
      });
    } catch (err) {
      return res.status(400).json({ error: err?.message || "Failed to pull from external platform." });
    }
  }
  if (url === "/api/products/sync" && req.method === "POST") {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({
        error: "Invalid or missing API Key. Pass 'Authorization: Bearer <API_KEY>'."
      });
    }
    const items = Array.isArray(body) ? body : Array.isArray(body?.products) ? body.products : Array.isArray(body?.models) ? body.models : null;
    if (!items || items.length === 0) {
      return res.status(400).json({
        error: "Request body must be a non-empty JSON array of product objects."
      });
    }
    if (items.length > 5e3) {
      return res.status(400).json({ error: "Maximum 5000 products allowed per sync request." });
    }
    const validItems = [];
    const errors = [];
    for (let i = 0; i < items.length; i += 1) {
      const normalized = normalizeProductSyncItem(items[i]);
      if (normalized.ok === false) {
        errors.push({ index: i, slug: normalized.slug, error: normalized.error });
      } else {
        validItems.push({ slug: normalized.slug, model: normalized.model });
      }
    }
    if (validItems.length === 0) {
      return res.status(400).json({
        error: errors[0]?.error || "No valid products found (each item requires 'slug' and 'name').",
        errors
      });
    }
    const { nextCatalog, results, createdCount, updatedCount } = upsertProductsBySlug(
      memoryCatalog,
      validItems
    );
    memoryCatalog = nextCatalog;
    writeCatalogToDisk(memoryCatalog);
    recordSyncHistory(`Product Sync API: ${createdCount} created, ${updatedCount} updated`);
    return res.status(200).json({
      success: true,
      created: createdCount,
      updated: updatedCount,
      totalCatalogCount: memoryCatalog.length,
      results,
      ...errors.length > 0 ? { errors } : {}
    });
  }
  const productImageMatch = url.match(/^\/api\/products\/([^/]+)\/image$/);
  if (productImageMatch && req.method === "POST") {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({
        error: "Invalid or missing API Key. Pass 'Authorization: Bearer <API_KEY>'."
      });
    }
    const cleanSlug = sanitizeSlug(decodeURIComponent(productImageMatch[1] || ""));
    if (!cleanSlug) {
      return res.status(400).json({ error: "Invalid product slug." });
    }
    const existingIdx = findCatalogIndexBySlug(memoryCatalog, cleanSlug);
    if (existingIdx === -1) {
      return res.status(404).json({
        error: `Product with slug '${cleanSlug}' not found. Sync the product first via POST /api/products/sync.`
      });
    }
    let uploaded = null;
    try {
      uploaded = await parseMultipartImage(req, res);
    } catch (err) {
      return res.status(400).json({ error: err?.message || "Invalid multipart image upload." });
    }
    if (!uploaded || !uploaded.buffer) {
      return res.status(400).json({
        error: "Multipart form field 'image' (transparent PNG) is required."
      });
    }
    const check = validateSafeImageBuffer(uploaded.buffer);
    if (!check.valid || !check.ext) {
      return res.status(400).json({
        error: check.error || "Invalid image file. Only PNG, WEBP, JPG, or GIF allowed."
      });
    }
    let imageUrl = `data:image/${check.ext === "jpg" ? "jpeg" : check.ext};base64,${uploaded.buffer.toString("base64")}`;
    if (!process.env.VERCEL) {
      try {
        const publicUploadsDir = import_path3.default.resolve(process.cwd(), "public", "uploads");
        if (!import_fs3.default.existsSync(publicUploadsDir)) {
          import_fs3.default.mkdirSync(publicUploadsDir, { recursive: true });
        }
        const safePrefix = cleanSlug.replace(/[^a-z0-9_-]/g, "_").slice(0, 60) || "ev-product";
        const filename = `${safePrefix}-${Date.now()}.${check.ext}`;
        const destPath = import_path3.default.resolve(publicUploadsDir, filename);
        if (destPath.startsWith(publicUploadsDir + import_path3.default.sep)) {
          import_fs3.default.writeFileSync(destPath, uploaded.buffer);
          imageUrl = `/uploads/${filename}`;
        }
      } catch {
      }
    }
    memoryCatalog[existingIdx] = {
      ...memoryCatalog[existingIdx],
      slug: cleanSlug,
      image: imageUrl
    };
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({
      success: true,
      slug: cleanSlug,
      status: "updated",
      format: check.ext,
      imageUrl: imageUrl.startsWith("/") ? `${origin}${imageUrl}` : imageUrl
    });
  }
  if (url === "/api/v1/fleet/models" && req.method === "GET") {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({ error: "Invalid or missing Sync API Key." });
    }
    const brandParam = sanitizeText(req.query?.brand || req.query?.company, 80);
    if (!brandParam || brandParam.toLowerCase() === "all") {
      return res.status(200).json({ success: true, count: memoryCatalog.length, models: memoryCatalog });
    }
    const targetKey = normalizeBrandMatchKey(brandParam);
    const filtered = memoryCatalog.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
    return res.status(200).json({ success: true, brand: brandParam, count: filtered.length, models: filtered });
  }
  if (url === "/api/v1/fleet/sync" && req.method === "POST") {
    const apiKey = getBearerOrApiKey(req);
    if (!verifyInboundSyncApiKey(apiKey)) {
      return res.status(401).json({ error: "Invalid or missing Sync API Key." });
    }
    const rawArray = Array.isArray(body) ? body : Array.isArray(body?.models) ? body.models : Array.isArray(body?.data) ? body.data : Array.isArray(body?.products) ? body.products : [];
    if (rawArray.length === 0 || rawArray.length > 500) {
      return res.status(400).json({ error: "Payload must contain 1 to 500 EV model records." });
    }
    const targetCompany = sanitizeText(body?.brand || body?.company, 80) || void 0;
    const mode = body?.mode === "append" ? "append" : "replace";
    const normalized = rawArray.map((item, idx) => normalizeExternalEVRecord(item, idx, targetCompany)).filter((m) => Boolean(m));
    memoryCatalog = mergeCatalogCompanyWise(memoryCatalog, normalized, mode, targetCompany);
    writeCatalogToDisk(memoryCatalog);
    return res.status(200).json({
      success: true,
      brand: targetCompany || normalized[0]?.brand || "Mixed",
      mode,
      count: normalized.length,
      totalCatalogCount: memoryCatalog.length
    });
  }
  if (url === "/api/blogs" && req.method === "GET") {
    memoryBlogs = readBlogsFromDisk();
    return res.status(200).json({
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds
    });
  }
  if (url === "/api/admin/blogs" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const blog = sanitizeBlogRecord(body);
    if (!blog) {
      return res.status(400).json({ error: "Blog title and content are required." });
    }
    memoryBlogs = readBlogsFromDisk();
    memoryBlogs.customBlogs = [
      blog,
      ...memoryBlogs.customBlogs.filter((b) => b.id !== blog.id)
    ];
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => id !== blog.id);
    writeBlogsToDisk(memoryBlogs);
    return res.status(200).json({
      success: true,
      blog,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds
    });
  }
  if (url === "/api/admin/blogs/bulk" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const rawList = Array.isArray(body) ? body : Array.isArray(body?.blogs) ? body.blogs : [];
    if (rawList.length === 0) {
      return res.status(400).json({ error: "Provide a non-empty array of blog articles." });
    }
    if (rawList.length > 200) {
      return res.status(400).json({ error: "Maximum 200 blog posts allowed per bulk upload." });
    }
    const sanitized = rawList.map((item) => sanitizeBlogRecord(item)).filter((b) => Boolean(b));
    if (sanitized.length === 0) {
      return res.status(400).json({ error: "No valid blog articles found in upload." });
    }
    memoryBlogs = readBlogsFromDisk();
    const incomingIds = new Set(sanitized.map((b) => b.id));
    memoryBlogs.customBlogs = [
      ...sanitized,
      ...memoryBlogs.customBlogs.filter((b) => !incomingIds.has(b.id))
    ];
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => !incomingIds.has(id));
    writeBlogsToDisk(memoryBlogs);
    return res.status(200).json({
      success: true,
      importedCount: sanitized.length,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds
    });
  }
  if (url === "/api/admin/blogs/upload-zip" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    let uploaded = null;
    try {
      uploaded = await parseMultipartZip(req, res);
    } catch (err) {
      return res.status(400).json({ error: err?.message || "Invalid ZIP archive upload." });
    }
    if (!uploaded || !uploaded.buffer) {
      return res.status(400).json({ error: "ZIP file upload ('file') is required." });
    }
    const buf = uploaded.buffer;
    const isZipSig = buf.length >= 4 && buf[0] === 80 && buf[1] === 75 && (buf[2] === 3 && buf[3] === 4 || buf[2] === 5 && buf[3] === 6);
    if (!isZipSig) {
      return res.status(400).json({ error: "Uploaded file is not a valid .zip archive." });
    }
    const formFields = req.body || {};
    const defaultCategory = sanitizeText(formFields.defaultCategory, 80) || void 0;
    const author = sanitizeText(formFields.author, 100) || void 0;
    const rawTool = sanitizeText(formFields.relatedTool, 40);
    const relatedTool = VALID_BLOG_TOOLS.has(rawTool) ? rawTool : void 0;
    const extraction = await extractBlogsFromZipData(new Uint8Array(buf), {
      defaultCategory,
      author,
      relatedTool
    });
    if (extraction.error && extraction.items.length === 0) {
      return res.status(400).json({ error: extraction.error });
    }
    const sanitized = extraction.items.slice(0, 200).map((item) => sanitizeBlogRecord(item)).filter((b) => Boolean(b));
    if (sanitized.length === 0) {
      return res.status(400).json({
        error: "No valid blog articles found inside the ZIP archive.",
        skippedFiles: extraction.skippedFiles
      });
    }
    memoryBlogs = readBlogsFromDisk();
    const incomingIds = new Set(sanitized.map((b) => b.id));
    memoryBlogs.customBlogs = [
      ...sanitized,
      ...memoryBlogs.customBlogs.filter((b) => !incomingIds.has(b.id))
    ];
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => !incomingIds.has(id));
    writeBlogsToDisk(memoryBlogs);
    return res.status(200).json({
      success: true,
      importedCount: sanitized.length,
      matchedImagesCount: extraction.matchedImagesCount || 0,
      processedFiles: extraction.processedFiles,
      skippedFiles: extraction.skippedFiles,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds
    });
  }
  const blogRestoreMatch = url.match(/^\/api\/admin\/blogs\/([^/]+)\/restore$/);
  if (blogRestoreMatch && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = sanitizeSlug(decodeURIComponent(blogRestoreMatch[1] || ""));
    memoryBlogs = readBlogsFromDisk();
    memoryBlogs.deletedIds = memoryBlogs.deletedIds.filter((id) => id !== targetId);
    writeBlogsToDisk(memoryBlogs);
    return res.status(200).json({
      success: true,
      id: targetId,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds
    });
  }
  const blogDeleteMatch = url.match(/^\/api\/admin\/blogs\/([^/]+)$/);
  if (blogDeleteMatch && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = sanitizeSlug(decodeURIComponent(blogDeleteMatch[1] || ""));
    if (!targetId) {
      return res.status(400).json({ error: "Invalid blog ID." });
    }
    memoryBlogs = readBlogsFromDisk();
    memoryBlogs.customBlogs = memoryBlogs.customBlogs.filter((b) => b.id !== targetId);
    const isDefault = ALL_BLOG_POSTS.some((b) => b.id === targetId);
    if (isDefault && !memoryBlogs.deletedIds.includes(targetId)) {
      memoryBlogs.deletedIds.push(targetId);
    }
    writeBlogsToDisk(memoryBlogs);
    return res.status(200).json({
      success: true,
      id: targetId,
      customBlogs: memoryBlogs.customBlogs,
      deletedIds: memoryBlogs.deletedIds
    });
  }
  if (url === "/api/guides" && req.method === "GET") {
    memoryGuides = readGuidesFromDisk();
    return res.status(200).json({
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds
    });
  }
  if (url === "/api/admin/guides" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const guide = sanitizeGuideRecord(body);
    if (!guide) {
      return res.status(400).json({ error: "Guide title and summary are required." });
    }
    memoryGuides = readGuidesFromDisk();
    memoryGuides.customGuides = [
      guide,
      ...memoryGuides.customGuides.filter((g) => g.id !== guide.id)
    ];
    memoryGuides.deletedIds = memoryGuides.deletedIds.filter((id) => id !== guide.id);
    writeGuidesToDisk(memoryGuides);
    return res.status(200).json({
      success: true,
      guide,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds
    });
  }
  if (url === "/api/admin/guides/bulk" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const rawList = Array.isArray(body) ? body : Array.isArray(body?.guides) ? body.guides : [];
    if (rawList.length === 0) {
      return res.status(400).json({ error: "Provide a non-empty array of guides." });
    }
    const sanitized = rawList.slice(0, 200).map((item) => sanitizeGuideRecord(item)).filter((g) => Boolean(g));
    if (sanitized.length === 0) {
      return res.status(400).json({ error: "No valid guides found in upload." });
    }
    memoryGuides = readGuidesFromDisk();
    const incomingIds = new Set(sanitized.map((g) => g.id));
    memoryGuides.customGuides = [
      ...sanitized,
      ...memoryGuides.customGuides.filter((g) => !incomingIds.has(g.id))
    ];
    memoryGuides.deletedIds = memoryGuides.deletedIds.filter((id) => !incomingIds.has(id));
    writeGuidesToDisk(memoryGuides);
    return res.status(200).json({
      success: true,
      importedCount: sanitized.length,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds
    });
  }
  const guideRestoreMatch = url.match(/^\/api\/admin\/guides\/([^/]+)\/restore$/);
  if (guideRestoreMatch && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = sanitizeSlug(decodeURIComponent(guideRestoreMatch[1] || ""));
    memoryGuides = readGuidesFromDisk();
    memoryGuides.deletedIds = memoryGuides.deletedIds.filter((id) => id !== targetId);
    writeGuidesToDisk(memoryGuides);
    return res.status(200).json({
      success: true,
      id: targetId,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds
    });
  }
  const guideDeleteMatch = url.match(/^\/api\/admin\/guides\/([^/]+)$/);
  if (guideDeleteMatch && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = sanitizeSlug(decodeURIComponent(guideDeleteMatch[1] || ""));
    if (!targetId) {
      return res.status(400).json({ error: "Invalid guide ID." });
    }
    memoryGuides = readGuidesFromDisk();
    memoryGuides.customGuides = memoryGuides.customGuides.filter((g) => g.id !== targetId);
    if (!memoryGuides.deletedIds.includes(targetId)) {
      memoryGuides.deletedIds.push(targetId);
    }
    writeGuidesToDisk(memoryGuides);
    return res.status(200).json({
      success: true,
      id: targetId,
      customGuides: memoryGuides.customGuides,
      deletedIds: memoryGuides.deletedIds
    });
  }
  if (url === "/api/leads/visitor" && req.method === "POST") {
    const cleanName = sanitizeText(body?.name, 120);
    const rawWhatsapp = sanitizeText(body?.whatsapp ?? body?.phone, 40);
    const cleanPageUrl = sanitizeText(body?.pageUrl, 240);
    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ error: "Please enter your full name (at least 2 characters)." });
    }
    const digitsOnly = rawWhatsapp.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return res.status(400).json({ error: "Please provide a valid WhatsApp number (e.g. 0300-1234567)." });
    }
    const formattedWhatsapp = rawWhatsapp.startsWith("+") ? `+${digitsOnly}` : digitsOnly.startsWith("92") && digitsOnly.length === 12 ? `0${digitsOnly.slice(2)}` : digitsOnly.startsWith("3") && digitsOnly.length === 10 ? `0${digitsOnly}` : rawWhatsapp;
    const primaryEmail = process.env.CONTACT_PRIMARY_EMAIL || "Hamdan7394@gmail.com";
    const secondaryEmail = process.env.CONTACT_SECONDARY_EMAIL || "info@orinexai.com";
    const recipients = [primaryEmail, secondaryEmail];
    const leadId = `EV-WA-${Math.floor(1e5 + Math.random() * 9e5)}`;
    const inquiry = {
      id: leadId,
      name: cleanName,
      email: "visitor-whatsapp@goinfoev.local",
      phone: formattedWhatsapp,
      subject: "Visitor WhatsApp Lead",
      message: cleanPageUrl ? `Submitted Name & WhatsApp from website form (${cleanPageUrl}).` : "Submitted Name & WhatsApp from website entry form.",
      receivedAt: (/* @__PURE__ */ new Date()).toISOString(),
      deliveredTo: recipients,
      status: "logged",
      source: "website"
    };
    memoryInquiries = [inquiry, ...readInquiriesFromDisk()];
    writeInquiriesToDisk(memoryInquiries);
    const mailCfg = getVercelMailTransport();
    if (mailCfg.configured && mailCfg.transporter) {
      try {
        await mailCfg.transporter.sendMail({
          from: `"goinfoEV Visitor Alert" <${mailCfg.fromUser}>`,
          to: primaryEmail,
          cc: secondaryEmail,
          subject: `[goinfoEV WhatsApp Lead #${leadId}] ${cleanName} (${formattedWhatsapp})`,
          text: `New Website Visitor WhatsApp Lead:

Lead ID: #${leadId}
Name: ${cleanName}
WhatsApp: ${formattedWhatsapp}
Page: ${cleanPageUrl || "/"}
Time: ${inquiry.receivedAt}`
        });
        inquiry.status = "dispatched";
        writeInquiriesToDisk(memoryInquiries);
      } catch {
      }
    }
    return res.status(201).json({
      success: true,
      leadId,
      inquiry: {
        id: inquiry.id,
        name: inquiry.name,
        phone: inquiry.phone,
        receivedAt: inquiry.receivedAt
      }
    });
  }
  if (url === "/api/contact" && req.method === "POST") {
    const cleanName = sanitizeText(body?.name, 100);
    const cleanEmail = sanitizeText(body?.email, 254);
    const cleanPhone = sanitizeText(body?.phone, 40);
    const cleanSubject = sanitizeText(body?.subject, 140) || "General EV Inquiry";
    const cleanMessage = sanitizeText(body?.message, 3e3);
    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({ error: "Name, email and message are required fields." });
    }
    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }
    const primaryEmail = process.env.CONTACT_PRIMARY_EMAIL || "Hamdan7394@gmail.com";
    const secondaryEmail = process.env.CONTACT_SECONDARY_EMAIL || "info@orinexai.com";
    const recipients = [primaryEmail, secondaryEmail];
    const ticketId = `EV-PK-${Math.floor(1e5 + Math.random() * 9e5)}`;
    const inquiry = {
      id: ticketId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone || "Not provided",
      subject: cleanSubject,
      message: cleanMessage,
      receivedAt: (/* @__PURE__ */ new Date()).toISOString(),
      deliveredTo: recipients,
      status: "logged",
      source: "website"
    };
    memoryInquiries = [inquiry, ...readInquiriesFromDisk()];
    writeInquiriesToDisk(memoryInquiries);
    let emailDispatched = false;
    let dispatchMessage = `Inquiry recorded for dispatch to ${primaryEmail} & ${secondaryEmail}.`;
    const mailCfg = getVercelMailTransport();
    if (mailCfg.configured && mailCfg.transporter) {
      try {
        await mailCfg.transporter.sendMail({
          from: `"goinfoEV Contact" <${mailCfg.fromUser}>`,
          to: primaryEmail,
          cc: secondaryEmail,
          replyTo: cleanEmail,
          subject: `[goinfoEV Inquiry #${ticketId}] ${cleanSubject}`,
          html: `<p><strong>#${escapeHtml(ticketId)}</strong> \u2014 ${escapeHtml(cleanName)} (${escapeHtml(cleanEmail)}, ${escapeHtml(cleanPhone || "N/A")})</p><p>${escapeHtml(cleanMessage).replace(/\n/g, "<br/>")}</p>`
        });
        emailDispatched = true;
        inquiry.status = "dispatched";
        dispatchMessage = `Email successfully dispatched via SMTP to both ${primaryEmail} and ${secondaryEmail}.`;
        writeInquiriesToDisk(memoryInquiries);
      } catch {
      }
    }
    const mailtoUrl = `mailto:${primaryEmail}?cc=${secondaryEmail}&subject=${encodeURIComponent(
      `[goinfoEV Inquiry #${ticketId}] ${cleanSubject}`
    )}&body=${encodeURIComponent(
      `Hi Hamdan & Team,

Name: ${cleanName}
Phone: ${cleanPhone || "Not provided"}
Email: ${cleanEmail}
Reference: #${ticketId}

Message:
${cleanMessage}`
    )}`;
    return res.status(200).json({
      success: true,
      ticketId,
      recipients,
      emailDispatched,
      message: dispatchMessage,
      mailtoUrl,
      inquiry
    });
  }
  if (url === "/api/contact/inquiries" && req.method === "GET") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    memoryInquiries = readInquiriesFromDisk();
    const pendingCount = memoryInquiries.filter((i) => i.status === "logged" || i.status === "dispatched").length;
    const calledCount = memoryInquiries.filter((i) => i.status === "called").length;
    const resolvedCount = memoryInquiries.filter((i) => i.status === "resolved").length;
    return res.status(200).json({
      count: memoryInquiries.length,
      inquiries: memoryInquiries,
      stats: {
        total: memoryInquiries.length,
        pending: pendingCount,
        called: calledCount,
        resolved: resolvedCount
      }
    });
  }
  if (url === "/api/contact/inquiries/manual" && req.method === "POST") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const cleanName = sanitizeText(body?.name, 120);
    const cleanPhone = sanitizeText(body?.phone, 40);
    const cleanEmail = sanitizeText(body?.email, 160) || "phone-inquiry@goinfoev.local";
    const cleanSubject = sanitizeText(body?.subject, 180) || "Phone Call Request";
    const cleanMessage = sanitizeText(body?.message, 4e3) || "Logged manually by admin";
    const cleanNote = sanitizeText(body?.adminNote, 1e3);
    const rawStatus = String(body?.status || "logged");
    const status = rawStatus === "called" || rawStatus === "resolved" || rawStatus === "dispatched" ? rawStatus : "logged";
    if (!cleanName || !cleanPhone) {
      return res.status(400).json({ error: "Caller name and phone number are required." });
    }
    const inquiry = {
      id: "EV-CALL-" + Math.floor(1e5 + Math.random() * 9e5),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanSubject,
      message: cleanMessage,
      receivedAt: (/* @__PURE__ */ new Date()).toISOString(),
      deliveredTo: ["Admin Manual Log"],
      status,
      ...cleanNote ? { adminNote: cleanNote } : {},
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      source: "admin-manual"
    };
    memoryInquiries = [inquiry, ...readInquiriesFromDisk()];
    writeInquiriesToDisk(memoryInquiries);
    return res.status(201).json({ success: true, inquiry });
  }
  const inquiryItemMatch = url.match(/^\/api\/contact\/inquiries\/([^/]+)$/);
  if (inquiryItemMatch && req.method === "PATCH") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = sanitizeText(decodeURIComponent(inquiryItemMatch[1] || ""), 64);
    memoryInquiries = readInquiriesFromDisk();
    const idx = memoryInquiries.findIndex((item) => item.id === targetId);
    if (idx === -1) {
      return res.status(404).json({ error: "Call request / inquiry not found." });
    }
    const existing = memoryInquiries[idx];
    const allowedStatuses = /* @__PURE__ */ new Set(["logged", "dispatched", "called", "resolved"]);
    const nextStatus = typeof body?.status === "string" && allowedStatuses.has(body.status) ? body.status : existing.status;
    const nextNote = body?.adminNote !== void 0 ? sanitizeText(body.adminNote, 1500) : existing.adminNote;
    memoryInquiries[idx] = {
      ...existing,
      status: nextStatus,
      adminNote: nextNote,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    writeInquiriesToDisk(memoryInquiries);
    return res.status(200).json({ success: true, inquiry: memoryInquiries[idx] });
  }
  if (inquiryItemMatch && req.method === "DELETE") {
    if (!checkAdminAuthorized(req)) {
      return res.status(401).json({ error: "Admin authentication required." });
    }
    const targetId = sanitizeText(decodeURIComponent(inquiryItemMatch[1] || ""), 64);
    memoryInquiries = readInquiriesFromDisk();
    const before = memoryInquiries.length;
    memoryInquiries = memoryInquiries.filter((item) => item.id !== targetId);
    if (memoryInquiries.length === before) {
      return res.status(404).json({ error: "Inquiry not found." });
    }
    writeInquiriesToDisk(memoryInquiries);
    return res.status(200).json({ success: true, id: targetId });
  }
  return res.status(404).json({ error: "API endpoint not found." });
}
if(module.exports&&typeof module.exports.default==='function'){module.exports=Object.assign(module.exports.default,module.exports);}

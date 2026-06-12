import goa from "@/assets/hero-goa.jpg";
import manali from "@/assets/hero-manali.jpg";
import udaipur from "@/assets/hero-udaipur.jpg";
import jaisalmer from "@/assets/hero-jaisalmer.jpg";
import mountabu from "@/assets/dest-mountabu.jpg";
import diu from "@/assets/dest-diu.jpg";
import kumbhalgarh from "@/assets/dest-kumbhalgarh.jpg";
import jaipur from "@/assets/dest-jaipur.jpg";
import saputara from "@/assets/dest-saputara.jpg";
import shimla from "@/assets/dest-shimla.jpg";
import lonavala from "@/assets/dest-lonavala.jpg";
import jawai from "@/assets/dest-jawai.jpg";
import daman from "@/assets/dest-daman.jpg";
import silvassa from "@/assets/dest-silvassa.jpg";
import golvad from "@/assets/dest-golvad.jpg";

/**
 * ─────────────────────────────────────────────────────────────
 *  HOW TO ADD A NEW TRAVEL PACKAGE / CARD
 * ─────────────────────────────────────────────────────────────
 *  1. Drop the cover image into  src/assets/  (e.g. dest-kerala.jpg)
 *  2. Add an import at the top of this file:
 *        import kerala from "@/assets/dest-kerala.jpg";
 *  3. Copy any existing entry in the `destinations` array below
 *     and paste it at the end. Update every field:
 *        - slug      → URL-friendly unique id (lowercase, dashes)
 *        - name      → Display name
 *        - tagline   → Short one-liner
 *        - duration  → e.g. "4 Days / 3 Nights"
 *        - image     → the import variable
 *        - region    → Beach | Mountain | Heritage | Wildlife | Hill Station
 *        - mapX/mapY → Pin position on India map (see india-map-data.ts)
 *        - highlights, overview, bestTime, itinerary,
 *          inclusions, exclusions
 *  4. Save. The card will appear automatically on the homepage,
 *     Packages page, Destinations map and detail page.
 * ─────────────────────────────────────────────────────────────
 */

export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  duration: string;
  image: string;
  region: "Beach" | "Mountain" | "Heritage" | "Wildlife" | "Hill Station";
  // Approximate coords on the India map SVG viewBox
  mapX: number;
  mapY: number;
  highlights: string[];
  overview: string;
  bestTime: string;
  itinerary: { day: string; title: string; detail: string }[];
  inclusions: string[];
  exclusions: string[];
};


export const destinations: Destination[] = [
  {
    slug: "goa",
    name: "Goa",
    tagline: "Sun, sand & sunset cocktails",
    duration: "4 Days / 3 Nights",
    image: goa,
    region: "Beach",
    mapX: 20.37, mapY: 74.59,
    highlights: ["Baga & Calangute beaches", "Sunset cruise on Mandovi", "Old Goa heritage walk", "Water sports at Candolim"],
    overview: "India's most loved beach destination, where Portuguese heritage meets golden coastline. Goa blends laid-back beach shacks, vibrant nightlife and quiet North Indian forts into one unforgettable getaway.",
    bestTime: "November to February",
    itinerary: [
      { day: "Day 1", title: "Arrival & North Goa beaches", detail: "Airport pickup, hotel check-in, evening at Baga & Calangute beaches." },
      { day: "Day 2", title: "Water sports & cruise", detail: "Morning water sports at Candolim, evening sunset cruise on Mandovi river." },
      { day: "Day 3", title: "South Goa & Old Goa", detail: "Explore Palolem beach and UNESCO churches of Old Goa." },
      { day: "Day 4", title: "Departure", detail: "Breakfast, last-minute shopping at Mapusa market, airport drop." },
    ],
    inclusions: ["3 nights stay in 3★/4★ hotel", "Daily breakfast", "Airport transfers", "Sightseeing in AC vehicle", "Sunset cruise tickets"],
    exclusions: ["Airfare", "Personal expenses", "Lunch & dinner", "Water sports fees"],
  },
  {
    slug: "manali",
    name: "Manali",
    tagline: "Snow, pines & alpine air",
    duration: "5 Days / 4 Nights",
    image: manali,
    region: "Mountain",
    mapX: 30.86, mapY: 16.61,
    highlights: ["Solang Valley snow activities", "Rohtang Pass excursion", "Old Manali cafés", "Hadimba Temple"],
    overview: "Tucked between snow-capped Himalayan peaks and Beas river, Manali is the perfect mix of adventure, romance and mountain solitude.",
    bestTime: "October to March (snow), April to June (pleasant)",
    itinerary: [
      { day: "Day 1", title: "Arrival in Manali", detail: "Drive from Chandigarh / Delhi, check-in and leisure evening." },
      { day: "Day 2", title: "Solang Valley", detail: "Snow activities, paragliding, zorbing in Solang." },
      { day: "Day 3", title: "Rohtang Pass", detail: "Day trip to Rohtang Pass with snow point stops." },
      { day: "Day 4", title: "Local Manali", detail: "Hadimba Temple, Vashisht hot springs, Mall Road." },
      { day: "Day 5", title: "Departure", detail: "Breakfast and return drive." },
    ],
    inclusions: ["4 nights stay", "Breakfast & dinner", "All transfers in Innova/Tempo", "Rohtang permit"],
    exclusions: ["Snow gear rental", "Ropeway tickets", "Personal expenses"],
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    tagline: "City of lakes & royal palaces",
    duration: "3 Days / 2 Nights",
    image: udaipur,
    region: "Heritage",
    mapX: 18.96, mapY: 42.81,
    highlights: ["City Palace tour", "Lake Pichola boat ride", "Jagdish Temple", "Sajjangarh Monsoon Palace"],
    overview: "Udaipur is Rajasthan's most romantic city — a labyrinth of marble palaces, shimmering lakes and rooftop sunsets straight out of a film.",
    bestTime: "September to March",
    itinerary: [
      { day: "Day 1", title: "Arrival & Lake Pichola", detail: "Check-in, evening boat ride on Lake Pichola, Bagore-ki-Haveli dance show." },
      { day: "Day 2", title: "Palaces & temples", detail: "City Palace, Jagdish Temple, Saheliyon-ki-Bari, Sajjangarh at sunset." },
      { day: "Day 3", title: "Departure", detail: "Vintage car museum and airport drop." },
    ],
    inclusions: ["2 nights heritage hotel", "Breakfast", "All sightseeing", "Boat ride tickets"],
    exclusions: ["Lunch / dinner", "Monument camera fees"],
  },
  {
    slug: "jaisalmer",
    name: "Jaisalmer",
    tagline: "Golden city in the dunes",
    duration: "4 Days / 3 Nights",
    image: jaisalmer,
    region: "Heritage",
    mapX: 9.36, mapY: 34.84,
    highlights: ["Sam sand dunes camel safari", "Desert camp under the stars", "Jaisalmer Fort", "Patwon Ki Haveli"],
    overview: "Rising like a mirage from the Thar desert, Jaisalmer is the golden fort city where every sunset turns the sandstone into liquid amber.",
    bestTime: "October to March",
    itinerary: [
      { day: "Day 1", title: "Arrival", detail: "Check-in, evening Gadisar Lake stroll." },
      { day: "Day 2", title: "City tour", detail: "Jaisalmer Fort, Patwon Ki Haveli, Salim Singh Haveli." },
      { day: "Day 3", title: "Desert experience", detail: "Sam sand dunes, camel safari, Rajasthani cultural night at desert camp." },
      { day: "Day 4", title: "Departure", detail: "Return to Jodhpur airport." },
    ],
    inclusions: ["3 nights stay (1 night in desert camp)", "All meals at desert camp", "Camel safari", "Cultural program"],
    exclusions: ["Train/flight to Jaisalmer", "Personal shopping"],
  },
  {
    slug: "mount-abu",
    name: "Mount Abu",
    tagline: "Rajasthan's only hill station",
    duration: "3 Days / 2 Nights",
    image: mountabu,
    region: "Hill Station",
    mapX: 15.55, mapY: 42.79,
    highlights: ["Nakki Lake boating", "Dilwara Jain Temples", "Guru Shikhar viewpoint", "Sunset Point"],
    overview: "A cool green retreat in the Aravalli hills with marble Jain temples, a sacred lake and panoramic sunset points.",
    bestTime: "February to June, September to December",
    itinerary: [
      { day: "Day 1", title: "Arrival & Nakki Lake", detail: "Drive in, evening at Nakki Lake and Sunset Point." },
      { day: "Day 2", title: "Sightseeing", detail: "Dilwara Temples, Guru Shikhar, Achalgarh Fort." },
      { day: "Day 3", title: "Departure", detail: "Toad Rock and return." },
    ],
    inclusions: ["2 nights stay", "Breakfast & dinner", "Sightseeing transfers"],
    exclusions: ["Boating tickets", "Camera fees"],
  },
  {
    slug: "diu",
    name: "Diu",
    tagline: "Quiet Portuguese island escape",
    duration: "3 Days / 2 Nights",
    image: diu,
    region: "Beach",
    mapX: 9.63, mapY: 56.06,
    highlights: ["Diu Fort", "Nagoa Beach", "St. Paul's Church", "Naida Caves"],
    overview: "A tiny Portuguese-colonial island off Gujarat, Diu offers empty beaches, sea forts and a relaxed island rhythm rarely found in India.",
    bestTime: "October to March",
    itinerary: [
      { day: "Day 1", title: "Arrival & beach evening", detail: "Check-in at Nagoa Beach resort." },
      { day: "Day 2", title: "Island tour", detail: "Diu Fort, St. Paul's Church, Naida Caves, INS Khukri memorial." },
      { day: "Day 3", title: "Departure", detail: "Leisure morning and drive out." },
    ],
    inclusions: ["2 nights beach resort", "Breakfast", "Island sightseeing"],
    exclusions: ["Water sports", "Alcohol"],
  },
  {
    slug: "kumbhalgarh",
    name: "Kumbhalgarh",
    tagline: "Great Wall of India",
    duration: "2 Days / 1 Night",
    image: kumbhalgarh,
    region: "Heritage",
    mapX: 18.53, mapY: 40.88,
    highlights: ["Kumbhalgarh Fort walls", "Light & sound show", "Wildlife sanctuary", "Ranakpur Jain Temple"],
    overview: "Home to the second-longest continuous wall in the world after the Great Wall of China, Kumbhalgarh is a UNESCO Rajasthani marvel.",
    bestTime: "October to March",
    itinerary: [
      { day: "Day 1", title: "Fort & light show", detail: "Explore Kumbhalgarh Fort and evening sound & light show." },
      { day: "Day 2", title: "Ranakpur & return", detail: "Morning Ranakpur Jain Temple visit, drive to Udaipur." },
    ],
    inclusions: ["1 night heritage stay", "Breakfast", "Fort entry"],
    exclusions: ["Camera fees"],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    tagline: "The royal pink city",
    duration: "3 Days / 2 Nights",
    image: jaipur,
    region: "Heritage",
    mapX: 26.06, mapY: 34.85,
    highlights: ["Amber Fort", "Hawa Mahal", "City Palace", "Jantar Mantar"],
    overview: "Jaipur is Rajasthan's regal capital — a city of pink sandstone palaces, vibrant bazaars and the world-famous Amber Fort.",
    bestTime: "October to March",
    itinerary: [
      { day: "Day 1", title: "Arrival", detail: "Check-in, Hawa Mahal photo stop, Johari Bazaar." },
      { day: "Day 2", title: "Amber Fort & City Palace", detail: "Full-day Amber Fort, City Palace, Jantar Mantar." },
      { day: "Day 3", title: "Departure", detail: "Albert Hall and airport drop." },
    ],
    inclusions: ["2 nights stay", "Breakfast", "AC car for sightseeing"],
    exclusions: ["Elephant ride at Amber", "Monument fees"],
  },
  {
    slug: "shimla",
    name: "Shimla",
    tagline: "Queen of hill stations",
    duration: "4 Days / 3 Nights",
    image: shimla,
    region: "Hill Station",
    mapX: 30.8, mapY: 20.5,
    highlights: ["Mall Road & Ridge", "Kufri excursion", "Jakhoo Temple", "Toy train ride"],
    overview: "Shimla blends colonial charm with Himalayan views — its Mall Road, toy train and pine-scented walks are quintessentially British India.",
    bestTime: "December to February (snow), March to June",
    itinerary: [
      { day: "Day 1", title: "Arrival", detail: "Check-in, evening Mall Road stroll." },
      { day: "Day 2", title: "Kufri day trip", detail: "Snow activities and yak rides at Kufri." },
      { day: "Day 3", title: "Local sightseeing", detail: "Jakhoo Temple, Christ Church, Ridge." },
      { day: "Day 4", title: "Departure", detail: "Return to Chandigarh / Delhi." },
    ],
    inclusions: ["3 nights stay", "Breakfast", "All transfers"],
    exclusions: ["Toy train tickets", "Adventure activities"],
  },
  {
    slug: "saputara",
    name: "Saputara",
    tagline: "Gujarat's misty hill retreat",
    duration: "2 Days / 1 Night",
    image: saputara,
    region: "Hill Station",
    mapX: 19.09, mapY: 56.54,
    highlights: ["Saputara Lake boating", "Sunset Point", "Tribal Museum", "Gira waterfall"],
    overview: "Gujarat's only hill station, Saputara is a misty Sahyadri escape with a serene lake, tribal culture and lush monsoon green.",
    bestTime: "July to November",
    itinerary: [
      { day: "Day 1", title: "Lake & sunset", detail: "Boating on Saputara Lake, evening at Sunset Point." },
      { day: "Day 2", title: "Waterfalls & departure", detail: "Gira Falls visit and return drive." },
    ],
    inclusions: ["1 night stay", "Breakfast", "Boating ticket"],
    exclusions: ["Personal expenses"],
  },
  {
    slug: "lonavala",
    name: "Lonavala",
    tagline: "Monsoon Sahyadri magic",
    duration: "2 Days / 1 Night",
    image: lonavala,
    region: "Hill Station",
    mapX: 17.91, mapY: 62.76,
    highlights: ["Tiger's Point", "Bhushi Dam", "Karla & Bhaja caves", "Pawna Lake camping"],
    overview: "A short escape from Mumbai & Pune, Lonavala turns into emerald paradise during the monsoon with waterfalls, mist and ancient cave temples.",
    bestTime: "June to October",
    itinerary: [
      { day: "Day 1", title: "Viewpoints & Bhushi Dam", detail: "Tiger's Point, Lion's Point, Bhushi Dam." },
      { day: "Day 2", title: "Caves & departure", detail: "Karla Caves, Della adventure park, return." },
    ],
    inclusions: ["1 night resort stay", "Breakfast"],
    exclusions: ["Adventure park tickets"],
  },
  {
    slug: "jawai-safari",
    name: "Jawai Safari",
    tagline: "Land of the leopards",
    duration: "3 Days / 2 Nights",
    image: jawai,
    region: "Wildlife",
    mapX: 17.03, mapY: 41.05,
    highlights: ["Leopard jeep safari", "Crocodile point", "Tribal village walks", "Luxury tented stay"],
    overview: "Jawai is Rajasthan's wild secret — granite hills where leopards roam free alongside the Rabari tribe and migratory flamingos.",
    bestTime: "October to March",
    itinerary: [
      { day: "Day 1", title: "Arrival & evening safari", detail: "Luxury tent check-in, evening leopard safari." },
      { day: "Day 2", title: "Morning safari & village", detail: "Morning safari, afternoon Rabari village walk." },
      { day: "Day 3", title: "Departure", detail: "Final morning safari and drive out." },
    ],
    inclusions: ["2 nights luxury tents", "All meals", "3 safaris", "Village walk"],
    exclusions: ["Liquor", "Spa services"],
  },
  {
    slug: "daman",
    name: "Daman",
    tagline: "Portuguese coast on the Arabian sea",
    duration: "2 Days / 1 Night",
    image: daman,
    region: "Beach",
    mapX: 15.95, mapY: 57.14,
    highlights: ["Moti Daman Fort", "Devka Beach", "Jampore Beach", "Bom Jesus Church"],
    overview: "A relaxed coastal escape near Mumbai with twin Portuguese forts, calm beaches and a slow island pace.",
    bestTime: "October to March",
    itinerary: [
      { day: "Day 1", title: "Forts & church", detail: "Moti Daman Fort, Bom Jesus Church, Devka Beach evening." },
      { day: "Day 2", title: "Jampore & return", detail: "Jampore Beach morning, drive back." },
    ],
    inclusions: ["1 night stay", "Breakfast"],
    exclusions: ["Water sports"],
  },
  {
    slug: "silvassa",
    name: "Silvassa",
    tagline: "Green getaway by the Daman Ganga",
    duration: "2 Days / 1 Night",
    image: silvassa,
    region: "Hill Station",
    mapX: 16.57, mapY: 57.56,
    highlights: ["Vasona Lion Safari", "Hirwa Van Garden", "Tribal Cultural Museum", "Dudhni Lake"],
    overview: "A quiet, lush escape near Mumbai with tribal culture, river-side gardens and Dudhni Lake boating.",
    bestTime: "September to February",
    itinerary: [
      { day: "Day 1", title: "City sightseeing", detail: "Vasona Lion Safari, tribal museum, Hirwa Van Garden." },
      { day: "Day 2", title: "Dudhni Lake & return", detail: "Boating at Dudhni Lake and drive back." },
    ],
    inclusions: ["1 night resort stay", "Breakfast"],
    exclusions: ["Lake activities"],
  },
  {
    slug: "golvad",
    name: "Golvad",
    tagline: "Quiet Gujarat coastline",
    duration: "2 Days / 1 Night",
    image: golvad,
    region: "Beach",
    mapX: 16.14, mapY: 56.65,
    highlights: ["Tithal Beach", "Sai Baba temple", "Coastal sunsets", "Beachside resorts"],
    overview: "A quiet beach escape on Gujarat's coast, perfect for a weekend reset with sea air, sunsets and slow mornings.",
    bestTime: "November to February",
    itinerary: [
      { day: "Day 1", title: "Arrival & beach", detail: "Check-in, evening at Tithal Beach." },
      { day: "Day 2", title: "Temple & return", detail: "Sai Baba temple visit, drive back." },
    ],
    inclusions: ["1 night beach stay", "Breakfast"],
    exclusions: ["Personal expenses"],
  },
];

export const getDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug);

// Brand-wide constants
export const WHATSAPP_NUMBER = "916352297612"; // country code + number, no +, no spaces
export const PHONE_DISPLAY = "+91 63522 97612";
export const EMAIL = "info@vsmarttravel.com";
export const INSTAGRAM = "https://www.instagram.com/v_smart_travel?igsh=enVqaDZ6M2tzaXJn";
export const FACEBOOK = "https://www.facebook.com/share/1Bd8zrPiKY/";
export const ADDRESS = "Ahmedabad, Gujarat, India";
export const MAP_LINK = "https://www.google.com/maps/place/Ahmedabad,+Gujarat";
export const MAP_EMBED_QUERY = "Ahmedabad, Gujarat, India";

// Default pre-filled WhatsApp message used by all "Inquire" / WhatsApp buttons.
export const DEFAULT_WA_MESSAGE = "I'm Interested for travelling";

// Builds a wa.me link. wa.me opens the WhatsApp app directly (mobile)
// or WhatsApp Web (desktop) with the chat & message ready — user just hits Send.
export const waLink = (message: string = DEFAULT_WA_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


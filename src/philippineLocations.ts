export interface Barangay {
  name: string;
}

export interface City {
  name: string;
  barangays: string[];
}

export interface Province {
  name: string;
  region: string;
  cities: City[];
}

export const philippineLocations: Province[] = [
  // Sample data structure - you would need to populate this with actual data
  {
    name: "Metro Manila",
    region: "NCR",
    cities: [
      {
        name: "Manila",
        barangays: ["Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Tondo"]
      },
      {
        name: "Quezon City",
        barangays: ["Bagong Pag-asa", "Batasan Hills", "Commonwealth", "Cubao", "Diliman", "Fairview", "Kamuning", "Novaliches", "Project 4", "San Francisco del Monte"]
      },
      {
        name: "Makati",
        barangays: ["Bel-Air", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Magallanes", "Poblacion", "San Lorenzo", "Urdaneta"]
      }
    ]
  },
  {
    name: "Cebu",
    region: "Visayas",
    cities: [
      {
        name: "Cebu City",
        barangays: ["Apas", "Banilad", "Capitol Site", "Lahug", "Mabolo", "Talamban"]
      },
      {
        name: "Mandaue City",
        barangays: ["Alang-alang", "Banilad", "Basak", "Centro", "Guizo", "Mantuyong"]
      }
    ]
  },
  {
    name: "Davao del Sur",
    region: "Mindanao",
    cities: [
      {
        name: "Davao City",
        barangays: ["Agdao", "Buhangin", "Bunawan", "Calinan", "Matina", "Poblacion", "Talomo", "Toril"]
      }
    ]
  }
];

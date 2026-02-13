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
  {
    name: "Abra",
    region: "Luzon",
    cities: [
      { name: "Bangued", barangays: ["Agtangao", "Angad", "Bangbangar", "Calaba", "Cosili East", "Cosili West", "Dangdangla", "Lingtan", "Malita", "Poblacion"] },
      { name: "Boliney", barangays: ["Amti", "Dao-angan", "Dumagas", "Kilong-Olay", "Poblacion"] },
      { name: "Bucay", barangays: ["Abang", "Bangbangcag", "Bangcagan", "Bugbog", "Calao", "Dugong", "Labon", "Maoay", "Pagala", "Poblacion"] }
    ]
  },
  {
    name: "Agusan del Norte",
    region: "Mindanao",
    cities: [
      { name: "Butuan City", barangays: ["Agusan Pequeño", "Ambago", "Amparo", "Anticala", "Baan KM 3", "Bading", "Bancasi", "Banza", "Bayanihan", "Bit-os"] },
      { name: "Cabadbaran City", barangays: ["Bayabas", "Caasinan", "Cabinet", "Calamba", "Calibunan", "Comagascas", "Concepcion", "Del Pilar", "Katugasan", "Kauswagan"] }
    ]
  },
  {
    name: "Aklan",
    region: "Visayas",
    cities: [
      { name: "Kalibo", barangays: ["Andagao", "Bachaw Norte", "Bachaw Sur", "Briones", "Estancia", "Linabuan Norte", "Linabuan Sur", "Mobo", "Nalook", "New Buswang"] },
      { name: "Altavas", barangays: ["Cabangila", "Cabugao", "Capsijan", "Dalipdip", "Ginictan", "Lindog", "Lumaynay", "Man-up", "Odiong", "Poblacion"] }
    ]
  },
  {
    name: "Albay",
    region: "Luzon",
    cities: [
      { name: "Legazpi City", barangays: ["Bagong Abre", "Banquerohan", "Bigaa", "Bonot", "Bogtong", "Bonga", "Cabagñan", "Bañadero", "Bitano", "Bagumbayan"] },
      { name: "Ligao City", barangays: ["Abella", "Allang", "Amtic", "Bagumbayan", "Batang", "Binatagan", "Bobonsuran", "Dunao", "Guilid", "Herrera"] },
      { name: "Tabaco City", barangays: ["Agnas", "Bacolod", "Bangkilingan", "Bantayan", "Basud", "Bonot", "Buang", "Cagbulacao", "Cobo", "Divino Rostro"] }
    ]
  },
  {
    name: "Antique",
    region: "Visayas",
    cities: [
      { name: "San Jose de Buenavista", barangays: ["Agbanban", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Barangay 7", "Barangay 8", "Barangay 9"] }
    ]
  },
  {
    name: "Apayao",
    region: "Luzon",
    cities: [
      { name: "Kabugao", barangays: ["Dibagat", "Laco", "Lenneng", "Lower Maton", "Lucaban", "Magabta", "Malacaang", "Poblacion", "Santa Marcela", "Upper Maton"] }
    ]
  },
  {
    name: "Aurora",
    region: "Luzon",
    cities: [
      { name: "Baler", barangays: ["Barangay I (Poblacion)", "Barangay II (Poblacion)", "Barangay III (Poblacion)", "Barangay IV (Poblacion)", "Buhangin", "Calabuanan", "Obligacion", "Reserva", "Sabang", "Suclayin"] }
    ]
  },
  {
    name: "Basilan",
    region: "Mindanao",
    cities: [
      { name: "Isabela City", barangays: ["Aguada", "Balagtas", "Baluno", "Binuangan", "Cabunbata", "Calvario", "Carbon", "Diki", "Isabela Proper", "Kapatagan Grande"] }
    ]
  },
  {
    name: "Bataan",
    region: "Luzon",
    cities: [
      { name: "Balanga City", barangays: ["Bagong Silang", "Bagumbayan", "Bagumbayan", "Camacho", "Cataning", "Central", "Cupang North", "Cupang Proper", "Cupang West", "Dangcol"] },
      { name: "Dinalupihan", barangays: ["Aquino", "Bangal", "Bayan-bayanan", "Bonifacio", "Burgos", "Colo", "Daang Bago", "Dalao", "Gen. Luna", "Happy Valley"] }
    ]
  },
  {
    name: "Batanes",
    region: "Luzon",
    cities: [
      { name: "Basco", barangays: ["Ihubok I (San Antonio)", "Ihubok II (Kaychanarianan)", "Chanarian", "Kayhuvokan", "Kayvaluganan", "Kayvuhus", "San Antonio", "San Joaquin"] }
    ]
  },
  {
    name: "Batangas",
    region: "Luzon",
    cities: [
      { name: "Batangas City", barangays: ["Alangilan", "Balagtas", "Balete", "Banaba Center", "Bolbok", "Cuta", "Dela Paz", "Gulod Itaas", "Kumintang Ibaba", "Libjo"] },
      { name: "Lipa City", barangays: ["Adya", "Anilao", "Antipolo del Norte", "Antipolo del Sur", "Bagong Pook", "Balintawak", "Banaybanay", "Bolbok", "Bugtong na Pulo", "Bulacnin"] },
      { name: "Tanauan City", barangays: ["Altura Bata", "Altura Matanda", "Altura-South", "Ambulong", "Bagbag", "Bagumbayan", "Balele", "Banjo East", "Banjo Laurel", "Banjo West"] }
    ]
  },
  {
    name: "Benguet",
    region: "Luzon",
    cities: [
      { name: "Baguio City", barangays: ["A. Bonifacio-Caguioa-Rimando", "Abanao-Zandueta-Kayong-Chugum-Otek", "Alfonso Tabora", "Ambiong", "Andres Bonifacio", "Atok Trail", "Aurora Hill Proper", "Aurora Hill North Central", "Aurora Hill South Central", "Bagong Lipunan"] },
      { name: "La Trinidad", barangays: ["Alno", "Ambiong", "Balili", "Beckel", "Bineng", "Betag", "Cruz", "Lubas", "Pico", "Poblacion"] }
    ]
  },
  {
    name: "Biliran",
    region: "Visayas",
    cities: [
      { name: "Naval", barangays: ["Agpangi", "Anislagan", "Atipolo", "Cabigaan", "Cabucgayan", "Calumpang", "Haguimit", "Larrazabal", "Libtong", "Looc"] }
    ]
  },
  {
    name: "Bohol",
    region: "Visayas",
    cities: [
      { name: "Tagbilaran City", barangays: ["Bool", "Booy", "Cabawan", "Cogon", "Dampas", "Dao", "Manga", "Mansasa", "Poblacion I", "Poblacion II"] }
    ]
  },
  {
    name: "Bukidnon",
    region: "Mindanao",
    cities: [
      { name: "Malaybalay City", barangays: ["Aglayan", "Bangcud", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Barangay 7", "Barangay 8"] },
      { name: "Valencia City", barangays: ["Bagontaas", "Barobo", "Batangan", "Colonia", "Guinoyuran", "Kahusayan", "Laligan", "Lourdes", "Lumbayao", "Lumbo"] }
    ]
  },
  {
    name: "Bulacan",
    region: "Luzon",
    cities: [
      {
        name: "Angat",
        barangays: ["Banaban", "Baybay", "Binagbag", "Donacion", "Encanto", "Laog", "Marungko", "Niugan", "Paltok", "Pulong Yantok", "San Roque", "Santa Cruz (Poblacion)", "Santa Lucia", "Santo Cristo (Poblacion)", "Sulucan", "Taboc"]
      },
      {
        name: "Balagtas",
        barangays: ["Borol 1st", "Borol 2nd", "Dalig", "Longos", "Panginay", "Pulong Gubat", "San Juan", "Santol", "Wawa"]
      },
      {
        name: "Baliwag City",
        barangays: ["Bagong Nayon", "Barangca", "Calantipay", "Catulinan", "Concepcion", "Hinukay", "Makinabang", "Matangtubig", "Pagala", "Paitan", "Piel", "Pinagbarilan", "Poblacion", "Sabang", "San Jose", "San Roque", "Santa Barbara", "Santo Cristo", "Santo Niño", "Subic", "Sulivan", "Tangos", "Tarcan", "Tiaong", "Tibag", "Tilapayong", "Virgen de las Flores"]
      },
      {
        name: "Bocaue",
        barangays: ["Antipona", "Bagumbayan", "Bambang", "Batia", "Biñang 1st", "Biñang 2nd", "Bolacan", "Bunducan", "Bunlo", "Caingin", "Duhat", "Igulot", "Lolomboy", "Poblacion", "Sulucan", "Taal", "Tambobong", "Turo", "Wakas"]
      },
      {
        name: "Bulakan",
        barangays: ["Bagumbayan", "Balubad", "Bambang", "Matungao", "Maysantol", "Perez", "Pitpitan", "San Francisco", "San Jose (Poblacion)", "San Nicolas", "Santa Ana", "Santa Ines", "Taliptip", "Tibig"]
      },
      {
        name: "Bustos",
        barangays: ["Bonga Mayor", "Bonga Menor", "Buisan", "Camachilihan", "Cambaog", "Catacte", "Liciada", "Malamig", "Malawak", "Poblacion", "San Pedro", "Talampas", "Tanawan", "Tibagan"]
      },
      {
        name: "Calumpit",
        barangays: ["Balite", "Balungao", "Buguion", "Bulusan", "Calizon", "Calumpang", "Caniogan", "Corazon", "Frances", "Gatbuca", "Gugo", "Iba Este", "Iba O'Este", "Longos", "Meysulao", "Meyto", "Palimbang", "Panducot", "Pio Cruzcosa", "Poblacion", "Pungo", "San Jose", "San Marcos", "San Miguel", "Santa Lucia", "Santo Niño", "Sapang Bayan", "Sergio Bayan", "Sucol"]
      },
      {
        name: "Doña Remedios Trinidad",
        barangays: ["Bayabas", "Camachile", "Camachin", "Kabayunan", "Kalawakan", "Pulong Sampalok", "Sapang Bulak", "Talbak"]
      },
      {
        name: "Guiguinto",
        barangays: ["Cutcut", "Daungan", "Ilang-Ilang", "Malis", "Panginay", "Poblacion", "Pritil", "Pulong Gubat", "Santa Cruz", "Santa Rita", "Tabang", "Tabe", "Tiaong", "Tuktukan"]
      },
      {
        name: "Hagonoy",
        barangays: ["Abulalas", "Carillo", "Iba", "Iba-Ibayo", "Mercado", "Palapat", "Sagrada Familia", "San Agustin", "San Isidro", "San Jose", "San Juan", "San Miguel", "San Nicolas", "San Pablo", "San Pascual", "San Pedro", "San Roque", "San Sebastian", "Santa Cruz", "Santa Elena", "Santa Monica", "Santo Niño", "Santo Rosario", "Tampok", "Tibaguin", "Victoria"]
      },
      {
        name: "Malolos City",
        barangays: ["Anilao", "Atlag", "Babatnin", "Bagna", "Bagong Bayan", "Balayong", "Balite", "Bangkal", "Barihan", "Bulihan", "Bungahan", "Caingin", "Calero", "Caliligawan", "Canalate", "Caniogan", "Catmon", "Cofradia", "Dakila", "Guinhawa", "Liang", "Ligas", "Longos", "Look 1st", "Look 2nd", "Lugam", "Mabolo", "Mambog", "Masile", "Matimbo", "Mojon", "Namayan", "Niugan", "Pamarawan", "Panasahan", "Pinagbakahan", "San Agustin", "San Gabriel", "San Juan", "San Pablo", "San Vicente", "Santiago", "Santisima Trinidad", "Santo Cristo", "Santo Niño", "Santo Rosario", "Santol", "Sumapang Bata", "Sumapang Matanda", "Tikay", "Wawa"]
      },
      {
        name: "Marilao",
        barangays: ["Abangan Norte", "Abangan Sur", "Ibayo", "Lambakin", "Lias", "Loma de Gato", "Nagbalon", "Patubig", "Poblacion I", "Poblacion II", "Prenza I", "Prenza II", "Santa Rosa I", "Santa Rosa II", "Saog", "Tabing Ilog"]
      },
      {
        name: "Meycauayan City",
        barangays: ["Bagbaguin", "Bahay Pare", "Bancal", "Banga", "Bayugo", "Caingin", "Calvario", "Camalig", "Hulo", "Iba", "Langka", "Lawa", "Libtong", "Liputan", "Longos", "Malhacan", "Pajo", "Pandayan", "Pantoc", "Perez", "Poblacion", "Saluysoy", "Saint Francis (Gasak)", "Tugatog", "Ubihan", "Zamora"]
      },
      {
        name: "Norzagaray",
        barangays: ["Bangkal", "Baraka", "Bigte", "Bitungol", "Friendship Village Resources", "Matictic", "Minuyan", "Partida", "Pinagtulayan", "Poblacion", "San Mateo", "San Lorenzo", "Tigbe"]
      },
      {
        name: "Obando",
        barangays: ["Binuangan", "Catanghalan", "Hulo", "Lawa", "Paco", "Pag-asa", "Paliwas", "Panghulo", "Salambao", "San Pascual", "Tawiran"]
      },
      {
        name: "Pandi",
        barangays: ["Bagbaguin", "Bagong Barrio", "Baka-bakahan", "Bunsuran I", "Bunsuran II", "Bunsuran III", "Cacarong Bata", "Cacarong Matanda", "Cupang", "Malibong Bata", "Malibong Matanda", "Manatal", "Mapulang Lupa", "Masagana", "Masuso", "Pinagkuartelan", "Poblacion", "Real de Cacarong", "San Roque", "Santo Niño", "Siling Bata", "Siling Matanda"]
      },
      {
        name: "Paombong",
        barangays: ["Binakod", "Kapitangan", "Malumot", "Masukol", "Pinalagdan", "Poblacion", "San Isidro I", "San Isidro II", "San Jose", "San Roque", "San Vicente", "Santa Cruz", "Santo Niño", "Santo Rosario"]
      },
      {
        name: "Plaridel",
        barangays: ["Agnaya", "Bagong Silang", "Banga 1st", "Banga 2nd", "Bintog", "Bulihan", "Culianin", "Dampol", "Ipilan", "Lagundi", "Lalangan", "Lumang Bayan", "Parulan", "Poblacion", "Rueda", "San Jose", "Santa Ines", "Santo Niño", "Sipat", "Tabang"]
      },
      {
        name: "Pulilan",
        barangays: ["Balatong A", "Balatong B", "Cutcot", "Dampol 1st", "Dampol 2nd-A", "Dampol 2nd-B", "Dulong Malabon", "Inaon", "Lumbac", "Paltao", "Peñabatan", "Poblacion", "Santa Peregrina", "Santo Cristo", "Taal", "Tabon", "Tibag", "Tinejero", "Tenejero"]
      },
      {
        name: "San Ildefonso",
        barangays: ["Akle", "Alagao", "Anyatam", "Bagong Barrio", "Basuit", "Bubulong Malaki", "Bubulong Munti", "Buhol na Mangga", "Bulusukan", "Calasag", "Calawitan", "Casalat", "Gabihan", "Garlang", "Lapnit", "Maasim", "Makapilapil", "Malipampang", "Mataas na Parang", "Matimbubong", "Nabaong Garlang", "Palapala", "Pasong Bangkal", "Pinaod", "Poblacion", "Pulong Tamo", "San Juan", "Santa Catalina Bata", "Santa Catalina Matanda", "Sapang Dayap", "Sapang Putik", "Sapang Putol", "Sumandig", "Telapatio", "Upig", "Umpucan"]
      },
      {
        name: "San Jose del Monte City",
        barangays: ["Assumption", "Bagong Buhay I", "Bagong Buhay II", "Bagong Buhay III", "Citrus", "Ciudad Real", "Dulong Bayan", "Fatima I", "Fatima II", "Fatima III", "Fatima IV", "Fatima V", "Francisco Homes-Guijo", "Francisco Homes-Mulawin", "Francisco Homes-Narra", "Francisco Homes-Yakal", "Gaya-Gaya", "Graceville", "Gumaoc Central", "Gumaoc East", "Gumaoc West", "Kaybanban", "Kaypian", "Lawang Pare", "Maharlika", "Minuyan I", "Minuyan II", "Minuyan III", "Minuyan IV", "Minuyan V", "Minuyan Proper", "Muzon", "Paradise III", "Poblacion", "Poblacion I", "Saint Martin de Porres", "San Isidro", "San Manuel", "San Martin I", "San Martin II", "San Martin III", "San Martin IV", "San Pedro", "San Rafael I", "San Rafael II", "San Rafael III", "San Rafael IV", "San Rafael V", "Santa Cruz I", "Santa Cruz II", "Santa Cruz III", "Santa Cruz IV", "Santa Cruz V", "Santo Cristo", "Santo Niño I", "Santo Niño II", "Sapang Palay Proper", "Tungkong Mangga"]
      },
      {
        name: "San Miguel",
        barangays: ["Bagong Pag-asa", "Bagong Silang", "Balaong", "Balite", "Bantog", "Bardias", "Baritan", "Batasan Bata", "Batasan Matanda", "Biak-na-Bato", "Biclat", "Buga", "Buliran", "Bulualto", "Calumpang", "Cambio", "Camias", "Ilog-Bulo", "King Kabayo", "Labne", "Lambakin", "Magmarale", "Malibay", "Maligaya", "Mandile", "Masalipit", "Pacalag", "Paliwasan", "Partida", "Pinambaran", "Poblacion", "Pulong Bayabas", "Pulong Duhat", "Sacdalan", "Salacot", "Salangan", "San Agustin", "San Jose", "San Juan", "San Vicente", "Santa Ines", "Santa Lucia", "Santa Rita Bata", "Santa Rita Matanda", "Sapang", "Sibul", "Tartaro", "Tibagan", "Tigpalas"]
      },
      {
        name: "San Rafael",
        barangays: ["Banca-banca", "BMA-Balagtas", "Caingin", "Capihan", "Coral na Bato", "Cruz na Daan", "Dagsug", "Diliman I", "Diliman II", "Libis", "Lico", "Maasim", "Mabalas-balas", "Maguinao", "Maronquillo", "Paco", "Pansumaloc", "Pantubig", "Pasong Bangkal", "Pasong Callos", "Pasong Intsik", "Pinac-pinacan", "Poblacion", "Pulo", "Pulong Bayabas", "Salapungan", "Sampaloc", "San Agustin", "San Roque", "Sapang Pahalang", "Talacsan", "Tambubong", "Tukod", "Ulingao"]
      },
      {
        name: "Santa Maria",
        barangays: ["Bagbaguin", "Balasing", "Buenavista", "Bulac", "Camangyanan", "Catmon", "Cay Pombo", "Caysio", "Guyong", "Lalakhan", "Mag-asawang Sapa", "Mahabang Parang", "Manggahan", "Parada", "Poblacion", "Pulong Buhangin", "San Gabriel", "San Jose Patag", "San Vicente", "Santa Clara", "Santa Cruz", "Silangan", "Tabing Bakod", "Tumana"]
      }
    ]
  },
  {
    name: "Cagayan",
    region: "Luzon",
    cities: [
      { name: "Tuguegarao City", barangays: ["Annafunan East", "Annafunan West", "Atulayan Norte", "Atulayan Sur", "Bagay", "Buntun", "Caggay", "Capatan", "Carig", "Caritan Centro"] }
    ]
  },
  {
    name: "Camarines Norte",
    region: "Luzon",
    cities: [
      { name: "Daet", barangays: ["Alawihao", "Awitan", "Bagasbas", "Barangay I (Poblacion)", "Barangay II (Poblacion)", "Barangay III (Poblacion)", "Barangay IV (Poblacion)", "Barangay V (Poblacion)", "Bibirao", "Borabod"] }
    ]
  },
  {
    name: "Camarines Sur",
    region: "Luzon",
    cities: [
      { name: "Naga City", barangays: ["Abella", "Bagumbayan Norte", "Bagumbayan Sur", "Balatas", "Calauag", "Carolina", "Concepcion Grande", "Concepcion Pequeña", "Dayangdang", "Del Rosario"] },
      { name: "Iriga City", barangays: ["Antipolo", "Cristo Rey", "La Anunciacion", "La Medalla", "La Trinidad", "Perpetual Help", "Plaza Aldao", "Sagrada", "San Agustin", "San Antonio"] }
    ]
  },
  {
    name: "Camiguin",
    region: "Mindanao",
    cities: [
      { name: "Mambajao", barangays: ["Agoho", "Anito", "Balbagon", "Baylao", "Benhaan", "Binaliwan", "Bug-ong", "Kuguita", "Macabalag", "Magting"] }
    ]
  },
  {
    name: "Capiz",
    region: "Visayas",
    cities: [
      { name: "Roxas City", barangays: ["Adlawan", "Balijuagan", "Baybay", "Barra", "Cabugao", "Cogon", "Dayao", "Dinginan", "Dumolog", "Gabu-an"] }
    ]
  },
  {
    name: "Catanduanes",
    region: "Luzon",
    cities: [
      { name: "Virac", barangays: ["Antipolo", "Balite", "Batag", "Buenavista", "Cabihian", "Calatagan Proper", "Calatagan Tibang", "Dugui-Pili", "Francia", "Gogon East"] }
    ]
  },
  {
    name: "Cavite",
    region: "Luzon",
    cities: [
      { name: "Bacoor City", barangays: ["Alima", "Aniban I", "Aniban II", "Aniban III", "Aniban IV", "Aniban V", "Banalo", "Bayanan", "Campo Santo", "Daang Bukid"] },
      { name: "Imus City", barangays: ["Alapan I-A", "Alapan I-B", "Alapan II-A", "Alapan II-B", "Anabu I-A", "Anabu I-B", "Anabu I-C", "Anabu I-D", "Anabu I-E", "Anabu I-F"] },
      { name: "Dasmariñas City", barangays: ["Burol", "Datu Esmael", "Emmanuel Bergado I", "Emmanuel Bergado II", "Fatima I", "Fatima II", "Fatima III", "Langkaan I", "Langkaan II", "Luzviminda I"] },
      { name: "Cavite City", barangays: ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Barangay 7", "Barangay 8", "Barangay 9", "Barangay 10"] },
      { name: "Trece Martires City", barangays: ["Aguado", "Cabezas", "Cabuco", "De Ocampo", "Gregorio", "Inocencio", "Lallana", "Lapidario", "Luciano", "Osorio"] }
    ]
  },
  {
    name: "Eastern Samar",
    region: "Visayas",
    cities: [
      { name: "Borongan City", barangays: ["Alang-alang", "Amantacop", "Banusan", "Bato", "Batong Daan", "Baybay", "Benowangan", "Bugas", "Cabong", "Cabunga-an"] }
    ]
  },
  {
    name: "Guimaras",
    region: "Visayas",
    cities: [
      { name: "Jordan", barangays: ["Alaguisoc", "Balcon Maravilla", "Balcon Melliza", "Bugnay", "Buluangan", "Busay", "Hoskyn", "Lawi", "Morobuan", "Poblacion"] }
    ]
  },
  {
    name: "Ifugao",
    region: "Luzon",
    cities: [
      { name: "Lagawe", barangays: ["Abinuan", "Banga", "Burnay", "Caba", "Cudog", "Dulao", "Jucbong", "Lagawe Central", "Montabiong", "Olilicon"] }
    ]
  },
  {
    name: "Ilocos Norte",
    region: "Luzon",
    cities: [
      { name: "Laoag City", barangays: ["Araniw", "Balatong", "Balacad", "Barit-Pandan", "Baay", "Bengcag", "Buttong", "Caaoacan", "Cabungaan Norte", "Cabungaan Sur"] },
      { name: "Batac City", barangays: ["Acosta", "Aglipay", "Baay", "Baligat", "Biningan", "Bungon", "Callaguip", "Camandingan", "Camguidan", "Cangrunaan"] }
    ]
  },
  {
    name: "Ilocos Sur",
    region: "Luzon",
    cities: [
      { name: "Vigan City", barangays: ["Ayusan Norte", "Ayusan Sur", "Barangay I (Poblacion)", "Barangay II (Poblacion)", "Barangay III (Poblacion)", "Barangay IV (Poblacion)", "Barangay V (Poblacion)", "Barraca", "Beddeng Daya", "Beddeng Laud"] },
      { name: "Candon City", barangays: ["Allangigan Primero", "Allangigan Segundo", "Amguid", "Ayudante", "Bagani Campo", "Bagani Gabor", "Bagani Tocgo", "Bagani Ubbog", "Balingaoan", "Bagar"] }
    ]
  },
  {
    name: "Iloilo",
    region: "Visayas",
    cities: [
      { name: "Iloilo City", barangays: ["Arevalo", "City Proper", "Jaro", "La Paz", "Mandurriao", "Molo", "Balabago", "Balantang", "Baldoza", "Banuyao"] },
      { name: "Passi City", barangays: ["Agdahon", "Aglalana", "Agtambi", "Arac", "Ayuyan", "Baliuag", "Bangbang", "Bato", "Bitaogan", "Bulay"] }
    ]
  },
  {
    name: "Isabela",
    region: "Luzon",
    cities: [
      { name: "Ilagan City", barangays: ["Alibagu", "Allinguigan 1st", "Allinguigan 2nd", "Allinguigan 3rd", "Amobocan", "Anao", "Aplaya", "Bagong Bayan", "Bagong Silang", "Batal"] },
      { name: "Cauayan City", barangays: ["Alicaocao", "Amobocan", "Baringin Norte", "Baringin Sur", "Buena Suerte", "Bugallon Proper", "Cassap Fuera", "Catalina", "Carabatan Bacareno", "District I"] }
    ]
  },
  {
    name: "Kalinga",
    region: "Luzon",
    cities: [
      { name: "Tabuk City", barangays: ["Agbannawag", "Amlao", "Appas", "Bagumbayan", "Balawag", "Bulanao Centro", "Bulanao Norte", "Calaccad", "Casigayan", "Cudal"] }
    ]
  },
  {
    name: "La Union",
    region: "Luzon",
    cities: [
      { name: "San Fernando City", barangays: ["Abut", "Apaleng", "Bacsil", "Bangbangolan", "Baraoas", "Biday", "Cadaclan", "Calabugao", "Casilagan", "Catbangen"] }
    ]
  },
  {
    name: "Laguna",
    region: "Luzon",
    cities: [
      { name: "Calamba City", barangays: ["Bagong Kalsada", "Banadero", "Banlic", "Barandal", "Batino", "Bubuyan", "Bucal", "Bunggo", "Burol", "Camaligan"] },
      { name: "Santa Rosa City", barangays: ["Aplaya", "Balibago", "Caingin", "Dila", "Dita", "Don Jose", "Ibaba", "Kanluran", "Labas", "Macabling"] },
      { name: "Biñan City", barangays: ["Biñan", "Bungahan", "Canlalay", "Casile", "De La Paz", "Ganado", "Langkiwa", "Loma", "Malaban", "Malamig"] },
      { name: "San Pedro City", barangays: ["Bagong Silang", "Calendola", "Cuyab", "Estrella", "G.S.I.S.", "Landayan", "Langgam", "Laram", "Magsaysay", "Maharlika"] },
      { name: "Cabuyao City", barangays: ["Baclaran", "Banay-Banay", "Banlic", "Bigaa", "Butong", "Casile", "Diezmo", "Gulod", "Mamatid", "Marinig"] }
    ]
  },
  {
    name: "Lanao del Norte",
    region: "Mindanao",
    cities: [
      { name: "Iligan City", barangays: ["Abuno", "Acmac", "Bagong Silang", "Bonbonon", "Bunawan", "Buru-un", "Dalipuga", "Del Carmen", "Digkilaan", "Ditucalan"] }
    ]
  },
  {
    name: "Lanao del Sur",
    region: "Mindanao",
    cities: [
      { name: "Marawi City", barangays: ["Ambolong", "Basak Malutlut", "Bacolod Chico", "Bangon", "Banggolo Poblacion", "Bato", "Boganga", "Bubonga Lilod Madaya", "Bubonga Marawi", "Bubong Punod"] }
    ]
  },
  {
    name: "Leyte",
    region: "Visayas",
    cities: [
      { name: "Tacloban City", barangays: ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Bagacay", "Cabalawan", "Caibaan", "Camansihay", "Candahug"] },
      { name: "Ormoc City", barangays: ["Airport", "Alta Vista", "Bagong", "Bagong Buhay", "Bantigue", "Batuan", "Biliboy", "Bongbong", "Borok", "Cabulihan"] }
    ]
  },
  {
    name: "Maguindanao",
    region: "Mindanao",
    cities: [
      { name: "Cotabato City", barangays: ["Bagua I", "Bagua II", "Bagua III", "Kalanganan I", "Kalanganan II", "Poblacion I", "Poblacion II", "Poblacion III", "Poblacion IV", "Poblacion V"] }
    ]
  },
  {
    name: "Marinduque",
    region: "Luzon",
    cities: [
      { name: "Boac", barangays: ["Agot", "Agumaymayan", "Amoingon", "Apitong", "Balagasan", "Balaring", "Balimbing", "Balogo", "Bamban", "Bangbangalon"] }
    ]
  },
  {
    name: "Masbate",
    region: "Luzon",
    cities: [
      { name: "Masbate City", barangays: ["Anas", "Asid", "Balatucan", "Bantigue", "Batuhan", "Bayan", "B. Titong", "Cagay", "Centro", "Espinosa"] }
    ]
  },
  {
    name: "Metro Manila",
    region: "NCR",
    cities: [
      {
        name: "Caloocan City",
        barangays: [
          // Caloocan has 188 numbered barangays.
          // You can generate this array with: Array.from({length: 188}, (_, i) => `Barangay ${i + 1}`)
          "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Barangay 7", "Barangay 8", "Barangay 9", "Barangay 10",
          "Barangay 11", "Barangay 12", "Barangay 13", "Barangay 14", "Barangay 15", "Barangay 16", "Barangay 17", "Barangay 18", "Barangay 19", "Barangay 20",
          // ... continue up to "Barangay 188"
          "Barangay 188"
        ]
      },
      {
        name: "Las Piñas City",
        barangays: [
          "Almanza Uno", "Almanza Dos", "BF International Village", "Daniel Fajardo", "Elias Aldana", "Ilaya", "Manuyo Uno", "Manuyo Dos", "Pamplona Uno", "Pamplona Dos", "Pilar", "Pulang Lupa Uno", "Pulang Lupa Dos", "Talon Uno", "Talon Dos", "Talon Tres", "Talon Kuatro", "Talon Singko", "Zapote"
        ]
      },
      {
        name: "Makati City",
        barangays: [
          "Bangkal", "Bel-Air", "Carmona", "Dasmariñas", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Kasilawan", "La Paz", "Magallanes", "Olympia", "Palanan", "Pinagkaisahan", "Pio del Pilar", "Poblacion", "San Antonio", "San Isidro", "San Lorenzo", "Santa Cruz", "Singkamas", "Tejeros", "Urdaneta", "Valenzuela"
        ]
      },
      {
        name: "Malabon City",
        barangays: [
          "Acacia", "Baritan", "Bayan-bayanan", "Catmon", "Concepcion", "Dampalit", "Flores", "Hulong Duhat", "Ibaba", "Longos", "Maysilo", "Muzon", "Niugan", "Panghulo", "Potrero", "San Agustin", "Santolan", "Tañong", "Tinajeros", "Tonsuya", "Tugatog"
        ]
      },
      {
        name: "Mandaluyong City",
        barangays: [
          "Addition Hills", "Bagong Silang", "Barangka Drive", "Barangka Ibaba", "Barangka Ilaya", "Barangka Itaas", "Buayang Bato", "Burol", "Daang Bakal", "Hagdang Bato Itaas", "Hagdang Bato Libis", "Harapin ang Bukas", "Highway Hills", "Hulo", "Mabini-J. Rizal", "Malamig", "Mauway", "Namayan", "New Zañiga", "Old Zañiga", "Pag-asa", "Plainview", "Pleasant Hills", "Poblacion", "San Jose", "Vergara", "Wack-Wack Greenhills"
        ]
      },
      {
        name: "Manila",
        barangays: [
          // Manila has 897 numbered barangays (Zones 1-100).
          // Format: "Barangay 1", "Barangay 2", ... "Barangay 905"
          // Note: Some numbers are skipped/merged.
          "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", 
          // ... (Listing all 897 lines here would break the chat) ...
          "Barangay 905"
        ]
      },
      {
        name: "Marikina City",
        barangays: [
          "Barangka", "Calumpang", "Concepcion Uno", "Concepcion Dos", "Fortune", "Industrial Valley", "Jesus de la Peña", "Malanday", "Marikina Heights", "Nangka", "Parang", "San Roque", "Santa Elena", "Santo Niño", "Tañong", "Tumana"
        ]
      },
      {
        name: "Muntinlupa City",
        barangays: [
          "Alabang", "Ayala Alabang", "Bayanan", "Buli", "Cupang", "Poblacion", "Putatan", "Sucat", "Tunasan"
        ]
      },
      {
        name: "Navotas City",
        barangays: [
          "Bagumbayan North", "Bagumbayan South", "Bangkulan", "Daanghari", "Navotas East", "Navotas West", "NBBs (North Bay Blvd., South)", "NBBN (North Bay Blvd., North)", "San Jose", "San Rafael Village", "San Roque", "Sipac-Almacen", "Tangos North", "Tangos South", "Tanza 1", "Tanza 2"
        ]
      },
      {
        name: "Parañaque City",
        barangays: [
          "Baclaran", "BF Homes", "Don Bosco", "Don Galo", "La Huerta", "Marcelo Green", "Merville", "Moonwalk", "San Antonio", "San Dionisio", "San Isidro", "San Martin de Porres", "Santo Niño", "Sun Valley", "Tambo", "Vitalez"
        ]
      },
      {
        name: "Pasay City",
        barangays: [
          // Pasay has 201 numbered barangays.
          // You can generate this array with: Array.from({length: 201}, (_, i) => `Barangay ${i + 1}`)
          "Barangay 1", "Barangay 2", "Barangay 3", 
          // ... up to 
          "Barangay 201"
        ]
      },
      {
        name: "Pasig City",
        barangays: [
          "Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Dela Paz", "Kalawaan", "Kapasigan", "Kapitolyo", "Malinao", "Manggahan", "Maybunga", "Oranbo", "Palatiw", "Pinagbuhatan", "Pineda", "Rosario", "Sagad", "San Antonio", "San Joaquin", "San Jose", "San Miguel", "San Nicolas", "Santa Cruz", "Santa Lucia", "Santa Rosa", "Santo Tomas", "Santolan", "Sumilang", "Ugong"
        ]
      },
      {
        name: "Pateros",
        barangays: [
          "Aguho", "Magtanggol", "Martirez del 96", "Poblacion", "San Pedro", "San Roque", "Santa Ana", "Santo Rosario-Kanluran", "Santo Rosario-Silangan", "Tabacalera"
        ]
      },
      {
        name: "Quezon City",
        barangays: [
          "Alicia", "Amihan", "Apolonio Samson", "Baesa", "Bagbag", "Bagong Lipunan ng Crame", "Bagong Pag-asa", "Bagong Silangan", "Bagumbayan", "Bagumbuhay", "Bahay Toro", "Balingasa", "Balon-Bato", "Batasan Hills", "Bayanihan", "Blue Ridge A", "Blue Ridge B", "Botocan", "Bungad", "Camp Aguinaldo", "Capri", "Central", "Claro", "Commonwealth", "Culiat", "Damar", "Damayan", "Damayang Lagi", "Del Monte", "Dioquino Zobel", "Don Manuel", "Doña Imelda", "Doña Josefa", "Duyan-Duyan", "E. Rodriguez", "East Kamias", "Escopa I", "Escopa II", "Escopa III", "Escopa IV", "Fairview", "Greater Lagro", "Gulod", "Holy Spirit", "Horseshoe", "Immaculate Conception", "Kaligayahan", "Kalusugan", "Kamuning", "Katipunan", "Kaunlaran", "Kristong Hari", "Krus na Ligas", "Laging Handa", "Libis", "Lourdes", "Loyola Heights", "Maharlika", "Malaya", "Mangga", "Manresa", "Mariana", "Mariblo", "Marilag", "Masagana", "Masambong", "Matandang Balara", "Milagrosa", "N.S. Amoranto", "Nagkaisang Nayon", "Nayong Kanluran", "New Era", "North Fairview", "Novaliches Proper", "Obrero", "Old Capitol Site", "Paang Bundok", "Pag-ibig sa Nayon", "Paligsahan", "Paltok", "Pansol", "Paraiso", "Pasong Putik Proper", "Pasong Tamo", "Payatas", "Phil-Am", "Pinagkaisahan", "Pinyahan", "Project 6", "Quirino 2-A", "Quirino 2-B", "Quirino 2-C", "Quirino 3-A", "Ramon Magsaysay", "Roxas", "Sacred Heart", "Saint Ignatius", "Saint Peter", "Salvacion", "San Agustin", "San Antonio", "San Bartolome", "San Isidro", "San Isidro Galas", "San Jose", "San Martin de Porres", "San Roque", "San Vicente", "Santa Cruz", "Santa Lucia", "Santa Monica", "Santa Teresita", "Santo Cristo", "Santo Niño", "Santol", "Sauyo", "Siena", "Sikatuna Village", "Silangan", "Socorro", "South Triangle", "Tagumpay", "Talayan", "Talipapa", "Tandang Sora", "Tatalon", "Teachers Village East", "Teachers Village West", "U.P. Campus", "U.P. Village", "Ugong Norte", "Unang Sigaw", "Valencia", "Vasra", "Veterans Village", "Villa Maria Clara", "West Kamias", "West Triangle", "White Plains"
        ]
      },
      {
        name: "San Juan City",
        barangays: [
          "Addition Hills", "Balong-Bato", "Batis", "Corazon de Jesus", "Ermitaño", "Greenhills", "Isabelita", "Kabayanan", "Little Baguio", "Maytunas", "Onse", "Pasadeña", "Pedro Cruz", "Progreso", "Rivera", "Salapan", "San Perfecto", "Saint Joseph", "Santa Lucia", "Tibagan", "West Crame"
        ]
      },
      {
        name: "Taguig City",
        barangays: [
          "Bagumbayan", "Bambang", "Calzada", "Cembo", "Central Bicutan", "Central Signal Village", "Comembo", "East Rembo", "Fort Bonifacio", "Hagonoy", "Ibayo-Tipas", "Katuparan", "Ligid-Tipas", "Lower Bicutan", "Maharlika Village", "Napindan", "New Lower Bicutan", "North Daang Hari", "North Signal Village", "Palingon", "Pembo", "Pinagsama", "Pitogo", "Post Proper Northside", "Post Proper Southside", "Rizal", "San Miguel", "Santa Ana", "South Cembo", "South Daang Hari", "South Signal Village", "Tanyag", "Tuktukan", "Upper Bicutan", "Ususan", "Wawa", "West Rembo", "Western Bicutan"
        ]
      },
      {
        name: "Valenzuela City",
        barangays: [
          "Arkong Bato", "Bagbaguin", "Balangkas", "Bignay", "Bisig", "Canumay East", "Canumay West", "Coloong", "Dalandanan", "Gen. T. de Leon", "Isla", "Karuhatan", "Lawang Bato", "Lingunan", "Mabolo", "Malanday", "Malinta", "Mapulang Lupa", "Marulas", "Maysan", "Palasan", "Parada", "Pariancillo Villa", "Paso de Blas", "Pasolo", "Poblacion", "Pulo", "Punturin", "Rincon", "Tagalag", "Ugong", "Viente Reales", "Wawang Pulo"
        ]
      }
    ]
  },
  {
    name: "Misamis Occidental",
    region: "Mindanao",
    cities: [
      { name: "Oroquieta City", barangays: ["Apil", "Binuangan", "Bolibol", "Buenavista", "Bunga", "Buntawan", "Canubay", "Clarin Settlement", "Dolipos Bajo", "Dolipos Alto"] },
      { name: "Ozamiz City", barangays: ["Aguada", "Bagakay", "Banadero", "Baybay San Roque", "Baybay Santa Cruz", "Baybay Triunfo", "Bongbong", "Calabayan", "Carmen", "Catadman-Manabay"] }
    ]
  },
  {
    name: "Misamis Oriental",
    region: "Mindanao",
    cities: [
      { name: "Cagayan de Oro City", barangays: ["Agusan", "Balulang", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Barangay 7", "Barangay 8"] },
      { name: "Gingoog City", barangays: ["Agay-ayan", "Anakan", "Bagubad", "Bakidbakid", "Bal-ason", "Bangcud", "Bantaawan", "Capunagan", "Eureka", "Hindangon"] }
    ]
  },
  {
    name: "Mountain Province",
    region: "Luzon",
    cities: [
      { name: "Bontoc", barangays: ["Alab Oriente", "Alab Proper", "Balili", "Bontoc Ili", "Caneo", "Dalican", "Gonogon", "Guinaang", "Mainit", "Maligcong"] }
    ]
  },
  {
    name: "Negros Occidental",
    region: "Visayas",
    cities: [
      { name: "Bacolod City", barangays: ["Alijis", "Alangilan", "Banago", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Bata"] },
      { name: "Bago City", barangays: ["Abuanan", "Alianza", "Atipuluan", "Bacong-Montilla", "Balingasag", "Binubuhan", "Busay", "Calumangan", "Caridad", "Dulao"] },
      { name: "Cadiz City", barangays: ["Andres Bonifacio", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Burgos", "Cabahug", "Cadiz Viejo"] },
      { name: "Escalante City", barangays: ["Alimango", "Balintawak", "Buenavista", "Cervantes", "Dian-ay", "Hacienda Fe", "Japitan", "Jonobjonob", "Langub", "Libertad"] },
      { name: "Himamaylan City", barangays: ["Aguisan", "Buenavista", "Cabadiangan", "Cabanbanan", "Carabalan", "Caradio-an", "Libacao", "Mambagaton", "Sara-et", "Su-ay"] },
      { name: "Kabankalan City", barangays: ["Bantayan", "Binicuil", "Camansi", "Camingawan", "Camugao", "Daan Banua", "Hilamonan", "Inapoy", "Linao", "Magballo"] },
      { name: "La Carlota City", barangays: ["Ara-al", "Ayungon", "Balabag", "Batuan", "Cubay", "Haguimit", "La Granja", "Nagasi", "San Miguel", "Yubo"] },
      { name: "Sagay City", barangays: ["Andres Bonifacio", "Bato", "Baviera", "Bulanon", "Campo Himoga-an", "Campo Santiago", "Colonia Divina", "Fabrica", "General Luna", "Himoga-an Baybay"] },
      { name: "San Carlos City", barangays: ["Barangay I", "Barangay II", "Barangay III", "Barangay IV", "Barangay V", "Barangay VI", "Buluangan", "Codcod", "Ermita", "Guadalupe"] },
      { name: "Silay City", barangays: ["Balaring", "Barangay I", "Barangay II", "Barangay III", "Barangay IV", "Barangay V", "Barangay VI", "Bagtic", "Balaton", "Bucalan"] },
      { name: "Sipalay City", barangays: ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Cayhagan", "Camindangan", "Canturay", "Cartagena", "Gil Montilla"] },
      { name: "Talisay City", barangays: ["Cabatangan", "Dos Hermanas", "Katilingban", "Matab-ang", "Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5", "Zone 6"] },
      { name: "Victorias City", barangays: ["Barangay I", "Barangay II", "Barangay III", "Barangay IV", "Barangay V", "Barangay VI-A", "Barangay VI-B", "Barangay VII", "Barangay VIII", "Barangay IX"] }
    ]
  },
  {
    name: "Negros Oriental",
    region: "Visayas",
    cities: [
      { name: "Dumaguete City", barangays: ["Bagacay", "Bajumpandan", "Balugo", "Banilad", "Bantayan", "Batinguel", "Bunao", "Cadawinonan", "Calindagan", "Camanjac"] },
      { name: "Bais City", barangays: ["Barangay I", "Barangay II", "Barangay III", "Binalbagan", "Cabanlutan", "Calasga-an", "Cambagahan", "Cambanjao", "Dao", "Hangyad"] },
      { name: "Bayawan City", barangays: ["Ali-is", "Banaybanay", "Banga", "Boyco", "Bugay", "Cansumalig", "Dawis", "Kal-anan", "Kalamtukan", "Malabugas"] },
      { name: "Canlaon City", barangays: ["Bayog", "Binalbagan", "Bucalan", "Budlasan", "Kanlaon", "Linothangan", "Lumapao", "Mabigo", "Masulog", "Nangka"] },
      { name: "Guihulngan City", barangays: ["Bakid", "Balogo", "Banwaque", "Basak", "Binobohan", "Buenavista", "Calamba", "Canjulay", "Hibaiyo", "Hilaitan"] },
      { name: "Tanjay City", barangays: ["Azagra", "Bahi-an", "Luca", "Manipis", "Novallas", "Obogon", "Pal-ew", "Poblacion I", "Poblacion II", "Polo"] }
    ]
  },
  {
    name: "Northern Samar",
    region: "Visayas",
    cities: [
      { name: "Catarman", barangays: ["Aguinaldo", "Bangkerohan", "Cawayan", "Daganas", "Dalakit", "Galutan", "Gebalagnan", "Gebulwangan", "General Malvar", "Imelda"] }
    ]
  },
  {
    name: "Nueva Ecija",
    region: "Luzon",
    cities: [
      { name: "Cabanatuan City", barangays: ["Aduas Centro", "Aduas Norte", "Aduas Sur", "Bakero", "Bakod Bayan", "Balite", "Bangad", "Bantug Bulalo", "Barlis", "Bernardo District"] },
      { name: "Gapan City", barangays: ["Bayanihan", "Bungo", "Kapalangan", "Macabacao", "Mahipon", "Maburak", "Marelo", "Pambuan", "San Lorenzo", "San Vicente"] },
      { name: "Palayan City", barangays: ["Arinamin", "Atate", "Caballero", "Caimito", "Doña Josefa", "Malate", "Maligaya", "Mapait", "Marcos Village", "Melojavilla"] },
      { name: "San Jose City", barangays: ["A. Pascual", "Abar Ist", "Abar 2nd", "Bagong Sikat", "Caanawan", "Calaocan", "Camanacsacan", "Culaylay", "Dizol", "Kaliwanagan"] },
      { name: "Science City of Muñoz", barangays: ["Bagong Sikat", "Balante", "Bantug", "Calabalabaan", "Casilagan", "Caudillo", "District I", "District II", "District III", "Gabaldon"] }
    ]
  },
  {
    name: "Nueva Vizcaya",
    region: "Luzon",
    cities: [
      { name: "Bayombong", barangays: ["Bansing", "Bonfal East", "Bonfal Proper", "Bonfal West", "Buenavista", "Busilak", "Casat", "District I", "District II", "District III"] }
    ]
  },
  {
    name: "Occidental Mindoro",
    region: "Luzon",
    cities: [
      { name: "San Jose", barangays: ["Ansiray", "Bagong Buhay", "Bangkal", "Barangay I (Poblacion)", "Barangay II (Poblacion)", "Barangay III (Poblacion)", "Batong Dalig", "Bubog", "Buri", "Caminawit"] }
    ]
  },
  {
    name: "Oriental Mindoro",
    region: "Luzon",
    cities: [
      { name: "Calapan City", barangays: ["Balingayan", "Balite", "Baruyan", "Bayanan I", "Bayanan II", "Biga", "Bucayao", "Buhuan", "Calero", "Camansihan"] }
    ]
  },
  {
    name: "Palawan",
    region: "Luzon",
    cities: [
      { name: "Puerto Princesa City", barangays: ["Bacungan", "Bagong Bayan", "Bagong Pag-asa", "Bagong Sikat", "Bagong Silang", "Bahile", "Barangay A (Poblacion)", "Barangay B (Poblacion)", "Barangay C (Poblacion)", "Barangay D (Poblacion)"] }
    ]
  },
  {
    name: "Pampanga",
    region: "Luzon",
    cities: [
      { name: "Angeles City", barangays: ["Agapito del Rosario", "Amsic", "Anunas", "Balibago", "Capaya", "Claro M. Recto", "Cuayan", "Cutcut", "Cutud", "Lourdes North West"] },
      { name: "San Fernando City", barangays: ["Alasas", "Baliti", "Bulaon", "Calulut", "Dela Paz Norte", "Dela Paz Sur", "Dolores", "Juliana", "Lara", "Lourdes"] }
    ]
  },
  {
    name: "Pangasinan",
    region: "Luzon",
    cities: [
      { name: "Alaminos City", barangays: ["Alos", "Amandiego", "Amangbangan", "Balangobong", "Balayang", "Bisocol", "Bolaney", "Bona", "Bued", "Cabatuan"] },
      { name: "Dagupan City", barangays: ["Bacayao Norte", "Bacayao Sur", "Barangay I (T. Bugallon)", "Barangay II (Nueva)", "Barangay III (Pogo Chico)", "Barangay IV (Pogo Grande)", "Bolosan", "Bonuan Binloc", "Bonuan Boquig", "Bonuan Gueset"] },
      { name: "San Carlos City", barangays: ["Agdao", "Amagbagan", "Anando", "Ano", "Antipangol", "Aponit", "Bacnar", "Balaya", "Balayong", "Baldog"] },
      { name: "Urdaneta City", barangays: ["Anonas", "Bayaoas", "Buenavista", "Cabaruan", "Cabuloan", "Camanang", "Camantiles", "Casantaan", "Catablan", "Cayambanan"] }
    ]
  },
  {
    name: "Quezon",
    region: "Luzon",
    cities: [
      { name: "Lucena City", barangays: ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Barangay 7", "Barangay 8", "Barangay 9", "Barangay 10"] },
      { name: "Tayabas City", barangays: ["Alitao", "Alsam Ibaba", "Alsam Ilaya", "Angeles Zone I", "Angeles Zone II", "Angeles Zone III", "Angeles Zone IV", "Angustias Zone I", "Angustias Zone II", "Angustias Zone III"] }
    ]
  },
  {
    name: "Quirino",
    region: "Luzon",
    cities: [
      { name: "Cabarroguis", barangays: ["Aglipay", "Aurora", "Bacarri", "Banuar", "Burgos", "Dibul", "Dibibi", "Rang-ayan", "San Marcos", "Tucod"] }
    ]
  },
  {
    name: "Rizal",
    region: "Luzon",
    cities: [
      { name: "Antipolo City", barangays: ["Bagong Nayon", "Beverly Hills", "Calawis", "Cupang", "Dalig", "Dela Paz", "Inarawan", "Mambugan", "Mayamot", "San Isidro"] }
    ]
  },
  {
    name: "Romblon",
    region: "Luzon",
    cities: [
      { name: "Romblon", barangays: ["Agbaluto", "Agpanabat", "Agtongo", "Bagacay", "Cajimos", "Capaclan", "Ginablan", "Guimpingan", "Ilaya", "Lamao"] }
    ]
  },
  {
    name: "Samar",
    region: "Visayas",
    cities: [
      { name: "Catbalogan City", barangays: ["Alegria", "Basiao", "Burabod", "Cagudalo", "Can-omoc", "Estaka", "Guinsorongan", "Lagundi", "Libas", "Maulong"] },
      { name: "Calbayog City", barangays: ["Aguit-itan", "Anislag", "Baybay", "Begaho", "Bugtong", "Caglanipao", "Capoocan", "Danao", "Gadgaran", "Hamorawon"] }
    ]
  },
  {
    name: "Sarangani",
    region: "Mindanao",
    cities: [
      { name: "Alabel", barangays: ["Baluntay", "Datal Anggas", "Domolok", "Kawas", "Ladol", "Maribulan", "Pag-asa", "Poblacion", "Spring", "Tokawal"] }
    ]
  },
  {
    name: "Siquijor",
    region: "Visayas",
    cities: [
      { name: "Siquijor", barangays: ["Bolos", "Candaping", "Caticugan", "Lamingcot", "Looc", "Luca", "Napo", "Olang", "Panlautan", "Poblacion"] }
    ]
  },
  {
    name: "Sorsogon",
    region: "Luzon",
    cities: [
      { name: "Sorsogon City", barangays: ["Abuyog", "Bacolod", "Baculin", "Bagatao", "Bañacao", "Barayong", "Basud", "Bibincahan", "Bucalbucalan", "Buenavista"] }
    ]
  },
  {
    name: "South Cotabato",
    region: "Mindanao",
    cities: [
      { name: "General Santos City", barangays: ["Apopong", "Baluan", "Batomelong", "Buayan", "Bula", "Calumpang", "City Heights", "Conel", "Dadiangas East", "Dadiangas North"] },
      { name: "Koronadal City", barangays: ["Assumption", "Avanceña", "Cacub", "Caloocan", "Carpenter Hill", "Concepcion", "General Paulino Santos", "Mabini", "Magsaysay", "Morales"] }
    ]
  },
  {
    name: "Southern Leyte",
    region: "Visayas",
    cities: [
      { name: "Maasin City", barangays: ["Abgao", "Acasia", "Asuncion", "Bactul", "Badiang", "Bagtican", "Balaas", "Basak", "Bato", "Batubatuani"] }
    ]
  },
  {
    name: "Sultan Kudarat",
    region: "Mindanao",
    cities: [
      { name: "Tacurong City", barangays: ["Baras", "Buenaflor", "Bugso", "Calean", "Carmen", "Central", "D. Montilla", "EJC Montilla", "Griño", "Katico"] }
    ]
  },
  {
    name: "Sulu",
    region: "Mindanao",
    cities: [
      { name: "Jolo", barangays: ["Alat", "Asturias", "Bus-Bus", "Chinese Pier", "Kaunayan", "Liang", "Parang", "Poblacion", "San Raymundo", "Takut-Takut"] }
    ]
  },
  {
    name: "Surigao del Norte",
    region: "Mindanao",
    cities: [
      { name: "Surigao City", barangays: ["Alang-alang", "Alegria", "Anomar", "Aurora", "Balibayon", "Bilabid", "Bitaugan", "Bonifacio", "Buenavista", "Canlanipa"] }
    ]
  },
  {
    name: "Surigao del Sur",
    region: "Mindanao",
    cities: [
      { name: "Tandag City", barangays: ["Awasian", "Bagnan", "Bioto", "Bongtud", "Buenavista", "Buntalid", "Dagocdoc", "Mabua", "Maitum", "Maticdum"] },
      { name: "Bislig City", barangays: ["Burboanan", "Caguyao", "Coleto", "Comawas", "Kahayag", "Labisma", "Lawigan", "Maharlika", "Mangagoy", "Mone"] }
    ]
  },
  {
    name: "Tarlac",
    region: "Luzon",
    cities: [
      { name: "Tarlac City", barangays: ["Aguso", "Alvindia", "Amucao", "Armenia", "Asturias", "Balanti", "Balete", "Balibago I", "Balibago II", "Balingcanaway"] }
    ]
  },
  {
    name: "Tawi-Tawi",
    region: "Mindanao",
    cities: [
      { name: "Bongao", barangays: ["Ipil", "Karungdong", "Lamion", "Lakit-Lakit", "Laminusa", "Luuk Tulay", "Malassa", "Mandulan", "Masantong", "Pagatpat"] }
    ]
  },
  {
    name: "Zambales",
    region: "Luzon",
    cities: [
      { name: "Olongapo City", barangays: ["Asinan", "Banicain", "Barretto", "East Bajac-Bajac", "East Tapinac", "Gordon Heights", "Kalaklan", "Mabayuan", "New Cabalan", "New Ilalim"] }
    ]
  },
  {
    name: "Zamboanga del Norte",
    region: "Mindanao",
    cities: [
      { name: "Dipolog City", barangays: ["Barra", "Biasong", "Cogon", "Dicayas", "Diwan", "Estaka", "Galas", "Gulayon", "Lugdungan", "Minaog"] },
      { name: "Dapitan City", barangays: ["Aliguay", "Bagting", "Banbanan", "Banonong", "Barcelona", "Canlucani", "Dampalan", "Dapitan", "Ilaya", "Liyang"] }
    ]
  },
  {
    name: "Zamboanga del Sur",
    region: "Mindanao",
    cities: [
      { name: "Pagadian City", barangays: ["Balangasan", "Baloybay", "Banale", "Bomba", "Bogo", "Buenavista", "Bulatok", "Dampalan", "Dao", "Dumagoc"] }
    ]
  },
  {
    name: "Zamboanga Sibugay",
    region: "Mindanao",
    cities: [
      { name: "Ipil", barangays: ["Bacalan", "Bangkerohan", "Caparan", "Domandan", "Guituan", "Labi", "Little Baguio", "Lumbog", "Magdaup", "Poblacion"] }
    ]
  }
];

export const getProvinces = (): string[] => {
  return philippineLocations.map(province => province.name).sort();
};

export const getCitiesByProvince = (provinceName: string): string[] => {
  const province = philippineLocations.find(p => p.name === provinceName);
  return province ? province.cities.map(city => city.name).sort() : [];
};

export const getBarangaysByCity = (provinceName: string, cityName: string): string[] => {
  const province = philippineLocations.find(p => p.name === provinceName);
  if (!province) return [];
  
  const city = province.cities.find(c => c.name === cityName);
  return city ? city.barangays.sort() : [];
};
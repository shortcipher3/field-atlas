const places = {
  "us": {
    "al": {
      "name": "Alabama",
      "capital": "Montgomery",
      "region": "50 states"
    },
    "ak": {
      "name": "Alaska",
      "capital": "Juneau",
      "region": "50 states"
    },
    "az": {
      "name": "Arizona",
      "capital": "Phoenix",
      "region": "50 states"
    },
    "ar": {
      "name": "Arkansas",
      "capital": "Little Rock",
      "region": "50 states"
    },
    "ca": {
      "name": "California",
      "capital": "Sacramento",
      "region": "50 states"
    },
    "co": {
      "name": "Colorado",
      "capital": "Denver",
      "region": "50 states"
    },
    "ct": {
      "name": "Connecticut",
      "capital": "Hartford",
      "region": "50 states"
    },
    "de": {
      "name": "Delaware",
      "capital": "Dover",
      "region": "50 states"
    },
    "fl": {
      "name": "Florida",
      "capital": "Tallahassee",
      "region": "50 states"
    },
    "ga": {
      "name": "Georgia",
      "capital": "Atlanta",
      "region": "50 states"
    },
    "hi": {
      "name": "Hawaii",
      "capital": "Honolulu",
      "region": "50 states"
    },
    "id": {
      "name": "Idaho",
      "capital": "Boise",
      "region": "50 states"
    },
    "il": {
      "name": "Illinois",
      "capital": "Springfield",
      "region": "50 states"
    },
    "in": {
      "name": "Indiana",
      "capital": "Indianapolis",
      "region": "50 states"
    },
    "ia": {
      "name": "Iowa",
      "capital": "Des Moines",
      "region": "50 states"
    },
    "ks": {
      "name": "Kansas",
      "capital": "Topeka",
      "region": "50 states"
    },
    "ky": {
      "name": "Kentucky",
      "capital": "Frankfort",
      "region": "50 states"
    },
    "la": {
      "name": "Louisiana",
      "capital": "Baton Rouge",
      "region": "50 states"
    },
    "me": {
      "name": "Maine",
      "capital": "Augusta",
      "region": "50 states"
    },
    "md": {
      "name": "Maryland",
      "capital": "Annapolis",
      "region": "50 states"
    },
    "ma": {
      "name": "Massachusetts",
      "capital": "Boston",
      "region": "50 states"
    },
    "mi": {
      "name": "Michigan",
      "capital": "Lansing",
      "region": "50 states"
    },
    "mn": {
      "name": "Minnesota",
      "capital": "Saint Paul",
      "region": "50 states"
    },
    "ms": {
      "name": "Mississippi",
      "capital": "Jackson",
      "region": "50 states"
    },
    "mo": {
      "name": "Missouri",
      "capital": "Jefferson City",
      "region": "50 states"
    },
    "mt": {
      "name": "Montana",
      "capital": "Helena",
      "region": "50 states"
    },
    "ne": {
      "name": "Nebraska",
      "capital": "Lincoln",
      "region": "50 states"
    },
    "nv": {
      "name": "Nevada",
      "capital": "Carson City",
      "region": "50 states"
    },
    "nh": {
      "name": "New Hampshire",
      "capital": "Concord",
      "region": "50 states"
    },
    "nj": {
      "name": "New Jersey",
      "capital": "Trenton",
      "region": "50 states"
    },
    "nm": {
      "name": "New Mexico",
      "capital": "Santa Fe",
      "region": "50 states"
    },
    "ny": {
      "name": "New York",
      "capital": "Albany",
      "region": "50 states"
    },
    "nc": {
      "name": "North Carolina",
      "capital": "Raleigh",
      "region": "50 states"
    },
    "nd": {
      "name": "North Dakota",
      "capital": "Bismarck",
      "region": "50 states"
    },
    "oh": {
      "name": "Ohio",
      "capital": "Columbus",
      "region": "50 states"
    },
    "ok": {
      "name": "Oklahoma",
      "capital": "Oklahoma City",
      "region": "50 states"
    },
    "or": {
      "name": "Oregon",
      "capital": "Salem",
      "region": "50 states"
    },
    "pa": {
      "name": "Pennsylvania",
      "capital": "Harrisburg",
      "region": "50 states"
    },
    "ri": {
      "name": "Rhode Island",
      "capital": "Providence",
      "region": "50 states"
    },
    "sc": {
      "name": "South Carolina",
      "capital": "Columbia",
      "region": "50 states"
    },
    "sd": {
      "name": "South Dakota",
      "capital": "Pierre",
      "region": "50 states"
    },
    "tn": {
      "name": "Tennessee",
      "capital": "Nashville",
      "region": "50 states"
    },
    "tx": {
      "name": "Texas",
      "capital": "Austin",
      "region": "50 states"
    },
    "ut": {
      "name": "Utah",
      "capital": "Salt Lake City",
      "region": "50 states"
    },
    "vt": {
      "name": "Vermont",
      "capital": "Montpelier",
      "region": "50 states"
    },
    "va": {
      "name": "Virginia",
      "capital": "Richmond",
      "region": "50 states"
    },
    "wa": {
      "name": "Washington",
      "capital": "Olympia",
      "region": "50 states"
    },
    "wv": {
      "name": "West Virginia",
      "capital": "Charleston",
      "region": "50 states"
    },
    "wi": {
      "name": "Wisconsin",
      "capital": "Madison",
      "region": "50 states"
    },
    "wy": {
      "name": "Wyoming",
      "capital": "Cheyenne",
      "region": "50 states"
    },
    "dc": {
      "name": "District of Columbia",
      "capital": "Washington, D.C.",
      "region": "D.C. & territories"
    },
    "pr": {
      "name": "Puerto Rico",
      "capital": "San Juan",
      "region": "D.C. & territories"
    },
    "vi": {
      "name": "U.S. Virgin Islands",
      "capital": "Charlotte Amalie",
      "region": "D.C. & territories"
    },
    "gu": {
      "name": "Guam",
      "capital": "Hagåtña",
      "region": "D.C. & territories"
    },
    "mp": {
      "name": "Northern Mariana Islands",
      "capital": "Saipan",
      "region": "D.C. & territories"
    },
    "as": {
      "name": "American Samoa",
      "capital": "Pago Pago",
      "region": "D.C. & territories"
    }
  },
  "world": {
    "zw": {
      "name": "Zimbabwe",
      "capital": "Harare",
      "region": "Africa"
    },
    "zm": {
      "name": "Zambia",
      "capital": "Lusaka",
      "region": "Africa"
    },
    "ye": {
      "name": "Yemen",
      "capital": "Sana’a",
      "region": "Asia"
    },
    "vn": {
      "name": "Vietnam",
      "capital": "Hanoi",
      "region": "Asia"
    },
    "ve": {
      "name": "Venezuela",
      "capital": "Caracas",
      "region": "South America"
    },
    "va": {
      "name": "Vatican City",
      "capital": "Vatican City",
      "region": "Europe"
    },
    "vu": {
      "name": "Vanuatu",
      "capital": "Port Vila",
      "region": "Oceania"
    },
    "uz": {
      "name": "Uzbekistan",
      "capital": "Tashkent",
      "region": "Asia"
    },
    "uy": {
      "name": "Uruguay",
      "capital": "Montevideo",
      "region": "South America"
    },
    "fm": {
      "name": "Micronesia",
      "capital": "Palikir",
      "region": "Oceania"
    },
    "mh": {
      "name": "Marshall Islands",
      "capital": "Majuro",
      "region": "Oceania"
    },
    "mp": {
      "name": "Northern Mariana Islands"
    },
    "vi": {
      "name": "United States Virgin Islands"
    },
    "gu": {
      "name": "Guam"
    },
    "as": {
      "name": "American Samoa"
    },
    "pr": {
      "name": "Puerto Rico"
    },
    "us": {
      "name": "United States",
      "capital": "Washington, D.C.",
      "region": "North America"
    },
    "gs": {
      "name": "South Georgia and the South Sandwich Islands"
    },
    "io": {
      "name": "British Indian Ocean Territory"
    },
    "sh": {
      "name": "Saint Helena"
    },
    "pn": {
      "name": "Pitcairn Islands"
    },
    "ai": {
      "name": "Anguilla"
    },
    "fk": {
      "name": "Falkland Islands"
    },
    "ky": {
      "name": "Cayman Islands"
    },
    "bm": {
      "name": "Bermuda"
    },
    "vg": {
      "name": "British Virgin Islands"
    },
    "tc": {
      "name": "Turks and Caicos Islands"
    },
    "ms": {
      "name": "Montserrat"
    },
    "je": {
      "name": "Jersey"
    },
    "gg": {
      "name": "Guernsey"
    },
    "im": {
      "name": "Isle of Man"
    },
    "gb": {
      "name": "United Kingdom",
      "capital": "London",
      "region": "Europe"
    },
    "ae": {
      "name": "United Arab Emirates",
      "capital": "Abu Dhabi",
      "region": "Asia"
    },
    "ua": {
      "name": "Ukraine",
      "capital": "Kyiv",
      "region": "Europe"
    },
    "ug": {
      "name": "Uganda",
      "capital": "Kampala",
      "region": "Africa"
    },
    "tm": {
      "name": "Turkmenistan",
      "capital": "Ashgabat",
      "region": "Asia"
    },
    "tr": {
      "name": "Türkiye",
      "capital": "Ankara",
      "region": "Asia"
    },
    "tn": {
      "name": "Tunisia",
      "capital": "Tunis",
      "region": "Africa"
    },
    "tt": {
      "name": "Trinidad and Tobago",
      "capital": "Port of Spain",
      "region": "North America"
    },
    "to": {
      "name": "Tonga",
      "capital": "Nukuʻalofa",
      "region": "Oceania"
    },
    "tg": {
      "name": "Togo",
      "capital": "Lomé",
      "region": "Africa"
    },
    "tl": {
      "name": "East Timor",
      "capital": "Dili",
      "region": "Asia"
    },
    "th": {
      "name": "Thailand",
      "capital": "Bangkok",
      "region": "Asia"
    },
    "tz": {
      "name": "Tanzania",
      "capital": "Dodoma",
      "region": "Africa"
    },
    "tj": {
      "name": "Tajikistan",
      "capital": "Dushanbe",
      "region": "Asia"
    },
    "tw": {
      "name": "Taiwan"
    },
    "sy": {
      "name": "Syria",
      "capital": "Damascus",
      "region": "Asia"
    },
    "ch": {
      "name": "Switzerland",
      "capital": "Bern",
      "region": "Europe"
    },
    "se": {
      "name": "Sweden",
      "capital": "Stockholm",
      "region": "Europe"
    },
    "sz": {
      "name": "Eswatini",
      "capital": "Mbabane / Lobamba",
      "region": "Africa"
    },
    "sr": {
      "name": "Suriname",
      "capital": "Paramaribo",
      "region": "South America"
    },
    "ss": {
      "name": "South Sudan",
      "capital": "Juba",
      "region": "Africa"
    },
    "sd": {
      "name": "Sudan",
      "capital": "Khartoum",
      "region": "Africa"
    },
    "lk": {
      "name": "Sri Lanka",
      "capital": "Sri Jayawardenepura Kotte",
      "region": "Asia"
    },
    "es": {
      "name": "Spain",
      "capital": "Madrid",
      "region": "Europe"
    },
    "kr": {
      "name": "South Korea",
      "capital": "Seoul",
      "region": "Asia"
    },
    "za": {
      "name": "South Africa",
      "capital": "Pretoria / Cape Town / Bloemfontein",
      "region": "Africa"
    },
    "so": {
      "name": "Somalia",
      "capital": "Mogadishu",
      "region": "Africa"
    },
    "sol": {
      "name": "Somaliland"
    },
    "sb": {
      "name": "Solomon Islands",
      "capital": "Honiara",
      "region": "Oceania"
    },
    "sk": {
      "name": "Slovakia",
      "capital": "Bratislava",
      "region": "Europe"
    },
    "si": {
      "name": "Slovenia",
      "capital": "Ljubljana",
      "region": "Europe"
    },
    "sg": {
      "name": "Singapore",
      "capital": "Singapore",
      "region": "Asia"
    },
    "sl": {
      "name": "Sierra Leone",
      "capital": "Freetown",
      "region": "Africa"
    },
    "sc": {
      "name": "Seychelles",
      "capital": "Victoria",
      "region": "Africa"
    },
    "rs": {
      "name": "Serbia",
      "capital": "Belgrade",
      "region": "Europe"
    },
    "sn": {
      "name": "Senegal",
      "capital": "Dakar",
      "region": "Africa"
    },
    "sa": {
      "name": "Saudi Arabia",
      "capital": "Riyadh",
      "region": "Asia"
    },
    "st": {
      "name": "São Tomé and Príncipe",
      "capital": "São Tomé",
      "region": "Africa"
    },
    "sm": {
      "name": "San Marino",
      "capital": "San Marino",
      "region": "Europe"
    },
    "ws": {
      "name": "Samoa",
      "capital": "Apia",
      "region": "Oceania"
    },
    "vc": {
      "name": "Saint Vincent and the Grenadines",
      "capital": "Kingstown",
      "region": "North America"
    },
    "lc": {
      "name": "Saint Lucia",
      "capital": "Castries",
      "region": "North America"
    },
    "kn": {
      "name": "Saint Kitts and Nevis",
      "capital": "Basseterre",
      "region": "North America"
    },
    "rw": {
      "name": "Rwanda",
      "capital": "Kigali",
      "region": "Africa"
    },
    "ru": {
      "name": "Russia",
      "capital": "Moscow",
      "region": "Europe"
    },
    "ro": {
      "name": "Romania",
      "capital": "Bucharest",
      "region": "Europe"
    },
    "qa": {
      "name": "Qatar",
      "capital": "Doha",
      "region": "Asia"
    },
    "pt": {
      "name": "Portugal",
      "capital": "Lisbon",
      "region": "Europe"
    },
    "pl": {
      "name": "Poland",
      "capital": "Warsaw",
      "region": "Europe"
    },
    "ph": {
      "name": "Philippines",
      "capital": "Manila",
      "region": "Asia"
    },
    "pe": {
      "name": "Peru",
      "capital": "Lima",
      "region": "South America"
    },
    "py": {
      "name": "Paraguay",
      "capital": "Asunción",
      "region": "South America"
    },
    "pg": {
      "name": "Papua New Guinea",
      "capital": "Port Moresby",
      "region": "Oceania"
    },
    "pa": {
      "name": "Panama",
      "capital": "Panama City",
      "region": "North America"
    },
    "pw": {
      "name": "Palau",
      "capital": "Ngerulmud",
      "region": "Oceania"
    },
    "pk": {
      "name": "Pakistan",
      "capital": "Islamabad",
      "region": "Asia"
    },
    "om": {
      "name": "Oman",
      "capital": "Muscat",
      "region": "Asia"
    },
    "no": {
      "name": "Norway",
      "capital": "Oslo",
      "region": "Europe"
    },
    "kp": {
      "name": "North Korea",
      "capital": "Pyongyang",
      "region": "Asia"
    },
    "ng": {
      "name": "Nigeria",
      "capital": "Abuja",
      "region": "Africa"
    },
    "ne": {
      "name": "Niger",
      "capital": "Niamey",
      "region": "Africa"
    },
    "ni": {
      "name": "Nicaragua",
      "capital": "Managua",
      "region": "North America"
    },
    "nz": {
      "name": "New Zealand",
      "capital": "Wellington",
      "region": "Oceania"
    },
    "nu": {
      "name": "Niue"
    },
    "ck": {
      "name": "Cook Islands"
    },
    "nl": {
      "name": "Netherlands",
      "capital": "Amsterdam",
      "region": "Europe"
    },
    "aw": {
      "name": "Aruba"
    },
    "cw": {
      "name": "Curaçao"
    },
    "np": {
      "name": "Nepal",
      "capital": "Kathmandu",
      "region": "Asia"
    },
    "nr": {
      "name": "Nauru",
      "capital": "Yaren (de facto)",
      "region": "Oceania"
    },
    "na": {
      "name": "Namibia",
      "capital": "Windhoek",
      "region": "Africa"
    },
    "mz": {
      "name": "Mozambique",
      "capital": "Maputo",
      "region": "Africa"
    },
    "ma": {
      "name": "Morocco",
      "capital": "Rabat",
      "region": "Africa"
    },
    "eh": {
      "name": "Western Sahara"
    },
    "me": {
      "name": "Montenegro",
      "capital": "Podgorica",
      "region": "Europe"
    },
    "mn": {
      "name": "Mongolia",
      "capital": "Ulaanbaatar",
      "region": "Asia"
    },
    "md": {
      "name": "Moldova",
      "capital": "Chișinău",
      "region": "Europe"
    },
    "mc": {
      "name": "Monaco",
      "capital": "Monaco",
      "region": "Europe"
    },
    "mx": {
      "name": "Mexico",
      "capital": "Mexico City",
      "region": "North America"
    },
    "mu": {
      "name": "Mauritius",
      "capital": "Port Louis",
      "region": "Africa"
    },
    "mr": {
      "name": "Mauritania",
      "capital": "Nouakchott",
      "region": "Africa"
    },
    "mt": {
      "name": "Malta",
      "capital": "Valletta",
      "region": "Europe"
    },
    "ml": {
      "name": "Mali",
      "capital": "Bamako",
      "region": "Africa"
    },
    "mv": {
      "name": "Maldives",
      "capital": "Malé",
      "region": "Asia"
    },
    "my": {
      "name": "Malaysia",
      "capital": "Kuala Lumpur",
      "region": "Asia"
    },
    "mw": {
      "name": "Malawi",
      "capital": "Lilongwe",
      "region": "Africa"
    },
    "mg": {
      "name": "Madagascar",
      "capital": "Antananarivo",
      "region": "Africa"
    },
    "mk": {
      "name": "North Macedonia",
      "capital": "Skopje",
      "region": "Europe"
    },
    "lu": {
      "name": "Luxembourg",
      "capital": "Luxembourg",
      "region": "Europe"
    },
    "lt": {
      "name": "Lithuania",
      "capital": "Vilnius",
      "region": "Europe"
    },
    "li": {
      "name": "Liechtenstein",
      "capital": "Vaduz",
      "region": "Europe"
    },
    "ly": {
      "name": "Libya",
      "capital": "Tripoli",
      "region": "Africa"
    },
    "lr": {
      "name": "Liberia",
      "capital": "Monrovia",
      "region": "Africa"
    },
    "ls": {
      "name": "Lesotho",
      "capital": "Maseru",
      "region": "Africa"
    },
    "lb": {
      "name": "Lebanon",
      "capital": "Beirut",
      "region": "Asia"
    },
    "lv": {
      "name": "Latvia",
      "capital": "Riga",
      "region": "Europe"
    },
    "la": {
      "name": "Laos",
      "capital": "Vientiane",
      "region": "Asia"
    },
    "kg": {
      "name": "Kyrgyzstan",
      "capital": "Bishkek",
      "region": "Asia"
    },
    "kw": {
      "name": "Kuwait",
      "capital": "Kuwait City",
      "region": "Asia"
    },
    "xk": {
      "name": "Kosovo"
    },
    "ki": {
      "name": "Kiribati",
      "capital": "South Tarawa",
      "region": "Oceania"
    },
    "ke": {
      "name": "Kenya",
      "capital": "Nairobi",
      "region": "Africa"
    },
    "kz": {
      "name": "Kazakhstan",
      "capital": "Astana",
      "region": "Asia"
    },
    "jo": {
      "name": "Jordan",
      "capital": "Amman",
      "region": "Asia"
    },
    "jp": {
      "name": "Japan",
      "capital": "Tokyo",
      "region": "Asia"
    },
    "jm": {
      "name": "Jamaica",
      "capital": "Kingston",
      "region": "North America"
    },
    "it": {
      "name": "Italy",
      "capital": "Rome",
      "region": "Europe"
    },
    "il": {
      "name": "Israel",
      "capital": "Jerusalem",
      "region": "Asia"
    },
    "ps": {
      "name": "Palestine",
      "capital": "East Jerusalem (claimed) / Ramallah (administrative)",
      "region": "Asia"
    },
    "ie": {
      "name": "Ireland",
      "capital": "Dublin",
      "region": "Europe"
    },
    "iq": {
      "name": "Iraq",
      "capital": "Baghdad",
      "region": "Asia"
    },
    "ir": {
      "name": "Iran",
      "capital": "Tehran",
      "region": "Asia"
    },
    "id": {
      "name": "Indonesia",
      "capital": "Jakarta",
      "region": "Asia"
    },
    "in": {
      "name": "India",
      "capital": "New Delhi",
      "region": "Asia"
    },
    "is": {
      "name": "Iceland",
      "capital": "Reykjavík",
      "region": "Europe"
    },
    "hu": {
      "name": "Hungary",
      "capital": "Budapest",
      "region": "Europe"
    },
    "hn": {
      "name": "Honduras",
      "capital": "Tegucigalpa",
      "region": "North America"
    },
    "ht": {
      "name": "Haiti",
      "capital": "Port-au-Prince",
      "region": "North America"
    },
    "gy": {
      "name": "Guyana",
      "capital": "Georgetown",
      "region": "South America"
    },
    "gw": {
      "name": "Guinea-Bissau",
      "capital": "Bissau",
      "region": "Africa"
    },
    "gn": {
      "name": "Guinea",
      "capital": "Conakry",
      "region": "Africa"
    },
    "gt": {
      "name": "Guatemala",
      "capital": "Guatemala City",
      "region": "North America"
    },
    "gd": {
      "name": "Grenada",
      "capital": "St. George’s",
      "region": "North America"
    },
    "gr": {
      "name": "Greece",
      "capital": "Athens",
      "region": "Europe"
    },
    "gh": {
      "name": "Ghana",
      "capital": "Accra",
      "region": "Africa"
    },
    "de": {
      "name": "Germany",
      "capital": "Berlin",
      "region": "Europe"
    },
    "ge": {
      "name": "Georgia",
      "capital": "Tbilisi",
      "region": "Asia"
    },
    "gm": {
      "name": "The Gambia",
      "capital": "Banjul",
      "region": "Africa"
    },
    "ga": {
      "name": "Gabon",
      "capital": "Libreville",
      "region": "Africa"
    },
    "fr": {
      "name": "France",
      "capital": "Paris",
      "region": "Europe"
    },
    "pm": {
      "name": "Saint Pierre and Miquelon"
    },
    "wf": {
      "name": "Wallis and Futuna"
    },
    "mf": {
      "name": "Saint Martin"
    },
    "bl": {
      "name": "Saint Barthélemy"
    },
    "pf": {
      "name": "French Polynesia"
    },
    "nc": {
      "name": "New Caledonia"
    },
    "tf": {
      "name": "French Southern and Antarctic Lands"
    },
    "ax": {
      "name": "Åland"
    },
    "fi": {
      "name": "Finland",
      "capital": "Helsinki",
      "region": "Europe"
    },
    "fj": {
      "name": "Fiji",
      "capital": "Suva",
      "region": "Oceania"
    },
    "et": {
      "name": "Ethiopia",
      "capital": "Addis Ababa",
      "region": "Africa"
    },
    "ee": {
      "name": "Estonia",
      "capital": "Tallinn",
      "region": "Europe"
    },
    "er": {
      "name": "Eritrea",
      "capital": "Asmara",
      "region": "Africa"
    },
    "gq": {
      "name": "Equatorial Guinea",
      "capital": "Ciudad de la Paz",
      "region": "Africa"
    },
    "sv": {
      "name": "El Salvador",
      "capital": "San Salvador",
      "region": "North America"
    },
    "eg": {
      "name": "Egypt",
      "capital": "Cairo",
      "region": "Africa"
    },
    "ec": {
      "name": "Ecuador",
      "capital": "Quito",
      "region": "South America"
    },
    "do": {
      "name": "Dominican Republic",
      "capital": "Santo Domingo",
      "region": "North America"
    },
    "dm": {
      "name": "Dominica",
      "capital": "Roseau",
      "region": "North America"
    },
    "dj": {
      "name": "Djibouti",
      "capital": "Djibouti",
      "region": "Africa"
    },
    "gl": {
      "name": "Greenland"
    },
    "fo": {
      "name": "Faroe Islands"
    },
    "dk": {
      "name": "Denmark",
      "capital": "Copenhagen",
      "region": "Europe"
    },
    "cz": {
      "name": "Czechia",
      "capital": "Prague",
      "region": "Europe"
    },
    "cyn": {
      "name": "Turkish Republic of Northern Cyprus"
    },
    "cy": {
      "name": "Cyprus",
      "capital": "Nicosia",
      "region": "Asia"
    },
    "cu": {
      "name": "Cuba",
      "capital": "Havana",
      "region": "North America"
    },
    "hr": {
      "name": "Croatia",
      "capital": "Zagreb",
      "region": "Europe"
    },
    "ci": {
      "name": "Ivory Coast",
      "capital": "Yamoussoukro",
      "region": "Africa"
    },
    "cr": {
      "name": "Costa Rica",
      "capital": "San José",
      "region": "North America"
    },
    "cd": {
      "name": "Democratic Republic of the Congo",
      "capital": "Kinshasa",
      "region": "Africa"
    },
    "cg": {
      "name": "Republic of the Congo",
      "capital": "Brazzaville",
      "region": "Africa"
    },
    "km": {
      "name": "Comoros",
      "capital": "Moroni",
      "region": "Africa"
    },
    "co": {
      "name": "Colombia",
      "capital": "Bogotá",
      "region": "South America"
    },
    "cn": {
      "name": "People's Republic of China",
      "capital": "Beijing",
      "region": "Asia"
    },
    "mo": {
      "name": "Macau"
    },
    "hk": {
      "name": "Hong Kong"
    },
    "cl": {
      "name": "Chile",
      "capital": "Santiago",
      "region": "South America"
    },
    "td": {
      "name": "Chad",
      "capital": "N’Djamena",
      "region": "Africa"
    },
    "cf": {
      "name": "Central African Republic",
      "capital": "Bangui",
      "region": "Africa"
    },
    "cv": {
      "name": "Cape Verde",
      "capital": "Praia",
      "region": "Africa"
    },
    "ca": {
      "name": "Canada",
      "capital": "Ottawa",
      "region": "North America"
    },
    "cm": {
      "name": "Cameroon",
      "capital": "Yaoundé",
      "region": "Africa"
    },
    "kh": {
      "name": "Cambodia",
      "capital": "Phnom Penh",
      "region": "Asia"
    },
    "mm": {
      "name": "Myanmar",
      "capital": "Naypyidaw",
      "region": "Asia"
    },
    "bi": {
      "name": "Burundi",
      "capital": "Gitega",
      "region": "Africa"
    },
    "bf": {
      "name": "Burkina Faso",
      "capital": "Ouagadougou",
      "region": "Africa"
    },
    "bg": {
      "name": "Bulgaria",
      "capital": "Sofia",
      "region": "Europe"
    },
    "bn": {
      "name": "Brunei",
      "capital": "Bandar Seri Begawan",
      "region": "Asia"
    },
    "br": {
      "name": "Brazil",
      "capital": "Brasília",
      "region": "South America"
    },
    "bw": {
      "name": "Botswana",
      "capital": "Gaborone",
      "region": "Africa"
    },
    "ba": {
      "name": "Bosnia and Herzegovina",
      "capital": "Sarajevo",
      "region": "Europe"
    },
    "bo": {
      "name": "Bolivia",
      "capital": "Sucre / La Paz",
      "region": "South America"
    },
    "bt": {
      "name": "Bhutan",
      "capital": "Thimphu",
      "region": "Asia"
    },
    "bj": {
      "name": "Benin",
      "capital": "Porto-Novo",
      "region": "Africa"
    },
    "bz": {
      "name": "Belize",
      "capital": "Belmopan",
      "region": "North America"
    },
    "be": {
      "name": "Belgium",
      "capital": "Brussels",
      "region": "Europe"
    },
    "by": {
      "name": "Belarus",
      "capital": "Minsk",
      "region": "Europe"
    },
    "bb": {
      "name": "Barbados",
      "capital": "Bridgetown",
      "region": "North America"
    },
    "bd": {
      "name": "Bangladesh",
      "capital": "Dhaka",
      "region": "Asia"
    },
    "bh": {
      "name": "Bahrain",
      "capital": "Manama",
      "region": "Asia"
    },
    "bs": {
      "name": "The Bahamas",
      "capital": "Nassau",
      "region": "North America"
    },
    "az": {
      "name": "Azerbaijan",
      "capital": "Baku",
      "region": "Asia"
    },
    "at": {
      "name": "Austria",
      "capital": "Vienna",
      "region": "Europe"
    },
    "au": {
      "name": "Australia",
      "capital": "Canberra",
      "region": "Oceania"
    },
    "hm": {
      "name": "Heard Island and McDonald Islands"
    },
    "nf": {
      "name": "Norfolk Island"
    },
    "am": {
      "name": "Armenia",
      "capital": "Yerevan",
      "region": "Asia"
    },
    "ar": {
      "name": "Argentina",
      "capital": "Buenos Aires",
      "region": "South America"
    },
    "ag": {
      "name": "Antigua and Barbuda",
      "capital": "St. John’s",
      "region": "North America"
    },
    "ao": {
      "name": "Angola",
      "capital": "Luanda",
      "region": "Africa"
    },
    "ad": {
      "name": "Andorra",
      "capital": "Andorra la Vella",
      "region": "Europe"
    },
    "dz": {
      "name": "Algeria",
      "capital": "Algiers",
      "region": "Africa"
    },
    "al": {
      "name": "Albania",
      "capital": "Tirana",
      "region": "Europe"
    },
    "af": {
      "name": "Afghanistan",
      "capital": "Kabul",
      "region": "Asia"
    },
    "kas": {
      "name": "Siachen Glacier"
    },
    "sx": {
      "name": "Sint Maarten"
    },
    "tv": {
      "name": "Tuvalu",
      "capital": "Funafuti",
      "region": "Oceania"
    }
  },
  "marks": {
    "park_Acadia": {
      "name": "Acadia",
      "x": 910.92,
      "y": 99.67,
      "region": "parks"
    },
    "park_AmericanSamoa": {
      "name": "American Samoa",
      "x": 660.28,
      "y": 566.88,
      "region": "parks"
    },
    "park_Arches": {
      "name": "Arches",
      "x": 249.81,
      "y": 272.67,
      "region": "parks"
    },
    "park_Badlands": {
      "name": "Badlands",
      "x": 377.31,
      "y": 173.07,
      "region": "parks"
    },
    "park_BigBend": {
      "name": "Big Bend",
      "x": 340.75,
      "y": 492.8,
      "region": "parks"
    },
    "park_Biscayne": {
      "name": "Biscayne",
      "x": 797.67,
      "y": 550.11,
      "region": "parks"
    },
    "park_BlackCanyonoftheGunnison": {
      "name": "Black Canyon of the Gunnison",
      "x": 280.74,
      "y": 279.29,
      "region": "parks"
    },
    "park_BryceCanyon": {
      "name": "Bryce Canyon",
      "x": 201.71,
      "y": 290.04,
      "region": "parks"
    },
    "park_Canyonlands": {
      "name": "Canyonlands",
      "x": 242.18,
      "y": 282.34,
      "region": "parks"
    },
    "park_CapitolReef": {
      "name": "Capitol Reef",
      "x": 221.17,
      "y": 279.09,
      "region": "parks"
    },
    "park_CarlsbadCaverns": {
      "name": "Carlsbad Caverns",
      "x": 323.7,
      "y": 426.76,
      "region": "parks"
    },
    "park_ChannelIslands": {
      "name": "Channel Islands",
      "x": 59.97,
      "y": 340.75,
      "region": "parks"
    },
    "park_Congaree": {
      "name": "Congaree",
      "x": 755.58,
      "y": 375.89,
      "region": "parks"
    },
    "park_CraterLake": {
      "name": "Crater Lake",
      "x": 66.83,
      "y": 137.2,
      "region": "parks"
    },
    "park_CuyahogaValley": {
      "name": "Cuyahoga Valley",
      "x": 716.89,
      "y": 214.19,
      "region": "parks"
    },
    "park_DeathValley": {
      "name": "Death Valley",
      "x": 116.57,
      "y": 303.33,
      "region": "parks"
    },
    "park_Denali": {
      "name": "Denali",
      "x": 122.03,
      "y": 507.89,
      "region": "parks"
    },
    "park_DryTortugas": {
      "name": "Dry Tortugas",
      "x": 745.4,
      "y": 580.61,
      "region": "parks"
    },
    "park_Everglades": {
      "name": "Everglades",
      "x": 781.98,
      "y": 559.98,
      "region": "parks"
    },
    "park_GatesoftheArctic": {
      "name": "Gates of the Arctic",
      "x": 118.19,
      "y": 465.82,
      "region": "parks"
    },
    "park_GatewayArch": {
      "name": "Gateway Arch",
      "x": 579.17,
      "y": 287.28,
      "region": "parks"
    },
    "park_Glacier": {
      "name": "Glacier",
      "x": 217.55,
      "y": 40.45,
      "region": "parks"
    },
    "park_GlacierBay": {
      "name": "Glacier Bay",
      "x": 180.23,
      "y": 554.7,
      "region": "parks"
    },
    "park_GrandCanyon": {
      "name": "Grand Canyon",
      "x": 196.71,
      "y": 323.25,
      "region": "parks"
    },
    "park_GrandTeton": {
      "name": "Grand Teton",
      "x": 246.52,
      "y": 158.74,
      "region": "parks"
    },
    "park_GreatBasin": {
      "name": "Great Basin",
      "x": 171.66,
      "y": 252.62,
      "region": "parks"
    },
    "park_GreatSandDunes": {
      "name": "Great Sand Dunes",
      "x": 316.33,
      "y": 302.1,
      "region": "parks"
    },
    "park_GreatSmokyMountains": {
      "name": "Great Smoky Mountains",
      "x": 700.66,
      "y": 341.36,
      "region": "parks"
    },
    "park_GuadalupeMountains": {
      "name": "Guadalupe Mountains",
      "x": 315.24,
      "y": 431.54,
      "region": "parks"
    },
    "park_Haleakala": {
      "name": "Haleakalā",
      "x": 311.85,
      "y": 542.72,
      "region": "parks"
    },
    "park_HawaiiVolcanoes": {
      "name": "Hawaiʻi Volcanoes",
      "x": 332.4,
      "y": 572.94,
      "region": "parks"
    },
    "park_HotSprings": {
      "name": "Hot Springs",
      "x": 533.22,
      "y": 381.06,
      "region": "parks"
    },
    "park_IndianaDunes": {
      "name": "Indiana Dunes",
      "x": 626.27,
      "y": 216.2,
      "region": "parks"
    },
    "park_IsleRoyale": {
      "name": "Isle Royale",
      "x": 590.91,
      "y": 76.45,
      "region": "parks"
    },
    "park_JoshuaTree": {
      "name": "Joshua Tree",
      "x": 121.08,
      "y": 359.99,
      "region": "parks"
    },
    "park_Katmai": {
      "name": "Katmai",
      "x": 94.42,
      "y": 548.19,
      "region": "parks"
    },
    "park_KenaiFjords": {
      "name": "Kenai Fjords",
      "x": 121.41,
      "y": 539.56,
      "region": "parks"
    },
    "park_KingsCanyon": {
      "name": "Kings Canyon",
      "x": 89.84,
      "y": 284.31,
      "region": "parks"
    },
    "park_KobukValley": {
      "name": "Kobuk Valley",
      "x": 97.2,
      "y": 463.05,
      "region": "parks"
    },
    "park_LakeClark": {
      "name": "Lake Clark",
      "x": 106.1,
      "y": 527.3,
      "region": "parks"
    },
    "park_LassenVolcanic": {
      "name": "Lassen Volcanic",
      "x": 61.53,
      "y": 192.2,
      "region": "parks"
    },
    "park_MammothCave": {
      "name": "Mammoth Cave",
      "x": 651.97,
      "y": 313.57,
      "region": "parks"
    },
    "park_MesaVerde": {
      "name": "Mesa Verde",
      "x": 263.65,
      "y": 308.27,
      "region": "parks"
    },
    "park_MountRainier": {
      "name": "Mount Rainier",
      "x": 95.33,
      "y": 55.52,
      "region": "parks"
    },
    "park_NewRiverGorge": {
      "name": "New River Gorge",
      "x": 735.44,
      "y": 282.61,
      "region": "parks"
    },
    "park_NorthCascades": {
      "name": "North Cascades",
      "x": 113.97,
      "y": 18.64,
      "region": "parks"
    },
    "park_Olympic": {
      "name": "Olympic",
      "x": 76.88,
      "y": 24.63,
      "region": "parks"
    },
    "park_PetrifiedForest": {
      "name": "Petrified Forest",
      "x": 234.65,
      "y": 351.56,
      "region": "parks"
    },
    "park_Pinnacles": {
      "name": "Pinnacles",
      "x": 43.81,
      "y": 279.81,
      "region": "parks"
    },
    "park_Redwood": {
      "name": "Redwood",
      "x": 27.02,
      "y": 163.44,
      "region": "parks"
    },
    "park_RockyMountain": {
      "name": "Rocky Mountain",
      "x": 321.14,
      "y": 242.9,
      "region": "parks"
    },
    "park_Saguaro": {
      "name": "Saguaro",
      "x": 212.4,
      "y": 411.43,
      "region": "parks"
    },
    "park_Sequoia": {
      "name": "Sequoia",
      "x": 85.69,
      "y": 291.77,
      "region": "parks"
    },
    "park_Shenandoah": {
      "name": "Shenandoah",
      "x": 779.78,
      "y": 264.53,
      "region": "parks"
    },
    "park_TheodoreRoosevelt": {
      "name": "Theodore Roosevelt",
      "x": 367.9,
      "y": 101.15,
      "region": "parks"
    },
    "park_VirginIslands": {
      "name": "Virgin Islands",
      "x": 666.32,
      "y": 529.42,
      "region": "parks"
    },
    "park_Voyageurs": {
      "name": "Voyageurs",
      "x": 526.43,
      "y": 71.3,
      "region": "parks"
    },
    "park_WhiteSands": {
      "name": "White Sands",
      "x": 293.21,
      "y": 410.19,
      "region": "parks"
    },
    "park_WindCave": {
      "name": "Wind Cave",
      "x": 361.5,
      "y": 175.9,
      "region": "parks"
    },
    "park_WrangellStElias": {
      "name": "Wrangell–St. Elias",
      "x": 156.62,
      "y": 532.17,
      "region": "parks"
    },
    "park_Yellowstone": {
      "name": "Yellowstone",
      "x": 254.16,
      "y": 140.45,
      "region": "parks"
    },
    "park_Yosemite": {
      "name": "Yosemite",
      "x": 79.33,
      "y": 258.1,
      "region": "parks"
    },
    "park_Zion": {
      "name": "Zion",
      "x": 185.82,
      "y": 293.32,
      "region": "parks"
    },
    "park_Chiricahua": {
      "name": "Chiricahua",
      "x": 233.15,
      "y": 423.5,
      "region": "parks"
    },
    "peak_AK": {
      "name": "Denali AK",
      "x": 119.61,
      "y": 509.96,
      "region": "peaks"
    },
    "peak_AL": {
      "name": "Cheaha Mountain AL",
      "x": 665.68,
      "y": 394.61,
      "region": "peaks"
    },
    "peak_AR": {
      "name": "Magazine Mountain AR",
      "x": 522.16,
      "y": 366.78,
      "region": "peaks"
    },
    "peak_AZ": {
      "name": "Humphreys Peak AZ",
      "x": 202.14,
      "y": 340.25,
      "region": "peaks"
    },
    "peak_CA": {
      "name": "Mount Whitney CA",
      "x": 93.07,
      "y": 290.15,
      "region": "peaks"
    },
    "peak_CO": {
      "name": "Mount Elbert CO",
      "x": 303.68,
      "y": 269.72,
      "region": "peaks"
    },
    "peak_CT": {
      "name": "Mount Frissell-South Slope CT",
      "x": 844.0,
      "y": 172.0,
      "region": "peaks"
    },
    "peak_DE": {
      "name": "Ebright Azimuth DE",
      "x": 820.93,
      "y": 230.0,
      "region": "peaks"
    },
    "peak_FL": {
      "name": "Britton Hill FL",
      "x": 662.65,
      "y": 450.54,
      "region": "peaks"
    },
    "peak_GA": {
      "name": "Brasstown Bald GA",
      "x": 697.98,
      "y": 359.75,
      "region": "peaks"
    },
    "peak_HI": {
      "name": "Mauna Kea HI",
      "x": 326.68,
      "y": 563.02,
      "region": "peaks"
    },
    "peak_IA": {
      "name": "Hawkeye Point IA",
      "x": 484.92,
      "y": 183.02,
      "region": "peaks"
    },
    "peak_ID": {
      "name": "Borah Peak ID",
      "x": 201.62,
      "y": 141.79,
      "region": "peaks"
    },
    "peak_IL": {
      "name": "Charles Mound IL",
      "x": 573.21,
      "y": 201.39,
      "region": "peaks"
    },
    "peak_IN": {
      "name": "Hoosier Hill IN",
      "x": 666.33,
      "y": 248.85,
      "region": "peaks"
    },
    "peak_KS": {
      "name": "Mount Sunflower KS",
      "x": 380.0,
      "y": 278.34,
      "region": "peaks"
    },
    "peak_KY": {
      "name": "Black Mountain KY",
      "x": 708.11,
      "y": 312.67,
      "region": "peaks"
    },
    "peak_LA": {
      "name": "Driskill Mountain LA",
      "x": 537.44,
      "y": 427.15,
      "region": "peaks"
    },
    "peak_MA": {
      "name": "Mount Greylock MA",
      "x": 844.73,
      "y": 157.1,
      "region": "peaks"
    },
    "peak_MD": {
      "name": "Hoye Crest MD",
      "x": 760.0,
      "y": 248.0,
      "region": "peaks"
    },
    "peak_ME": {
      "name": "Katahdin ME",
      "x": 890.62,
      "y": 69.94,
      "region": "peaks"
    },
    "peak_MI": {
      "name": "Mount Arvon MI",
      "x": 599.15,
      "y": 105.35,
      "region": "peaks"
    },
    "peak_MN": {
      "name": "Eagle Mountain MN",
      "x": 561.37,
      "y": 82.91,
      "region": "peaks"
    },
    "peak_MO": {
      "name": "Taum Sauk MO",
      "x": 571.27,
      "y": 311.32,
      "region": "peaks"
    },
    "peak_MS": {
      "name": "Woodall Mountain MS",
      "x": 619.16,
      "y": 370.02,
      "region": "peaks"
    },
    "peak_MT": {
      "name": "Granite Peak MT",
      "x": 266.68,
      "y": 129.75,
      "region": "peaks"
    },
    "peak_NC": {
      "name": "Mount Mitchell NC",
      "x": 722.61,
      "y": 336.4,
      "region": "peaks"
    },
    "peak_ND": {
      "name": "White Butte ND",
      "x": 369.12,
      "y": 114.1,
      "region": "peaks"
    },
    "peak_NE": {
      "name": "Panorama Point NE",
      "x": 350.0,
      "y": 229.0,
      "region": "peaks"
    },
    "peak_NH": {
      "name": "Mount Washington NH",
      "x": 864.58,
      "y": 114.68,
      "region": "peaks"
    },
    "peak_NJ": {
      "name": "High Point NJ",
      "x": 827.72,
      "y": 194.0,
      "region": "peaks"
    },
    "peak_NM": {
      "name": "Wheeler Peak NM",
      "x": 315.34,
      "y": 328.22,
      "region": "peaks"
    },
    "peak_NV": {
      "name": "Boundary Peak NV",
      "x": 98.63,
      "y": 262.5,
      "region": "peaks"
    },
    "peak_NY": {
      "name": "Mount Marcy NY",
      "x": 825.38,
      "y": 128.16,
      "region": "peaks"
    },
    "peak_OH": {
      "name": "Campbell Hill OH",
      "x": 684.03,
      "y": 238.38,
      "region": "peaks"
    },
    "peak_OK": {
      "name": "Black Mesa OK",
      "x": 360.0,
      "y": 325.0,
      "region": "peaks"
    },
    "peak_OR": {
      "name": "Mount Hood OR",
      "x": 87.44,
      "y": 87.07,
      "region": "peaks"
    },
    "peak_PA": {
      "name": "Mount Davis PA",
      "x": 761.02,
      "y": 235.0,
      "region": "peaks"
    },
    "peak_RI": {
      "name": "Jerimoth Hill RI",
      "x": 870.78,
      "y": 168.52,
      "region": "peaks"
    },
    "peak_SC": {
      "name": "Sassafras Mountain SC",
      "x": 715.76,
      "y": 353.08,
      "region": "peaks"
    },
    "peak_SD": {
      "name": "Black Elk Peak SD",
      "x": 361.21,
      "y": 169.3,
      "region": "peaks"
    },
    "peak_TN": {
      "name": "Kuwohi TN",
      "x": 697.0,
      "y": 342.0,
      "region": "peaks"
    },
    "peak_TX": {
      "name": "Guadalupe Peak TX",
      "x": 315.35,
      "y": 432.19,
      "region": "peaks"
    },
    "peak_UT": {
      "name": "Kings Peak UT",
      "x": 243.32,
      "y": 224.57,
      "region": "peaks"
    },
    "peak_VA": {
      "name": "Mount Rogers VA",
      "x": 732.25,
      "y": 313.0,
      "region": "peaks"
    },
    "peak_VT": {
      "name": "Mount Mansfield VT",
      "x": 840.1,
      "y": 114.76,
      "region": "peaks"
    },
    "peak_WA": {
      "name": "Mount Rainier WA",
      "x": 95.2,
      "y": 55.42,
      "region": "peaks"
    },
    "peak_WI": {
      "name": "Timms Hill WI",
      "x": 570.02,
      "y": 136.26,
      "region": "peaks"
    },
    "peak_WV": {
      "name": "Spruce Knob WV",
      "x": 759.26,
      "y": 264.43,
      "region": "peaks"
    },
    "peak_WY": {
      "name": "Gannett Peak WY",
      "x": 262.76,
      "y": 173.42,
      "region": "peaks"
    }
  }
,
 "utah":{
  "49001": {
    "name": "Beaver County",
    "capital": "Beaver",
    "x": 377.8,
    "y": 566.9
  },
  "49003": {
    "name": "Box Elder County",
    "capital": "Brigham City",
    "x": 450.5,
    "y": 107
  },
  "49005": {
    "name": "Cache County",
    "capital": "Logan",
    "x": 470,
    "y": 75.1
  },
  "49007": {
    "name": "Carbon County",
    "capital": "Price",
    "x": 581.2,
    "y": 379
  },
  "49009": {
    "name": "Daggett County",
    "capital": "Manila",
    "x": 696.9,
    "y": 179.7
  },
  "49011": {
    "name": "Davis County",
    "capital": "Farmington",
    "x": 463.6,
    "y": 182.6
  },
  "49013": {
    "name": "Duchesne County",
    "capital": "Duchesne",
    "x": 624.9,
    "y": 298.4
  },
  "49015": {
    "name": "Emery County",
    "capital": "Castle Dale",
    "x": 558.5,
    "y": 434.3
  },
  "49017": {
    "name": "Garfield County",
    "capital": "Panguitch",
    "x": 400.3,
    "y": 632
  },
  "49019": {
    "name": "Grand County",
    "capital": "Moab",
    "x": 722.6,
    "y": 523.2
  },
  "49021": {
    "name": "Iron County",
    "capital": "Parowan",
    "x": 356.1,
    "y": 628.6
  },
  "49023": {
    "name": "Juab County",
    "capital": "Nephi",
    "x": 468.7,
    "y": 363.4
  },
  "49025": {
    "name": "Kane County",
    "capital": "Kanab",
    "x": 388.8,
    "y": 742.3
  },
  "49027": {
    "name": "Millard County",
    "capital": "Fillmore",
    "x": 414.4,
    "y": 468.9
  },
  "49029": {
    "name": "Morgan County",
    "capital": "Morgan",
    "x": 486.5,
    "y": 174.7
  },
  "49031": {
    "name": "Piute County",
    "capital": "Junction",
    "x": 424.9,
    "y": 573.1
  },
  "49033": {
    "name": "Rich County",
    "capital": "Randolph",
    "x": 539.4,
    "y": 84.9
  },
  "49035": {
    "name": "Salt Lake County",
    "capital": "Salt Lake City",
    "x": 463.4,
    "y": 214
  },
  "49037": {
    "name": "San Juan County",
    "capital": "Monticello",
    "x": 748.2,
    "y": 622.5
  },
  "49039": {
    "name": "Sanpete County",
    "capital": "Manti",
    "x": 490.4,
    "y": 426.6
  },
  "49041": {
    "name": "Sevier County",
    "capital": "Richfield",
    "x": 440.6,
    "y": 497
  },
  "49043": {
    "name": "Summit County",
    "capital": "Coalville",
    "x": 516.3,
    "y": 191.7
  },
  "49045": {
    "name": "Tooele County",
    "capital": "Tooele",
    "x": 419.1,
    "y": 246.4
  },
  "49047": {
    "name": "Uintah County",
    "capital": "Vernal",
    "x": 719.2,
    "y": 255.2
  },
  "49049": {
    "name": "Utah County",
    "capital": "Provo",
    "x": 488.2,
    "y": 289
  },
  "49051": {
    "name": "Wasatch County",
    "capital": "Heber City",
    "x": 514.9,
    "y": 250.1
  },
  "49053": {
    "name": "Washington County",
    "capital": "St. George",
    "x": 270.4,
    "y": 733.3
  },
  "49055": {
    "name": "Wayne County",
    "capital": "Loa",
    "x": 489.5,
    "y": 549.9
  },
  "49057": {
    "name": "Weber County",
    "capital": "Ogden",
    "x": 454.8,
    "y": 148
  }
}
};

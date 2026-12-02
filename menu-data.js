// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "pizzeria-maistro",
  "brandName": "Pizzeria Maistro",
  "brandShort": "Maistro Värnamo",
  "city": "Värnamo",
  "address": "Jönköpingsvägen 30a",
  "zipCity": "331 34 Värnamo",
  "phone": "0370-178 61",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "I ugnen",
  "weekData": [
    {
      "day": "Tis",
      "rev": 7200,
      "ord": 29
    },
    {
      "day": "Ons",
      "rev": 8400,
      "ord": 34
    },
    {
      "day": "Tor",
      "rev": 9800,
      "ord": 39
    },
    {
      "day": "Fre",
      "rev": 17600,
      "ord": 68
    },
    {
      "day": "Lör",
      "rev": 19200,
      "ord": 74
    },
    {
      "day": "Sön",
      "rev": 14100,
      "ord": 56
    }
  ],
  "baseBestSellers": [
    {
      "name": "36. IFK Värnamo",
      "cat": "Special & Mozzarella",
      "img": "assets/images/pizza-kebab.jpg",
      "sold": 119,
      "rev": 16660
    },
    {
      "name": "31. Värnamo special",
      "cat": "Special & Mozzarella",
      "img": "assets/images/dish-1.jpg",
      "sold": 98,
      "rev": 13230
    },
    {
      "name": "All In Chicken Meny",
      "cat": "Crispy Chicken",
      "img": "assets/images/chicken-box.jpg",
      "sold": 84,
      "rev": 12516
    },
    {
      "name": "55. Kebabtallrik",
      "cat": "Kebab & Falafel",
      "img": "assets/images/kebabtallrik.jpg",
      "sold": 92,
      "rev": 11040
    },
    {
      "name": "38. Maistro special",
      "cat": "Special & Mozzarella",
      "img": "assets/images/pizza-gourmet.jpg",
      "sold": 75,
      "rev": 10500
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–13:30",
      "label": "Lunch",
      "orders": 22,
      "pct": 38
    },
    {
      "hour": "16:30–18:00",
      "label": "Eftermiddag",
      "orders": 40,
      "pct": 69
    },
    {
      "hour": "18:00–20:30",
      "label": "Kvällsrush",
      "orders": 58,
      "pct": 100
    }
  ],
  "defaultSettings": {
    "name": "Pizzeria Maistro",
    "address": "Jönköpingsvägen 30a",
    "zipCity": "331 34 Värnamo",
    "phone": "0370-178 61",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "15–20 min",
    "orderType": "Avhämtning · Värnamo",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Pizzeria Maistro! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Jönköpingsvägen 30a, Värnamo. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Oskar Johansson",
      "phone": "070-558 19 04",
      "tid": "18:05",
      "pickupTime": "18:25",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 289,
      "status": "cooking",
      "elapsedSec": 215,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "36. IFK Värnamo",
          "price": 140,
          "mods": [
            "Normal storlek"
          ]
        },
        {
          "qty": 1,
          "name": "All In Chicken Meny",
          "price": 149,
          "mods": []
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Ida Svensson",
      "phone": "073-412 90 15",
      "tid": "18:12",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 150,
      "status": "new",
      "elapsedSec": 50,
      "note": "Gärna extra hembakat bröd",
      "items": [
        {
          "qty": 1,
          "name": "45. Italia (Mozzarella)",
          "price": 150,
          "mods": [
            "Normal storlek"
          ]
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag",
      "time": "Stängt",
      "note": ""
    },
    {
      "day": "Tisdag–Torsdag",
      "time": "11:00–21:00",
      "note": ""
    },
    {
      "day": "Fredag",
      "time": "11:00–22:00",
      "note": ""
    },
    {
      "day": "Lördag–Söndag",
      "time": "12:00–22:00 (Sön 21:00)",
      "note": ""
    }
  ],
  "defaultCatering": [
    {
      "title": "Värnamo Företagspark — Fredagspizza",
      "meta": "19 dec · 28 personer · Jönköpingsvägen",
      "phone": "070-712 45 00",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "klassiska",
    "label": "Klassiska Pizzor (1–19)",
    "desc": "Klassiska småländska favoritpizzor från 110 kr · Glutenfri botten +35 kr · Veganost +20 kr.",
    "optGroup": "maistro_pizza",
    "items": [
      {
        "id": "ms-1-margarita",
        "name": "1. Margarita",
        "price": 110,
        "desc": "Tomatsås & ost.",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "ms-2-foogie",
        "name": "2. Foogie",
        "price": 115,
        "desc": "Färska champinjoner.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "ms-3-vesuvio",
        "name": "3. Vesuvio",
        "price": 115,
        "desc": "Skinka.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "ms-4-bolognaise",
        "name": "4. Bolognaise",
        "price": 115,
        "desc": "Köttfärssås.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "ms-5-calzone-inbakad",
        "name": "5. Calzone (inbakad)",
        "price": 115,
        "desc": "Skinka (inbakad).",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "ms-6-salami-pizza",
        "name": "6. Salami pizza",
        "price": 120,
        "desc": "Salami, lök.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "ms-7-tonfisk-pizza",
        "name": "7. Tonfisk pizza",
        "price": 120,
        "desc": "Tonfisk, lök.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "ms-8-hawaii",
        "name": "8. Hawaii",
        "price": 120,
        "desc": "Skinka, ananas.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "ms-9-capricciosa",
        "name": "9. Capricciosa",
        "price": 120,
        "desc": "Skinka, champinjoner.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "ms-10-tomasso",
        "name": "10. Tomasso",
        "price": 120,
        "desc": "Skinka, räkor.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "ms-11-marinara",
        "name": "11. Marinara",
        "price": 120,
        "desc": "Musslor, räkor.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "ms-14-africana",
        "name": "14. Africana",
        "price": 125,
        "desc": "Banan, ananas, curry.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "ms-15-jamaica",
        "name": "15. Jamaica",
        "price": 125,
        "desc": "Skinka, champinjoner, räkor.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "ms-18-tropical",
        "name": "18. Tropical",
        "price": 125,
        "desc": "Skinka, ananas, banan, curry.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "ms-19-pompeii",
        "name": "19. Pompeii",
        "price": 125,
        "desc": "Bacon, ägg, lök.",
        "img": "assets/images/pizza-diavola.jpg"
      }
    ]
  },
  {
    "id": "special",
    "label": "Special & Mozzarella (20–51)",
    "desc": "IFK Värnamo, Värnamo Special, Småland Special, Mozzarellapizzor & Vegana.",
    "optGroup": "maistro_pizza",
    "items": [
      {
        "id": "ms-20-quattro-stagioni",
        "name": "20. Quattro Stagioni",
        "price": 130,
        "desc": "Skinka, champinjoner, räkor, musslor, kronärtskocka.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "ms-21-vegetarisk",
        "name": "21. Vegetarisk",
        "price": 130,
        "desc": "Champinjoner, oliver, paprika, lök, sparris, kronärtskocka.",
        "img": "assets/images/dish-1.jpg"
      },
      {
        "id": "ms-23-kebabpizza",
        "name": "23. Kebabpizza",
        "price": 130,
        "desc": "Kebabkött, lök, peperoni, sås.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-24-kycklingpizza",
        "name": "24. Kycklingpizza",
        "price": 130,
        "desc": "Kyckling, champinjoner, sås.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "ms-25-pizza-giros-inbakad",
        "name": "25. Pizza Giros (inbakad)",
        "price": 130,
        "desc": "Kebabkött, lök, bearnaisesås.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "ms-27-batman",
        "name": "27. Batman",
        "price": 130,
        "desc": "Kebabkött, skinka, sås.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-31-varnamo-special",
        "name": "31. Värnamo special",
        "price": 135,
        "desc": "Skinka, salami, fläskfilé, lök.",
        "img": "assets/images/dish-1.jpg"
      },
      {
        "id": "ms-33-olympia",
        "name": "33. Olympia",
        "price": 135,
        "desc": "Kebabkött, strips, sås.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-34-husets-special",
        "name": "34. Husets special",
        "price": 135,
        "desc": "Skinka, lök, kebabkött, peperoni, färska tomater, jalapeño, vitlökssås.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-35-sveriges-special",
        "name": "35. Sveriges special",
        "price": 140,
        "desc": "Kebabkött, rödlök, isbergssallad, tomater, sås.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-36-ifk-varnamo",
        "name": "36. IFK Värnamo",
        "price": 140,
        "desc": "Kebabkött, sallad, strips, sås.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-38-maistro-special",
        "name": "38. Maistro special",
        "price": 140,
        "desc": "Oxfilé, sparris, bearnaisesås.",
        "img": "assets/images/dish-1.jpg"
      },
      {
        "id": "ms-39-smaland-special",
        "name": "39. Småland special",
        "price": 140,
        "desc": "Oxfilé, champinjoner, gorgonzola.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "ms-41-acapulco",
        "name": "41. Acapulco",
        "price": 145,
        "desc": "Oxfilé, champinjoner, lök, vitlök, jalapeño, tacosås.",
        "img": "assets/images/pizza-mex.jpg"
      },
      {
        "id": "ms-43-black-white",
        "name": "43. Black & White",
        "price": 145,
        "desc": "Oxfilé, fläskfilé, färska tomater, lök, bearnaisesås.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "ms-45-italia-mozzarella",
        "name": "45. Italia (Mozzarella)",
        "price": 150,
        "desc": "Färsk mozzarellaost, parmaskinka, pesto, mixsallad, rödlök, färsk paprika.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "ms-46-kantarella-mozzarella",
        "name": "46. Kantarella (Mozzarella)",
        "price": 150,
        "desc": "Färsk mozzarellaost, oxfilé, kantareller, torkad tomat, vitlök.",
        "img": "assets/images/dish-1.jpg"
      },
      {
        "id": "ms-49-vulkan-mozzarella",
        "name": "49. Vulkan (Mozzarella)",
        "price": 150,
        "desc": "Kebabkött, champinjoner, bacon, skinka, lök, sallad, salami, pepperoni, strips.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "ms-50-pizzatavling-2022",
        "name": "50. Pizzatävling 2022",
        "price": 150,
        "desc": "Kantareller, oxfilé, mozzarellaost, napoli mixsallad.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "ms-51-vegana",
        "name": "51. Vegana",
        "price": 150,
        "desc": "Soltorkade tomater, falafel, sallad, tomat, gurka, lök, veganost, vegansås.",
        "img": "assets/images/pizza-margherita.jpg"
      }
    ]
  },
  {
    "id": "kebab-falafel",
    "label": "Kebab, Kyckling & Falafel",
    "desc": "Välj fläsk- eller nötkött samt husets hemliga småländska såser.",
    "optGroup": "kebab",
    "items": [
      {
        "id": "ms-52-kebab-i-brod-flask-not",
        "name": "52. Kebab i bröd (Fläsk/Nöt)",
        "price": 120,
        "desc": "Kebabkött, sallad, tomat, lök, gurka, pepperoni, sås.",
        "img": "assets/images/kebab-brod.jpg"
      },
      {
        "id": "ms-53-giros-kebab",
        "name": "53. Giros kebab",
        "price": 120,
        "desc": "Kebabkött, sallad, tomat, gurka, pepperoni, fetaost, sås.",
        "img": "assets/images/kebab-brod.jpg"
      },
      {
        "id": "ms-54-kebabrulle",
        "name": "54. Kebabrulle",
        "price": 120,
        "desc": "Kebabkött, sallad, tomat, lök, gurka, pepperoni, sås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "ms-55-kebabtallrik",
        "name": "55. Kebabtallrik",
        "price": 120,
        "desc": "Kebabkött, sallad, tomat, gurka, lök, pepperoni, strips, sås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "ms-56-vikingrulle",
        "name": "56. Vikingrulle",
        "price": 125,
        "desc": "Kebabkött, sallad, tomat, gurka, lök, pepperoni, strips, sås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "ms-58-kyckling-med-brod-rulle-tallrik",
        "name": "58. Kyckling med bröd / rulle / tallrik",
        "price": 120,
        "desc": "Kyckling, sallad, tomat, lök, gurka & sås (Tallrik med strips/ris).",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "ms-61-kycklingrulle-special",
        "name": "61. Kycklingrulle Special",
        "price": 125,
        "desc": "Kyckling, sallad, tomat, lök, gurka, strips, sås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "ms-69-71-falafelrulle-i-brod-tallrik",
        "name": "69–71. Falafelrulle / i bröd / Tallrik",
        "price": 110,
        "desc": "Falafel, sallad, tomat, gurka, lök, pepperoni & sås.",
        "img": "assets/images/falafel.jpg"
      }
    ]
  },
  {
    "id": "grill-chicken",
    "label": "Sallad, Grill & Crispy Chicken",
    "desc": "Hembakat bröd till salladerna, saftiga schnitzlar och Taste It Crispy Chicken.",
    "optGroup": "sallad",
    "items": [
      {
        "id": "ms-62-kebabsallad",
        "name": "62. Kebabsallad",
        "price": 120,
        "desc": "Inkl. hembakat bröd & valfri sås (kebab/vitlök/chilimajo).",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "ms-63-kycklingsallad",
        "name": "63. Kycklingsallad",
        "price": 120,
        "desc": "Kyckling, paprika, majs, champinjoner, bröd & sås.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "ms-66-68-rak-skaldjurs-eller-fetaostsallad",
        "name": "66–68. Räk-, Skaldjurs- eller Fetaostsallad",
        "price": 120,
        "desc": "Inkl. hembakat bröd & valfri sås.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "ms-73-74-hamburgare-150-g-tallrik",
        "name": "73–74. Hamburgare 150 g / Tallrik",
        "price": 80,
        "desc": "Med strips: 95 kr. Bröd, sallad, tomat, lök, dressing.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "ms-75-notfarsbiff",
        "name": "75. Nötfärsbiff",
        "price": 110,
        "desc": "Klyftpotatis, wokgrönsaker och persiljesmör.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "ms-76-jatteschnitzel",
        "name": "76. Jätteschnitzel",
        "price": 115,
        "desc": "Klyftpotatis, wokgrönsaker och hemlagad bearnaisesås.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "ms-taste-it-crispy-chicken-wings-pommes",
        "name": "Taste It Crispy Chicken / Wings + Pommes",
        "price": 89,
        "desc": "4 st friterade kycklingfiléer eller 10 st buffalo wings inkl. dipp & pommes.",
        "img": "assets/images/chicken-box.jpg"
      },
      {
        "id": "ms-share-it-crispy-chicken-wings-6-16-st",
        "name": "Share It Crispy Chicken / Wings (6/16 st)",
        "price": 129,
        "desc": "Inkl. två dippar & pommes frites.",
        "img": "assets/images/chicken-box.jpg"
      },
      {
        "id": "ms-all-in-chicken-meny",
        "name": "All In Chicken Meny",
        "price": 149,
        "desc": "Valfri kyckling, dipp, pommes, 4 chili cheese, 4 onionrings & 33 cl dricka.",
        "img": "assets/images/chicken-box.jpg"
      },
      {
        "id": "ms-sides-4-st-onionrings-chili-cheese-fries",
        "name": "Sides (4 st Onionrings / Chili cheese / Fries)",
        "price": 29,
        "desc": "Krispiga sides till din beställning.",
        "img": "assets/images/chili-cheese.jpg"
      },
      {
        "id": "ms-lask-33-cl-50-cl-2l",
        "name": "Läsk 33 cl / 50 cl / 2L",
        "price": 25,
        "desc": "33 cl 25 kr · 50 cl 30 kr · 2L 45 kr.",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "maistro_pizza": [
    {
      "label": "Storlek & Botten",
      "type": "radio",
      "choices": [
        {
          "label": "Normal storlek",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Familjepizza",
          "price": 175
        },
        {
          "label": "Glutenfri pizzabotten",
          "price": 35
        },
        {
          "label": "Veganost / Laktosfri",
          "price": 20
        }
      ]
    },
    {
      "label": "Såser (10 kr / st)",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fresh Garlic",
          "price": 10
        },
        {
          "label": "Creamy Cheddar",
          "price": 10
        },
        {
          "label": "Must Have Bearnaise",
          "price": 10
        },
        {
          "label": "Hot Chipotle / Hemlig kebabsås",
          "price": 10
        }
      ]
    }
  ],
  "kebab": [
    {
      "label": "Val av sås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild sås",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Blandad sås (mild + stark)",
          "price": 0
        },
        {
          "label": "Vitlökssås",
          "price": 0
        },
        {
          "label": "Stark sås",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fårost / fetaost",
          "price": 15
        },
        {
          "label": "Extra kött",
          "price": 30
        },
        {
          "label": "Peperoni & feferoni extra",
          "price": 10
        }
      ]
    }
  ],
  "sallad": [
    {
      "label": "Välj dressing (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Vitlöksdressing",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Kebabsås mild",
          "price": 0
        },
        {
          "label": "Rhode Island",
          "price": 0
        },
        {
          "label": "Olivolja & vinäger",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Nybakat bröd (extra)",
          "price": 15
        },
        {
          "label": "Fetaost",
          "price": 15
        }
      ]
    }
  ]
};

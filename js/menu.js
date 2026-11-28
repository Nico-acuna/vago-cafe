/* ============================================================
   MENÚ DE VAGO CAFÉ — editá precios y productos acá.
   Formato de cada ítem: [nombre, precio, descripción]
   - precio puede ser un número o una lista de variantes:
     [["Simple", 16500], ["Doble", 18500]]
   - descripción es opcional.
   Precios tomados de la carta (octubre 2026).
   ============================================================ */
const MENU_UPDATED = "octubre 2026";

const MENU = [
  {
    id: "cafeteria", name: "Cafetería",
    groups: [
      { name: "Café", items: [
        ["Espresso", 4500, "Shot de café."],
        ["Espresso doble", 5000, "2 shots de café."],
        ["Lungo", 4500, "Shot + 100ml de agua caliente."],
        ["Americano", 4500, "Shot + 60ml de agua caliente."],
        ["Americano doble", 5000, "2 shots + 140ml de agua caliente."],
        ["Macchiato", 4700, "Shot + espuma de leche."],
        ["Piccolo", 5800, "2 shots + 80ml de leche emulsionada."],
        ["Lágrima", 5500, "½ shot + 170ml de leche emulsionada."],
        ["Lágrima doble", 6100, "Shot + 270ml de leche emulsionada."],
        ["Latte", 6000, "Shot + 160ml de leche emulsionada."],
        ["Latte doble shot", 6800, "2 shots + 250ml de leche emulsionada."],
        ["Latte triple shot", 7300, "3 shots + 230ml de leche emulsionada."],
        ["Flat white", 6500, "2 shots + 140ml de leche emulsionada."],
        ["Flat extra shot", 6900, "3 shots + 120ml de leche emulsionada."],
        ["Capuccino", 6000, "Shot + 160ml de leche + cacao y/o canela."],
        ["Capuccino doble", 6900, "2 shots + 250ml de leche + cacao y/o canela."],
        ["Mocaccino", 7100, "Shot + 270ml de leche + cacao + Nutella."],
        ["Quadshot", 7800, "4 shots + 210ml de leche emulsionada."]
      ]},
      { name: "Filtrados", items: [
        ["Prensa francesa", 8200, "Cuerpo intenso y sabor marcado."],
        ["V60 Hario", 8200, "Equilibrado y delicado."],
        ["Chemex", 11900, "Suave y ligero, rinde para 2 tazas."]
      ]},
      { name: "Iced y especiales", items: [
        ["Iced americano", 5700],
        ["Iced latte", 6500],
        ["Iced flat white", 7500],
        ["Café de verano", 7300],
        ["Affogato", 9500],
        ["Milkshake", 9900, "Consultá sabores."],
        ["Frapuccino", 9900, "Con café."]
      ]},
      { name: "Matcha", items: [
        ["Matcha latte", 6600, "2g de matcha + 160ml de leche emulsionada."],
        ["Iced matcha latte", 7500, "2g de matcha + leche emulsionada + hielo."],
        ["Caramel matcha latte", 7600, "2g de matcha + 20g de caramelo + 160ml de leche emulsionada."],
        ["Iced caramel matcha latte", 8900, "2g de matcha + 20g de caramelo + leche emulsionada + hielo."]
      ]},
      { name: "Tés y chocolates", items: [
        ["Té", 7000, "English breakfast, Provence o Natalie’s. También como iced tea ;)"],
        ["Submarino", 6300, "4g de cacao + 260ml de leche + barra de chocolate Águila."],
        ["Chocolatada", 5900],
        ["Leche tibia", 4900]
      ]},
      { name: "Exprimidos y licuados", items: [
        ["Exprimido de naranja", 6400],
        ["Limonada · Pomelada", 6500],
        ["Limonada de maracuyá", 8500],
        ["Licuado de frutas", 7500],
        ["Licuado multifruta", 8500, "Con base de jugo de naranja."]
      ]}
    ],
    extras: [["Leche de almendras", 1500], ["Syrup avellana, caramelo o vainilla", 2500], ["Extra shot", 2000], ["Crema", 2000]]
  },
  {
    id: "pasteleria", name: "Pastelería",
    groups: [
      { name: "Tortas", items: [
        ["Bruce", 17500, "Densa de chocolate con dulce de leche y crema Bariloche."],
        ["Cheesecake con frutas finas patagónicas", 17500, "Cocido. Base de galletita, crema, queso crema, moras y frambuesas."],
        ["Torta vasca", 12900, "Cremosa, con brûlée, reducción de frutillas y frutilla fresca."],
        ["Torta vasca de dulce de leche", 12900, "Cremosa, con dulce de leche y salsa de chocolate negro."],
        ["Torta vasca de pistacho", 12900, "Cremosa, con pistacho y salsa de chocolate blanco."],
        ["Key lime pie", 10900, "Masa sablée, relleno de lima y cobertura de crema."],
        ["Lemon pie", 11200, "Base sablée, curd de limón y merengue italiano."],
        ["Marquise con frutas finas patagónicas", 13800, "Base aireada de chocolate, dulce de leche, crema y frutos rojos."],
        ["Tiramisú", 14500, "Cremoso, vainillas con café y cacao amargo."]
      ]},
      { name: "Laminados y bakery", note: "Masa madre y 100% manteca", items: [
        ["Medialuna", 3900],
        ["Medialuna rellena", [["Jamón y queso / Tomate y queso", 9200], ["Dulce de leche / Nutella", 8500], ["Pastelera", 7900], ["Pistacho", 9400]]],
        ["Croissant", 4900],
        ["Croissant relleno", [["Dulce de leche / Nutella", 9500], ["Pastelera", 8900], ["Pistacho", 10400]]],
        ["Croissant salado", [["Jamón y queso / Tomate y queso", 8600], ["Rúcula, cherry confitados, cebolla, queso y mayo de albahaca", 11900]]],
        ["Roll de canela", 7500],
        ["Chipá", 5100],
        ["Chipá relleno", 8900, "Jamón y queso o tomate y queso."]
      ]},
      { name: "Cookies", items: [
        ["Red velvet", 6900, "Base roja de cacao amargo y corazón de queso crema."],
        ["Pistacho", 6900, "Base de vainilla con chocolate blanco."],
        ["Choco y avellanas", 6900, "Chocolate belga semiamargo, avellanas y sal marina."],
        ["Tres chocolates", 6900, "Base de vainilla con chocolate semiamargo, con leche y blanco."],
        ["Salt caramel", 6900, "Base de vainilla con chips de chocolate semiamargo y caramelo salado."],
        ["Choco y naranja", 6900, "Base de chocolate con almendras y nueces."]
      ]},
      { name: "Budines y cuadrados", items: [
        ["Budín de banana", 7300, "Húmedo, con nueces y chocolate."],
        ["Budín de limón y amapolas", 6700, "Húmedo, con glasé de limón."],
        ["Budín choco orange", 7300, "Húmedo de naranja con chocolate y crumble crocante."],
        ["Carrot cake", 7900, "Zanahoria, nueces, canela y frosting con naranja."],
        ["Brownie de chocolate y nuez", 6300],
        ["Crumble de manzana", 8400, "Base sablée, manzanas caramelizadas y canela."]
      ]},
      { name: "Sin TACC", items: [
        ["Cuadrado de coco y dulce de leche", 10500],
        ["Cookie", 6000],
        ["Brownie", 9200],
        ["Alfajor marplatense", 7500],
        ["Budín de limón", 5700]
      ]}
    ],
    extras: [["Bocha de helado para cuadrado", 4600]]
  },
  {
    id: "brunch", name: "Brunch",
    groups: [
      { name: "Todo el día", items: [
        ["Tostón de palta", 15800, "El clásico ganador: palta, huevo a la plancha y queso finlandia sobre pan de molde, con papas rústicas."],
        ["Huevos revueltos", 15800, "Con panceta crocante, pan y papas rústicas."],
        ["Tostón de hongos", 15800, "Mix de hongos, hummus de garbanzos, pesto, perejil y limón sobre pan de molde, con papas rústicas."],
        ["French toast", 15800, "Torrejas de pan brioche con pastelera de chocolate blanco y frutos rojos."],
        ["Croque monsieur", 14900, "Brioche con queso gratinado, jamón y cremoso de papa, con papas rústicas."],
        ["Croque madame", 15900, "Como el monsieur, con huevo."],
        ["Tostadas con dips", 8100, "Dos dips a elección: queso crema, mermelada casera, dulce de leche, miel o manteca."],
        ["Yogurt con granola", 12900, "Yogur casero, frutas de estación y granola con frutos secos y semillas."],
        ["Ensalada de frutas", 8900, "Mix frutal en exprimido de naranja."]
      ]},
      { name: "Tostados y prensados", items: [
        ["Tostado en pan árabe", 12000, "Jamón y queso, tomate y queso o huevo y queso."],
        ["Tostado árabe completo", 15500, "Jamón, queso, huevo, tomate y palta."],
        ["Tostado pan de molde", 13300, "Jamón y queso, tomate y queso o huevo y queso."],
        ["Tostado pan de molde completo", 16700, "Jamón, queso, huevo, tomate y palta."],
        ["Chipá prensado", 15900, "Jamón y queso, tomate y queso o lomito y cheddar."]
      ]},
      { name: "Scones de queso", items: [
        ["Scon simple", 8200, "Queso fontina y provolone."],
        ["Scon relleno", 13500, "Jamón y queso o tomate y queso."],
        ["Scon de palta", 14900, "Palta, mayonesa de albahaca y huevos revueltos."],
        ["Scon de jamón crudo", 15400, "Jamón crudo, queso crema y ciboulette, cherry, rúcula y aceitunas negras."]
      ]}
    ],
    extras: [["Huevos revueltos", 3500], ["Palta", 3500], ["Jamón", 3500], ["Granola", 3800], ["Dip", 2000], ["Pan sin gluten", 4500]]
  },
  {
    id: "almuerzo", name: "Almuerzo",
    groups: [
      { name: "Platos", items: [
        ["Lomo al plato", 22000, "Con papas rústicas y ensalada de verdes, encurtidos y tomates confitados."],
        ["Vacío con reducción de vino tinto", 23000, "Con papas rústicas y ensalada de verdes, encurtidos y tomates confitados."],
        ["Milanesa de carne, pollo o veggie", 20700, "Con puré mixto."],
        ["Milanesa napolitana", 21800, "De carne, pollo o veggie, con puré mixto."],
        ["Ensalada Vaga", 18000, "Verdes, encurtidos, tomate, legumbres, manzana verde, huevo soft con semillas y dip de mostaza y miel."],
        ["Ensalada Caesar", 18900, "Verdes, croûtons, panceta, pollo marinado y salsa caesar."],
        ["Quesadillas de pollo", 19000, "Pollo con verduras salteadas y queso, con papas rústicas y ensalada."],
        ["Pechuga de pollo", 18500, "Marinada con limón, romero, pimienta y sal, con ensalada."],
        ["Sándwich de pollo tonato", 18500, "Pollo grillado, lechuga, tomate y salsa caesar en pan de campo, con papas rústicas."],
        ["Sándwich de lomito y cheddar", 18500, "Lomito encurtido, cheddar derretido y huevo a la sartén en brioche, con papas rústicas."],
        ["Club sándwich", 18500, "Pollo, jamón, queso, lechuga, tomate y moztanesa en pan de campo, con papas rústicas."]
      ]},
      { name: "Hamburguesas", note: "Solo fines de semana", items: [
        ["Clásica", [["Simple", 16500], ["Doble", 18500]], "Carne, doble cheddar, lechuga, tomate, pepinos encurtidos y salsa mil islas."],
        ["Sweet onion", [["Simple", 17000], ["Doble", 19000]], "Carne, doble cheddar, cebolla caramelizada y panceta."],
        ["Cheeseburger", [["Simple", 14500], ["Doble", 16500]], "Carne, doble cheddar y salsa mil islas."]
      ]},
      { name: "Helados", note: "Dulce de leche, pistacho, chocolate, vainilla y americana", items: [
        ["Capelina (3 bochas)", 7500],
        ["1 kg", 22000],
        ["½ kg", 15000],
        ["¼ kg", 8500],
        ["Adicional saborizante", 2500, "Pistacho, vainilla, caramelo o avellana."]
      ]},
      { name: "Para tomar", items: [
        ["Agua con o sin gas", 4200],
        ["Agua saborizada", 4200],
        ["Gaseosa", 4200],
        ["Vino Turbio / Zorzal", 25400],
        ["Cerveza Strange", [["Rubia / Negra", 8600], ["Roja", 9000], ["Lupuladas", 10400]]],
        ["Cerveza Goyeneche", [["Golden", 6200], ["Scottish", 6300], ["APA / IPA", 7200], ["NEIPA", 9000]]]
      ]}
    ]
  },
  {
    id: "verano", name: "Carta de verano",
    groups: [
      { name: "Para el calor", items: [
        ["Cold brew", 7300, "Café infusionado en frío, almíbar de naranja y un toque cítrico de naranja fresca."],
        ["Strawberry matcha latte", 7000, "Matcha, frutilla y leche emulsionada con hielo."],
        ["Strawberry iced latte", 6900, "Espresso, frutilla y leche fría sobre hielo."],
        ["Affobrownie", 9900, "Helado de americana, brownie y espresso recién hecho."],
        ["Cookie Dream", 12000, "Cookie de tres chocolates, helado de americana y salsa de chocolate."]
      ]}
    ]
  }
];

/* Menú del día: plato + bebida + café o helado (lunes a viernes) */
const MENU_DEL_DIA = {
  1: [["Wrap con papas", "Veggie · Pollo · Palta"], ["Sándwich de milanesa con papas", "Veggie · Pollo · Carne"], ["Pastas", "Tagliatelles · Sorrentinos"]],
  2: [["Quesadillas de carne con papas y ensalada"], ["Focaccia con papas", "Lomito · Capresse"], ["Ensalada mediterránea"]],
  3: [["Matambre a la pizza con ensalada"], ["Pizza individual", "Queso · Jamón y queso · Cebolla · Capresse"], ["Sándwich de bondiola con papas"]],
  4: [["Ensalada Roque"], ["Sándwich serrano con papas"], ["Wrap de carne con papas"]],
  5: [["Sándwich de lomo con papas"], ["Chipá de bondiola con ensalada"], ["Bagel con papas", "Cheddar, panceta y huevo · Palta, huevo revuelto y queso crema"]]
};

const COMBO = {
  name: "Para dos vagos", price: 52000,
  desc: "Dos lattes dobles, dos bruschettas saladas, tostadas con dips, dos medialunas, scon de queso, cookie y porción de torta a elección."
};

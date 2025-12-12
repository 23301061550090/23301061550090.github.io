// Datos de ejemplo (puedes reemplazarlos/añadir más)
const PRODUCTS = [
    { id: "p1", title: "Labial Dior ", price: 1250.00, category: "Belleza/Cuidado Personal", img: "https://damarbeauty.com/cdn/shop/files/1DEC5A61-A3A9-4946-842A-CF8B4CE4F41E.webp?v=1735266756&width=1445" },
    { id: "p2", title: "Sombras Dior", price: 1200, category: "Belleza/Cuidado Personal", img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ27fLvfmWIr22c_3F5735ssgcjmHuIpfogmEOjCWElu4JzhoGRLW1gNvti-W0KTwLbmvGcx6YV0DQfV48djoI22zbF0knK53iveHgxmkfkpGOtFSWEjZao5w" },
    { id: "p3", title: "Colchon", price: 1924, category: "Hogar/Muebles", img: "https://http2.mlstatic.com/D_NQ_NP_2X_622828-MLM96880879302_112025-F.webp" },
    { id: "p4", title: "Almohada", price: 299, category: "Hogar/Muebles", img: "https://m.media-amazon.com/images/I/51sz9K1UN2L._AC_SY300_SX300_QL70_ML2_.jpg" },
    { id: "p5", title: "Juego De Sartenes", price: 800, category: "Hogar/Muebles", img: "https://http2.mlstatic.com/D_NQ_NP_2X_869361-MLA95650385172_102025-F.webp" },
    { id: "p6", title: "Bloqueador Solar", price: 500, category: "Belleza/Cuidado Personal", img: "https://http2.mlstatic.com/D_NQ_NP_2X_724999-MLM97904230030_112025-F.webp" },
    { id: "p7", title: "Rallador", price: 399, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/37781151.jpg" },
    { id: "p8", title: "Arrocera eléctrica", price: 835, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1177910232.jpg" },
    { id: "p9", title: "Espejo", price: 399, category: "Hogar/Muebles", img: "https://ss161.liverpool.com.mx/xl/1160517456.jpg"},
    { id: "p10", title: "Telefono Samsung Galaxy", price: 18085, category: "Tecnologia", img:"https://http2.mlstatic.com/D_NQ_NP_2X_798899-MLA95674669428_102025-F.webp"},
    { id: "p11", title: "Audífonos ",price: 6899, category: "Tecnologia", img:"https://ss630.liverpool.com.mx/xl/1143620561.jpg"},
    { id: "p12", title: "Laptop",price: 3559, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1175126372.jpg"},
    { id: "p13", title: "Tablet ",price: 2999, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1187359046.jpg"},
    { id: "p14", title: "Teclado ",price: 350, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1095455642.jpg"},
    { id: "p15", title: "Base de maquillaje líquida Studio Fix Spf 15 mate",price: 585, category: "Belleza/Cuidado Personal", img: "https://ss702.liverpool.com.mx/xl/1152704239.jpg"},
    { id: "p16", title: "Limpiador facial para acné",price: 559, category: "Belleza/Cuidado Personal", img: "https://ss704.liverpool.com.mx/xl/1071757613.jpg"},
    { id: "p17", title: "Eau de parfum Miss Dior para mujer",price: 4800, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1115007820.jpg"},
    { id: "p18", title: "Eau de parfum Miss Dior Essence para mujer",price: 4460, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1183428299.jpg"},
    { id: "p19", title: "Crema para rostro y cuerpo recomendada para hidratar día y noche Moisturising Cream Cerave Hidratantes todo tipo piel",price: 499, category: "Belleza/Cuidado Personal", img: "https://ss704.liverpool.com.mx/xl/1071756218.jpg"},
    { id: "p20", title: "Sérum hidratante Hyalu B5 todo tipo piel",price: 1129, category: "Belleza/Cuidado Personal", img: "https://ss704.liverpool.com.mx/xl/1067795543.jpg"},
    { id: "p21", title: "Limpiador facial Purifying Foaming Gel Effaclar para purificar",price: 760, category: "Belleza/Cuidado Personal", img: "https://ss704.liverpool.com.mx/xl/1017977284.jpg"},
    { id: "p22", title: "Alaciadora corrale placas de nano cerámica",price: 11049, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1137694782_2p.jpg"},
    { id: "p23", title: "Eau de parfum Good Girl para mujer",price: 2730, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1108256474.jpg"},
    { id: "p24", title: "Sala modular Alina",price: 30499, category: "Hogar/Muebles", img: "https://ss101.liverpool.com.mx/xl/1117691990.jpg"},
    { id: "p25", title: "Columpio de jardín",price: 6599, category: "Hogar/Muebles", img: "https://ss116.liverpool.com.mx/xl/1140157810.jpg"},
    { id: "p26", title: "Estufa",price: 23320, category: "Hogar/Muebles", img: "https://ss634.liverpool.com.mx/xl/1133366501.jpg"},
    { id: "p27", title: "Reclinable Luis Bonded de poliéster",price: 11099, category: "Hogar/Muebles", img: "https://ss101.liverpool.com.mx/xl/1097269919.jpg"},
    { id: "p28", title: "Mesa para Tv Reims de aglomerado y madera",price: 2999, category: "Hogar/Muebles", img: "https://ss101.liverpool.com.mx/xl/1153615191.jpg"},
    { id: "p29", title: "Mueble de tv Luján Negro de MDP",price: 2199, category: "Hogar/Muebles", img: "https://ss101.liverpool.com.mx/xl/1171292308.jpg"},
    { id: "p30", title: "Mueble para baño Ixtapa de MDF armable",price: 1878, category: "Hogar/Muebles", img: "https://ss351.liverpool.com.mx/xl/1160468722.jpg"},
    { id: "p31", title: "Mueble para baño Premium de melamina armable",price: 2899, category: "Hogar/Muebles", img: "https://ss351.liverpool.com.mx/xl/1177489243.jpg"},
    { id: "p32", title: "Mueble para baño Argel",price: 14699, category: "Hogar/Muebles", img: "https://ss351.liverpool.com.mx/xl/1183378691.jpg"},
    { id: "p33", title: "Taza de baño",price: 4094, category: "Hogar/Muebles", img: "https://ss635.liverpool.com.mx/xl/1122447860.jpg"},
    { id: "p34", title: "Lámpara colgante Incandescente y LED 3 piezas",price: 1612, category: "Hogar/Muebles", img: "https://ss343.liverpool.com.mx/xl/1162156272.jpg"},
    { id: "p35", title: "Armario con 8 Puertas A22 Modelo 82060-105 color Ébano Touch",price: 6999, category: "Hogar/Muebles", img: "https://ss398.liverpool.com.mx/xl/1101613981.jpg"},
    { id: "p36", title: "Escritorio",price: 5854, category: "Hogar/Muebles", img: "https://ss101.liverpool.com.mx/xl/1105115292.jpg"},
    { id: "p37", title: "Escritorio Fenix Clásico",price: 2529, category: "Hogar/Muebles", img: "https://ss101.liverpool.com.mx/xl/1088074595.jpg"},
    { id: "p38", title: "Funda para Samsung Vaca Animal Print",price: 519, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1119667638.jpg"},
    { id: "p39", title: "Funda para Samsung Mariposas Monarca",price: 519, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1126865054.jpg"},
    { id: "p40", title: "Funda para Samsung Mariposas con Manchas",price: 519, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1126866689.jpg"},
    { id: "p41", title: "Croqueta de Salmón para perro etapa adulto Raza pequeña",price: 340, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1071869067.jpg"},
    { id: "p42", title: "Croqueta de Carne con pollo para perro etapa adulto",price: 283, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1071868516.jpg"},
    { id: "p43", title: "Croqueta de Carne con pollo para perro etapa senior",price: 443, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1071878015.jpg"},
    { id: "p44", title: "Cama para perro",price: 479, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1151574129.jpg"},
    { id: "p45", title: "Casa para perro",price: 1199, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1102244709.jpg"},
    { id: "p46", title: "Croqueta de Pollo para perro etapa cachorro",price: 346, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1102646815.jpg"},
    { id: "p47", title: "Vestido para perro",price: 99, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1167136512.jpg"},
    { id: "p48", title: "Suéter para perro y gato Ugly Renos",price: 99, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1175312109.jpg"},
    { id: "p49", title: "Chaleco para perro Doble",price: 199, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1175905487.jpg"},
    { id: "p50", title: "Suéter para perro",price: 199, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1175035890.jpg"},
    { id: "p51", title: "Playera para perro",price: 53, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1167037956.jpg"},
    { id: "p52", title: "Chamarra para perro",price: 519, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1184435850.jpg"},
    { id: "p53", title: "Suéter para perro Mascotas",price: 490, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1181965028.jpg"},
    { id: "p54", title: "Sudadera para perro Maypet",price: 499, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1161265850.jpg"},
    { id: "p55", title: "Pañuelo para perro",price: 40, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1166194705.jpg"},
    { id: "p56", title: "Kit de 3 bandanas artesanales doble vista para Perro",price: 600, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1108605835.jpg"},
    { id: "p57", title: "Casa para perro",price: 1499, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1189380042.jpg"},
    { id: "p58", title: "Casa para perro",price: 999, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1189408516.jpg"},
    { id: "p59", title: "Casa para perro y gato",price: 1108, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1150316339.jpg"},
    { id: "p60", title: "Premio de atún y salmón para gato",price: 767, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1172289921.jpg"},
    { id: "p61", title: "Croqueta de Salmón para gato etapa adulto",price: 522, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1081669413.jpg"},
    { id: "p62", title: "Premio cuidado digestivo para gato 56 g",price: 71, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1172289947.jpg"},
    { id: "p63", title: "Croqueta de Pollo para gato etapa adulto",price: 289, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1091953079.jpg"},
    { id: "p64", title: "Croqueta de Pollo para gato etapa cachorro",price: 298, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1081670128.jpg"},
    { id: "p65", title: "Croqueta para gato etapa senior contenido 150 g",price: 589, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1160051473.jpg"},
    { id: "p66", title: "Premio de atún para gato",price: 71, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1147957374.jpg"},
    { id: "p67", title: "Premio de salmón para gato",price: 71, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1147957391.jpg"},
    { id: "p68", title: "Premio de atún y salmón para gato 56 g",price: 71, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1157972355.jpg"},
    { id: "p69", title: "Premio de atún y salmón para gato",price: 499, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1170997952.jpg"},
    { id: "p70", title: "Alimento húmedo de Pescado para gato etapa adulto contenido 400 g",price: 189, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1100689398.jpg"},
    { id: "p71", title: "Alimento húmedo de Pavo para gato etapa adulto contenido 85 g",price: 499, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1104432103.jpg"},
    { id: "p72", title: "Mueble rascador para gato",price: 1099, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1135220350.jpg"},
    { id: "p73", title: "Rascador para gato",price: 2199, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1179736205.jpg"},
    { id: "p74", title: "Rascador para gato Matchi",price: 1600, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1146466636.jpg"},
    { id: "p75", title: "Mueble rascador para gato",price: 1799, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1146222753.jpg"},
    { id: "p76", title: "Rascador para gato",price: 1889, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1146466644.jpg"},
    { id: "p77", title: "Rascador para gato Matchi",price: 1399, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1146466661.jpg"},
    { id: "p78", title: "Rascador para gato",price: 1989, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1146466652.jpg"},
    { id: "p79", title: "Cama para gato",price: 499, category: "Mascotas", img: "https://ss111.liverpool.com.mx/xl/1172176123.jpg"},
    { id: "p80", title: "Rascador para gato",price: 599, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1174230371.jpg"},
    { id: "p81", title: "Transportadora para Gato",price: 350, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1109862726.jpg"},
    { id: "p82", title: "Transportadora para mascota",price: 893, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1174140096.jpg"},
    { id: "p83", title: "Arena",price: 450, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1169743335.jpg"},
    { id: "p84", title: "Arenero para gato",price: 1199, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1188121451.jpg"},
    { id: "p85", title: "Set arena",price: 350, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1171795237.jpg"},
    { id: "p86", title: "Pala para arenero para gato",price: 79, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1162826995.jpg"},
    { id: "p87", title: "Jaula Berna para Ave",price: 499, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1103181034.jpg"},
    { id: "p88", title: "Pecera de vidrio 12 litros",price: 1916, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1172886511.jpg"},
    { id: "p89", title: "Semillas para conejo todas las etapas contenido 1 kg",price: 499, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1171147553.jpg"},
    { id: "p90", title:  "Repelente para Mascotas 500 ml",price: 199, category:"Mascotas",img: "https://ss345.liverpool.com.mx/xl/1035425060.jpg"},
    { id: "p91", title: "Chamarra acolchada para mujer",price: 1424, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1185096226.jpg"},
    { id: "p92", title: "Chamarra casual impermeable para mujer",price: 999, category: "Novedades para mujer", img: "https://ss545.liverpool.com.mx/xl/1187324366.jpg"},
    { id: "p93", title: "Chamarra para mujer",price: 549, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1175331791.jpg"},
    { id: "p94", title: "Chamarra de piel para mujer",price: 3432, category: "Novedades para mujer", img: "https://ss545.liverpool.com.mx/xl/1186941302.jpg"},
    { id: "p95", title: "Chamarra acolchada para mujer",price: 499, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1179399373.jpg"},
    { id: "p96", title: "Chamarra para mujer",price: 1274, category: "Novedades para mujer", img: "https://ss545.liverpool.com.mx/xl/1181954341.jpg"},
    { id: "p97", title: "Chamarra Bomber para mujer",price: 974, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1172254957.jpg"},
    { id: "p98", title: "Chamarra casual para mujer",price: 799, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1182123494.jpg"},
    { id: "p99", title: "Suéter cuello alto para mujer",price: 899, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181487924.jpg"},
    { id: "p100", title: "Suéter cuello camisero para mujer",price: 1199, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181486774.jpg"},
    { id: "p101", title: "Falda Miro a la cintura",price: 899, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181485905.jpg"},
    { id: "p102", title: "Falda midi Miro a la cintura",price: 1124, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181485841.jpg"},
    { id: "p103", title: "Suéter cuello camisero para mujer",price: 899, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181488327.jpg"},
    { id: "p104", title: "Suéter cuello V para mujer",price: 1000, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1179116910.jpg"},
    { id: "p105", title: "Suéter cuello redondo para mujer",price: 1259, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1178234412_3p.jpg"},
    { id: "p106", title: "Suéter cuello redondo para mujer",price: 1999, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1185368377.jpg"},
    { id: "p107", title: "Suéter cuello alto para mujer",price: 999, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181487860.jpg"},
    { id: "p108", title: "Chamarra casual para mujer",price: 997, category: "Novedades para mujer", img: "https://ss545.liverpool.com.mx/xl/1174887779.jpg"},
    { id: "p109", title: "Pantalón Relaxed amplio para mujer",price: 1247, category: "Novedades para mujer", img: "https://ss555.liverpool.com.mx/xl/1181545576.jpg"},
    { id: "p110", title: "Tenis para mujer",price: 2699, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1172437679.jpg"},
    { id: "p111", title: "Tenis para entrenamiento advantage 2.0 de mujer",price: 699, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1155147166.jpg"},
    { id: "p112", title: "Tenis para mujer",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1148841481.jpg"},
    { id: "p113", title: "Tenis 373 para mujer",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1180716202.jpg"},
    { id: "p114", title: "Tenis Wgastray para mujer",price: 1999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1146519680.jpg"},
    { id: "p115", title: "Tenis para mujer",price: 1999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1158929429.jpg"},
    { id: "p116", title: "Tenis Lite Racer de mujer",price: 1888, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1178500678.jpg"},
    { id: "p117", title: "Tenis Lerond para mujer",price: 1888, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1146492301.jpg"},
    { id: "p118", title: "Tenis para mujer",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1148635016.jpg"},
    { id: "p119", title: "Tenis para mujer",price: 1000, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1168875623.jpg"},
    { id: "p120", title: "Tenis Nike Court Vision de mujer casual",price: 2999, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1109935804.jpg"},
    { id: "p121", title: "Tenis Nike Air Max Nuaxis de mujer",price: 800, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1146855108.jpg"},
    { id: "p122", title: "Tenis de piel Gamma Force de mujer",price: 1999, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1169822108.jpg"},
    { id: "p123", title: "Tenis de piel para mujer",price: 2000, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1169920665.jpg"},
    { id: "p124", title: "Tenis de mujer",price: 888, category: "Novedades para mujer", img: "https://ss203.liverpool.com.mx/xl/1107499845.jpg"},
    { id: "p125", title: "Tenis para mujer",price: 1000, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1184134205.jpg"},
    { id: "p126", title: "Tenis para mujer",price: 1500, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1152430244.jpg"},
    { id: "p127", title: "Bota arriba del tobillo eslovaquia giovanna c para mujer",price: 743, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1189088988.jpg"},
    { id: "p128", title: "Bota abajo de la rodilla Anne Klein para mujer",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1160780348.jpg"},
    { id: "p129", title: "Botín arriba del tobillo para mujer",price: 1989, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1170197328.jpg"},
    { id: "p130", title: "Botín arriba del tobillo para mujer",price: 1999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1183484353.jpg"},
    { id: "p131", title: "Botín arriba del tobillo para mujer",price: 1998, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1147001394.jpg"},
    { id: "p132", title: "Botín al tobillo para mujer",price: 1998, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1189002561.jpg"},
    { id: "p133", title: "Botín arriba del tobillo eslovaquia ryna para mujer",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1187957911.jpg"},
    { id: "p134", title: "Bota arriba del tobillo para mujer",price: 2000, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1189115977.jpg"},
    { id: "p135", title: "Botín arriba del tobillo Wenaresi para mujer",price: 2300, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1167155029.jpg"},
    { id: "p136", title: "Botín arriba del tobillo para mujer",price: 2300, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1180339352.jpg"},
    { id: "p137", title: "Zapato Walki Shoes para mujer",price: 1299, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1143594447.jpg"},
    { id: "p138", title: "Zapato para mujer",price: 2000, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1180667535.jpg"},
    { id: "p139", title: "Botín al tobillo para mujer",price: 2000, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1185293765.jpg"},
    { id: "p140", title: "Zapatilla piel vegana Miranda",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1185477289.jpg"},
    { id: "p141", title: "Zapatilla Holliday",price: 2333, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1185450651.jpg"},
    { id: "p142", title: "Zapatilla",price: 2000, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1130780314.jpg"},
    { id: "p143", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1175512167.jpg"},
    { id: "p144", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1139280047.jpg"},
    { id: "p145", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1176389032.jpg"},
    { id: "p146", title: "Zapatill",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1176390731.jpg"},
    { id: "p147", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1182681144.jpg"},
    { id: "p148", title: "Zapatilla Londres",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1179288750.jpg"},
    { id: "p149", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1189411096.jpg"},
    { id: "p150", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1184074989.jpg"},
    { id: "p151", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1177960337.jpg"},
    { id: "p152", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1178689505.jpg"},
    { id: "p153", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1183388203.jpg"},
    { id: "p154", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1164569311.jpg"},
    { id: "p155", title: "Zapatilla de piel",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1151533708.jpg"},
    { id: "p156", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1182687304.jpg"},
    { id: "p157", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1173921914.jpg"},
    { id: "p158", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1176336681.jpg"},
    { id: "p159", title: "Zapatilla",price: 2999, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1177832126.jpg"},
    { id: "p160", title: "Zapatilla",price: 900, category: "Novedades para mujer", img: "https://ss550.liverpool.com.mx/xl/1181862056.jpg"},
    { id: "p161", title: "Zapatillas New York",price: 4000, category: "Novedades para mujer", img: "https://ss377.liverpool.com.mx/xl/1170627179.jpg"},
    { id: "p162", title: "Vestido largo de fiesta escote medio",price: 1999, category: "Novedades para mujer", img: "https://ss510.liverpool.com.mx/xl/1177141573.jpg"},
    { id: "p163", title: "Vestido ",price: 999, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/3459748d-d7ad-48c6-b188-3b7340139b4c.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p164", title: "Vestido",price: 999, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/44704555-60bf-47f9-9d25-c89e0baacc5c.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p165", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/32306bb9-be08-4153-97ba-310a1ffbe5d8.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p166", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/09d561fe-7f19-4ee6-9677-54c22c65ed7f.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p167", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/1cf2c793172943737d8d5e5121b53eda.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p168", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/ec934fe99ff30057f7fe483afa306a0a.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p169", title: "Vestido",price: 300, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/b484b4b9-49fd-4d45-a2a6-a5c13c4763cf.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p170", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/af160e409bd971dd4ee8c28279721b6e.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p171", title: "Vestido",price: 600, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/565f01d5a9c32f741bb203314f1f1560.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p172", title: "Vestido",price: 350, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/4c3a5743-0403-448a-ad98-4cc83c007117.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p173", title: "Vestido",price: 500, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/052f24bb-4acd-4dd8-9ce3-c72f8f3a4e3a.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p174", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/2d51f2b02361846a2906b7e86f9daf66.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p175", title: "Vestido",price: 340, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/9deb0392-3f37-446f-968e-eb397ee57d9e.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p176", title: "Vestido",price: 400, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/9190e887921f186e7157555c0ea4d20d.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p177", title: "Corset ",price: 720, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/e6a7e4c579694f83693a2a4b610e3398.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p178", title: "Vestido de Tweed Rosa",price: 600, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/9d9f1dba-12f7-443a-b13b-e2934008b8a7.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p179", title: "Vestido",price: 800, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fmket/5991abac320f0958ba3b6776685ab742.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p180", title: "Vestido",price: 900, category: "Novedades para mujer", img: "https://img.kwcdn.com/local-goods-image-g/201365d2574/3a0a16d8-80a8-42ca-a37b-41fc540c3e57_1340x1787.jpeg.format.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p181", title: "Vestido",price: 500, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/6b4000a5-24ac-4e38-b54e-af0df5dfa177.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p182", title: "Vestido",price: 899, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/2fccb425-d761-412b-8efc-fdafdf457b86.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p183", title: "Vestido",price: 840, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/757c8563-3d75-4ae0-b98b-6b64f12f8057.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p184", title: "Vestido",price: 900, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/6f198071-c2dc-4f1a-82d0-b3754edd4795.jpg?imageView2/2/w/800/q/70/format/avif"},
    { id: "p185", title: "Bolsa",price: 899, category: "Novedades para mujer", img: "https://ss511.liverpool.com.mx/xl/1189501591.jpg"},
    { id: "p186", title: "Bolsa",price: 870, category: "Novedades para mujer", img: "https://ss511.liverpool.com.mx/xl/1159931494.jpg.jpg"},
    { id: "p187", title: "Bolsa",price: 810, category: "Novedades para mujer", img: "https://ss511.liverpool.com.mx/xl/1181795375.jpg"},
    { id: "p188", title: "Cartera",price: 870, category: "Novedades para mujer", img: "https://ss511.liverpool.com.mx/xl/1170858359.jpg"},
    { id: "p189", title: "Cartera",price: 870, category: "Novedades para mujer", img: "https://ss511.liverpool.com.mx/xl/1168305709.jpg"},
    { id: "p190", title: "Cinturon de piel",price: 1699, category: "Novedades para mujer", img: "https://ss514.liverpool.com.mx/xl/1181882866.jpg"},
    { id: "p191", title: "Jeans ",price: 699, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1168544096.jpg"},
    { id: "p192", title: "Jeans ",price: 1699, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1180142648.jpg"},
    { id: "p193", title: "Plato para perro ",price: 179, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1159166887.jpg"},
    { id: "p194", title: "Juguete para perro ",price: 179, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1102774236.jpg"},
    { id: "p195", title: "Tenis  ",price: 1000, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1101945347.jpg"},
    { id: "p196", title: "Tenis ",price: 1000, category: "Novedades para hombre", img: "https://ss203.liverpool.com.mx/xl/1169791857.jpg"},
    { id: "p197", title: "Tenis ",price: 179, category: "Novedades para hombre", img: "https://ss203.liverpool.com.mx/xl/1169921203.jpg"},
    { id: "p198", title: "Botas ",price: 3000, category: "Novedades para hombre", img: "https://ss203.liverpool.com.mx/xl/1147449049.jpg"},
    { id: "p199", title: " Botas",price: 3000, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1165541678.jpg"},
    { id: "p200", title: "Botas",price: 3000, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1178100463.jpg"},
    { id: "p201", title: "Camisa",price: 889, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1090524711.jpg"},
    { id: "p202", title: "Camisa ",price: 889, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1176311738.jpg"},
    { id: "p203", title: "Camisa",price: 899, category: "Novedades para hombre", img: "https://ss271.liverpool.com.mx/xl/1172394007.jpg"},
    { id: "p204", title: "Playera",price: 300, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1176182393.jpg"},
    { id: "p205", title: "Playera",price: 310, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1175828389.jpg"},
    { id: "p206", title: "Playera",price: 320, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1175828885.jpg"},
    { id: "p207", title: "Chamarra impermeable ",price: 1999, category: "Novedades para hombre", img: "https://ss271.liverpool.com.mx/xl/1145602455.jpg"},
    { id: "p208", title: "Chamarra casual capucha desmontable para hombre",price: 599, category: "Novedades para hombre", img: "https://ss271.liverpool.com.mx/xl/1160633022.jpg"},
    { id: "p209", title: "Chamarra denim de mezclilla con bolsillos para hombre",price: 599, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1186698271.jpg"},
    { id: "p210", title: "Jeans ",price: 1599, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1179031744.jpg"},
    { id: "p211", title: "Jeans",price: 1400, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1160444556.jpg"},
    { id: "p212", title: "Jeans ",price: 1999, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1161278013.jpg"},
    { id: "p213", title: "Zapatos ",price: 1100, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1082214029.jpg"},
    { id: "p214", title: "Zapatos ",price: 1100, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1152999352.jpg"},
    { id: "p215", title: "Zapatos ",price: 1500, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1186759270.jpg"},
    { id: "p216", title: "Zapatos ",price: 2400, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1171398688.jpg"},
    { id: "p217", title: "Zapatos ",price: 3000, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1182609206.jpg"},
    { id: "p218", title: "Zapatos ",price: 1566, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1177707542.jpg"},
    { id: "p219", title: "Zapatos ",price: 2000, category: "Novedades para hombre", img: "https://ss237.liverpool.com.mx/xl/1129557121.jpg"},
    { id: "p220", title: "Camisa casual de algodón manga larga para hombre ",price: 999, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1178912003.jpg"},
    { id: "p221", title: "Camisa ",price: 1100, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1173648398.jpg"},
    { id: "p222", title: "Playera tipo polo para hombre" ,price: 650, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1102772918.jpg"},
    { id: "p223", title: "Playera cuello redondo para hombre ",price: 800, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1179278928.jpg"},
    { id: "p224", title: "Playera",price: 1100, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1175829598.jpg"},
    { id: "p225", title: "Playera cuello redondo para hombre",price: 900, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1179705504.jpg"},
    { id: "p226", title: "Gorra ",price: 420, category: "Novedades para hombre", img: "https://ss213.liverpool.com.mx/xl/1169649045.jpg"},
    { id: "p227", title: "Gorra ",price: 400, category: "Novedades para hombre", img: "https://ss224.liverpool.com.mx/xl/1176825509.jpg"},
    { id: "p228", title: "Gorra",price: 999, category: "Novedades para hombre", img: "https://ss224.liverpool.com.mx/xl/1176826211.jpg"},
    { id: "p229", title: "iPhone 17 6.3 pulgadas Super Retina XDR",price: 19998, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1186092704.jpg"},
    { id: "p230", title: "Galaxy S25 FE Dynamic AMOLED 2X 6.7 pulgadas",price: 12999, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1183753564.jpg"},
    { id: "p231", title: "iPhone 16 Pro 6.3 pulgadas Super Retina XDR",price: 33498, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1163123777.jpg"},
    { id: "p232", title: "AirPods 4 inalámbricos",price: 4299, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1163564994_1p.jpg"},
    { id: "p233", title: "Laptop",price: 8799, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1172073081.jpg"},
    { id: "p234", title: "Laptop ",price: 5180, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1181288058.jpg"},
    { id: "p235", title: "Laptop ",price: 17999, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1182664924.jpg"},
    { id: "p236", title: "Laptop ",price: 19999, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1174004184.jpg"},
    { id: "p237", title: "Laptop ",price: 18399, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1189463851.jpg"},
    { id: "p238", title: "Laptop ",price: 45998, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1170110109.jpg"},
    { id: "p239", title: "Smartwatch Pixel watch 4 wifi unisex con GPS",price: 6399, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1181751050.jpg"},
    { id: "p240", title: "Smartwatch Xiaomi watch s4 41mm gold unisex con GPS",price: 4749, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1186882675.jpg"},
    { id: "p241", title: "Smartwatch Alexa Diamonds unisex con GPS",price: 1599, category: "Tecnologia", img: "https://ss632.liverpool.com.mx/xl/1171890132.jpg"},
    { id: "p242", title: "Cargador pared USB tipo C",price: 643, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1136770779.jpg"},
    { id: "p243", title: "Cargador Wireless USB tipo C",price: 1299, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1119488946.jpg"},
    { id: "p244", title: "Batería recargable 20000 mAh ST-A52448",price: 399, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1188344689.jpg"},
    { id: "p245", title: "Batería portátil 10000 mAh",price: 599, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1141303992.jpg"},
    { id: "p246", title: "Funda para Samsung de polipropileno",price: 249, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1170000877.jpg"},
    { id: "p247", title: "Funda para Samsung de plástico",price: 249, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1167493064.jpg"},
    { id: "p248", title: "Funda iPhone 17 Pro Beats MagSafe Rugged de plástico",price: 1599, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1186121119.jpg"},
    { id: "p249", title: "Funda iPhone 17 Pro Beats MagSafe de policarbonato",price: 999, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1186120911.jpg"},
    { id: "p250", title: "Soportes para Celulares",price: 999, category: "Tecnologia", img: "https://ss637.liverpool.com.mx/xl/1175382166.jpg"},
    { id: "p251", title: "Soporte para celular edición estándar",price: 249, category: "Tecnologia", img: "https://ss340.liverpool.com.mx/xl/1186383661.jpg"},
    { id: "p252", title: "Soporte para celular inalámbrico edición estándar",price: 619, category: "Tecnologia", img: "https://ss340.liverpool.com.mx/xl/1180786828.jpg"},
    { id: "p253", title: "Computadoras de escritorio",price: 31999, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1166936647.jpg"},
    { id: "p254", title: "Computadora de escritorio Optiplex",price: 23997, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1173802745.jpg"},
    { id: "p255", title: "Impresoras",price: 5199, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1136494666.jpg.jpg"},
    { id: "p256", title: "Impresora",price: 5499, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1161569425.jpg"},
    { id: "p257", title: "Impresora",price: 3599, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1177717602.jpg"},
    { id: "p258", title: "Pantalla",price: 3299, category: "Tecnologia", img: "https://ss629.liverpool.com.mx/xl/1147531491.jpg"},
    { id: "p259", title: "Pantalla",price: 3699, category: "Tecnologia", img: "https://ss629.liverpool.com.mx/xl/1147308562.jpg"},
    { id: "p260", title: "Pantalla",price: 3299, category: "Tecnologia", img: "https://ss629.liverpool.com.mx/xl/1167766095.jpg"},
    { id: "p261", title: "Tablet",price: 8999, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1175825983.jpg"},
    { id: "p262", title: "Tablet ",price: 3299, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1166836979.jpg"},
    { id: "p263", title: "Chaleco  ",price: 1359, category: "Novedades para hombre", img: "https://ss223.liverpool.com.mx/xl/1175887551.jpg"},
    { id: "p264", title: "Chaleco ",price: 1099, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1162586269.jpg"},
    { id: "p265", title: "Chaleco ",price: 4990, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1177909471.jpg"},
    { id: "p266", title: "Chaleco  ",price: 649, category: "Novedades para hombre", img: "https://ss271.liverpool.com.mx/xl/1165550273.jpg"},
    { id: "p267", title: "Sudaderas",price: 800, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1172035279.jpg"},
    { id: "p268", title: "Sudaderas",price: 899, category: "Novedades para hombre", img: "https://ss223.liverpool.com.mx/xl/1185780780.jpg"},
    { id: "p269", title: "Sudaderas",price: 900, category: "Novedades para hombre", img: "https://ss223.liverpool.com.mx/xl/1173937713.jpg"},
    { id: "p270", title: "Sudaderas",price: 1000, category: "Novedades para hombre", img: "https://ss223.liverpool.com.mx/xl/1180962774.jpg"},
    { id: "p271", title: "Sudaderas",price: 1200, category: "Novedades para hombre", img: "https://ss223.liverpool.com.mx/xl/1153420170.jpg"},
    { id: "p272", title: "Sudaderas",price: 2000, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1170346943.jpg"},
    { id: "p273", title: "Sudaderas",price: 999, category: "Novedades para hombre", img: "https://ss271.liverpool.com.mx/xl/1182630973.jpg"},
    { id: "p274", title: "Jeans ",price: 700, category: "Novedades para hombre", img: "https://ss224.liverpool.com.mx/xl/1165126871.jpg"},
    { id: "p275", title: "Jeans",price: 790, category: "Novedades para hombre", img: "https://ss261.liverpool.com.mx/xl/1125832993.jpg"},
    { id: "p276", title: "Jeans",price: 450, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1169565032.jpg"},
    { id: "p277", title: "Jeans",price: 500, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1171992532.jpg"},
    { id: "p278", title: "Jeans",price: 450, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1178905887.jpg"},
    { id: "p279", title: "Jeans ",price: 510, category: "Novedades para hombre", img: "https://ss245.liverpool.com.mx/xl/1096161059.jpg"},
    { id: "p280", title: "Jeans",price: 600, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1174290466.jpg"},
    { id: "p281", title: "Jeans",price: 899, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1182722258.jpg"},
    { id: "p282", title: "Jeans",price: 999, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1174985851.jpg"},
    { id: "p283", title: "Reloj",price: 599, category: "Hogar/Muebles", img: "https://ss157.liverpool.com.mx/xl/1170372961.jpg"},
     { id: "p284", title: "Jarrón",price: 1099, category: "Hogar/Muebles", img: "https://ss157.liverpool.com.mx/xl/1167389445.jpg"},
     { id: "p285", title: "Accesorio decorativo",price: 999, category: "Hogar/Muebles", img: "https://ss157.liverpool.com.mx/xl/1113242031.jpg"},
     { id: "p286", title: "Florero de vidrio",price: 999, category: "Hogar/Muebles", img: "https://ss157.liverpool.com.mx/xl/1161711108.jpg"},
     { id: "p287", title: "Florero de vidrio",price: 999, category: "Hogar/Muebles", img: "https://ss147.liverpool.com.mx/xl/1053116635.jpg"},
     { id: "p288", title: "Batería de cocina 95-11 de acero inoxidable 11 piezas",price: 1999, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1107979014.jpg"},
     { id: "p289", title: "Batería de cocina 837-7MSSES de acero inoxidable antiadherente cerámica 7 piezas",price: 1999, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1173919774.jpg"},
     { id: "p290", title: "Especiero giratorio",price: 607, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1151807221.jpg"},
     { id: "p291", title: "Cortador 7 en 1",price: 2400, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1120993425.jpg"},
     { id: "p292", title: "Rallador giratorio",price: 1200, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1145702549.jpg"},
     { id: "p293", title: "Set utensilios de silicón",price: 399, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1133055351.jpg"},
     { id: "p294", title: "Set utensilios de silicón",price: 1999, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1145583957.jpg"},
     { id: "p295", title: "Comal",price: 799, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1171295561.jpg"},
     { id: "p296", title: "Comal",price: 899, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1181274421.jpg"},
     { id: "p297", title: "Comal",price: 499, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1169027796.jpg"},
     { id: "p298", title: "Sartén",price: 599, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1178100412.jpg"},
     { id: "p299", title: "Sartén",price: 699, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1185715830.jpg"},
    { id: "p300", title: "Sartén",price: 499, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1155975641.jpg"},
    { id: "p301", title: "Tetera ",price: 7041, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1178551813.jpg"},
    { id: "p302", title: "Tetera",price: 599, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1178583766.jpg"},
    { id: "p303", title: "Molino para café",price: 1828, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1137456571.jpg"},
    { id: "p304", title: "Contenedor Coffe Pot de acero inoxidable",price: 818, category: "Hogar/Muebles", img: "https://ss623.liverpool.com.mx/xl/1158179705.jpg"},
    { id: "p305", title: "Mueble para baño",price: 3629, category: "Hogar/Muebles", img: "https://ss351.liverpool.com.mx/xl/1139948978.jpg"},
    { id: "p306", title: "Mueble para baño",price: 4459, category: "Hogar/Muebles", img: "https://ss351.liverpool.com.mx/xl/1167932840.jpg"},
    { id: "p307", title: "Florero Camélia de cristal",price: 176040, category: "Hogar/Muebles", img: "https://ss149.liverpool.com.mx/xl/1157663450.jpg"},
    { id: "p308", title: "Cortina",price: 799, category: "Hogar/Muebles", img: "https://ss110.liverpool.com.mx/xl/1160559698.jpg"},
    { id: "p309", title: "Licuadora",price: 3089, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1171783409.jpg"},
    { id: "p310", title: "Licuadora",price: 3299, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1133852880.jpg"},
    { id: "p311", title: "Licuadora ",price: 1769, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1104553521.jpg"},
    { id: "p312", title: "Freidora ",price: 3276, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1135343478.jpg"},
    { id: "p313", title: "Batidora",price: 2414, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1131358411.jpg"},
    { id: "p314", title: "Horno ",price: 2677, category: "Hogar/Muebles", img: "https://ss625.liverpool.com.mx/xl/1131446965.jpg"},
    { id: "p315", title: "Salero y pimentero Mambu de porcelana",price: 194, category: "Hogar/Muebles", img: "https://ss152.liverpool.com.mx/xl/1178878880.jpg"},
    { id: "p316", title: "Salero y pimentero de porcelana",price: 129, category: "Hogar/Muebles", img: "https://ss152.liverpool.com.mx/xl/1169638442.jpg"},
    { id: "p317", title: "Set cubiertos de acero inoxidable 24 piezas",price: 635, category: "Hogar/Muebles", img:  "https://ss623.liverpool.com.mx/xl/1169839847.jpg"},
    { id: "p318", title: "Lámpara colgante Incandescente y LED",price: 1299, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1162301566.jpg"},
    { id: "p319", title: "Lámpara colgante Incandescente y LED",price: 2500, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1162298221.jpg"},
    { id: "p320", title: "Set de plato para postre Marea de porcelana 4 piezas",price: 250, category: "Hogar/Muebles", img:  "https://ss154.liverpool.com.mx/xl/1152856951.jpg"},
    { id: "p321", title: "Lámpara de mesa",price: 899, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1157392553.jpg"},
    { id: "p322", title: "Lámpara de mesa LED",price: 876, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1179310011.jpg"},
    { id: "p323", title: "Lámpara de escritorio",price: 646, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1179251473.jpg"},
    { id: "p324", title: "Lámpara de escritorio LED",price: 629, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1179251481.jpg"},
    { id: "p325", title: "Lámpara de escritorio",price: 1324, category: "Hogar/Muebles", img:  "https://ss156.liverpool.com.mx/xl/1179310054.jpg"},
    { id: "p326", title: "Ventilador",price: 1400, category: "Hogar/Muebles", img:  "https://ss625.liverpool.com.mx/xl/1161562153.jpg"},
    { id: "p327", title: "Ventilador",price: 1500, category: "Hogar/Muebles", img:  "https://ss625.liverpool.com.mx/xl/1160564756.jpg"},
    { id: "p328", title: "Ventilador",price: 1400, category: "Hogar/Muebles", img:  "https://ss514.liverpool.com.mx/xl/1176753991.jpg"},
    { id: "p329", title: "Ventilador",price: 599, category: "Hogar/Muebles", img:  "https://ss514.liverpool.com.mx/xl/1176769102.jpg"},
    { id: "p330", title: "Ventilador",price: 990, category: "Hogar/Muebles", img:  "https://ss514.liverpool.com.mx/xl/1176762086.jpg"},
    { id: "p331", title: "Caddy Astrid",price: 549, category: "Hogar/Muebles", img:  "https://ss351.liverpool.com.mx/xl/1082869065.jpg"},
    { id: "p332", title: "Canasta",price: 450, category: "Hogar/Muebles", img:  "https://ss351.liverpool.com.mx/xl/12620110.jpg"},
    { id: "p333", title: "Set organizador de baño armable Siren",price: 1999, category: "Hogar/Muebles", img:  "https://ss351.liverpool.com.mx/xl/1181731024.jpg"},
    { id: "p334", title: "Mueble para baño",price: 5969, category: "Hogar/Muebles", img:  "https://ss351.liverpool.com.mx/xl/1176439978.jpg"},
    { id: "p335", title: "Espejo ",price: 250, category: "Hogar/Muebles", img:  "https://ss351.liverpool.com.mx/xl/1123628973.jpg"},
    { id: "p336", title: "Espejo",price: 2999, category: "Hogar/Muebles", img:  "https://ss351.liverpool.com.mx/xl/1151413621.jpg"},
    { id: "p337", title: "Espejo",price: 2999, category: "Hogar/Muebles", img:  "https://ss161.liverpool.com.mx/xl/1183246689.jpg"},
    { id: "p338", title: "Tortillero",price: 899, category: "Hogar/Muebles", img:  "https://ss623.liverpool.com.mx/xl/1155529241.jpg"},
    { id: "p339", title: "Jarra ",price: 219, category: "Hogar/Muebles", img:  "https://ss623.liverpool.com.mx/xl/1183478849.jpg"},
    { id: "p340", title: "Jarra",price: 219, category: "Hogar/Muebles", img:  "https://ss623.liverpool.com.mx/xl/1183485195.jpg"},
    { id: "p341", title: "Escurridor de trastes ",price: 1359, category: "Hogar/Muebles", img:  "https://ss623.liverpool.com.mx/xl/1138444658.jpg"},
    { id: "p342", title: "Set de cuchillos utilitario 15 piezas",price: 1199, category: "Hogar/Muebles", img:  "https://ss623.liverpool.com.mx/xl/1155811303.jpg"},
    { id: "p343", title: "Sala ",price: 9014, category: "Hogar/Muebles", img:  "https://ss101.liverpool.com.mx/xl/1170880664.jpg"},
    { id: "p344", title: "Sala",price: 90020, category: "Hogar/Muebles", img:  "https://ss101.liverpool.com.mx/xl/1115161934.jpg"},
    { id: "p345", title: "Colchon",price: 4699, category: "Hogar/Muebles", img: "https://ss111.liverpool.com.mx/xl/1116724002.jpg"},
    { id: "p346", title: "Colchon",price: 15164, category: "Hogar/Muebles", img:  "https://ss111.liverpool.com.mx/xl/1181978952.jpg"},
    { id: "p347", title: "Refrigerador",price: 12095, category: "Hogar/Muebles", img:  "https://ss634.liverpool.com.mx/xl/1136800163.jpg"},
    { id: "p348", title: "Refrigerador",price: 19583, category: "Hogar/Muebles", img:  "https://ss634.liverpool.com.mx/xl/1125234042.jpg"},
    { id: "p349", title: "Refrigerador ",price: 10335, category: "Hogar/Muebles", img:  "https://ss634.liverpool.com.mx/xl/1175156140.jpg"},
    { id: "p350", title: "Refrigerador",price: 15299, category: "Hogar/Muebles", img:  "https://ss634.liverpool.com.mx/xl/1138784963.jpg"},
    { id: "p351", title: "Refrigerador",price: 54399, category: "Hogar/Muebles", img:  "https://ss634.liverpool.com.mx/xl/1175052361.jpg"},
    { id: "p352", title: "Refrigerador",price: 36959, category: "Hogar/Muebles", img:  "https://ss634.liverpool.com.mx/xl/1137028529.jpg"}, 
    { id: "p353", title: "Lipgloss hidratante",price: 456, category: "Belleza/Cuidado Personal", img:  "https://static.wixstatic.com/media/2df165_e6f6de5e4d854851a6098d48b09f3847~mv2.jpg/v1/fill/w_500,h_500,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2df165_e6f6de5e4d854851a6098d48b09f3847~mv2.jpg"}, 
    { id: "p354", title: "Lipgloss hidratante",price: 600, category: "Belleza/Cuidado Personal", img:  "https://static.wixstatic.com/media/2df165_3d6e9c259a7b4bb98f7399f6bf1d27b0~mv2.png/v1/fill/w_490,h_490,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/2df165_3d6e9c259a7b4bb98f7399f6bf1d27b0~mv2.png"}, 
    { id: "p355", title: "Lip oil 71577 para labios nutridos",price: 604, category: "Belleza/Cuidado Personal", img:  "https://static.wixstatic.com/media/2df165_52b1b48ff0ce41f69375d8d4a135a2ec~mv2.jpg/v1/fill/w_500,h_500,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2df165_52b1b48ff0ce41f69375d8d4a135a2ec~mv2.jpg"}, 
    { id: "p356", title: "Lipgloss hincha labios",price: 489, category: "Belleza/Cuidado Personal", img:  "https://static.wixstatic.com/media/2df165_e3630581f0f24302baf268ba9edff2bf~mv2.jpg/v1/fill/w_500,h_500,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2df165_e3630581f0f24302baf268ba9edff2bf~mv2.jpg"}, 
    { id: "p357", title: "Kit tratamiento facial sérum + crema + contorno de ojos hidratante Hydro Boost",price: 1700, category: "Belleza/Cuidado Personal", img:  "https://ss706.liverpool.com.mx/xl/1189764304.jpg"}, 
    { id: "p358", title: "Crema para rostro y cuerpo recomendada para hidratar día y noche",price: 699, category: "Belleza/Cuidado Personal", img:  "https://ss706.liverpool.com.mx/xl/1037116471.jpg"}, 
    { id: "p359", title: "Crema facial ",price: 489, category: "Belleza/Cuidado Personal", img:  "https://ss706.liverpool.com.mx/xl/1131953867.jpg"}, 
    { id: "p360", title: "Crema facial",price: 699, category: "Belleza/Cuidado Personal", img:  "https://ss705.liverpool.com.mx/xl/1179736434.jpg"}, 
    { id: "p361", title: "Perfume Para Mujer",price: 1000, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1026103556.jpg"}, 
    { id: "p362", title: "Perfume Para Mujer",price: 1000, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1110338291.jpg"}, 
    { id: "p363", title: "Perfume Para Mujer",price: 999, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1126462910.jpg"}, 
    { id: "p364", title: "Perfume Para Mujer",price: 1200, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1182175966.jpg"}, 
    { id: "p365", title: "Perfume Para Mujer ",price: 988, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1135044705.jpg"}, 
    { id: "p366", title: "Perfume Para Mujer",price: 888, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1109452404.jpg"}, 
    { id: "p367", title: "Perfume Para Mujer",price: 4000, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1099880356.jpg"}, 
    { id: "p368", title: "Perfume Para Mujer",price: 1300, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1139240703.jpg"}, 
    { id: "p369", title: "Perfume Para Hombre",price: 3200, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1141945196.jpg"}, 
    { id: "p370", title: "Perfume Para Hombre",price: 2000, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1118712974.jpg"}, 
    { id: "p372", title: "Perfume Para Hombre",price: 1500, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1158341273.jpg"}, 
    { id: "p373", title: "Perfume Para Hombre",price: 3650, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1033317782.jpg"}, 
    { id: "p374", title: "Perfume Para Hombre",price: 3600, category: "Belleza/Cuidado Personal", img: "https://ss701.liverpool.com.mx/xl/1095573507.jpg"}, 
    { id: "p375", title: "Aceite ",price: 1580, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1159294591.jpg"}, 
    { id: "p376", title: "Shampoo",price: 980, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1115205770.jpg"}, 
    { id: "p377", title: "Shampoo",price: 980, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1053648823.jpg"}, 
    { id: "p378", title: "Cepillo",price: 165, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1172614635.jpg"}, 
    { id: "p379", title: "Kit para rizar cabello",price: 465, category: "Belleza/Cuidado Personal", img: "https://ss514.liverpool.com.mx/xl/1179331477.jpg"}, 
    { id: "p380", title: "Dona cabello",price: 365, category: "Belleza/Cuidado Personal", img: "https://ss514.liverpool.com.mx/xl/1172785171.jpg"}, 
    { id: "p381", title: "Dona cabello",price: 65, category: "Belleza/Cuidado Personal", img: "https://ss514.liverpool.com.mx/xl/1151091195.jpg"}, 
    { id: "p382", title: "Iluminador Backstage",price: 1300, category: "Belleza/Cuidado Personal", img: "https://ss702.liverpool.com.mx/xl/1187475402.jpg"}, 
    { id: "p383", title: "Set para pestañas Diorshow",price: 1700, category: "Belleza/Cuidado Personal", img: "https://ss702.liverpool.com.mx/xl/1184306791.jpg"}, 
    { id: "p384", title: "Máscara para pestañas",price: 600, category: "Belleza/Cuidado Personal", img: "https://ss702.liverpool.com.mx/xl/1137399373.jpg"}, 
    { id: "p385", title: "Máscara para pestañas",price: 366, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1172975794.jpg"}, 
    { id: "p386", title: "Máscara para pestañas",price: 666, category: "Belleza/Cuidado Personal", img: "https://ss706.liverpool.com.mx/xl/1082974071.jpg"}, 
    { id: "p387", title: "Jeans",price: 599, category: "Novedades para mujer", img: "https://ss545.liverpool.com.mx/xl/1177765259.jpg"}, 
    { id: "p388", title: "Jeans",price: 599, category: "Novedades para mujer", img: "https://ss529.liverpool.com.mx/xl/1168942008.jpg"}, 
    { id: "p389", title: "Jeans",price: 2000, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1183261648.jpg"}, 
    { id: "p390", title: "Jeans",price: 1000, category: "Novedades para mujer", img: "https://ss523.liverpool.com.mx/xl/1154815739.jpg"}, 
    { id: "p391", title: "Jeans",price: 462, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1157541486.jpg"}, 
    { id: "p392", title: "Jeans",price: 599, category: "Novedades para mujer", img: "https://ss545.liverpool.com.mx/xl/1184938576.jpg"}, 
    { id: "p393", title: "Short para mujer",price: 299, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1175972935.jpg"}, 
    { id: "p394", title: "Short para mujer",price: 260, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1175972480.jpg"}, 
    { id: "p395", title: "Short para mujer",price: 229, category: "Novedades para mujer", img: "https://ss523.liverpool.com.mx/xl/1144447472.jpg"}, 
    { id: "p396", title: "Short para mujer",price: 289, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1160743936.jpg"}, 
    { id: "p397", title: "Short para mujer",price: 722, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1180120831.jpg"}, 
    { id: "p398", title: "Short para mujer",price: 210, category: "Novedades para mujer", img: "https://ss532.liverpool.com.mx/xl/1161925108.jpg"}, 
    { id: "p399", title: "Short para mujer",price: 499, category: "Novedades para mujer", img: "https://ss504.liverpool.com.mx/xl/1182655780.jpg"}, 
    { id: "p400", title: "Short para mujer",price: 299, category: "Novedades para mujer", img: "https://ss540.liverpool.com.mx/xl/1173020313.jpg"}, 
    { id: "p401", title: "Short para mujer",price: 350, category: "Novedades para mujer", img: "https://ss504.liverpool.com.mx/xl/1182655917.jpg"}, 
    { id: "p402", title: "Short para mujer",price: 299, category: "Novedades para mujer", img: "https://ss504.liverpool.com.mx/xl/1182621354.jpg"}, 
    { id: "p403", title: "Short para mujer",price: 222, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1176407286.jpg"}, 
    { id: "p404", title: "Short para mujer",price: 200, category: "Novedades para mujer", img: "https://ss521.liverpool.com.mx/xl/1165787991.jpg"}, 
    { id: "p405", title: "Camisa para mujer",price: 125, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/5a1acb3a-0484-482e-9c8f-7166cdc4bfe6.jpg?imageView2/2/w/800/q/70/format/avif"}, 
    { id: "p406", title: "Camisa para mujer",price: 155, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/d17f4ce7-5695-444d-be49-c43abc7f6dbf.jpg?imageView2/2/w/800/q/70/format/avif"}, 
    { id: "p407", title: "Camisa para mujer",price: 144, category: "Novedades para mujer", img: "https://img.kwcdn.com/product/fancy/7a7d13c2-1e12-4a86-aa06-b2b71326187f.jpg?imageView2/2/w/800/q/70/format/avif"}, 
    { id: "p408", title: "Camisa para mujer",price: 275, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1163646109.jpg"}, 
    { id: "p409", title: "Blusa manga corta para mujer",price: 210, category: "Novedades para mujer", img: "https://ss553.liverpool.com.mx/xl/1181399810.jpg"}, 
    { id: "p410", title: "Proyector ",price: 13399, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1127216998.jpg"}, 
    { id: "p411", title: "Proyector ",price: 46497, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1160826912.jpg"}, 
    { id: "p412", title: "Proyector ",price: 98897, category: "Tecnologia", img: "https://ss628.liverpool.com.mx/xl/1151253063.jpg"}, 
    { id: "p413", title: "Playera tipo polo",price: 599, category: "Novedades para hombre", img: "https://ss251.liverpool.com.mx/xl/1102868893.jpg"}, 
    { id: "p414", title: "Bebedero de gravedad para mascota",price: 343, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1154265160.jpg"}, 
    { id: "p415", title: "Kit de juguetes para perro",price: 349, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1139965961.jpg"}, 
    { id: "p416", title: "Peluche para perro",price: 569, category: "Mascotas", img: "https://ss345.liverpool.com.mx/xl/1118963349_1p.jpg"}, 
    
  ];


//* FAVORITOS *//
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

//* Guardar favoritos *//
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}


function isFavorite(productId) {
  return favorites.includes(String(productId));
}

//* Alternar entre favorito / no favorito* //
function toggleFavorite(productId) {
  productId = String(productId);

  if (isFavorite(productId)) {
    favorites = favorites.filter(id => id !== productId);
  } else {
    favorites.push(productId);
  }
  saveFavorites();
  renderProducts();
  updateFavUI();
}



// * Elementos DOM *//
const productsGrid = document.getElementById("productsGrid");
const categorySelect = document.getElementById("categorySelect");
const searchInput = document.getElementById("searchInput");

const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

const btnFavs = document.getElementById("btnFavs");


// * Estado *//
let state = {
  products: [...PRODUCTS],
  filter: "todos",
  query: "",
  sort: "default",
  showFavs: false,
  cart: loadCart()
};


// *Inicialización *//
document.addEventListener("DOMContentLoaded", () => {
  populateCategories();
  renderProducts();
  updateCartUI();
  createFavDrawer();
  bindUI();
});



//*Funciones UI *//
function populateCategories() {
  const cats = Array.from(new Set(PRODUCTS.map(p => p.category)));

  categorySelect.innerHTML = '<option value="todos">Todos</option>';
  cats.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  });
}

//*RENDER PRODUCTS*//
function renderProducts() {
  let list = [...state.products];

  if (state.showFavs) {
    list = list.filter(p => isFavorite(p.id));
  }

  if (state.filter !== "todos" && !state.showFavs) {
    list = list.filter(p => p.category === state.filter);
  }

  if (state.query.trim().length > 0) {
    const q = state.query.toLowerCase();
    list = list.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  productsGrid.innerHTML = "";

  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "card product-card";

    card.innerHTML = `
      <div class="thumb" style="background-image:url('${p.img}');"></div>

      <h4>${p.title}</h4>
      <div class="meta">${p.category}</div>
      <div class="price">$ ${formatMoney(p.price)}</div>

      <div class="actions" style="display:flex; gap:10px; align-items:center;">


        <button class="btn primary add-btn" data-id="${p.id}">Agregar</button>

        <button class="fav-btn" data-id="${p.id}"
          style="background:none;border:none;font-size:22px;cursor:pointer;">
          ${isFavorite(p.id) ? "❤️" : "🤍"}
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  //*agregar*//
  document.querySelectorAll(".add-btn").forEach(b =>
    b.addEventListener("click", e => {
      addToCart(e.currentTarget.dataset.id, 1);
    })
  );

  //* favoritos*//
  document.querySelectorAll(".fav-btn").forEach(btn =>
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleFavorite(e.currentTarget.dataset.id);
    })
  );
}

//*FAVORITOS DRAWER*//
let favDrawer, favItemsEl, closeFavBtn, clearFavBtn;

function createFavDrawer() {
  favDrawer = document.createElement("div");
  favDrawer.id = "favDrawer";
  favDrawer.className = "cart-drawer hidden";

  favDrawer.innerHTML = `
    <div class="cart-header">
      <h2>Favoritos</h2>
      <button id="closeFavBtn" class="close">✕</button>
    </div>

    <div id="favItems" class="cart-items"></div>

    <div class="cart-footer">
      <button id="clearFavBtn" class="btn outline">Vaciar favoritos</button>
    </div>
  `;

  document.body.appendChild(favDrawer);

  favItemsEl = document.getElementById("favItems");
  closeFavBtn = document.getElementById("closeFavBtn");
  clearFavBtn = document.getElementById("clearFavBtn");

  closeFavBtn.addEventListener("click", () => favDrawer.classList.add("hidden"));

  clearFavBtn.addEventListener("click", () => {
    if (confirm("¿Vaciar favoritos?")) {
      favorites = [];
      saveFavorites();
      updateFavUI();
      renderProducts();
    }
  });
}

function updateFavUI() {
  if (!favItemsEl) return;

  favItemsEl.innerHTML = "";

  if (favorites.length === 0) {
    favItemsEl.innerHTML =
      `<div style="padding:20px;color:var(--muted)">No tienes favoritos.</div>`;
    return;
  }

  favorites.forEach(id => {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="ci-thumb" style="background-image:url('${p.img}')"></div>
      <div style="flex:1">
        <strong>${p.title}</strong>
        <div class="meta">${p.category}</div>
      </div>
      <button class="btn outline remove-fav-btn" data-id="${p.id}">
        Quitar
      </button>
    `;

    favItemsEl.appendChild(div);
  });

  document.querySelectorAll(".remove-fav-btn").forEach(btn =>
    btn.addEventListener("click", e => {
      toggleFavorite(e.currentTarget.dataset.id);
      updateFavUI();
    })
  );
}



//*Carrito*//
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("demo_cart_v1")) || {};
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem("demo_cart_v1", JSON.stringify(state.cart));
}

function addToCart(productId, qty = 1) {
  if (!state.cart[productId]) state.cart[productId] = 0;

  state.cart[productId] += qty;
  if (state.cart[productId] <= 0) delete state.cart[productId];

  saveCart();
  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  delete state.cart[id];
  saveCart();
  updateCartUI();
}

function setCartQty(id, qty) {
  if (qty <= 0) return removeFromCart(id);
  state.cart[id] = qty;
  saveCart();
  updateCartUI();
}

function clearCart() {
  state.cart = {};
  saveCart();
  updateCartUI();
}

function cartItemsDetailed() {
  return Object.entries(state.cart).map(([id, qty]) => {
    const prod = PRODUCTS.find(p => p.id === id);
    return { ...prod, qty, line: prod.price * qty };
  });
}

function updateCartUI() {
  cartItemsEl.innerHTML = "";

  const items = cartItemsDetailed();

  if (items.length === 0) {
    cartItemsEl.innerHTML =
      `<div style="padding:20px;color:var(--muted)">Tu carrito está vacío.</div>`;
  } else {
    items.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";

      div.innerHTML = `
        <div class="ci-thumb" style="background-image:url('${item.img}')"></div>
        <div style="flex:1">
          <strong>${item.title}</strong>
          <div class="meta" style="margin-top:6px;font-size:13px">
            $ ${formatMoney(item.price)} c/u
          </div>
          <div style="margin-top:8px;display:flex;gap:8px;align-items:center">
            <div class="qty-control">
              <button class="btn outline btn-decr" data-id="${item.id}">-</button>
              <div style="min-width:24px;text-align:center">${item.qty}</div>
              <button class="btn outline btn-incr" data-id="${item.id}">+</button>
            </div>

            <button class="btn outline btn-remove" data-id="${item.id}">
              Quitar
            </button>
          </div>
        </div>

        <div style="text-align:right;font-weight:800;">
          $ ${formatMoney(item.line)}
        </div>
      `;

      cartItemsEl.appendChild(div);
    });

    cartItemsEl.querySelectorAll(".btn-incr").forEach(b =>
      b.addEventListener("click", e =>
        addToCart(e.currentTarget.dataset.id, 1)
      )
    );

    cartItemsEl.querySelectorAll(".btn-decr").forEach(b =>
      b.addEventListener("click", e => {
        const id = e.currentTarget.dataset.id;
        setCartQty(id, (state.cart[id] || 1) - 1);
      })
    );

    cartItemsEl.querySelectorAll(".btn-remove").forEach(b =>
      b.addEventListener("click", e =>
        removeFromCart(e.currentTarget.dataset.id)
      )
    );
  }

  const total = items.reduce((s, i) => s + i.line, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  cartTotalEl.textContent = `$ ${formatMoney(total)}`;
  cartCountEl.textContent = count;
}

// --- Eventos globales ---  
function bindUI() {
  categorySelect.addEventListener("change", e => {
    state.filter = e.target.value;
    state.showFavs = false;
    renderProducts();
  });

  searchInput.addEventListener("input", e => {
    state.query = e.target.value;
    renderProducts();
  });

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);

  clearCartBtn.addEventListener("click", () => {
    if (confirm("¿Vaciar todo el carrito?")) clearCart();
  });

  checkoutBtn.addEventListener("click", () => {
    alert("Simulación de pago: Gracias por tu compra 🙂");
    clearCart();
    closeCart();
  });

  // *MOSTRAR DRAWER DE FAVORITOS*//
  btnFavs.addEventListener("click", () => {
    updateFavUI();
    favDrawer.classList.remove("hidden");
  });
}



//* Carrito *//
function openCart() {
  cartDrawer.classList.remove("hidden");
}

function closeCart() {
  cartDrawer.classList.add("hidden");
}

function formatMoney(num) {
  return Number(num).toLocaleString("es-MX");
}



/* SISTEMA DE LOGIN / REGISTRO / RECUPERAR CONTRASEÑA */

// *Elementos de los modales*//
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const forgotModal = document.getElementById("forgotModal");

// *Botón del icono usuario*//
const btnLogin = document.getElementById("btnLogin");

//* Abrir login*//
btnLogin.addEventListener("click", () => {
  loginModal.classList.remove("hidden");
});

// *Cerrar modales*//
document.querySelectorAll(".close-login").forEach(btn => {
  btn.addEventListener("click", () => {
    loginModal.classList.add("hidden");
    registerModal.classList.add("hidden");
    forgotModal.classList.add("hidden");
  });
});

// *Cambiar a registro*//
document.getElementById("goRegister").addEventListener("click", () => {
  loginModal.classList.add("hidden");
  registerModal.classList.remove("hidden");
});

// *Cambiar a login desde registro *//
document.getElementById("goLoginFromRegister").addEventListener("click", () => {
  registerModal.classList.add("hidden");
  loginModal.classList.remove("hidden");
});

//*Cambiar a recuperar contraseña *//
document.getElementById("goForgot").addEventListener("click", () => {
  loginModal.classList.add("hidden");
  forgotModal.classList.remove("hidden");
});

// *Volver al login desde recuperar*//
document.getElementById("goLoginFromForgot").addEventListener("click", () => {
  forgotModal.classList.add("hidden");
  loginModal.classList.remove("hidden");
});



/* OCULTAR CONTRASEÑA */

function togglePassword(fieldId, iconId) {
  const input = document.getElementById(fieldId);
  const icon = document.getElementById(iconId);

  if (input.type === "password") {
    input.type = "text";
    icon.textContent = "🙈";
  } else {
    input.type = "password";
    icon.textContent = "👁️";
  }
}

document.getElementById("loginEye").addEventListener("click", () => {
  togglePassword("loginPassword", "loginEye");
});

document.getElementById("regEye").addEventListener("click", () => {
  togglePassword("regPassword", "regEye");
});



// *Iniciar sesión*//
document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();

  if (email === "" || pass === "") {
    alert("Completa todos los campos");
    return;
  }

  loginModal.classList.add("hidden");

  btnLogin.innerHTML = `<img src="img/user-icon.png" style="width:26px;height:26px">`;

  alert("Inicio de sesión exitoso");
});

// *Registro*//
document.getElementById("registerBtn").addEventListener("click", () => {
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPassword").value.trim();

  if (email === "" || pass === "") {
    alert("Completa todos los campos");
    return;
  }

  registerModal.classList.add("hidden");
  alert("Cuenta creada con éxito");

  loginModal.classList.remove("hidden");
});

// *Recuperar contraseña*//
document.getElementById("forgotBtn").addEventListener("click", () => {
  const email = document.getElementById("forgotEmail").value.trim();

  if (email === "") {
    alert("Ingresa tu correo electrónico");
    return;
  }

  forgotModal.classList.add("hidden");
  alert("Se envió un enlace de recuperación a tu correo");
});

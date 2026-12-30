/* Alimentos: valores aproximados por 100 g de la parte que se come, ya cocida cuando corresponde
   (referencia: tablas USDA FoodData Central, redondeadas).
   Columnas: id | nombre | kcal | proteína | carbos | grasa | gramos por porción | porción | dieta | alérgenos | dibujo | color
   dieta: vg = vegano, v = vegetariano, p = pescado o marisco, m = carne */
const ALIMENTOS_TXT = `
arroz|Arroz blanco cocido|130|2.7|28|0.3|160|1 taza|vg||grano|#fff6e2
arroz_int|Arroz integral cocido|123|2.7|25.6|1|160|1 taza|vg||grano|#d9b382
quinoa|Quinoa cocida|120|4.4|21.3|1.9|150|1 taza|vg||grano|#ecd29c
avena|Avena en hojuelas|379|13.2|67.7|6.5|40|4 cucharadas|vg|gluten|grano|#e3c492
pasta|Pasta cocida|158|5.8|30.9|0.9|180|1 plato|vg|gluten|fideo|#f5d47c
fideo_arroz|Fideos de arroz cocidos|108|1.8|24|0.2|180|1 plato|vg||fideo|#fbeedb
pan|Pan blanco|265|9|49|3.2|50|1 unidad|vg|gluten|pan|#e2a75c
pan_int|Pan integral|247|13|41|3.4|40|1 rebanada|vg|gluten|pan|#b9793f
tortilla_maiz|Tortilla de maíz|218|5.7|44.6|2.9|28|1 unidad|vg||pan|#f0cb74
tortilla_trigo|Tortilla de trigo|305|8|50|8|50|1 unidad|vg|gluten|pan|#f1ddb8
arepa|Arepa asada|215|5|44|2|110|1 unidad|vg||pan|#f4d488
papa|Papa cocida|87|1.9|20.1|0.1|150|1 mediana|vg||cubo|#f3d67a
papas_fritas|Papas fritas|312|3.4|41|15|120|1 porción|vg||cubo|#efb743
camote|Camote o batata asada|90|2|20.7|0.2|150|1 mediano|vg||cubo|#ee7f35
yuca|Yuca cocida|159|1.4|38|0.3|130|1 porción|vg||cubo|#fbf2d9
platano_frito|Plátano maduro frito|236|1.4|41|8|80|4 tajadas|vg||rodaja|#e59a2f
choclo|Choclo o maíz tierno|96|3.4|21|1.5|100|1 unidad|vg||grano|#f7c83a
lentejas|Lentejas cocidas|116|9|20|0.4|180|1 taza|vg||grano|#9c6137
porotos|Porotos o frijoles cocidos|127|8.7|22.8|0.5|170|1 taza|vg||grano|#7b2f25
garbanzos|Garbanzos cocidos|164|8.9|27.4|2.6|160|1 taza|vg||grano|#dfb163
hummus|Hummus|166|7.9|14.3|9.6|40|2 cucharadas|vg|sesamo|salsa|#e6c78f
tofu|Tofu firme|144|15.5|2.8|8.7|120|1 porción|vg|soya|cubo|#fff3da
soya_tex|Soya texturizada hidratada|110|17|10|0.5|100|1 porción|vg|soya|grano|#a8703c
bebida_soya|Bebida de soya sin azúcar|33|3.3|1.8|1.8|200|1 vaso|vg|soya|salsa|#f7ecd6
pollo|Pechuga de pollo a la plancha|165|31|0|3.6|130|1 filete|m||filete|#e8b073
pollo_muslo|Muslo de pollo asado|209|26|0|10.9|120|1 presa|m||filete|#c97a3a
pavo|Pechuga de pavo|135|29|0|1.7|120|1 filete|m||filete|#ebc39b
carne|Carne de vacuno magra|199|27|0|9.5|130|1 bistec|m||filete|#8a3a26
carne_molida|Carne molida magra|217|26|0|12|120|1 porción|m||grano|#8f4630
cerdo|Lomo de cerdo|196|27|0|9|130|1 filete|m||filete|#d89a72
jamon|Jamón de pavo|104|17|4|2|40|2 láminas|m||rodaja|#f0a79c
chorizo|Chorizo o longaniza|350|18|3|30|80|1 unidad|m||rodaja|#b23a26
salchicha|Salchicha o vienesa|290|11|4|26|50|1 unidad|m||rodaja|#d8694d
salmon|Salmón a la plancha|206|22|0|12.4|130|1 filete|p|pescado|filete|#f58a63
atun|Atún al agua escurrido|116|25.5|0|0.8|100|1 lata|p|pescado|filete|#d9a08c
merluza|Merluza o pescado blanco|100|21|0|1.6|150|1 filete|p|pescado|filete|#fdeedd
camarones|Camarones cocidos|99|24|0.2|0.3|100|1 porción|p|mariscos|rodaja|#f58d74
ceviche|Ceviche de pescado|80|13|5|1|200|1 plato|p|pescado|cubo|#fde9dc
huevo|Huevo entero|147|12.6|0.8|9.9|50|1 unidad|v|huevo|huevo|#ffffff
clara|Clara de huevo|52|10.9|0.7|0.2|33|1 unidad|v|huevo|huevo|#ffffff
leche|Leche semidescremada|47|3.4|4.9|1.6|200|1 vaso|v|lacteos|salsa|#ffffff
yogur|Yogur natural|61|3.5|4.7|3.3|150|1 pote|v|lacteos|salsa|#ffffff
yogur_griego|Yogur griego natural descremado|59|10.2|3.6|0.4|170|1 pote|v|lacteos|salsa|#ffffff
queso_fresco|Queso fresco o quesillo|174|14|4|12|40|2 láminas|v|lacteos|cubo|#fffaf0
queso|Queso amarillo o gouda|356|25|2.2|27|30|1 lámina|v|lacteos|cubo|#f7bd3c
mozzarella|Mozzarella|280|22|3|20|40|1 porción|v|lacteos|cubo|#fff8e8
whey|Proteína en polvo|390|78|8|5|30|1 medida|v|lacteos|salsa|#ead4b8
palta|Palta o aguacate|160|2|8.5|14.7|70|1/2 unidad|vg||rodaja|#9fbf4b
aceite|Aceite de oliva|884|0|0|100|10|1 cucharada|vg||salsa|#d8b62e
mantequilla|Mantequilla|717|0.9|0.1|81|10|1 cucharadita|v|lacteos|cubo|#fbe07e
mayonesa|Mayonesa|680|1|0.6|75|15|1 cucharada|v|huevo|salsa|#fff2c4
mani|Maní|567|25.8|16.1|49.2|30|1 puñado|vg|mani|grano|#c98d4a
crema_mani|Mantequilla de maní|588|25|20|50|16|1 cucharada|vg|mani|salsa|#b87733
almendras|Almendras|579|21.2|21.6|49.9|25|1 puñado|vg|frutossecos|grano|#a9693a
nueces|Nueces|654|15.2|13.7|65.2|25|1 puñado|vg|frutossecos|grano|#9d6b43
chia|Semillas de chía|486|16.5|42.1|30.7|10|1 cucharada|vg||grano|#4a4247
lechuga|Lechuga|15|1.4|2.9|0.2|60|1 plato|vg||hoja|#7fbf4d
espinaca|Espinaca|23|2.9|3.6|0.4|60|1 plato|vg||hoja|#2f8f46
repollo|Repollo|25|1.3|5.8|0.1|80|1 taza|vg||hoja|#bfd98a
tomate|Tomate|18|0.9|3.9|0.2|100|1 unidad|vg||rodaja|#e8412c
pepino|Pepino|15|0.7|3.6|0.1|80|1/2 unidad|vg||rodaja|#a9d67c
zanahoria|Zanahoria|41|0.9|9.6|0.2|60|1 unidad|vg||rodaja|#f58423
cebolla|Cebolla|40|1.1|9.3|0.1|50|1/2 unidad|vg||rodaja|#ecd3e4
pimenton|Pimentón o pimiento|31|1|6|0.3|60|1/2 unidad|vg||cubo|#e4362a
brocoli|Brócoli cocido|35|2.4|7.2|0.4|100|1 taza|vg||hoja|#3f9a44
zapallo|Zapallo o calabaza cocida|40|1|9|0.1|120|1 trozo|vg||cubo|#f59a2b
zapallito|Zapallito italiano o calabacín|17|1.2|3.1|0.3|100|1/2 unidad|vg||rodaja|#9ccb5e
champi|Champiñones|28|2.2|5.3|0.5|80|1 taza|vg||rodaja|#e7d6c3
salsa_tomate|Salsa de tomate|50|1.5|9|1|80|1/2 taza|vg||salsa|#d6321f
plátano|Plátano o banana|89|1.1|22.8|0.3|110|1 unidad|vg||rodaja|#fbe28a
manzana|Manzana|52|0.3|13.8|0.2|160|1 unidad|vg||rodaja|#e9503f
naranja|Naranja|47|0.9|11.8|0.1|150|1 unidad|vg||rodaja|#fa9a24
frutillas|Frutillas o fresas|32|0.7|7.7|0.3|120|1 taza|vg||rodaja|#e52f3b
arandanos|Arándanos|57|0.7|14.5|0.3|80|1/2 taza|vg||grano|#3f4d9b
mango|Mango|60|0.8|15|0.4|150|1 taza|vg||cubo|#fbb034
piña|Piña|50|0.5|13.1|0.1|130|1 rodaja|vg||cubo|#fbd84a
sandia|Sandía|30|0.6|7.6|0.2|250|1 trozo|vg||cubo|#f0485a
uvas|Uvas|69|0.7|18.1|0.2|100|1 racimo|vg||grano|#7a3f86
limon|Limón, jugo|22|0.4|6.9|0.2|15|1 cucharada|vg||salsa|#f3e96b
miel|Miel|304|0.3|82.4|0|15|1 cucharada|v||salsa|#eda921
azucar|Azúcar|387|0|100|0|5|1 cucharadita|vg||salsa|#ffffff
mermelada|Mermelada|250|0.4|62|0.1|20|1 cucharada|vg||salsa|#b8223a
chocolate|Chocolate amargo 70 %|598|7.8|45.9|42.6|20|2 cuadritos|v|lacteos|cubo|#4b2417
galletas|Galletas dulces|480|6|68|20|30|3 unidades|v|gluten,lacteos,huevo|pan|#c98a43
torta|Torta o pastel|370|5|52|16|100|1 trozo|v|gluten,lacteos,huevo|pan|#dba35f
helado|Helado de crema|207|3.5|23.6|11|100|2 bolas|v|lacteos|salsa|#fbe3c6
pizza|Pizza de queso|266|11|33|10|110|1 trozo|v|gluten,lacteos|pan|#eaa546
hamburguesa|Hamburguesa con queso|260|13|25|12.5|200|1 unidad|m|gluten,lacteos|pan|#b9763d
completo|Completo o hot dog con palta|245|7|21|15|220|1 unidad|m|gluten,huevo|pan|#d59a55
empanada_pino|Empanada de carne al horno|260|9|31|11|200|1 unidad|m|gluten,huevo|pan|#d8964a
empanada_queso|Empanada de queso frita|340|10|34|18|90|1 unidad|v|gluten,lacteos|pan|#e3a34f
taco|Taco de carne|215|12|20|10|100|1 unidad|m||pan|#dfa650
burrito|Burrito de carne y frijoles|205|9.5|25|7.5|250|1 unidad|m|gluten,lacteos|pan|#e2c08e
sushi|Sushi roll|145|5.5|26|2|200|8 piezas|p|pescado,soya|rodaja|#ffffff
cazuela|Cazuela de pollo|65|5.5|7|1.6|450|1 plato|m||salsa|#e9b54b
lomo_saltado|Lomo saltado con arroz|165|9|18|6.2|400|1 plato|m|soya|filete|#7d3a20
milanesa|Milanesa de pollo o carne|270|20|15|14|150|1 unidad|m|gluten,huevo|filete|#c8842f
lasaña|Lasaña de carne|150|9|13|7|300|1 trozo|m|gluten,lacteos|pan|#c8452d
sopa_verduras|Sopa de verduras|35|1.3|6.5|0.6|350|1 plato|vg||salsa|#e79a3c
ensalada_mixta|Ensalada mixta sin aliño|20|1.2|4|0.2|150|1 plato|vg||hoja|#74b84a
gaseosa|Gaseosa o refresco|42|0|10.6|0|350|1 lata|vg||salsa|#5b2a18
jugo|Jugo de naranja|45|0.7|10.4|0.2|250|1 vaso|vg||salsa|#fba62c
cerveza|Cerveza|43|0.5|3.6|0|350|1 lata|vg|gluten|salsa|#eeb32c
vino|Vino tinto|85|0.1|2.6|0|150|1 copa|vg||salsa|#6f1430
cafe|Café solo sin azúcar|2|0.1|0|0|200|1 taza|vg||salsa|#4a2a1a
cafe_leche|Café con leche|30|2|3|1|250|1 taza|v|lacteos|salsa|#c79669
arroz_chaufa|Arroz chaufa o frito|175|5.5|26|5|250|1 plato|m|huevo,soya|grano|#d9a860
pure|Puré de papas con leche y mantequilla|113|2|17|4.2|200|1 taza|v|lacteos|salsa|#f7e3a1
cereal|Cereal de maíz azucarado|380|5|88|1.5|30|1 taza|vg|gluten|grano|#e9b04c
granola|Granola|471|10|64|20|40|1/2 taza|vg|gluten|grano|#c08a4a
pan_molde|Pan de molde blanco|266|8.9|49|3.3|28|1 rebanada|vg|gluten|pan|#f0cf9b
marraqueta|Marraqueta o pan batido|270|9|55|1.2|100|1 unidad|vg|gluten|pan|#dba25a
hallulla|Hallulla|300|8|54|6|90|1 unidad|v|gluten|pan|#e3b46f
croissant|Croissant o medialuna|406|8.2|45.8|21|50|1 unidad|v|gluten,lacteos,huevo|pan|#d78f3e
panqueque|Panqueque|227|6.4|28.3|9.7|60|1 unidad|v|gluten,lacteos,huevo|pan|#e6b35d
galleta_agua|Galletas de agua o soda|420|9.5|74|9|25|5 unidades|vg|gluten|pan|#f0d8a4
galleta_arroz|Galletas de arroz|387|8|81|2.8|18|2 unidades|vg||pan|#f7ecd2
nachos|Nachos o chips de maíz|490|7|63|24|40|1 porción|vg||pan|#efbb45
papas_bolsa|Papas fritas de bolsa|536|7|53|35|40|1 bolsa chica|vg||rodaja|#f2c550
cabritas|Palomitas o cabritas|387|13|78|4.5|25|3 tazas|vg||grano|#fff3cf
arvejas|Arvejas cocidas|84|5.4|15.6|0.2|80|1/2 taza|vg||grano|#7fb648
porotos_negros|Frijoles negros cocidos|132|8.9|23.7|0.5|170|1 taza|vg||grano|#3b2430
refritos|Frijoles refritos|105|5.5|15|2.5|120|1/2 taza|vg||salsa|#8a5238
porotos_granados|Porotos granados con mazamorra|100|5|17|1.8|350|1 plato|vg||grano|#e2c178
falafel|Falafel|333|13.3|31.8|17.8|60|3 unidades|vg||cubo|#a8733a
seitan|Seitán|150|25|8|2|100|1 porción|vg|gluten,soya|filete|#a56a3d
hamb_vegetal|Hamburguesa vegetal|200|17|10|10|110|1 unidad|vg|soya|filete|#8d5236
pollo_frito|Pollo frito con piel|290|24|9|17|140|1 presa|m|gluten|filete|#c9782e
nuggets|Nuggets de pollo|296|15|15|20|100|6 unidades|m|gluten|cubo|#d9963f
pollo_entero|Pollo asado con piel|239|27|0|14|150|1/4 chico|m||filete|#cf8640
higado|Hígado de vacuno a la plancha|175|27|5|5|120|1 filete|m||filete|#6e2f26
costillar|Costillar de cerdo asado|320|24|0|25|180|1 porción|m||filete|#a9512f
asado|Asado de tira|300|25|0|22|180|1 porción|m||filete|#7a3524
tocino|Tocino frito|541|37|1.4|42|16|2 láminas|m||fideo|#b0452f
jamon_cerdo|Jamón de cerdo|145|21|1.5|6|30|1 lámina|m||rodaja|#eda3a0
pate|Paté|319|14|1.5|28|20|1 cucharada|m||salsa|#b98068
mortadela|Mortadela|311|16|3|25|30|2 láminas|m||rodaja|#e79a94
atun_aceite|Atún en aceite escurrido|198|29|0|8.2|80|1/2 lata|p|pescado|cubo|#d8a084
sardina|Sardinas en lata|208|24.6|0|11.5|90|1 lata|p|pescado|filete|#9aa4ab
jurel|Jurel en conserva|156|23|0|6.3|100|1 porción|p|pescado|filete|#b79a86
trucha|Trucha al horno|168|24|0|7.4|130|1 filete|p|pescado|filete|#ee9d78
pescado_frito|Pescado frito apanado|230|17|13|12|150|1 filete|p|pescado,gluten|filete|#d79a45
pulpo|Pulpo cocido|164|30|4.4|2.1|100|1 porción|p|mariscos|rodaja|#a6536b
choritos|Choritos o mejillones cocidos|172|24|7.4|4.5|100|1 porción|p|mariscos|rodaja|#ee9440
huevo_frito|Huevo frito|196|13.6|0.8|14.8|50|1 unidad|v|huevo|huevo|#ffc52e
huevos_revueltos|Huevos revueltos|166|11|1.6|12.7|110|2 huevos|v|huevo|salsa|#fbd35a
omelette|Omelette de queso|210|14|1.5|16.5|130|1 unidad|v|huevo,lacteos|salsa|#f5c848
leche_entera|Leche entera|61|3.2|4.8|3.3|200|1 vaso|v|lacteos|salsa|#fffdf6
leche_desc|Leche descremada|35|3.4|5|0.1|200|1 vaso|v|lacteos|salsa|#fbfbf5
leche_sinlac|Leche sin lactosa semidescremada|46|3.3|4.8|1.5|200|1 vaso|v||salsa|#fffaf0
leche_almendra|Bebida de almendras sin azúcar|15|0.5|0.6|1.2|200|1 vaso|vg|frutossecos|salsa|#f4ead8
leche_choc|Leche con chocolate|77|3.4|11.5|2|200|1 vaso|v|lacteos|salsa|#8d5b3d
yogur_frutas|Yogur con fruta y azúcar|95|4|17|1.4|125|1 unidad|v|lacteos|salsa|#f6b6c0
yogur_prot|Yogur alto en proteína|62|10|4.5|0.3|155|1 unidad|v|lacteos|salsa|#f3efe6
ricotta|Ricota|150|11|4|10|50|2 cucharadas|v|lacteos|salsa|#fffaf0
queso_crema|Queso crema|342|6|4|34|25|1 cucharada|v|lacteos|salsa|#fff6e4
parmesano|Queso parmesano|420|38|4|28|10|2 cucharadas|v|lacteos|grano|#f2dda0
crema|Crema de leche|290|2.5|3.5|30|30|2 cucharadas|v|lacteos|salsa|#fff8e8
manjar|Manjar o dulce de leche|315|6.8|55|7.4|20|1 cucharada|v|lacteos|salsa|#b26a30
aceitunas|Aceitunas|130|1|5|12|25|6 unidades|vg||rodaja|#6e7b3a
guacamole|Guacamole|155|2|8.5|14|60|3 cucharadas|vg||salsa|#8fbf4a
aceite_veg|Aceite vegetal|884|0|0|100|10|1 cucharada|vg||salsa|#f3cd4c
margarina|Margarina|630|0.3|1|69|10|1 cucharadita|v|lacteos|salsa|#fbe27a
castanas|Castañas de cajú|553|18|30|44|25|1 puñado|vg|frutossecos|grano|#ecd2a2
pistachos|Pistachos|560|20|27.5|45|25|1 puñado|vg|frutossecos|grano|#a9bd62
mix_frutos|Mix de frutos secos y pasas|480|14|43|30|30|1 puñado|vg|frutossecos,mani|grano|#a8703e
ketchup|Ketchup|101|1|27|0.1|15|1 cucharada|vg||salsa|#cf2f1e
mostaza|Mostaza|66|4|5.3|4|10|1 cucharadita|vg||salsa|#e6b422
salsa_soya|Salsa de soya|60|8|5.5|0.1|15|1 cucharada|vg|soya,gluten|salsa|#4a2318
pebre|Pebre o pico de gallo|35|1|5|1.4|40|2 cucharadas|vg||cubo|#d8492f
pesto|Pesto|460|5|6|46|20|1 cucharada|v|lacteos,frutossecos|salsa|#6d9a3a
betarraga|Betarraga o remolacha cocida|44|1.7|10|0.2|100|1 mediana|vg||rodaja|#9b1f4c
coliflor|Coliflor cocida|25|1.9|4.4|0.4|120|1 taza|vg||cubo|#fbf5e6
berenjena|Berenjena asada|35|0.8|8.7|0.2|120|1 porción|vg||rodaja|#6d3a68
esparragos|Espárragos|22|2.4|4.1|0.2|100|6 unidades|vg||fideo|#7fae52
porotos_verdes|Porotos verdes o ejotes|35|1.9|7.9|0.3|100|1 taza|vg||fideo|#5fa04a
apio|Apio|16|0.7|3|0.2|60|2 varas|vg||fideo|#b4d47c
acelga|Acelga cocida|20|1.9|4.1|0.1|120|1 taza|vg||hoja|#3f8a45
kale|Kale o col rizada|35|2.9|4.4|1.5|50|1 taza|vg||hoja|#3c7a3f
alcachofa|Alcachofa cocida|53|2.9|11.4|0.3|120|1 unidad|vg||hoja|#8ba65c
pera|Pera|57|0.4|15.2|0.1|170|1 unidad|vg||rodaja|#cdd66a
durazno|Durazno|39|0.9|9.5|0.3|150|1 unidad|vg||rodaja|#f6a04c
kiwi|Kiwi|61|1.1|14.7|0.5|75|1 unidad|vg||rodaja|#8fbf3f
melon|Melón|34|0.8|8.2|0.2|160|1 tajada|vg||cubo|#f7b56a
papaya|Papaya|43|0.5|10.8|0.3|150|1 taza|vg||cubo|#f58a3c
ciruela|Ciruela|46|0.7|11.4|0.3|70|1 unidad|vg||rodaja|#7e2c5a
mandarina|Mandarina|53|0.8|13.3|0.3|90|1 unidad|vg||rodaja|#f58d22
cerezas|Cerezas|63|1.1|16|0.2|120|1 taza|vg||grano|#a3172f
frambuesas|Frambuesas|52|1.2|11.9|0.7|100|1 taza|vg||grano|#d9365e
maracuya|Maracuyá, pulpa|97|2.2|23.4|0.7|60|2 unidades|vg||salsa|#f2b233
pasas|Pasas|299|3.1|79|0.5|30|1 puñado|vg||grano|#5a2c2c
datiles|Dátiles|282|2.5|75|0.4|24|3 unidades|vg||grano|#7a4526
barra_cereal|Barra de cereal|400|6|70|11|22|1 unidad|v|gluten|cubo|#c28b47
barra_prot|Barra de proteína|350|33|35|10|60|1 unidad|v|lacteos,soya|cubo|#7b4a30
chocolate_leche|Chocolate de leche|535|7.7|59|30|25|1 porción|v|lacteos|cubo|#7f4a2c
alfajor|Alfajor de manjar|420|5.5|62|17|50|1 unidad|v|gluten,lacteos,huevo|pan|#5b3422
queque|Queque o bizcocho|350|5.5|50|14.5|70|1 tajada|v|gluten,lacteos,huevo|pan|#dca055
dona|Dona glaseada|421|5|51|22|60|1 unidad|v|gluten,lacteos,huevo|rodaja|#e6a3b0
brownie|Brownie|440|5.5|56|22|60|1 unidad|v|gluten,lacteos,huevo|cubo|#4d2a1c
flan|Flan|146|4.5|23|4|120|1 unidad|v|lacteos,huevo|salsa|#eab04a
arroz_leche|Arroz con leche|130|3.3|22|3.2|180|1 taza|v|lacteos|salsa|#fff3dc
jalea|Jalea o gelatina|62|1.2|14.2|0|120|1 taza|m||cubo|#df3b47
sopaipilla|Sopaipilla frita|330|5|44|15|50|1 unidad|vg|gluten|pan|#e4943a
humita|Humita|135|3.4|20|5|200|1 unidad|vg||salsa|#f0d57c
pastel_choclo|Pastel de choclo|150|7.5|16|6.3|350|1 plato|m|lacteos,huevo|salsa|#eec35a
charquican|Charquicán|95|6|12|2.7|350|1 plato|m||salsa|#e59f45
chorrillana|Chorrillana|230|10|18|13.5|400|1/2 para dos|m|huevo|cubo|#d8a146
aji_gallina|Ají de gallina con arroz|160|9|15|7.2|350|1 plato|m|lacteos,gluten,frutossecos|salsa|#f2bd3b
bandeja_paisa|Bandeja paisa|190|9.5|17|9.3|600|1 plato|m|huevo|grano|#a55f38
tamal|Tamal de carne|175|7|18|8.3|200|1 unidad|m||salsa|#ecc36c
enchiladas|Enchiladas de pollo|165|9|14|8|300|3 unidades|m|lacteos|fideo|#c9492d
quesadilla|Quesadilla|300|13|27|15.5|140|1 unidad|v|lacteos,gluten|pan|#eec16a
pupusa|Pupusa de queso y frijol|230|8.5|30|8.5|130|1 unidad|v|lacteos|pan|#efd192
sandwich_jamon|Sándwich de jamón y queso|250|13|27|10|130|1 unidad|m|gluten,lacteos|pan|#e2ad68
sandwich_pollo|Sándwich de pollo con palta|215|13|21|8.8|220|1 unidad|m|gluten|pan|#dba55b
churrasco|Churrasco italiano|235|12.5|18|12.6|300|1 unidad|m|gluten,huevo|pan|#cf9550
spaghetti_bol|Tallarines con salsa boloñesa|140|7.5|17|4.6|350|1 plato|m|gluten|fideo|#dd7a45
mac_queso|Fideos con salsa de queso|164|6.5|19|6.8|250|1 plato|v|gluten,lacteos|fideo|#f2b53e
ramen|Sopa instantánea de fideos|85|2|11.5|3.4|350|1 envase|m|gluten,soya|fideo|#efc56b
crema_zapallo|Crema de zapallo|55|1.2|8.5|1.9|300|1 plato|v|lacteos|salsa|#ef9a35
sopa_pollo|Sopa de pollo con fideos|45|3.2|4.5|1.6|300|1 plato|m|gluten|salsa|#f0cf6e
ensalada_cesar|Ensalada césar con pollo|150|11|6|9.2|300|1 plato|m|gluten,lacteos,huevo,pescado|hoja|#8cbf5c
ensalada_papas|Ensalada de papas con mayonesa|143|2|13|9.3|180|1 taza|v|huevo|cubo|#f6dd98
te|Té o mate sin azúcar|1|0|0.2|0|200|1 taza|vg||salsa|#b8743a
gaseosa_cero|Gaseosa cero|0|0|0|0|350|1 lata|vg||salsa|#3a2420
isotonica|Bebida isotónica|25|0|6.2|0|500|1 botella|vg||salsa|#5fb6d9
energetica|Bebida energética|45|0|11|0|250|1 lata|vg||salsa|#e8cf3e
nectar|Néctar de fruta|50|0.2|12.3|0.1|200|1 vaso|vg||salsa|#f0a63c
batido_platano|Batido de plátano con leche|75|2.8|12|1.8|300|1 vaso|v|lacteos|salsa|#f7e6ae
capuchino|Capuchino|40|2.4|3.6|1.8|240|1 taza|v|lacteos|salsa|#c08a5c
pisco_sour|Pisco sour|150|0.5|13|0|120|1 copa|v|huevo|salsa|#f2f0c0
`;
const ALIMENTOS = {};
for (const l of ALIMENTOS_TXT.trim().split('\n')) {
  const [id, n, kcal, p, c, g, gr, por, dieta, al, forma, color] = l.split('|');
  ALIMENTOS[id] = { id, n, kcal: +kcal, p: +p, c: +c, g: +g, gr: +gr, por, dieta, al: al ? al.split(',') : [], forma, color };
}

/* Recetas: las calorías NO se escriben a mano, se suman desde los ingredientes.
   m = momentos (d desayuno, a almuerzo, c cena, s snack). gustos = etiquetas para recomendar.
   ing: "id gramos" por persona. */
const RECETAS_TXT = [
  ['avena_frutas', 'Avena con plátano y arándanos', 'd', 8, 'dulce,frutas,rapido', 'avena 50,leche 220,plátano 90,arandanos 50,chia 8',
    'Calienta la leche con la avena a fuego medio.|Revuelve 5 minutos hasta que espese.|Sirve con el plátano en rodajas, los arándanos y la chía.'],
  ['avena_vegana', 'Avena con maní y manzana', 'd', 8, 'dulce,frutas,rapido', 'avena 50,bebida_soya 230,manzana 100,crema_mani 16',
    'Cocina la avena en la bebida de soya por 5 minutos.|Corta la manzana en cubos y agrégala al final.|Corona con la mantequilla de maní.'],
  ['huevos_palta', 'Pan integral con palta y huevos', 'd', 10, 'salado,huevos,rapido,chilena', 'pan_int 80,palta 60,huevo 100,tomate 60',
    'Tuesta el pan y muele la palta con una pizca de sal.|Cocina los huevos a tu gusto en sartén antiadherente.|Arma con la palta, el huevo y el tomate encima.'],
  ['arepa_queso', 'Arepa con queso fresco y tomate', 'd', 15, 'salado,colombiana,queso', 'arepa 110,queso_fresco 60,tomate 80',
    'Asa la arepa en sartén, unos 5 minutos por lado.|Ábrela y rellénala con el queso.|Sirve con tomate y orégano.'],
  ['yogur_bowl', 'Bol de yogur griego y frutillas', 'd,s', 5, 'dulce,frutas,rapido', 'yogur_griego 200,frutillas 120,avena 25,nueces 12',
    'Pon el yogur en un bol.|Agrega las frutillas cortadas.|Termina con la avena y las nueces.'],
  ['tofu_revuelto', 'Tofu revuelto con espinaca', 'd,c', 12, 'salado,verduras,rapido', 'tofu 160,espinaca 60,tomate 80,aceite 6,pan_int 40',
    'Desmenuza el tofu con un tenedor.|Saltéalo con el aceite, cúrcuma y sal por 5 minutos.|Agrega espinaca y tomate, cocina 2 minutos y sirve con pan.'],
  ['tortilla_claras', 'Tortilla de huevo y champiñones', 'd,c', 12, 'salado,huevos,rapido', 'huevo 100,clara 100,champi 80,espinaca 40,aceite 5',
    'Dora los champiñones en el aceite.|Bate los huevos con las claras y vierte encima.|Agrega la espinaca, dobla y cocina 2 minutos más.'],
  ['tacos_huevo', 'Tacos de huevo y frijoles', 'd,c', 12, 'salado,huevos,mexicana,rapido', 'tortilla_maiz 56,huevo 100,porotos 80,tomate 60,cebolla 20',
    'Calienta las tortillas y los frijoles.|Revuelve los huevos en sartén.|Rellena y termina con tomate, cebolla y cilantro.'],
  ['pollo_arroz', 'Pollo a la plancha con arroz y brócoli', 'a,c', 25, 'pollo,arroz,casera', 'pollo 150,arroz 150,brocoli 120,aceite 8,limon 10',
    'Sazona el pollo con ajo, limón y pimienta.|Cocínalo 5 a 6 minutos por lado.|Sirve con el arroz, el brócoli al vapor y el aceite en crudo.'],
  ['bowl_mex', 'Bol mexicano de pollo', 'a', 25, 'pollo,arroz,mexicana', 'pollo 130,arroz_int 130,porotos 80,choclo 50,palta 50,tomate 60',
    'Cocina el pollo con comino y paprika, y córtalo en tiras.|Calienta los frijoles y el choclo.|Arma el bol con el arroz y corona con palta y tomate.'],
  ['bowl_veg', 'Bol de quinoa, garbanzos y palta', 'a,c', 20, 'verduras,ensaladas,mediterranea', 'quinoa 150,garbanzos 120,palta 60,pepino 80,tomate 80,limon 15',
    'Dora los garbanzos en sartén con paprika.|Corta el pepino, el tomate y la palta.|Mezcla con la quinoa y aliña con limón y sal.'],
  ['lentejas_guiso', 'Guiso de lentejas con zapallo', 'a,c', 35, 'legumbres,casera,sopas,chilena', 'lentejas 250,zapallo 100,zanahoria 50,cebolla 40,arroz 60,aceite 6',
    'Sofríe la cebolla y la zanahoria en el aceite.|Agrega el zapallo, las lentejas y un poco de agua.|Cocina 20 minutos y sirve con el arroz.'],
  ['porotos_choclo', 'Porotos con zapallo y choclo', 'a', 35, 'legumbres,casera,chilena', 'porotos 250,zapallo 120,choclo 60,cebolla 40,aceite 6',
    'Sofríe la cebolla con ají de color y orégano.|Agrega el zapallo y el choclo con un poco de agua.|Suma los porotos y cocina hasta que espese.'],
  ['salmon_papa', 'Salmón al horno con papas y zapallito', 'a,c', 30, 'pescado,mediterranea', 'salmon 140,papa 180,zapallito 100,limon 15,aceite 5',
    'Hornea las papas en gajos 15 minutos a 200 °C.|Suma el salmón y el zapallito con limón y eneldo.|Hornea 12 minutos más.'],
  ['pescado_ensalada', 'Merluza a la plancha con ensalada chilena', 'a,c', 20, 'pescado,ensaladas,chilena,rapido', 'merluza 180,tomate 150,cebolla 50,papa 150,aceite 10',
    'Cocina la merluza 3 a 4 minutos por lado.|Mezcla tomate y cebolla en pluma con el aceite.|Sirve con la papa cocida.'],
  ['ceviche_camote', 'Ceviche con camote y choclo', 'a,c', 20, 'pescado,peruana,picante', 'merluza 170,camote 150,choclo 70,cebolla 40,limon 50,lechuga 30',
    'Corta el pescado muy fresco en cubos.|Mézclalo con limón, ají, cebolla y sal por 10 minutos.|Sirve con camote y choclo cocidos.'],
  ['camarones_fideos', 'Fideos de arroz con camarones', 'a,c', 18, 'mariscos,asiatica,picante,rapido', 'camarones 150,fideo_arroz 180,pimenton 60,zanahoria 50,repollo 50,aceite 8',
    'Saltea las verduras a fuego fuerte 3 minutos.|Agrega los camarones y cocina 2 minutos.|Suma los fideos, limón y ají, y mezcla.'],
  ['pasta_bolo', 'Pasta a la boloñesa liviana', 'a,c', 30, 'carne,pasta,italiana', 'pasta 180,carne_molida 110,salsa_tomate 120,zanahoria 30,cebolla 30',
    'Dora la carne con cebolla y zanahoria rallada.|Agrega la salsa de tomate y cocina 10 minutos.|Mezcla con la pasta al dente.'],
  ['pasta_lentejas', 'Pasta con boloñesa de lentejas', 'a,c', 25, 'pasta,italiana,legumbres', 'pasta 170,lentejas 130,salsa_tomate 130,champi 60,aceite 6',
    'Saltea los champiñones en el aceite.|Agrega lentejas y salsa, y cocina 8 minutos.|Mezcla con la pasta y albahaca.'],
  ['carne_camote', 'Bistec con camote asado y ensalada', 'a,c', 30, 'carne,casera', 'carne 150,camote 180,lechuga 60,tomate 80,aceite 8',
    'Asa el camote en rodajas 20 minutos a 200 °C.|Cocina el bistec a fuego fuerte, 3 minutos por lado.|Sirve con la ensalada aliñada.'],
  ['lomo_casero', 'Lomo saltado casero', 'a', 25, 'carne,peruana,arroz', 'carne 130,papa 130,arroz 110,cebolla 50,tomate 70,aceite 8',
    'Sella la carne en tiras a fuego muy fuerte.|Agrega cebolla y tomate con vinagre y ají, 2 minutos.|Sirve con papas al horno y arroz.'],
  ['tacos_pollo', 'Tacos de pollo con palta', 'a,c', 20, 'pollo,mexicana,picante,rapido', 'tortilla_maiz 84,pollo 120,palta 50,repollo 50,tomate 60,limon 10',
    'Cocina el pollo con paprika y desmenúzalo.|Calienta las tortillas.|Rellena con repollo, tomate, palta y limón.'],
  ['tofu_salteado', 'Tofu salteado con arroz integral', 'a,c', 20, 'asiatica,verduras,arroz,rapido', 'tofu 170,arroz_int 150,brocoli 90,pimenton 60,zanahoria 40,aceite 8',
    'Dora el tofu en cubos por todos lados.|Saltea las verduras 4 minutos con jengibre y ajo.|Mezcla con el tofu y sirve sobre el arroz.'],
  ['curry_garbanzos', 'Curry de garbanzos y espinaca', 'a,c', 25, 'legumbres,india,picante', 'garbanzos 180,salsa_tomate 120,espinaca 80,arroz 110,cebolla 40,aceite 8',
    'Sofríe la cebolla con curry y jengibre.|Agrega salsa y garbanzos, cocina 12 minutos.|Suma la espinaca al final y sirve con arroz.'],
  ['ensalada_atun', 'Ensalada de atún, papa y huevo', 'a,c', 15, 'pescado,ensaladas,rapido,mediterranea', 'atun 120,papa 160,huevo 50,lechuga 60,tomate 80,aceite 10',
    'Cuece las papas y el huevo.|Corta todo y mezcla con el atún.|Aliña con aceite, limón y sal.'],
  ['ensalada_pollo', 'Ensalada tibia de pollo y manzana', 'c', 15, 'pollo,ensaladas,rapido', 'pollo 130,lechuga 80,manzana 80,nueces 12,yogur 40,zanahoria 40',
    'Cocina el pollo y córtalo en láminas.|Mezcla lechuga, manzana y zanahoria.|Aliña con yogur y limón, y agrega las nueces.'],
  ['crema_zapallo', 'Crema de zapallo con huevo duro', 'c', 25, 'sopas,casera,verduras,chilena', 'zapallo 300,papa 80,cebolla 40,huevo 100,leche 60,aceite 5',
    'Cuece zapallo, papa y cebolla 15 minutos.|Licúa con la leche y calienta.|Sirve con el huevo picado y perejil.'],
  ['sopa_pollo', 'Sopa de pollo con fideos de arroz', 'c', 25, 'sopas,pollo,casera,asiatica', 'pollo 120,fideo_arroz 120,zanahoria 50,repollo 60,champi 50,aceite 4',
    'Hierve el pollo en agua con jengibre y sal.|Agrega las verduras y cocina 8 minutos.|Suma los fideos y sirve con cilantro.'],
  ['pavo_wrap', 'Wrap de pavo y verduras', 'c,s', 10, 'rapido,salado', 'tortilla_trigo 50,pavo 100,lechuga 40,tomate 50,yogur 30',
    'Calienta la tortilla unos segundos.|Unta el yogur con mostaza.|Rellena con pavo y verduras, y enrolla.'],
  ['hummus_bast', 'Hummus con bastones de verdura', 's', 5, 'salado,verduras,rapido,mediterranea', 'hummus 70,zanahoria 80,pepino 80',
    'Corta la zanahoria y el pepino en bastones.|Sirve con el hummus.'],
  ['fruta_almendras', 'Manzana con almendras', 's', 2, 'dulce,frutas,rapido', 'manzana 160,almendras 18',
    'Corta la manzana en gajos.|Acompaña con las almendras.'],
  ['batido_prote', 'Batido de proteína y plátano', 's,d', 4, 'dulce,frutas,rapido', 'whey 30,leche 200,plátano 100,avena 15',
    'Pon todo en la licuadora con hielo.|Licúa 40 segundos y toma enseguida.'],
  ['batido_soya', 'Batido de soya, mango y chía', 's,d', 4, 'dulce,frutas,rapido', 'bebida_soya 250,mango 120,chia 10,tofu 60',
    'Pon todo en la licuadora con hielo.|Licúa hasta que quede cremoso.'],
  ['fruta_piña', 'Piña con maní tostado', 's', 3, 'dulce,frutas,rapido', 'piña 180,mani 15',
    'Corta la piña en cubos.|Espolvorea el maní y un toque de limón.'],
  ['garbanzos_crujientes', 'Garbanzos crujientes', 's', 25, 'salado,legumbres,picante', 'garbanzos 100,aceite 4',
    'Seca bien los garbanzos y mézclalos con aceite y paprika.|Hornea 20 minutos a 200 °C, moviendo a la mitad.'],
];
const RECETAS = RECETAS_TXT.map(([id, n, m, min, gustos, ing, pasos]) => {
  const r = { id, n, m: m.split(','), min, gustos: gustos.split(','), pasos: pasos.split('|'), kcal: 0, p: 0, c: 0, g: 0, al: [], dieta: 'vg' };
  const rango = { vg: 0, v: 1, p: 2, m: 3 };
  r.ing = ing.split(',').map(x => { const i = x.lastIndexOf(' '); return { a: ALIMENTOS[x.slice(0, i)], gr: +x.slice(i + 1) }; });
  for (const { a, gr } of r.ing) {
    for (const k of ['kcal', 'p', 'c', 'g']) r[k] += a[k] * gr / 100;
    for (const x of a.al) if (!r.al.includes(x)) r.al.push(x);
    if (rango[a.dieta] > rango[r.dieta]) r.dieta = a.dieta;
  }
  for (const k of ['kcal', 'p', 'c', 'g']) r[k] = Math.round(r[k]);
  return r;
});

if (typeof module !== 'undefined') module.exports = { ALIMENTOS, RECETAS };

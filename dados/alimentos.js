/* Ferro — tabela de alimentos. Valores por 100 g: id|nome|kcal|proteína|hidratos|gordura|medidas comuns (nome=gramas; separadas por ;).
   Origem dos valores: USDA National Nutrient Database for Standard Reference, versão 28 (domínio público). O id é o número do alimento nessa tabela.
   Os nomes em português e as medidas são da Ferro; as medidas são aproximações de porções comuns.
   Para acrescentar um alimento: uma linha nova na categoria certa, com um id que ainda não exista. */
const ALIM_TXT=String.raw`
#Carne e aves
05747|Peito de frango grelhado|151|30.5|0|3.2|1 peito=170
05062|Peito de frango cru|120|22.5|0|2.6|1 peito=200
05082|Perna de frango assada, sem pele|174|24.2|0|7.8|1 perna=95
05094|Coxa de frango assada, com pele|232|23.3|0|14.7|1 coxa=62
05103|Asa de frango assada|254|23.8|0|16.9|1 asa=34
05009|Frango assado com pele|239|27.3|0|13.6|1 dose=150
05711|Peito de peru assado|136|29.5|0|2|1 bife=120
07046|Fiambre de peru|109|21.8|3.5|0.8|1 fatia=20
05306|Peru picado cozinhado|203|27.4|0|10.4|1 dose=120
05142|Pato assado, sem pele|201|23.5|0|11.2|1 dose=120
23629|Bife da vazia grelhado|187|29.5|0|6.7|1 bife=150
23628|Bife do lombo grelhado|206|29|0|9.1|1 bife=150
23621|Bife da alcatra grelhado|193|32|0|6.2|1 bife=150
23563|Carne de vaca picada 10% gordura, cozinhada|217|26.1|0|11.8|1 hambúrguer=85
23573|Carne de vaca picada 20% gordura, cozinhada|270|25.8|0|17.8|1 hambúrguer=85
23614|Carne de vaca estufada|224|34.7|0|8.4|1 dose=120
17103|Vitela assada|150|28.1|0|3.4|1 dose=120
10061|Lombo de porco assado|143|26.2|0|3.5|1 dose=120
10050|Costeleta de porco grelhada|186|25.8|0|8.4|1 costeleta=100
10089|Entrecosto cozinhado|397|29.1|0|30.3|1 dose=150
10220|Carne de porco picada, cozinhada|297|25.7|0|20.8|1 dose=120
17014|Borrego assado|191|28.3|0|7.7|1 dose=120
17179|Coelho estufado|206|30.4|0|8.4|1 dose=120
10862|Bacon frito|468|33.9|1.7|35.1|1 fatia=8
07029|Fiambre|163|16.6|3.8|8.6|1 fatia=20
10141|Presunto|195|27.8|0.3|8.3|1 fatia=15
07019|Chouriço|455|24.1|1.9|38.3|1 rodela=10
07939|Salsicha tipo Frankfurt|269|12.8|0.3|23.7|1 salsicha=45
07071|Salame|407|22.6|1.6|33.7|1 fatia=10
07050|Mortadela|311|16.4|3|25.4|1 fatia=15
13327|Fígado de vaca frito|175|26.5|5.2|4.7|1 dose=100
05305|Peru picado cru|148|19.7|0|7.7|1 dose=120
23557|Carne de vaca picada 5% gordura, crua|137|21.4|0|5|1 dose=125
23562|Carne de vaca picada 10% gordura, crua|176|20|0|10|1 dose=125
10060|Lombo de porco cru|109|20.9|0|2.2|1 dose=150
#Peixe e marisco
15016|Bacalhau cozido|105|22.8|0|0.9|1 posta=150
15018|Bacalhau salgado seco|290|62.8|0|2.4|1 posta=150
15133|Pescada cozida|116|23.5|0|1.7|1 posta=130
15237|Salmão grelhado|206|22.1|0|12.3|1 posta=150
15236|Salmão cru|208|20.4|0|13.4|1 posta=150
15077|Salmão fumado|117|18.3|0|4.3|1 fatia=20
15221|Atum fresco grelhado|130|29.1|0|0.6|1 bife=150
15121|Atum em água, escorrido|86|19.4|0|1|1 lata=85
15119|Atum em óleo, escorrido|198|29.1|0|8.2|1 lata=85
15088|Sardinhas em óleo, escorridas|208|24.6|0|11.4|1 sardinha=24;1 lata=90
15047|Cavala cozinhada|262|23.9|0|17.8|1 filete=88
15102|Dourada ou pargo grelhado|128|26.3|0|1.7|1 filete=170
15092|Robalo grelhado|124|23.6|0|2.6|1 filete=101
15111|Peixe-espada grelhado|172|23.4|0|7.9|1 posta=106
15029|Linguado cozinhado|86|15.2|0|2.4|1 filete=127
15241|Truta grelhada|168|23.8|0|7.4|1 filete=71
15262|Tilápia grelhada|128|26.1|0|2.6|1 filete=87
15061|Perca cozinhada|117|24.9|0|1.2|1 filete=46
15151|Camarão cozido|119|22.8|1.5|1.7|1 dose=100
15230|Polvo cozido|164|29.8|4.4|2.1|1 dose=120
15175|Lulas cruas|92|15.6|3.1|1.4|1 dose=150
15165|Mexilhão cozido|172|23.8|7.4|4.5|1 dose=85
15159|Amêijoas cozidas|148|25.6|5.1|1.9|1 dose=85
15138|Delícias do mar|95|7.6|15|0.5|1 unidade=16
15015|Bacalhau fresco cru|82|17.8|0|0.7|1 posta=180
15203|Tamboril cozido|97|18.6|0|1.9|1 posta=130
15222|Pregado cozinhado|122|20.6|0|3.8|1 posta=130
15229|Choco cozido|158|32.5|1.6|1.4|1 dose=120
15002|Anchovas em óleo|210|28.9|0|9.7|1 filete=4
#Ovos e laticínios
01129|Ovo cozido|155|12.6|1.1|10.6|1 ovo=50
01123|Ovo cru|143|12.6|0.7|9.5|1 ovo=50
01128|Ovo estrelado|196|13.6|0.8|14.8|1 ovo=46
01132|Ovos mexidos|149|10|1.6|11|1 ovo=61
01130|Omelete|154|10.6|0.6|11.7|1 ovo=61
01124|Clara de ovo|52|10.9|0.7|0.2|1 clara=33
01125|Gema de ovo|322|15.9|3.6|26.5|1 gema=17
01085|Leite magro|34|3.4|5|0.1|1 copo=245;1 chávena=200
01079|Leite meio-gordo|50|3.3|4.8|2|1 copo=245;1 chávena=200
01077|Leite gordo|61|3.1|4.8|3.2|1 copo=245;1 chávena=200
01202|Leite com chocolate|78|3|12.1|1.9|1 pacote=200
01116|Iogurte natural|61|3.5|4.7|3.2|1 iogurte=125
01118|Iogurte natural magro|56|5.7|7.7|0.2|1 iogurte=125
01293|Iogurte grego natural|97|9|4|5|1 iogurte=125
01256|Iogurte grego magro|59|10.2|3.6|0.4|1 iogurte=125
01121|Iogurte de fruta magro|102|4.4|19.1|1.1|1 iogurte=125
01022|Queijo flamengo ou gouda|356|24.9|2.2|27.4|1 fatia=20
01018|Queijo edam|357|25|1.4|27.8|1 fatia=20
01009|Queijo cheddar|404|22.9|3.1|33.3|1 fatia=20
01026|Queijo mozarela|300|22.2|2.2|22.4|1 bola=125;1 fatia=28
01019|Queijo feta|264|14.2|4.1|21.3|1 cubo=17
01032|Queijo parmesão ralado|420|28.4|13.9|27.8|1 colher de sopa=5
01159|Queijo de cabra|264|18.5|0|21.1|1 fatia=28
01006|Queijo brie|334|20.8|0.5|27.7|1 fatia=28
01017|Queijo creme|350|6.2|5.5|34.4|1 colher de sopa=15
01036|Requeijão ou ricota|174|11.3|3|13|1 fatia=50
01015|Queijo cottage|81|10.4|4.8|2.3|1 embalagem=200;1 colher de sopa=20
01001|Manteiga|717|0.8|0.1|81.1|1 colher de chá=5
01053|Natas|340|2.8|2.7|36.1|1 colher de sopa=15
19095|Gelado de baunilha|207|3.5|23.6|11|1 bola=66
01140|Ovo de codorniz|158|13.1|0.4|11.1|1 ovo=9
01095|Leite condensado|321|7.9|54.4|8.7|1 colher de sopa=19
#Cereais, pão e massas
20045|Arroz branco cozido|130|2.7|28.2|0.3|1 colher de servir=60;1 prato=180
20037|Arroz integral cozido|123|2.7|25.6|1|1 colher de servir=60;1 prato=180
20044|Arroz basmati ou agulha cru|365|7.1|80|0.7|1 dose=70
20121|Massa cozida|158|5.8|30.9|0.9|1 prato=180
20125|Massa integral cozida|149|6|30.1|1.7|1 prato=180
20120|Massa crua|371|13|74.7|1.5|1 dose=80
20029|Cuscuz cozido|112|3.8|23.2|0.2|1 chávena=157
20137|Quinoa cozida|120|4.4|21.3|1.9|1 chávena=185
20013|Bulgur cozido|83|3.1|18.6|0.2|1 chávena=182
18029|Pão de trigo|272|10.8|51.9|2.4|1 pão=50;1 fatia=30
18075|Pão integral|252|12.4|42.7|3.5|1 fatia=32
18069|Pão de forma branco|266|8.8|49.4|3.3|1 fatia=27
18060|Pão de centeio|259|8.5|48.3|3.3|1 fatia=32
28397|Pão de mistura ou cereais|265|13.4|43.3|4.2|1 fatia=30
18041|Pão pita|275|9.1|55.7|1.2|1 pita=60
18364|Tortilha de trigo|306|8.2|49.4|8|1 tortilha=49
18363|Tortilha de milho|218|5.7|44.6|2.9|1 tortilha=24
18239|Croissant|406|8.2|45.8|21|1 croissant=57
18350|Pão de hambúrguer|279|9.8|50.1|3.9|1 pão=43
08120|Flocos de aveia|379|13.2|67.7|6.5|1 colher de sopa=10;1 dose=40
08121|Papa de aveia feita com água|71|2.5|12|1.5|1 taça=234
08020|Corn flakes|357|7.5|84.1|0.4|1 taça=30
08037|Granola|489|13.7|53.9|24.3|1 taça=50
08286|Muesli|355|8.6|74.9|5.4|1 taça=50
20081|Farinha de trigo|364|10.3|76.3|1|1 colher de sopa=8
20132|Farinha de aveia|404|14.7|65.7|9.1|1 colher de sopa=8
28351|Bolachas Maria|406|7|70.5|10.6|1 bolacha=6
18228|Bolacha de água e sal|418|9.5|74|8.6|1 bolacha=3
19816|Bolacha de arroz|387|8.2|81.5|2.8|1 bolacha=9
18220|Tostas|390|12.1|76.6|3.2|1 tosta=5
19034|Pipocas simples|387|12.9|77.8|4.5|1 taça=8
18293|Panquecas|227|6.4|28.3|9.7|1 panqueca=38
20020|Farinha de milho|362|8.1|76.9|3.6|1 colher de sopa=8
20027|Amido de milho|381|0.3|91.3|0.1|1 colher de sopa=8
#Leguminosas e soja
16015|Feijão preto cozido|132|8.9|23.7|0.5|1 chávena=172;1 colher de servir=60
16033|Feijão encarnado cozido|127|8.7|22.8|0.5|1 chávena=177;1 colher de servir=60
16050|Feijão branco cozido|139|9.7|25.1|0.3|1 chávena=179;1 colher de servir=60
16057|Grão-de-bico cozido|164|8.9|27.4|2.6|1 chávena=164;1 colher de servir=60
16070|Lentilhas cozidas|116|9|20.1|0.4|1 chávena=198;1 colher de servir=60
16063|Feijão-frade cozido|116|7.7|20.8|0.5|1 chávena=172
11305|Ervilhas cozidas|84|5.4|15.6|0.2|1 chávena=160
11089|Favas cozidas|62|4.8|10.1|0.5|1 chávena=170
16077|Tremoços|119|15.6|9.9|2.9|1 mão-cheia=30
16158|Húmus|166|7.9|14.3|9.6|1 colher de sopa=15
16426|Tofu firme|144|17.3|2.8|8.7|1 dose=100
16114|Tempeh|192|20.3|7.6|10.8|1 dose=100
11212|Edamame|121|11.9|8.9|5.2|1 chávena=155
48052|Seitan (glúten de trigo, em pó)|370|75.2|13.8|1.9|1 dose=30
16222|Bebida de soja sem açúcar|33|2.9|1.7|1.6|1 copo=243
14091|Bebida de amêndoa sem açúcar|15|0.6|0.6|1.1|1 copo=240
#Batatas e tubérculos
11367|Batata cozida|86|1.7|20|0.1|1 batata=130
11674|Batata assada com pele|93|2.5|21.1|0.1|1 batata=173
11934|Puré de batata|113|1.9|16.8|4.2|1 dose=200
21138|Batatas fritas|312|3.4|41.4|14.7|1 dose=120
19411|Batatas fritas de pacote|532|6.4|53.8|34|1 pacote=30
11510|Batata-doce cozida|76|1.4|17.7|0.1|1 batata=150
11508|Batata-doce assada|90|2|20.7|0.1|1 batata=114
11134|Mandioca crua|160|1.4|38.1|0.3|1 dose=100
11602|Inhame cozido|116|1.5|27.5|0.1|1 dose=130
11168|Milho doce cozido|96|3.4|21|1.5|1 espiga=100
#Legumes
11091|Brócolos cozidos|35|2.4|7.2|0.4|1 chávena=156
11136|Couve-flor cozida|23|1.8|4.1|0.5|1 chávena=124
11110|Couve cozida|23|1.3|5.5|0.1|1 chávena=150
11099|Couve-de-bruxelas cozida|36|2.5|7.1|0.5|1 couve=21
11233|Couve kale crua|49|4.3|8.8|0.9|1 chávena=21
11457|Espinafres crus|23|2.9|3.6|0.4|1 chávena=30
11458|Espinafres cozidos|23|3|3.8|0.3|1 chávena=180
11251|Alface|17|1.2|3.3|0.3|1 taça=50
11959|Rúcula|25|2.6|3.6|0.7|1 taça=20
11591|Agrião|11|2.3|1.3|0.1|1 taça=34
11529|Tomate|18|0.9|3.9|0.2|1 tomate=123
11529b|Tomate cherry|18|0.9|3.9|0.2|1 unidade=17
11547|Polpa de tomate|38|1.6|9|0.2|1 colher de sopa=16
11205|Pepino|15|0.7|3.6|0.1|1 pepino=300;1 rodela=7
11124|Cenoura crua|41|0.9|9.6|0.2|1 cenoura=61
11125|Cenoura cozida|35|0.8|8.2|0.2|1 chávena=156
11282|Cebola|40|1.1|9.3|0.1|1 cebola=110
11215|Alho|149|6.4|33.1|0.5|1 dente=3
11821|Pimento vermelho|31|1|6|0.3|1 pimento=119
11333|Pimento verde|20|0.9|4.6|0.2|1 pimento=119
11478|Courgette cozida|15|1.1|2.7|0.4|1 chávena=180
11210|Beringela cozida|35|0.8|8.7|0.2|1 chávena=99
11423|Abóbora cozida|20|0.7|4.9|0.1|1 chávena=245
11053|Feijão-verde cozido|35|1.9|7.9|0.3|1 chávena=125
11012|Espargos cozidos|22|2.4|4.1|0.2|1 espargo=15
11260|Cogumelos crus|22|3.1|3.3|0.3|1 chávena=70
11261|Cogumelos cozinhados|28|2.2|5.3|0.5|1 chávena=156
11081|Beterraba cozida|44|1.7|10|0.2|1 beterraba=50
11247|Alho-francês cozido|31|0.8|7.6|0.2|1 unidade=124
11565|Nabo cozido|22|0.7|5.1|0.1|1 chávena=156
11143|Aipo|16|0.7|3|0.2|1 talo=40
11429|Rabanete|16|0.7|3.4|0.1|1 unidade=5
11172|Milho doce em lata|67|2.3|14.3|1.2|1 colher de sopa=15
09193|Azeitonas pretas|115|0.8|6.3|10.7|1 azeitona=4
09195|Azeitonas verdes|145|1|3.8|15.3|1 azeitona=4
11162|Couve-galega cozida|33|2.7|5.7|0.7|1 chávena=190
11569|Grelos de nabo cozidos|20|1.1|4.4|0.2|1 chávena=144
11243|Cogumelos portobello grelhados|29|3.3|4.4|0.6|1 cogumelo=84
#Fruta
09003|Maçã|52|0.3|13.8|0.2|1 maçã=182
09040|Banana|89|1.1|22.8|0.3|1 banana=118
09200|Laranja|47|0.9|11.8|0.1|1 laranja=131
09218|Tangerina|53|0.8|13.3|0.3|1 tangerina=88
09252|Pera|57|0.4|15.2|0.1|1 pera=178
09236|Pêssego|39|0.9|9.5|0.2|1 pêssego=150
09191|Nectarina|44|1.1|10.6|0.3|1 nectarina=142
09279|Ameixa|46|0.7|11.4|0.3|1 ameixa=66
09148|Kiwi|61|1.1|14.7|0.5|1 kiwi=69
09316|Morangos|32|0.7|7.7|0.3|1 morango=12;1 taça=150
09050|Mirtilos|57|0.7|14.5|0.3|1 taça=148;1 mão-cheia=40
09302|Framboesas|52|1.2|11.9|0.7|1 taça=123
09042|Amoras|43|1.4|9.6|0.5|1 taça=144
09070|Cerejas|63|1.1|16|0.2|1 cereja=8;1 taça=138
09132|Uvas|69|0.7|18.1|0.2|1 bago=5;1 taça=151
09326|Melancia|30|0.6|7.5|0.1|1 fatia=286
09184|Melão|36|0.5|9.1|0.1|1 fatia=160
09181|Meloa|34|0.8|8.2|0.2|1 fatia=100
09266|Ananás|50|0.5|13.1|0.1|1 fatia=84
09176|Manga|60|0.8|15|0.4|1 manga=336
09226|Papaia|43|0.5|10.8|0.3|1 papaia=275
09231|Maracujá|97|2.2|23.4|0.7|1 maracujá=18
09037|Abacate|160|2|8.5|14.7|1 abacate=150;1 metade=75
09150|Limão, sem casca|29|1.1|9.3|0.3|1 limão=58
09112|Toranja|42|0.8|10.7|0.1|1 metade=123
09286|Romã|83|1.7|18.7|1.2|1 romã=282
09089|Figo|74|0.8|19.2|0.3|1 figo=50
09263|Dióspiro|70|0.6|18.6|0.2|1 dióspiro=168
12104|Coco fresco|354|3.3|15.2|33.5|1 pedaço=45
09139|Goiaba|68|2.5|14.3|0.9|1 goiaba=55
09298|Passas|299|3.1|79.2|0.5|1 colher de sopa=9
09421|Tâmaras|277|1.8|75|0.1|1 tâmara=24
09094|Figos secos|249|3.3|63.9|0.9|1 figo=8
09291|Ameixas secas|240|2.2|63.9|0.4|1 ameixa=10
09032|Alperces secos|241|3.4|62.6|0.5|1 metade=4
09206|Sumo de laranja natural|45|0.7|10.4|0.2|1 copo=248
09016|Sumo de maçã|46|0.1|11.3|0.1|1 copo=248
#Frutos secos e sementes
12061|Amêndoas|579|21.1|21.6|49.9|1 amêndoa=1.2;1 mão-cheia=28
12155|Nozes|654|15.2|13.7|65.2|1 noz=4;1 mão-cheia=28
12087|Cajus|553|18.2|30.2|43.9|1 mão-cheia=28
12120|Avelãs|628|14.9|16.7|60.8|1 mão-cheia=28
12151|Pistácios|560|20.2|27.2|45.3|1 mão-cheia=28
16390|Amendoins torrados|587|24.4|21.3|49.7|1 mão-cheia=28
12167|Castanhas assadas|245|3.2|53|2.2|1 castanha=8
12147|Pinhões|673|13.7|13.1|68.4|1 colher de sopa=9
16398|Manteiga de amendoim|598|22.2|22.3|51.4|1 colher de sopa=16
12195|Manteiga de amêndoa|614|21|18.8|55.5|1 colher de sopa=16
12006|Sementes de chia|486|16.5|42.1|30.7|1 colher de sopa=12
12220|Sementes de linhaça|534|18.3|28.9|42.2|1 colher de sopa=10
12014|Sementes de abóbora|559|30.2|10.7|49|1 colher de sopa=9
12036|Sementes de girassol|584|20.8|20|51.5|1 colher de sopa=9
12023|Sementes de sésamo|573|17.7|23.4|49.7|1 colher de sopa=9
#Gorduras e molhos
04053|Azeite|884|0|0|100|1 colher de sopa=13.5;1 colher de chá=4.5;1 fio=5
04506|Óleo de girassol|884|0|0|100|1 colher de sopa=13.6
04047|Óleo de coco|892|0|0|99.1|1 colher de sopa=13.6
04611|Margarina|713|0.2|0.8|80.2|1 colher de chá=5
04025|Maionese|680|1|0.6|74.8|1 colher de sopa=14
11935|Ketchup|101|1|27.4|0.1|1 colher de sopa=17
02046|Mostarda|60|3.7|5.8|3.3|1 colher de chá=5
16123|Molho de soja|53|8.1|4.9|0.6|1 colher de sopa=16
06931|Molho de tomate para massa|50|1.4|7.4|1.6|1 dose=125
06627|Molho pesto|426|5|6.1|42.4|1 colher de sopa=15
12118|Leite de coco em lata|197|2|2.8|21.3|1 colher de sopa=15
02069|Vinagre balsâmico|88|0.5|17|0|1 colher de sopa=16
#Doces e snacks
19335|Açúcar|387|0|100|0|1 colher de chá=4;1 pacote=6
19296|Mel|304|0.3|82.4|0|1 colher de sopa=21;1 colher de chá=7
19297|Compota|278|0.4|68.9|0.1|1 colher de sopa=20
19904|Chocolate preto 70–85%|598|7.8|45.9|42.6|1 quadrado=10
19120|Chocolate de leite|535|7.7|59.4|29.7|1 quadrado=7
19125|Creme de avelã e cacau|541|5.4|62.2|29.7|1 colher de sopa=19
19165|Cacau em pó sem açúcar|228|19.6|57.9|13.7|1 colher de sopa=5
18146|Bolo simples ou de iogurte|361|5.3|53|14.6|1 fatia=68
18096|Bolo de chocolate com cobertura|389|3.5|52.8|20.1|1 fatia=64
18273|Queque|296|6.9|41.4|11.4|1 queque=57
18159|Bolachas com pepitas de chocolate|492|5.1|65.4|24.7|1 bolacha=10
18166|Bolacha recheada de chocolate|464|5.2|71|19.1|1 bolacha=11
18250|Donut com açúcar|426|5.2|50.8|22.9|1 donut=47
19173|Gelatina|62|1.2|14.2|0|1 taça=135
36404|Arroz-doce|146|3.2|24.9|3.7|1 taça=144
19168|Pudim flan|104|5|11|4.6|1 pudim=141
19015|Barra de cereais|471|10.1|64.4|19.8|1 barra=28
25067|Barra de proteína|412|30.3|38.4|15.2|1 barra=60
18178|Bolachas de aveia|450|6.2|68.7|18.1|1 bolacha=18
19116|Marshmallows|318|1.8|81.3|0.2|1 unidade=7
19107|Rebuçados|394|0|98|0.2|1 rebuçado=5
42187|Gelado de iogurte|127|3|21.6|3.6|1 bola=72
#Bebidas
14411|Água|0|0|0|0|1 copo=200;1 garrafa=500
14210|Café expresso|9|0.1|1.7|0.2|1 café=30
14209|Café de filtro|1|0.1|0|0|1 chávena=237
14355|Chá sem açúcar|1|0|0.3|0|1 chávena=237
14148|Refrigerante de cola|42|0|10.4|0.2|1 lata=330
14146|Refrigerante de cola sem açúcar|1|0.1|0.1|0|1 lata=330
14003|Cerveja|43|0.5|3.5|0|1 imperial=200;1 garrafa=330
14096|Vinho tinto|85|0.1|2.6|0|1 copo=150
14106|Vinho branco|82|0.1|2.6|0|1 copo=150
14461|Bebida isotónica|32|0|7.8|0.1|1 garrafa=500
14625|Bebida energética|46|0.2|12.1|0.1|1 lata=250
12119|Água de coco|19|0.7|3.7|0.2|1 copo=240
#Suplementos
14066|Proteína whey em pó|352|78.1|6.2|1.6|1 dose=30
16122|Proteína de soja em pó|335|88.3|0|3.4|1 dose=30
#Refeições prontas
21224|Pizza de queijo|268|10.4|29|12.3|1 fatia=107
22903|Pizza com fiambre ou pepperoni|274|14.4|24.7|13.1|1 fatia=113
21112|Hambúrguer simples|311|16.5|23.2|16.7|1 hambúrguer=90
21090|Cheeseburger|270|13.5|25.5|12.9|1 hambúrguer=119
21118|Cachorro-quente|247|10.6|18.4|14.8|1 cachorro=98
21229|Nuggets de frango|307|15.9|14.9|20.4|1 nugget=16
22916|Lasanha de carne|124|6.6|14.4|4.4|1 dose=250
06468|Sopa de legumes|28|0.9|4.9|0.8|1 prato=245
06419|Canja|24|1.2|3|0.8|1 prato=245
`;
const ALIM=[],ALIM_CAT=[];
ALIM_TXT.trim().split('\n').forEach(l=>{if(l[0]==='#')return ALIM_CAT.push(l.slice(1));const[id,n,k,p,c,g,m]=l.split('|');ALIM.push({id,n,kcal:+k,p:+p,c:+c,g:+g,cat:ALIM_CAT.at(-1),med:m.split(';').filter(Boolean).map(x=>{const i=x.lastIndexOf('=');return[x.slice(0,i),+x.slice(i+1)]})})});

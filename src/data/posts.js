const posts = [
  {
    id: 1,
    title: "Oktoberfest de Blumenau",
    content: "La mayor fiesta alemana fuera de Alemania, celebrada cada octubre en Santa Catarina.",
    descripcion: "Cada octubre, la ciudad de Blumenau se transforma en un pedazo de Baviera en pleno Brasil. Con más de 600.000 visitantes, es la segunda mayor fiesta alemana del mundo. Cerveza artesanal, trajes típicos, música y danzas folclóricas llenan las calles de esta ciudad fundada por inmigrantes alemanes en 1850.",
    gastronomia: "Churrasco gaúcho (costela asada lentamente), Barreado (cozido de carne em panela de barro), Chimarrão (erva-mate quente), Marreco recheado, Cucas alemãs e Bratwurst local.",
    fiestas: "Oktoberfest (octubre), Stammtisch, Dia da Imigração Alemã, Festa da Colônia.",
    capital: "Florianópolis",
    category: "Sul",
    region: "Santa Catarina",
    image: "https://static.ndmais.com.br/2024/10/publico-oktoberfest-blumenau-5-1300x866.jpg"
  },
  {
    id: 2,
    title: "Fiesta Junina en el Nordeste",
    content: "Tradición popular con forró, cuadrillas y vestidos coloridos cada junio.",
    descripcion: "La Festa Junina es una de las celebraciones más queridas de Brasil. Originada en tradiciones portuguesas y africanas, honra a los santos católicos San Antonio, San Juan y San Pedro. Las calles se llenan de colores, música de forró y cuadrillas bailando. La gastronomía del Nordeste es riquísima en sabores fuertes y herencia africana — base de feijão-fradinho, coco, frutos del mar, carne de sol y especias.",
    gastronomia: "Acarajé (bolinho de alubias-fradinho frito no dendê com vatapá), Moqueca Baiana (peixe com leite de coco e dendê), Baião de Dois (arroz, feijão-de-corda, queijo coalho e carne-seca), Canjica, Pamonha e Pé-de-moleque.",
    fiestas: "Fiesta Junina (junio), Carnaval de Recife, Carnaval de Salvador, Lavagem do Bonfim, Festa de Iemanjá.",
    capital: "Recife",
    category: "Nordeste",
    region: "Pernambuco",
    image: "https://agencia.petrobras.com.br/documents/10623376/0/Festa%20de%20S%C3%A3o%20Jo%C3%A3o%20de%20Campina%20Grande%20(PB)_Foto2/76acb0aa-2e45-d8ef-4147-dc938525f20e"
  },
  {
    id: 3,
    title: "Acarajé de Bahia",
    content: "Patrimônio cultural imaterial: croqueta freido en dendê relleno de vatapá e camarão(gambas).",
    descripcion: "El acarajé es mucho más que comida: es patrimonio cultural inmaterial de Brasil. Preparado por las baianas de acarajé — mujeres vestidas de blanco con turbante — este bolito de frijol frito en aceite de palma relleno de vatapá y camarón seco es símbolo vivo de la cultura afrobrasileña. La base africana del Nordeste usa feijão-fradinho, dendê, coco, quiabo y temperos fortes.",
    gastronomia: "Acarajé, Moqueca Baiana, Vatapá, Caruru, Bobó de Camarão, Cocada.",
    fiestas: "Carnaval de Salvador, Festa de Iemanjá (febrero), Lavagem do Bonfim, Micareta.",
    capital: "Salvador",
    category: "Nordeste",
    region: "Bahia",
    image: "https://as1.ftcdn.net/v2/jpg/20/52/35/60/1000_F_2052356047_Oxtxlp0nrlAIEH5FzJC1e1T8L7GUUNng.jpg"
  },
  {
    id: 4,
    title: "Cristo Redentor — Rio de Janeiro",
    content: "El símbolo más famoso de Brasil, en lo alto del Corcovado con vista panorámica.",
    descripcion: "A 710 metros sobre el nivel del mar, el Cristo Redentor extiende sus brazos sobre una de las ciudades más bellas del mundo. Inaugurado en 1931, es una de las Siete Maravillas del Mundo Moderno. La gastronomía del Sudeste fusiona tradiciones indígenas, tropeiras e inmigrantes — base de feijão preto, carne suína, milho, queijo e derivados do trigo.",
    gastronomia: "Feijoada (feijão preto con carnes suínas — prato nacional), Pão de Queijo (herança mineira de polvilho e queijo), Virado à Paulista (tutu de feijão, bisteca, couve e ovo frito), Brigadeiro.",
    fiestas: "Carnaval de Rio, Réveillon de Copacabana, Rock in Rio, Festa de São Sebastião.",
    capital: "Rio de Janeiro",
    category: "Sudeste",
    region: "Rio de Janeiro",
    image: "https://images
    descripcion: "Los Lençóis Maranhenses son uno de los paisajes más surreales del planeta: 155.000 hectáreas de dunas de arena blanca interrumpidas por lagunas de agua dulce cristalina que aparecen cada año entre enero y junio. Un ecosistema único que combina desierto y agua en perfecta contradicción.",
    gastronomia: "Arroz de cuxá, Torta de camarão, Carne de sol com manteiga de garrafa, Cocada, Licor de caju.",
    fiestas: "Festa do Divino Espírito Santo, Bumba meu Boi (junio — patrimonio inmaterial de la UNESCO).",
    capital: "São Luís",
    category: "Nordeste",
    region: "Maranhão",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Len%C3%A7%C3%B3is_Maranhenses.jpg/1280px-Len%C3%A7%C3%B3is_Maranhenses.jpg"
  },
  {
    id: 9,
    title: "Brasília — la capital del futuro",
    content: "Ciudad planificada, Patrimonio de la Humanidad y símbolo de la arquitectura moderna.",
    descripcion: "Brasília fue construida en apenas 41 meses e inaugurada en 1960. Diseñada por Lúcio Costa y Oscar Niemeyer, su planta en forma de avión y sus edificios futuristas la convirtieron en Patrimonio Cultural de la Humanidad en 1987. Es la única ciudad del siglo XX en recibir ese título.",
    gastronomia: "Empadão Goiano, Arroz com Pequi, Frango com guariroba, Pamonha, Biscoito de polvilho.",
    fiestas: "Festa do Divino de Pirenópolis, aniversario de Brasília (21 de abril), Festival de Brasília del Cine Brasileño.",
    capital: "Brasília",
    category: "Centro-Oeste",
    region: "Distrito Federal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Bras%C3%ADlia_-_Congresso_Nacional.jpg/1280px-Bras%C3%ADlia_-_Congresso_Nacional.jpg"
  },
  {
    id: 10,
    title: "Chapada dos Veadeiros — el corazón del cerrado",
    content: "Cascadas, cristales y biodiversidad única en el corazón del Brasil Central.",
    descripcion: "La Chapada dos Veadeiros es un Patrimonio Natural de la Humanidad ubicado en el estado de Goiás, a 250 km de Brasília. Sus cascadas de cuarzo, cañones y cerrado preservado albergan especies endémicas únicas. Es considerado uno de los lugares con mayor concentración de cuarzo del planeta.",
    gastronomia: "Arroz com Pequi, Empadão Goiano, Frango caipira, Guariroba, Pequi com arroz.",
    fiestas: "Festival de Arte e Cultura da Chapada, Festa do Divino de Cavalcante, celebraciones indígenas Kalunga.",
    capital: "Goiânia",
    category: "Centro-Oeste",
    region: "Goiás",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Chapada_dos_Veadeiros_-_Cachoeira_da_Carioca.jpg/1280px-Chapada_dos_Veadeiros_-_Cachoeira_da_Carioca.jpg"
  },
  {
    id: 11,
    title: "São Paulo — la ciudad que no para",
    content: "La metrópolis más grande de América del Sur, motor económico y cultural de Brasil.",
    descripcion: "Con 12 millones de habitantes en la ciudad y 22 millones en la región metropolitana, São Paulo es la mayor ciudad del hemisferio sur. Es el centro financiero, gastronómico y cultural de Brasil. Su diversidad de inmigrantes — italianos, japoneses, árabes, judíos — creó una de las escenas gastronómicas más ricas del mundo.",
    gastronomia: "Virado à Paulista, Pizza paulistana, Pastel de feira, Coxinha, Pão de queijo, X-tudo.",
    fiestas: "Carnaval de SP, Virada Cultural, Festival Japonês, GP de F1 (Interlagos), São Paulo Fashion Week.",
    capital: "São Paulo",
    category: "Sudeste",
    region: "São Paulo",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sao_paulo_bairro_paulista.jpg/1280px-Sao_paulo_bairro_paulista.jpg"
  },
  {
    id: 12,
    title: "Minas Gerais — sabor e história",
    content: "Cidades históricas barrocas, queijos artesanais y la gastronomía más querida de Brasil.",
    descripcion: "Minas Gerais es el estado del oro, del barroco y de la mejor comida casera de Brasil. Ouro Preto, Tiradentes y Diamantina guardan el legado colonial del siglo XVIII. Su gastronomía es considerada la más representativa del país: farta, caseira e cheia de sabor.",
    gastronomia: "Feijão tropeiro, Frango com quiabo, Tutu à mineira, Pão de queijo (original), Queijo Canastra, Doce de leite.",
    fiestas: "Carnaval de Ouro Preto, Festa de Nossa Senhora do Rosário, Festival de Inverno de Ouro Preto, Semana Santa em Tiradentes.",
    capital: "Belo Horizonte",
    category: "Sudeste",
    region: "Minas Gerais",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Ouro_Preto_-_Igreja_de_S%C3%A3o_Francisco_de_Assis.jpg/1280px-Ouro_Preto_-_Igreja_de_S%C3%A3o_Francisco_de_Assis.jpg"
  },
  {
    id: 13,
    title: "Serra Gaúcha — vinos, fondue y paisajes europeos",
    content: "La región vinícola más importante de Brasil, con herencia italiana en cada rincón.",
    descripcion: "La Serra Gaúcha es el corazón de la inmigración italiana en Brasil. Ciudades como Gramado, Canela y Bento Gonçalves recrean una atmósfera europea única: arquitectura enxaimel, festivales de invierno, producción vinícola artesanal y una gastronomía que mezcla Italia con el gaucho riograndense.",
    gastronomia: "Café colonial (mesa farta com pães, geleias, queijos e doces), Fondue (Gramado), Churrasco gaúcho, Macarrão com molho de tomate fresco, Vinho Serra Gaúcha.",
    fiestas: "Natal Luz de Gramado (noviembre-enero), Festival de Cinema de Gramado, Festa da Uva de Caxias do Sul, Fenavinho.",
    capital: "Porto Alegre",
    category: "Sul",
    region: "Rio Grande do Sul",unsplash.com/photo-1483729558449-99ef09a8c325?w=800"
  },
  {
    id: 5,
    title: "Pantanal — mayor zona húmeda del mundo",
    content: "Biodiversidad única, jaguares, tuiuyús y ríos cristalinos en Centro-Oeste.",
    descripcion: "El Pantanal es el ecosistema húmedo más grande del planeta: 150.000 km² compartidos entre Brasil, Bolivia y Paraguay. Es el lugar con mayor concentración de jaguares del mundo. La gastronomía del Centro-Oeste tiene uso abundante de carne bovina, maíz, peces de río y la influencia indígena del pequi y la guariroba.",
    gastronomia: "Arroz com Pequi (arroz aromático con el fruto del pequi), Empadão Goiano (masa rellena de frango, guariroba y queijo), Sopa Paraguaia (bolo salgado de farinha de milho e queijo), Peixe assado do Pantanal.",
    fiestas: "Festival do Peixe Dourado, Festa do Divino, tradiciones de los pueblos Pantaneiros.",
    capital: "Campo Grande",
    category: "Centro-Oeste",
    region: "Mato Grosso do Sul",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Pantanal%2C_Mato_Grosso%2C_Brasil.jpg"
  },
  {
    id: 6,
    title: "Amazonia — pulmón del mundo",
    content: "La mayor selva tropical del planeta con miles de especies únicas.",
    descripcion: "La Amazonia brasileña cubre más de 5 millones de km² — equivalente a toda Europa Occidental. Alberga el 10% de todas las especies vivientes del planeta. La gastronomía amazónica se basa en ingredientes nativos: peces de agua dulce, mandioca en todas sus variaciones, frutos locales y hierbas como el jambu.",
    gastronomia: "Tacacá (caldo quente de tucupi, jambu, goma e camarão), Pato no Tucupi (pato cozido no caldo amarelo da mandioca brava), Maniçoba (feijoada paraense com folha da mandioca), Açaí no prato, Pirarucu assado.",
    fiestas: "Festival de Parintins (junio — Boi-Bumbá), Festa do Açaí, rituales indígenas ancestrales.",
    capital: "Manaus",
    category: "Norte",
    region: "Amazonas",
    image: "https://www.greenpeace.org/static/planet4-brasil-stateless/2024/05/5b07ea98-floresta-amazonica.jpg"
  },
  {
    id: 7,
    title: "Belém do Pará — el portal da Amazônia",
    content: "Ciudad histórica donde el río y la selva se encuentran con la cultura ribereña.",
    descripcion: "Belém es la puerta de entrada a la Amazonia. Fundada en 1616, combina arquitectura colonial, mercados vibrantes como el Ver-o-Peso y una gastronomía única basada en ingredientes amazónicos. Es también la ciudad que dio al mundo el açaí como alimento cotidiano.",
    gastronomia: "Tacacá, Pato no Tucupi, Maniçoba, Açaí no prato, Caranguejo temperado.",
    fiestas: "Círio de Nazaré (mayor procesión religiosa de Brasil, octubre), Festival Ver-o-Peso, Festa do Açaí.",
    capital: "Belém",
    category: "Norte",
    region: "Pará",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Alter_do_Ch%C3%A3o_486a.jpg/1280px-Alter_do_Ch%C3%A3o_486a.jpg"
  },
  {
    id: 8,
    title: "Lençóis Maranhenses — el desierto que florece",
    content: "Dunas blancas y lagunas de agua dulce turquesa en el Nordeste brasileño.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Gramado_-_RS.jpg/1280px-Gramado_-_RS.jpg"
  }
]

export default posts
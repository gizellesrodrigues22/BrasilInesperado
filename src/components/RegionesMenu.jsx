const regiones = [
  {
    nombre: "Norte",
    color: "#1B4332",
    estados: [
      { estado: "Amazonas", capital: "Manaus", habitantes: "4,2 millones", comparacion: "Similar a Nueva Zelanda", economia: "Zona Franca de Manaus, electrónica, pesca y ecoturismo" },
      { estado: "Pará", capital: "Belém", habitantes: "8,7 millones", comparacion: "Similar a Austria", economia: "Minería (hierro, bauxita), agricultura y ganadería" },
      { estado: "Acre", capital: "Rio Branco", habitantes: "906 mil", comparacion: "Similar a Chipre", economia: "Caucho, castaña, madera certificada y ecoturismo" },
      { estado: "Rondônia", capital: "Porto Velho", habitantes: "1,8 millones", comparacion: "Similar a Eslovenia", economia: "Soja, ganadería, minería de oro y energía hidroeléctrica" },
      { estado: "Roraima", capital: "Boa Vista", habitantes: "652 mil", comparacion: "Similar a Luxemburgo", economia: "Ganadería, minería y servicios públicos" },
      { estado: "Amapá", capital: "Macapá", habitantes: "877 mil", comparacion: "Similar a Montenegro", economia: "Minería de manganeso, pesca y ecoturismo" },
      { estado: "Tocantins", capital: "Palmas", habitantes: "1,6 millones", comparacion: "Similar a Estonia", economia: "Soja, ganadería, energía hidroeléctrica (Tucuruí)" },
    ]
  },
  {
    nombre: "Nordeste",
    color: "#B5451B",
    estados: [
      { estado: "Bahia", capital: "Salvador", habitantes: "14,9 millones", comparacion: "Similar a Países Bajos", economia: "Petróleo, petroquímica, turismo y agronegocio" },
      { estado: "Pernambuco", capital: "Recife", habitantes: "9,6 millones", comparacion: "Similar a Suecia", economia: "Tecnología (Porto Digital), industria naval y turismo" },
      { estado: "Ceará", capital: "Fortaleza", habitantes: "9,2 millones", comparacion: "Similar a Suiza", economia: "Energía eólica, turismo, calzado y langostinos" },
      { estado: "Maranhão", capital: "São Luís", habitantes: "7,1 millones", comparacion: "Similar a Bulgaria", economia: "Soja, hierro (Puerto de Itaqui), ganadería" },
      { estado: "Paraíba", capital: "João Pessoa", habitantes: "4,1 millones", comparacion: "Similar a Nueva Zelanda", economia: "Caña de azúcar, turismo, calzado y textil" },
      { estado: "Rio Grande do Norte", capital: "Natal", habitantes: "3,5 millones", comparacion: "Similar a Bosnia", economia: "Energía eólica (líder nacional), petróleo, sal y turismo" },
      { estado: "Alagoas", capital: "Maceió", habitantes: "3,3 millones", comparacion: "Similar a Albania", economia: "Caña de azúcar, petróleo, turismo y sal" },
      { estado: "Sergipe", capital: "Aracaju", habitantes: "2,3 millones", comparacion: "Similar a Letonia", economia: "Petróleo, potasio, azúcar y servicios" },
      { estado: "Piauí", capital: "Teresina", habitantes: "3,3 millones", comparacion: "Similar a Albania", economia: "Soja, energía solar y eólica, cera de carnaúba" },
    ]
  },
  {
    nombre: "Centro-Oeste",
    color: "#1A6B3A",
    estados: [
      { estado: "Mato Grosso", capital: "Cuiabá", habitantes: "3,7 millones", comparacion: "Similar a Panamá", economia: "Mayor productor de soja y algodón del mundo, ganadería" },
      { estado: "Mato Grosso do Sul", capital: "Campo Grande", habitantes: "2,8 millones", comparacion: "Similar a Jamaica", economia: "Ganadería, soja, caña de azúcar y ecoturismo del Pantanal" },
      { estado: "Goiás", capital: "Goiânia", habitantes: "7,2 millones", comparacion: "Similar a Bulgaria", economia: "Agronegocio, minería (níquel, oro), industria agroalimentaria" },
      { estado: "Distrito Federal", capital: "Brasília", habitantes: "3,1 millones", comparacion: "Similar a Albania", economia: "Sede del gobierno federal, servicios públicos y comercio" },
    ]
  },
  {
    nombre: "Sudeste",
    color: "#0A2342",
    estados: [
      { estado: "São Paulo", capital: "São Paulo", habitantes: "46,6 millones", comparacion: "Similar a España", economia: "Motor económico de Brasil: finanzas, industria, tecnología y servicios" },
      { estado: "Rio de Janeiro", capital: "Rio de Janeiro", habitantes: "17,4 millones", comparacion: "Similar a Países Bajos", economia: "Petróleo (pre-sal), turismo, cultura y servicios financieros" },
      { estado: "Minas Gerais", capital: "Belo Horizonte", habitantes: "21,4 millones", comparacion: "Similar a Rumania", economia: "Minería (hierro, acero), agronegocio, quesos y tecnología" },
      { estado: "Espírito Santo", capital: "Vitória", habitantes: "4,1 millones", comparacion: "Similar a Nueva Zelanda", economia: "Exportación de hierro y café, petróleo y logística portuaria" },
    ]
  },
  {
    nombre: "Sul",
    color: "#4A1942",
    estados: [
      { estado: "Paraná", capital: "Curitiba", habitantes: "11,5 millones", comparacion: "Similar a Bélgica", economia: "Soja, automóviles (Renault, Volvo), agroindustria y turismo" },
      { estado: "Santa Catarina", capital: "Florianópolis", habitantes: "7,6 millones", comparacion: "Similar a Suiza", economia: "Industria textil, tecnología, turismo y exportación de carne" },
      { estado: "Rio Grande do Sul", capital: "Porto Alegre", habitantes: "11,4 millones", comparacion: "Similar a Bélgica", economia: "Soja, vino, calzado, petroquímica y tecnología" },
    ]
  }
]
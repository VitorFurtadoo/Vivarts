/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, FabricPattern, FAQItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'ninho-premium',
    name: 'Ninho para Bebê Acolhedor Deluxe',
    category: 'enxoval_bebe',
    categoryLabel: 'Enxoval de Bebê',
    description: 'Ninho redutor de berço acolchoado na cor Rosa Antigo / Salmão com babados duplos plissados. Acompanha travesseirinho retangular e chocalho de ovelha em crochê amigurumi.',
    detailedDescription: 'O nosso ninho redutor de berço Deluxe oferece um ambiente seguro, macio e infinitamente aconchegante que simula a segurança do útero materno. Esta edição especial se destaca pelo acabamento de altíssimo nível: confeccionado em tricoline de algodão penteado na romântica cor Rosa Antigo / Salmão com delicados babados duplos plissados em toda a volta e laço de cetim encorpado. Acompanha um travesseirinho retangular ultra-macio coordenado e um dócil chocalho de ovelhinha feito à mão em crochê amigurumi sobre aro de madeira natural de reflorestamento, estimulando a sensibilidade tátil e auditiva do bebê com cuidado hipoalergênico.',
    image: '/ninho_rosa.png',
    features: [
      'Enchimento de fibra siliconada antialérgica de alta resiliência (não deforma)',
      'Abertura total por zíper invisível para higienização prática e segura apenas da capa',
      'Laço de fita de cetim encorpada para regular o tamanho exato da abertura à medida que o bebê cresce',
      'Acompanha travesseirinho retangular e delicado chocalho de ovelhinha em crochê amigurumi'
    ],
    specs: [
      'Medidas aberto: 95cm x 65cm',
      'Medidas fechado: 85cm x 55cm (espaço interno aproximado de 65cm x 30cm)',
      'Tecido: Tricoline 100% Algodão Premium Nobre, antialérgico e hipoalergênico',
      'Chocalho: Algodão mercerizado e argola lisa de madeira natural polida (livre de farpas)'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 195,00',
    availability: 'encomenda',
    careInstructions: [
      'Retirar todas as capas dos refis de enchimento antes de lavar',
      'Lavar a capa exclusivamente à mão ou no saquinho protetor em ciclo extra delicado na máquina',
      'Limpar o chocalho de madeira e crochê com pano levemente úmido e sabão neutro, sem mergulhar na água',
      'Passar a ferro em temperatura algodão'
    ]
  },
  {
    id: 'kit-enxoval-3pcs',
    name: 'Kit Enxoval Mini Berço Personalizado (3 Peças)',
    category: 'enxoval_bebe',
    categoryLabel: 'Enxoval de Bebê',
    description: 'Kit coordenado contendo cabeceira e rolinhos laterais, com bordado acetinado personalizado.',
    detailedDescription: 'Um kit coordenado para dar o máximo de segurança, maciez e sofisticação ao quartinho do bebê. Contém uma cabeceira fofinha estruturada em espuma suave e dois rolos laterais que delimitam o espaço protetor. Todas as peças possuem zíper para lavagem. Customizamos o tema do bordado e as cores exatas com fitas e debrum que combinem perfeitamente com sua decoração.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800',
    features: [
      'Cabeceira estruturada com espuma de poliuretano macia d20',
      'Laterais em formato de rolo para maior fluxo de ar e segurança',
      'Bordados de altíssima definição, macios ao toque e sem rebarbas internas',
      'Amarração reforçada em todas as extremidades com tiras largos'
    ],
    specs: [
      '01 Cabeceira Slim Amarradores: 60cm x 35cm',
      '02 Rolos Laterais Protetores: 120cm x 12cm de diâmetro (cada)',
      'Tecido: Algodão Piquet e Percal 200 fios macio',
      'Fitas decorativas e viés do acabamento em cetim'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 390,00',
    availability: 'encomenda',
    careInstructions: [
      'Use sabão neutro e lave à mão ou ciclo suave',
      'Não torcer as peças estruturadas, apenas espremer com cuidado',
      'Passar o piquet e percal do avesso ou com um tecido protetor sobre o bordado'
    ]
  },
  {
    id: 'manta-soft-duo',
    name: 'Manta Soft Duo Toque de Nuvem',
    category: 'enxoval_bebe',
    categoryLabel: 'Enxoval de Bebê',
    description: 'Manta extra macia hipoalergênica dupla face, com barras decoradas em rendinha e nome bordado.',
    detailedDescription: 'O aconchego perfeito para todas as estações. De um lado, o calor fofinho do Microsoft peluciado antialérgico, e do outro, a suavidade respirável da malha suedine 100% algodão orgânico. O barrado é arrematado com delicada rendinha artesanal de algodão importado. O nome do bebê vem bordado de forma impecável, com forro macio de proteção para não irritar a pele sensível.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800',
    features: [
      'Dupla camada térmica: microsoft macio + malha de algodão',
      'Acabamento do barrado com renda de algodão tradicional',
      'Bordado delicado com linha de alta qualidade que não desfia',
      'Ideal para cobrir na saída de maternidade, no carrinho ou no colinho'
    ],
    specs: [
      'Medidas generosas: 95cm x 85cm',
      'Tecido Quente: Soft Microfibra Extra Soft Hipoalergênico',
      'Tecido Interno: Suedine 100% Algodão Premium Penteado',
      'Artesanato: Costuras francesas ocultas (sem rebarbas)'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 135,00',
    availability: 'encomenda',
    careInstructions: [
      'Lavar à temperatura máxima de 30°C',
      'Secagem ultra rápida em varal comum',
      'Não passar ferro quente sobre o lado do Microsoft macio (apenas do lado de algodão)'
    ]
  },
  {
    id: 'necessaire-porta-fraldas',
    name: 'Necessaire Bebê Porta-Fraldas e Lenço Umedecido',
    category: 'necessaire_bolsas',
    categoryLabel: 'Nécessaires e Bolsas',
    description: 'Organizador prático com abertura frontal para lenços úmidos, forro impermeável e excelente espaço.',
    detailedDescription: 'O acessório definitivo para passeios rápidos com o bebê. Com um sistema inteligente de abertura oval protegida, você acessa os lenços umedecidos pelo lado externo sem precisar abrir a necessaire inteira! No espaço interno cabem até 4 a 5 fraldas grandes, pomada contra assaduras e roupinha sobressalente. Possui uma linda alça de mão com botão de pressão para pendurar na alça do carrinho ou mala de maternidade.',
    image: 'https://images.unsplash.com/photo-1608155686393-8fdd966d784d?q=80&w=800',
    features: [
      'Bolso externo para lenços umedecidos com tampa dispensadora elástica interna',
      'Forro interno térmico e 100% impermeável que facilita a limpeza',
      'Estrutura acolchoada fofinha com costura matelassê impecável',
      'Alça de engate lateral super resistente'
    ],
    specs: [
      'Medidas: 25cm comprimento x 17cm altura x 8cm profundidade',
      'Tecido externo: Sarja de algodão estruturada com manta R2',
      'Tecido interno: Nylon emborrachado impermeável branco higienizável',
      'Fechamento: Zíper de nylon de alta resistência com puxador de metal dourado'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 90,00',
    availability: 'pronta_entrega',
    careInstructions: [
      'Limpar a parte interna apenas com pano úmido e álcool 70%',
      'Lavar a parte externa com escovinha de cerdas macias',
      'Não secar em máquina secadora'
    ]
  },
  {
    id: 'necessaire-dupla-luxo',
    name: 'Necessaire Organizadora Dupla Matelassê',
    category: 'necessaire_bolsas',
    categoryLabel: 'Nécessaires e Bolsas',
    description: 'Necessaire elegante com divisórias duplas independentes e acabamento de alta costura.',
    detailedDescription: 'Para mamães, maquiagens ou cuidados pessoais, esta necessaire dupla é uma verdadeira obra-prima da costura artesanal. Feita com técnicas de cartonagem de tecido e matelassê livre de linhas soltas, ela dispõe de duas aberturas separadas para separar maquiagens, remédios ou acessórios secos. Zíperes dourados e puxadores personalizados dão o toque de elegância extrema que valoriza a artesã.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800',
    features: [
      'Compartimentos duplos amplos e independentes',
      'Acabamento interno impecável com viés embutido',
      'Trama acolchoada reforçada que mantém a peça estruturada mesmo vazia',
      'Um presente inesquecível e luxuoso'
    ],
    specs: [
      'Medidas: 22cm x 13cm x 11cm',
      'Material Externo: Linho misto / Sarja leve 100% algodão',
      'Material Interno: Tecido resinado repelente à água',
      'Zíperes: Cursor especial banhado contra escurecimento com pingente de tassel'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 110,00',
    availability: 'pronta_entrega',
    careInstructions: [
      'Evitar imersão total em balde de água para não deformar a estruturação de cartonagem macia',
      'Lavar pontualmente com esponja úmida e sabão de coco',
      'Secagem plana sob sombra'
    ]
  },
  {
    id: 'bolsa-maternidade-moderna',
    name: 'Bolsa de Ombro Utilitária Slim Vivart\'s',
    category: 'necessaire_bolsas',
    categoryLabel: 'Nécessaires e Bolsas',
    description: 'Lançamento piloto e exclusivo! Bolsa de ombro estruturada, perfeita para passeio com bolsos térmicos.',
    detailedDescription: 'Apresentamos um spoiler das bolsas que farão parte do catálogo regular Vivart\'s em breve! Esta bolsa de ombro utilitária combina o refinamento estético com design funcional de alto padrão. Inteiramente estruturada em nylon impermeável revestido e detalhes em linho fino, ela oferece amplo compartimento para cadernos, roupas ou mamadeiras, mais 2 bolsos térmicos discretos nas laterais. Pode ser encomendada sob medida ou serve como peça conceito.',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800',
    features: [
      'Spoiler e protótipo do futuro catálogo de bolsas Vivart\'s',
      'Alça tiracolo regulável ultra confortável com proteção de ombro',
      'Costura estruturada dupla que impede a flexão da base da bolsa',
      'Material de altíssima durabilidade e secagem ultra-rápida'
    ],
    specs: [
      'Medidas: 38cm largura x 28cm altura x 14cm profundidade',
      'Tecido Externo: Sarja algodão acetinado e linho misto',
      'Forro: Nylon resinado lavável com divisórias flexíveis'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'Sob Encomenda (Lançamento)',
    availability: 'encomenda',
    careInstructions: [
      'Limpar suavemente com escova macia e sabão neutro dissolvedor',
      'Não centrifugar ou torcer mecanicamente',
      'Evitar exposição profunda ao sol de meio dia ao secar'
    ]
  },
  {
    id: 'jogo-pano-prato-royale',
    name: 'Kit Panos de Prato Barrado Royale (3 unidades)',
    category: 'cozinha',
    categoryLabel: 'Cozinha',
    description: 'Conjunto coordenado de panos em sacaria legítima "pé de galinha" de alta secagem e bicos de crochê feitos à mão.',
    detailedDescription: 'A realeza na sua cozinha! Nossos panos de prato utilizam a legítima sacaria Santa Margarida (trama pé-de-galinha), famosa mundialmente pelo poder real de secagem de louças desde o primeiro uso. O diferencial reside no acabamento impecável: cada um dos três panos possui uma barra de tricoline premium coordenada e um bico de crochê executado ponto a ponto com linha de algodão firme de brilho sutil. O kit vem perfumado com essência suave de alecrim.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800',
    features: [
      'Sacaria Premium pé-de-galinha de alto rendimento de absorção',
      'Barra decorativa estendida de algodão com estampas florais e neutras',
      'Bico de crochê artesanal exclusivo feito com agulha fina para maior durabilidade',
      'Alça de tecido discreta no cantinho para pendurar no fogão ou suporte'
    ],
    specs: [
      'Quantidade: Jogo composto por 03 panos coordenados',
      'Medida de cada pano: 75cm de altura x 47cm de largura',
      'Material: Sacaria de Algodão Alvejada + Barrado 100% Algodão',
      'Linha do crochê: Mercerizada de espessura média super resistente'
    ],
    isCustomizable: false,
    basePricePlaceholder: 'Kit 3 peças por R$ 85,00',
    availability: 'pronta_entrega',
    careInstructions: [
      'Lavar com água e sabão (pode usar cloro moderado apenas na sacaria branca)',
      'Não usar alvejante com cloro diretamente no barrado decorado estampado',
      'Passar o crochê levemente esticado para redefinir as curvas do artesanato',
      'Não encolhe nem solta tinta'
    ]
  },
  {
    id: 'pano-prato-boho-romance',
    name: 'Pano de Prato Bordado Flor Campestre e Guipir',
    category: 'cozinha',
    categoryLabel: 'Cozinha',
    description: 'Pano de prato individual com bordado floral de outono, barra de guipir de alto padrão e entretela protetora.',
    detailedDescription: 'Desenhada para mamães que valorizam o aconchego rústico-chique, esta peça traz ramos florais silvestres bordados com as mais belas tonalidades outonais de rosa antigo, sálvia e caramelo. Seu barrado é finalizado por uma valiosa aplicação de renda Guipir encorpada, combinada com passafita decorado com mini sianinhas. O avesso do bordado possui película protetora macia para que a sacaria não repuxe durante lavagens consecutivas.',
    image: 'https://images.unsplash.com/photo-1576016770956-debb63d900ad?q=80&w=800',
    features: [
      'Bordado computadorizado delicado com preenchimento em relevo plano',
      'Renda Guipir importada com desenhos arabescos luxuosos',
      'Sacaria de alta absorção pré-encolhida',
      'Acabamento com costura invisível nas bainhas laterais'
    ],
    specs: [
      'Medida: 72cm x 46cm',
      'Sacaria: 100% Algodão Branco Alvejado de trama fechada premium',
      'Renda: Guipir de Poliéster Sedoso (não amassa e não encolhe)',
      'Passe-Fita: Fita de gorgurão ultra resistente'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 35,00',
    availability: 'encomenda',
    careInstructions: [
      'Não lavar com escovas abrasivas sobre os pontos do bordado',
      'Secagem à sombra',
      'Passar pelo lado avesso do bordado para dar maior realce ao relevo'
    ]
  },
  {
    id: 'kit-luva-avental-luxo',
    name: 'Kit Cozinha Luva e Avental Conforto',
    category: 'cozinha',
    categoryLabel: 'Cozinha',
    description: 'Avental elegante com bolso frontal grande e luva térmica acolchoada combinando de forma espetacular.',
    detailedDescription: 'Charme incomparável ao ato de cozinhar. Este conjunto de luva térmica e avental combina algodão sarjado encorpado com estampas clássicas que enobrecem qualquer ambiente de copa e cozinha. O avental possui fendas laterais para caimento perfeito e alças ajustáveis com laço. A luva térmica conta com manta especial importada que protege as mãos contra altas temperaturas de panelas quentes e formas de assar.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800',
    features: [
      'Avental com alça regulável e amarras largas',
      'Luva com manta isolante térmica resistente',
      'Bolso frontal no avental ideal para celulares ou receitas escritas',
      'Padrão estético harmônico e rústico-chic'
    ],
    specs: [
      '01 Avental Regulável: 80cm de comprimento x 68cm de largura',
      '01 Luva Térmica: 32cm de comprimento',
      'Material: Brim 100% Algodão Premium e Forragem Resistente a Calor'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 98,00',
    availability: 'encomenda',
    careInstructions: [
      'Lavar regularmente à máquina junto com tecidos de algodão',
      'Não lavar a seco',
      'Pode ser passado a ferro quente sem ressalvas'
    ]
  },
  {
    id: 'mesa-posta-romance',
    name: 'Jogo de Mesa Posta Rosas Clássicas',
    category: 'mesa_posta',
    categoryLabel: 'Mesa Posta',
    description: 'Conjunto requintado com capa de sousplat estruturada em tricoline de rosas e guardanapo de linho sutil.',
    detailedDescription: 'Sua sala de jantar decorada com o mais puro afeto e sensibilidade. O Jogo de Mesa Posta Rosas Clássicas traz uma estampa vintage deslumbrante de rosas aquareladas em tons de fúcsia e folhagens sálvia sob uma rústica textura de linho off-white. Contém uma capa de sousplat em creponado de tricoline de algodão premium com elástico reforçado de fácil remoção e um guardanapo coordenado com costura francesa de canto mitrado. Acompanha um magnífico anel de guardanapo em cordão acetinado trançado em nó imperial na cor fúcsia.',
    image: 'supla_rosa.jpeg',
    features: [
      'Capa de sousplat removível e lavável com elástico embutido de alta durabilidade',
      'Guardanapo de linho misto encorpado com acabamento de canto mitrado luxo',
      'Anel de guardanapo trançado artesanalmente em nó imperial de tom fúcsia radiante',
      'Caimento perfeito e cores vivas que resistem bravamente a múltiplas lavagens'
    ],
    specs: [
      '01 Capa de Sousplat ajustável para bases de MDF de 33cm a 35cm de diâmetro',
      '01 Guardanapo de Tecido Fino: 42cm x 42cm com barra de alto padrão',
      '01 Anel de Guardanapo trançado em cordão acetinado fúcsia',
      'Material: Algodão Penteado Digitalizado e Tecido Nobre de Linho'
    ],
    isCustomizable: true,
    basePricePlaceholder: 'A partir de R$ 45,00 (Jogo Completo)',
    availability: 'pronta_entrega',
    careInstructions: [
      'Retirar as capas de sousplat das bases de MDF antes de iniciar a lavagem',
      'Lavar guardanapos e capas de preferência à mão com sabão neutro',
      'Não usar cloro ou alvejantes agressivos sobre o tecido estampado de rosa',
      'Passar a ferro na temperatura algodão'
    ]
  }
];

export const FABRIC_PATTERNS: FabricPattern[] = [
  {
    id: 'safari-minimalista',
    name: 'Safari Aquarelado Minimalist',
    category: 'bebe',
    colorPreview: 'bg-[#ECEAE2]',
    patternDescription: 'Fundo off-white com mini leõezinhos, girafas e folhinhas de eucalipto em tons verde sálvia e bege areia.'
  },
  {
    id: 'jardim-silvestre',
    name: 'Jardim de Flores Silvestres',
    category: 'geral',
    colorPreview: 'bg-[#F9EEEC]',
    patternDescription: 'Ramos botânicos delicados e florzinhas silvestres e românticas em tons de rosa antigo, menta e pêssego.'
  },
  {
    id: 'nuvens-e-estrelas',
    name: 'Nuvens Calmas e Estrelinhas',
    category: 'bebe',
    colorPreview: 'bg-[#E1E5E9]',
    patternDescription: 'Mini nuvens e constelações discretas pintadas à mão em aquarela azul pastel, cinza fosco e creme.'
  },
  {
    id: 'poa-classico-rose',
    name: 'Poá Clássico Rosé e Areia',
    category: 'bebe',
    colorPreview: 'bg-[#F5ECE8]',
    patternDescription: 'Elegantes mini pontinhos areia sob base rosa bebê extremamente delicada e atemporal.'
  },
  {
    id: 'linho-natural',
    name: 'Linho Rústico Texturizado',
    category: 'geral',
    colorPreview: 'bg-[#EFECE6]',
    patternDescription: 'Visual texturizado clássico de linho cru com fios mesclados em creme e marrom suave, extremamente elegante.'
  },
  {
    id: 'trigo-campones',
    name: 'Ramos de Trigo e Listras Finas',
    category: 'cozinha',
    colorPreview: 'bg-[#FAFAF6]',
    patternDescription: 'Estampa camponesa clássica com finas listras bege e pequenos ramos de trigo sutilmente distribuídos.'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Como funciona o processo de pedido e orçamento?',
    answer: 'Você escolhe os produtos desejados em nossa galeria, seleciona o tema da estampa de sua preferência, insere o nome a ser bordado (se aplicável ao produto) e adiciona ao seu formulário de orçamento. Ao concluir o formulário, nosso site gerará uma mensagem completa detalhada e abrirá seu WhatsApp para que o contato direto com a artesã seja estabelecido para acertar os detalhes de frete, prazos e pagamento.',
    category: 'Pedidos'
  },
  {
    question: 'Qual é o prazo médio de produção das peças personalizadas?',
    answer: 'Nossos produtos são feitos de forma 100% artesanal, com foco em costuras reforçadas e acabamento impecável. O tempo de confecção gira em torno de 15 a 20 dias úteis a contar da confirmação do pagamento do sinal, dependendo do volume total do enxoval solicitado e da nossa lista de espera.',
    category: 'Produção'
  },
  {
    question: 'Onde fica o ateliê e como é realizada a entrega?',
    answer: 'A Vivart\'s Ateliê está localizada fisicamente em Paragominas, PA. Enviamos nossos produtos por Correios (Sedex ou PAC) ou transportadoras seguras para todo o Brasil. O valor do frete é calculado no atendimento individual do WhatsApp, baseado no seu CEP cadastrado.',
    category: 'Entrega'
  },
  {
    question: 'Posso escolher um tema ou estampa que não consta no site?',
    answer: 'Com certeza! Nós possuímos um imenso catálogo complementar de estampas de tricolines e percal 100% algodão, além de mais de 300 matrizes de bordado exclusivas. Se você tiver um tema específico em mente para o quarto do seu bebê, compartilhe sua ideia no WhatsApp para buscarmos a composição perfeita.',
    category: 'Customização'
  },
  {
    question: 'Quais métodos de pagamento são aceitos?',
    answer: 'Para dar início à produção das suas peças exclusivas, solicitamos um sinal de 50%. O restante do pagamento (junto com o valor do frete calculado) é quitado na semana de postagem das peças. Aceitamos transferências via PIX ou cartões de crédito parcelados via link de pagamento seguro do Mercado Pago.',
    category: 'Pedidos'
  },
  {
    question: 'Como faço para cuidar e lavar as minhas peças bordadas e ninhos?',
    answer: 'Sempre enviamos um manual completo impresso junto com seu pacote. No entanto, lembre-se: ninhos possuem zíper circular para fácil remoção de seus refis de enchimento — lave apenas a capa externa! Peças bordadas devem ser lavadas preferencialmente em redes de peças delicadas se for usar a máquina, com sabão bactericida de coco ou sabão neutro líquido, secando sempre à sombra e passando as barras pelo lado avesso.',
    category: 'Produção'
  }
];

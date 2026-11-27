/* Dados do EducaFuturo (gerado) */
const ICONS = {
    "direito": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M32 8v6\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M14 18h36\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M32 14L14 18l4 12a8 8 0 0016 0l-2-12z\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 14l18 4-4 12a8 8 0 01-16 0l2-12z\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20 54h24M32 40v14\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
    "computacao": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"14\" width=\"44\" height=\"28\" rx=\"3\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M24 50h16M32 42v8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M20 24l6 6-6 6M32 36h8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
    "enfermagem": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"32\" cy=\"32\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M32 22v20M22 32h20\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
    "administracao": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 50V26l20-12 20 12v24\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M12 50h40M24 50V34h16v16\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg>",
    "producao": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"24\" cy=\"20\" r=\"6\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"42\" cy=\"34\" r=\"6\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"46\" r=\"6\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M28 22l10 9M38 37l-10 7\" stroke=\"currentColor\" stroke-width=\"2.5\"/></svg>",
    "pedagogia": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 22l24-10 24 10-24 10-24-10z\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M18 27v12c0 4 6 8 14 8s14-4 14-8V27\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M56 22v12\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
    "veterinaria": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 30c-4-2-6-8-4-13 2 1 6 4 7 8M44 30c4-2 6-8 4-13-2 1-6 4-7 8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><ellipse cx=\"32\" cy=\"36\" rx=\"14\" ry=\"12\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M26 52c0-4 2-6 6-6s6 2 6 6\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
    "turismo": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"32\" cy=\"32\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M40 24l-6 12-12 6 6-12 12-6z\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg>",
    "civil": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10 50h44M14 50V26l18-12 18 12v24\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M22 50V34h8v16M34 50V38h8v12\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg>",
    "ri": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"32\" cy=\"32\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M12 32h40M32 12c5 5 8 12 8 20s-3 15-8 20c-5-5-8-12-8-20s3-15 8-20z\" stroke=\"currentColor\" stroke-width=\"2.5\"/></svg>",
    "agronomia": "<svg viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M32 54V26\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M32 26c0-10-8-16-16-16 0 10 6 16 16 16zM32 34c0-8 8-14 16-14 0 8-6 14-16 14z\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg>"
  };
  const GRADIENTS = {
    "direito": "linear-gradient(135deg,#334155,#0f1e3d)",
    "computacao": "linear-gradient(135deg,#2f5ff6,#12235e)",
    "enfermagem": "linear-gradient(135deg,#38bdf8,#0e7490)",
    "administracao": "linear-gradient(135deg,#f59e0b,#b45309)",
    "producao": "linear-gradient(135deg,#7c3aed,#3730a3)",
    "pedagogia": "linear-gradient(135deg,#fb7185,#9d174d)",
    "veterinaria": "linear-gradient(135deg,#22c55e,#065f46)",
    "turismo": "linear-gradient(135deg,#06b6d4,#0369a1)",
    "civil": "linear-gradient(135deg,#64748b,#1e293b)",
    "ri": "linear-gradient(135deg,#f97316,#7c2d12)",
    "agronomia": "linear-gradient(135deg,#84cc16,#166534)"
  };
  const INSTITUTIONS = {
    "unioeste": {
      "nome": "UNIOESTE",
      "site": "https://www.unioeste.br/portal/",
      "imagem": "https://drive.google.com/thumbnail?id=1sfaNUtU7C3bTcJdEEOSWdl38BXOwrg9b&sz=w1000",
      "nomeCompleto": "Universidade Estadual do Oeste do Paraná",
      "tipo": "Pública",
      "ingresso": [
        "Vestibular Tradicional (Padrão ou Seriado)",
        "SiSU (ENEM)",
        "Prova Paraná Mais",
        "Vagas remanescentes"
      ],
      "cidades": [
        "Foz do Iguaçu",
        "Cascavel",
        "Toledo",
        "Marechal Cândido Rondon",
        "Francisco Beltrão"
      ],
      "bio": "Universidade estadual com forte presença na região Oeste do Paraná, oferecendo cursos de graduação e pós-graduação em diversas áreas desde a década de 1990."
    },
    "unila": {
      "nome": "UNILA",
      "site": "https://portal.unila.edu.br/",
      "imagem": "https://drive.google.com/thumbnail?id=14rByMsupKsHsbIKFa3p_Ut7LUYRYsxJR&sz=w1000",
      "nomeCompleto": "Universidade Federal da Integração Latino-Americana",
      "tipo": "Pública",
      "ingresso": [
        "SiSU (ENEM)",
        "Processo de Seleção Internacional (PSI/PSIMA)",
        "Editais específicos para Indígenas e Refugiados"
      ],
      "cidades": [
        "Foz do Iguaçu"
      ],
      "bio": "Universidade federal criada em 2010 com foco na integração latino-americana, reunindo estudantes brasileiros e de outros países da América Latina na Tríplice Fronteira."
    },
    "ufpr": {
      "nome": "UFPR",
      "imagem": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Logo_oficial_da_UFPR_%28fundo_branco%29.svg/250px-Logo_oficial_da_UFPR_%28fundo_branco%29.svg.png?utm_source=pt.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
      "nomeCompleto": "Universidade Federal do Paraná",
      "tipo": "Pública",
      "cidades": [
        "Curitiba",
        "Toledo",
        "Palotina",
        "Matinhos",
        "Pontal do Paraná",
        "Jandaia do Sul"
      ],
      "bio": "Uma das mais antigas universidades federais do Brasil, fundada em 1912, com sede em Curitiba e campi também em Toledo e Palotina, mais próximos da região Oeste do Paraná."
    },
    "utfpr": {
      "nome": "UTFPR",
      "site": "https://www.utfpr.edu.br/",
      "imagem": "https://drive.google.com/thumbnail?id=1eGxCTczTvixuAVxWTUCZ7XPC_SPPmzbU&sz=w1000",
      "nomeCompleto": "Universidade Tecnológica Federal do Paraná",
      "tipo": "Pública",
      "ingresso": [
        "Processo Seletivo próprio",
        "SiSU (ENEM)",
        "Vagas remanescentes"
      ],
      "cidades": [
        "Medianeira",
        "Santa Helena",
        "Curitiba",
        "Pato Branco",
        "Ponta Grossa",
        "Dois Vizinhos",
        "Francisco Beltrão",
        "Campo Mourão",
        "Apucarana",
        "Guarapuava",
        "Toledo",
        "Cornélio Procópio",
        "Londrina"
      ],
      "bio": "Universidade tecnológica federal com 13 campi no Paraná, incluindo Medianeira e Santa Helena — esta última bem próxima de Santa Terezinha de Itaipu —, com forte foco em engenharias, tecnologia e ciências agrárias."
    },
    "ifpr": {
      "nome": "IFPR",
      "site": "https://ifpr.edu.br/",
      "imagem": "https://drive.google.com/thumbnail?id=1GKAPztmu-c4FvMENSK8gw-TErjxlT_HR&sz=w1000",
      "nomeCompleto": "Instituto Federal do Paraná",
      "tipo": "Pública",
      "ingresso": [
        "Processo Seletivo próprio",
        "Vagas remanescentes"
      ],
      "cidades": [
        "Foz do Iguaçu",
        "Toledo",
        "Curitiba",
        "Assis Chateaubriand",
        "Astorga",
        "Barracão",
        "Campo Largo",
        "Capanema",
        "Cascavel",
        "Colombo",
        "Coronel Vivida",
        "Goioerê",
        "Irati",
        "Ivaiporã",
        "Jacarezinho",
        "Jaguariaíva",
        "Londrina",
        "Palmas",
        "Paranaguá",
        "Paranavaí",
        "Pinhais",
        "Pitanga",
        "Quedas do Iguaçu",
        "Telêmaco Borba",
        "Umuarama",
        "União da Vitória"
      
      ,
        "Arapongas"
    ],
      "bio": "Instituto federal de educação profissional, científica e tecnológica, com campi em diversas cidades do estado."
    },
    "uffs": {
      "nome": "UFFS",
      "imagem": "https://assets.infra.grancursosonline.com.br/projeto/uffs-universidade-federal-da-fronteira-sul.png",
      "nomeCompleto": "Universidade Federal da Fronteira Sul",
      "tipo": "Pública",
      "cidades": [
        "Realeza",
        "Laranjeiras do Sul"
      
      ],
      "bio": "Universidade federal multicampi criada para atender a região da Fronteira Sul, com unidades no Paraná, Santa Catarina e Rio Grande do Sul."
    },
    "uab": {
      "nome": "Polos UAB",
      "site": "https://uab.foz.pr.gov.br/",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiOQPHS6mWTmJsp4aHN1aEShCWkN2R8RtdxTm0XbonEOOYdpU2zhb3pds&s=10",
      "nomeCompleto": "Universidade Aberta do Brasil",
      "tipo": "Pública",
      "cidades": [
        "Diversos polos da região"
      ],
      "bio": "Rede de polos de apoio presencial para cursos a distância, em parceria com universidades públicas como UEM, UEPG e UNICENTRO."
    },
    "fag": {
      "nome": "Centro Universitário FAG",
      "imagem": "https://images.educamaisbrasil.com.br/content/superior/instituicao/logo/g/centro-universitario-fag.png",
      "nomeCompleto": "Fundação Assis Gurgacz (e extensão FAG Rondon)",
      "tipo": "Privada",
      "cidades": [
        "Cascavel",
        "Marechal Cândido Rondon"
      ],
      "bio": "Centro universitário particular com forte enfoque prático, laboratórios Big Tech, espaço Maker e robótica com foco em IA. O curso de Engenharia de Software oferece certificações intermediárias, hackathons e o programa de desconto Passaporte 40+."
    },
    "univel": {
      "nome": "Centro Universitário Univel",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTacrID4u7obdCQH9llFMqZN1eaHrKp7KJVnYCIif72tw&s=10",
      "tipo": "Privada",
      "cidades": [
        "Cascavel"
      ],
      "bio": "Centro universitário particular sediado em Cascavel, com cursos de graduação em diversas áreas."
    },
    "unipar": {
      "nome": "UNIPAR",
      "imagem": "https://www.unipar.br/media/original_images/unipar_ld_schema_logo.png",
      "nomeCompleto": "Universidade Paranaense",
      "tipo": "Privada",
      "cidades": [
        "Umuarama",
        "Cascavel",
        "Toledo",
        "Guaíra",
        "Cianorte",
        "Paranavaí",
        "Francisco Beltrão"
      ],
      "bio": "Universidade privada com sede em Umuarama e diversos campos pelo Paraná, incluindo Cascavel, Toledo e Guaíra, mais próximos da região Oeste."
    },
    "pucpr": {
      "nome": "PUCPR",
      "imagem": "https://cdn.cookielaw.org/logos/c3f9b2c6-6e02-4c7e-a5ce-b8fdf03280c1/93559f54-c046-4574-896f-0f613cac1ee3/11f4243e-c2f9-4625-aac5-66589cc9e04d/logo_pucpr_horizontal_rgb.png",
      "nomeCompleto": "Pontifícia Universidade Católica do Paraná",
      "tipo": "Privada",
      "cidades": [
        "Toledo",
        "Curitiba",
        "Londrina"
      ],
      "bio": "Uma das maiores universidades privadas do Brasil, com sede em Curitiba e unidades em Londrina e Toledo, na região Oeste do Paraná."
    },
    "udc": {
      "nome": "Centro Universitário UDC",
      "site": "https://www.udc.edu.br/site/#/udc/",
      "imagem": "https://images.educamaisbrasil.com.br/content/superior/instituicao/logo/g/udc-centro-universitario.png",
      "nomeCompleto": "Centro Universitário UDC (credenciado em 2025, ex-Faculdade Educacional de Medianeira)",
      "tipo": "Privada",
      "ingresso": [
        "Vestibular Tradicional ou Agendado",
        "ENEM",
        "Transferência externa",
        "Portador de diploma / segunda graduação"
      ],
      "cidades": [
        "Foz do Iguaçu",
        "Medianeira"
      ],
      "bio": "Credenciado como Centro Universitário em janeiro de 2025, a partir da transformação da Faculdade Educacional de Medianeira. Oferece graduação presencial e EAD, além de mais de 30 pós-graduações e MBAs, em áreas como Administração, Direito, Saúde, Engenharias, Agronomia e Medicina Veterinária, com mais de 120 laboratórios."
    },
    "uniamerica": {
      "nome": "Uniamérica",
      "site": "https://uniamerica.br/",
      "imagem": "https://drive.google.com/thumbnail?id=1uR0AIc7WrXKT5DobWH9t1RyXj8CwMhy2&sz=w1000",
      "nomeCompleto": "Centro Universitário União das Américas (Uniamérica — grupo Descomplica)",
      "tipo": "Privada",
      "ingresso": [
        "Vestibular Online ou Presencial",
        "ENEM",
        "Transferência externa",
        "Portador de diploma"
      ],
      "cidades": [
        "Foz do Iguaçu"
      ],
      "bio": "Centro universitário particular vinculado ao grupo Descomplica, com dois campi em Foz do Iguaçu (sede na Av. das Cataratas, 1118, Vila Yolanda), oferecendo cursos de graduação e pós-graduação voltados ao polo turístico e comercial da Tríplice Fronteira."
    },
    "uniguacu": {
      "nome": "Faculdade UNIGUAÇU",
      "site": "https://uniguacu.com.br/",
      "imagem": "https://acifi.org.br/wp-content/uploads/2024/02/Faculdade-Uniguacu.jpg",
      "nomeCompleto": "Faculdade UNIGUAÇU (ex-FAESI)",
      "tipo": "Privada",
      "ingresso": [
        "Vestibular Agendado",
        "ENEM",
        "Transferência externa",
        "Portador de diploma"
      ],
      "cidades": [
        "São Miguel do Iguaçu",
        "Foz do Iguaçu",
        "Palotina"
      ],
      "bio": "Instituição particular com mais de 20 anos de história e mais de 1.100 alunos, com campus principal em São Miguel do Iguaçu e unidades em Foz do Iguaçu e Palotina. Oferece 12 cursos de graduação, incluindo Ciências Contábeis, Psicologia, Engenharia de Software, Administração, Jornalismo e Fisioterapia."
    },
    "uninter": {
      "nome": "UNINTER",
      "site": "https://www.uninter.com/",
      "imagem": "https://deolhonofuturo.uninter.com/wp-content/uploads/2020/03/Logo-Uninter-01.jpg",
      "nomeCompleto": "UNINTER — Centro Universitário Internacional (Polo Foz do Iguaçu)",
      "tipo": "Privada",
      "ingresso": [
        "Vestibular 100% online",
        "Nota do ENEM",
        "ENCCEJA",
        "Transferência externa",
        "Portador de diploma / segunda graduação"
      ],
      "cidades": [
        "Foz do Iguaçu",
        "Ponta Grossa",
        "Londrina",
        "Maringá",
        "Guarapuava",
        "Curitiba",
        "Pato Branco",
        "Toledo",
        "Paranaguá",
        "Cascavel",
        "Diversos polos no Paraná"
      ],
      "bio": "Centro universitário privado com forte atuação em ensino a distância. Em Foz do Iguaçu, o atendimento ao estudante é feito pelo polo de apoio presencial."
    },
    "cruzeirodosul": {
      "nome": "Cruzeiro do Sul Virtual",
      "imagem": "https://static.wixstatic.com/media/1e9999_d13a072e8fcf493fb353d7017ede79ea~mv2.jpeg/v1/fill/w_1600,h_1600,al_c,q_90/WhatsApp%20Image%202025-05-16%20at%2013.47.36.jpeg",
      "site": "https://www.cruzeirodosulvirtual.com.br/",
      "nomeCompleto": "Cruzeiro do Sul Virtual (ensino a distância)",
      "tipo": "Privada",
      "cidades": [
        "Foz do Iguaçu",
        "Medianeira"
      ],
      "bio": "Instituição privada de ensino a distância, com atendimento ao estudante em polos de apoio presencial. Confirme diretamente com a instituição o polo, a oferta do curso e as condições de ingresso."
    },
    "positivo": {
      "nome": "Universidade Positivo",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6XB48Ggt8KFWzp2gWtklA0wHSswda9clU7hqkeFQ37A&s=10",
      "site": "https://www.up.edu.br/",
      "nomeCompleto": "Universidade Positivo (ensino a distância)",
      "tipo": "Privada",
      "cidades": [
        "Foz do Iguaçu",
        "Curitiba",
        "Londrina",
        "Diversos polos no Paraná"
      ],
      "bio": "Universidade privada com cursos a distância, com atendimento ao estudante em polos de apoio presencial. Confirme diretamente com a instituição o polo, a oferta do curso e as condições de ingresso."
    },
    "unimeo": {
      "nome": "UNIMEO / CTESOP",
      "imagem": "https://yt3.googleusercontent.com/ytc/AIdro_kguumSEtSQTC5Zd0-ij_3_VsK7FrD8F7vm6tgy0XO0aQ=s900-c-k-c0x00ffffff-no-rj",
      "nomeCompleto": "Centro Técnico-Educacional Superior do Oeste Paranaense (mantida pela UNIMEO)",
      "tipo": "Privada",
      "cidades": [
        "Assis Chateaubriand"
      ],
      "bio": "Instituição particular em atividade desde 1990 em Assis Chateaubriand, com forte tradição em cursos como Direito, Administração, Pedagogia, Enfermagem, Ciências Contábeis e Engenharia Agronômica, além de opções a distância e pós-graduação, inclusive em Direito."
    },
    "estacio": {
      "nome": "Estácio",
      "site": "https://estacio.br/",
      "imagem": "https://logodownload.org/wp-content/uploads/2014/12/estacio-logo-1.png",
      "nomeCompleto": "Estácio (Grupo Yduqs)",
      "tipo": "Privada",
      "cidades": [
        "Diversas cidades do Brasil",
        "Curitiba",
        "Londrina",
        "Maringá",
        "Cascavel",
        "Foz do Iguaçu",
        "Ponta Grossa",
        "Toledo",
        "Arapongas",
        "Guarapuava",
        "Pato Branco",
        "União da Vitória",
        "Paranavaí",
        "Paranaguá",
        "Diversos polos no Paraná"
      ],
      "bio": "Uma das maiores redes de ensino superior privado do Brasil, com polos de graduação presencial e a distância em centenas de cidades, incluindo unidades e polos EAD na região Oeste do Paraná."
    },
    "santacruz": {
      "nome": "Centro Universitário Santa Cruz",
      "imagem": "https://santacruz.br/wp-content/uploads/2024/04/cropped-logo-santa-cruz.png",
      "site": "https://santacruz.br/",
      "tipo": "Privada",
      "cidades": [
        "Região Oeste do Paraná"
      ],
      "bio": "Instituição de ensino superior particular que atende estudantes da região Oeste do Paraná. (Texto de apresentação a atualizar.)"
    },
    "cesufoz": {
      "nome": "Cesufoz",
      "site": "https://www.cesufoz.edu.br/",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMC5wfKfKPpa9JUR7sezInSdNBox9h1OuWX8SzwoMAIsuCjPLSV7IAgbE&s=10",
      "nomeCompleto": "Centro de Ensino Superior de Foz do Iguaçu",
      "tipo": "Privada",
      "ingresso": [
        "Vestibular Online ou Tradicional",
        "ENEM",
        "Transferência externa",
        "Portador de diploma"
      ],
      "cidades": [
        "Foz do Iguaçu"
      ],
      "bio": "Instituição particular fundada em 1993 em Foz do Iguaçu, integrante do grupo educacional Unip/Objetivo. Oferece cursos nas áreas de humanas, exatas e saúde."
    },
    "unificadasfoz": {
      "nome": "Faculdades Unificadas de Foz do Iguaçu",
      "site": "https://www.unifoz.edu.br/",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZQ94STBXD-l-2vXsVchPmRM7qgxvv4D5kRT-t2IgpU8KWqzPUM0rNAQM&s=10",
      "nomeCompleto": "UNIFOZ — Faculdades Unificadas de Foz do Iguaçu",
      "tipo": "Privada",
      "ingresso": [
        "Vestibular Tradicional",
        "Vestibular Agendado/Online",
        "ENEM"
      ],
      "cidades": [
        "Foz do Iguaçu"
      ],
      "bio": "Fundada em 1993, é considerada a instituição de ensino superior privada mais antiga da região Oeste do Paraná, com sede no Centro de Foz do Iguaçu e cursos como Administração e Direito."
    },
    "fasul": {
      "nome": "Fasul",
      "site": "https://www.fasuleducacional.edu.br/",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1TRgwyMTQc7Im7eBgHjS8Cp3NaAloGgX1l5_0vI-dm19GiDqGRAdpMCQ&s=10",
      "tipo": "Privada",
      "cidades": [
        "Região Oeste do Paraná"
      ],
      "bio": "Instituição de ensino superior particular que atende estudantes da região Oeste do Paraná. (Texto de apresentação a atualizar.)"
    },
    "fama": {
      "nome": "FAMA",
      "site": "https://famapr.edu.br/",
      "imagem": "https://images.educamaisbrasil.com.br/content/superior/instituicao/logo/g/faculdade-metropolitana-de-anapolis.png",
      "nomeCompleto": "Faculdade Educacional de Matelândia",
      "tipo": "Privada",
      "aviso": "Atenção: a FAMA não é um campus físico de graduação em Foz do Iguaçu — sua sede registrada é em Matelândia.",
      "cidades": [
        "Matelândia"
      ],
      "bio": "Faculdade particular sediada em Matelândia, cidade vizinha a Santa Terezinha de Itaipu, com cursos presenciais e a distância nas áreas de saúde, exatas e engenharias."
    },
    "isepe": {
      "nome": "ISEPE",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9y6toWs6F69FmaS9_TEtsT-ZAp02_U25QCK7gjGALqwpQyw6oRuwxBlw&s=10",
      "tipo": "Privada",
      "cidades": [
        "Região Oeste do Paraná"
      ],
      "bio": "Instituição de ensino superior particular que atende estudantes da região Oeste do Paraná. (Texto de apresentação a atualizar.)"
    },
    "uespar": {
      "nome": "UNESPAR",
      "site": "https://www.unespar.edu.br/",
      "imagem": "https://sepesd.unespar.edu.br/imagens/logo-unespar-original.png/@@images/image.png",
      "nomeCompleto": "Universidade Estadual do Paraná",
      "tipo": "Pública",
      "cidades": [
        "Região Oeste do Paraná",
        "Apucarana",
        "Campo Mourão",
        "Paranaguá",
        "Paranavaí",
        "União da Vitória",
        "São José dos Pinhais"
      
      ],
      "bio": "Universidade pública estadual multicampi do Paraná, que atende estudantes da região Oeste do Paraná. Confirme no site oficial os cursos e campi disponíveis."
    },
    "uel": {
      "nome": "UEL",
      "imagem": "https://portal.uel.br/wp-content/themes/portal-wordpress-uel/assets/Logo%20Color%20Vertical.png",
      "nomeCompleto": "Universidade Estadual de Londrina",
      "tipo": "Pública",
      "cidades": [
        "Londrina"
      ],
      "bio": "Instituição pública de ensino superior com atuação em Londrina, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "uem": {
      "nome": "UEM",
      "imagem": "https://upload.wikimedia.org/wikipedia/commons/e/ef/UEM_png.png?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original",
      "nomeCompleto": "Universidade Estadual de Maringá",
      "tipo": "Pública",
      "cidades": [
        "Maringá",
        "Umuarama",
        "Porto Rico",
        "Cianorte",
        "Goioerê",
        "Cidade Gaúcha"
      
      ],
      "bio": "Instituição pública de ensino superior com atuação em Maringá, Umuarama, Porto Rico e Cianorte, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "uepg": {
      "nome": "UEPG",
      "imagem": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Logo_State_University_of_Ponta_Grossa.png?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original",
      "nomeCompleto": "Universidade Estadual de Ponta Grossa",
      "tipo": "Pública",
      "cidades": [
        "Ponta Grossa"
      ],
      "bio": "Instituição pública de ensino superior com atuação em Ponta Grossa, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unicentro": {
      "nome": "UNICENTRO",
      "imagem": "https://www3.unicentro.br/wp-content/uploads/revslider/organizacao/logo_Unicentro_cor-011.png",
      "nomeCompleto": "Universidade Estadual do Centro-Oeste",
      "tipo": "Pública",
      "cidades": [
        "Guarapuava",
        "Irati",
        "Prudentópolis"
      
      ],
      "bio": "Instituição pública de ensino superior com atuação em Guarapuava e Irati, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "uenp": {
      "nome": "UENP",
      "imagem": "https://fmewqqtibimzwyrwqjua.supabase.co/storage/v1/object/public/instituicoes/uenp-pr.jpg",
      "nomeCompleto": "Universidade Estadual do Norte do Paraná",
      "tipo": "Pública",
      "cidades": [
        "Cornélio Procópio",
        "Bandeirantes",
        "Jacarezinho"
      ],
      "bio": "Instituição pública de ensino superior com atuação em Cornélio Procópio, Bandeirantes e Jacarezinho, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "fae": {
      "nome": "FAE Centro Universitário",
      "imagem": "https://media.licdn.com/dms/image/v2/C4D0BAQE2-L3YXf4aIg/company-logo_200_200/company-logo_200_200/0/1678303756329/fae_centro_universitario_logo?e=2147483647&v=beta&t=O5FESTxRhsU50uuDGSnSHsGuqSEEWb8m0BW1AZYL1ZU",
      "tipo": "Privada",
      "cidades": [
        "Curitiba",
        "São José dos Pinhais"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba e São José dos Pinhais, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unicesumar": {
      "nome": "UniCesumar",
      "imagem": "https://static.wixstatic.com/media/f94a8b_9aca85233936467b954d5a00b985ae5c~mv2.png/v1/fill/w_420,h_315,al_c,lg_1,q_85/f94a8b_9aca85233936467b954d5a00b985ae5c~mv2.png",
      "tipo": "Privada",
      "cidades": [
        "Maringá",
        "Curitiba",
        "Londrina",
        "Ponta Grossa",
        "Toledo",
        "Arapongas",
        "Guarapuava",
        "Cascavel",
        "Foz do Iguaçu",
        "Pato Branco",
        "União da Vitória",
        "Paranavaí",
        "Paranaguá",
        "Diversos polos no Paraná"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Maringá, Curitiba, Londrina, Ponta Grossa, Toledo, Arapongas, Guarapuava, Cascavel, Foz do Iguaçu, Pato Branco, União da Vitória e Paranavaí, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unicuritiba": {
      "nome": "Unicuritiba",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_6oBMWAmnUXgMTO5vCXxXVk9hR71wPrqtAQrGR3m_45oybqG1TcAHJpp2&s=10",
      "nomeCompleto": "Unicuritiba / Grupo Ânima",
      "tipo": "Privada",
      "cidades": [
        "Curitiba"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "utp": {
      "nome": "UTP",
      "imagem": "https://posdigital.utp.br/images/logos/logo-header.svg",
      "nomeCompleto": "Universidade Tuiuti do Paraná",
      "tipo": "Privada",
      "cidades": [
        "Curitiba"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "camporeal": {
      "nome": "Campo Real / UCP",
      "imagem": "https://laranjeiras.camporeal.edu.br/content/uploads/2025/12/logo.svg",
      "tipo": "Privada",
      "cidades": [
        "Guarapuava",
        "Pitanga"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Guarapuava e Pitanga, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "anhanguera": {
      "nome": "Anhanguera",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5CNqXqqMdLOTHwMbo_XMNj5Uch4uGe-vnrhfnTDc4DheWPMm1BymH0Pk&s=10",
      "tipo": "Privada",
      "cidades": [
        "Curitiba",
        "Londrina",
        "Maringá",
        "Cascavel",
        "Foz do Iguaçu",
        "Ponta Grossa",
        "Toledo",
        "Arapongas",
        "Guarapuava",
        "Pato Branco",
        "União da Vitória",
        "Paranavaí",
        "Paranaguá",
        "Diversos polos no Paraná"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, Londrina, Maringá, Cascavel, Foz do Iguaçu, Ponta Grossa, Toledo, Arapongas, Guarapuava, Pato Branco, União da Vitória e Paranavaí, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unip": {
      "nome": "UNIP",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKZ7mIeePOQiaZhPMGLVtjwDYd1JleS84mwwC3WrHM_JFVT8ycNh8alk3m&s=10",
      "tipo": "Privada",
      "cidades": [
        "Curitiba",
        "Londrina",
        "Maringá",
        "Cascavel",
        "Foz do Iguaçu",
        "Ponta Grossa",
        "Pato Branco",
        "União da Vitória",
        "Paranavaí",
        "Guarapuava"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, Londrina, Maringá, Cascavel, Foz do Iguaçu, Ponta Grossa, Pato Branco, União da Vitória e Paranavaí, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "integrado": {
      "nome": "Centro Universitário Integrado",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjSDZ1EhBQVyiigGb2QjrvIHCPrKmkzW2pkpnjSf1EXAGaE3EnXhhX2Qg&s=10",
      "tipo": "Privada",
      "cidades": [
        "Campo Mourão"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Campo Mourão, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unimater": {
      "nome": "Mater Dei / Unimater",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2iIIk31Fqsmc86DsLZa8aj3KzeQXRI2iOneSxFLOk3Q&s=10",
      "tipo": "Privada",
      "cidades": [
        "Pato Branco"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Pato Branco, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unidep": {
      "nome": "Unidep",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMWNkBB9vUSR0nIetwGK8PaJaVM1XHa123ESGLgkJDew&s=10",
      "tipo": "Privada",
      "cidades": [
        "Pato Branco"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Pato Branco, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "fpp": {
      "nome": "Faculdades Pequeno Príncipe (FPP)",
      "imagem": "https://fpp.edu.br/wp-content/themes/agencia-wdk/assets/img/faculdades-pequeno-principe.png",
      "tipo": "Privada",
      "cidades": [
        "Curitiba"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "bagozzi": {
      "nome": "Faculdade Bagozzi",
      "imagem": "https://presencial.grancursosonline.com.br/wp-content/themes/gran-faculdade/assets/img/logo-gran-faculdade.svg",
      "tipo": "Privada",
      "cidades": [
        "Curitiba"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "claretiano": {
      "nome": "Claretiano",
      "imagem": "https://claretiano.edu.br/assets/svg/claretiano-b336c71fb66f783d32d70ae45ee1b45f95131e8678018ffdb53866159f9acdb5.svg",
      "tipo": "Privada",
      "cidades": [
        "Curitiba",
        "Diversos polos no Paraná"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "uniandrade": {
      "nome": "Uniandrade",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpKCN65lqyrTJUQlj6UQVNUVQIUAahydIR27m3XIemvA&s",
      "tipo": "Privada",
      "cidades": [
        "Curitiba"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "senac": {
      "nome": "Senac PR",
      "imagem": "https://www.pr.senac.br/images/topo_site_bl1_2018.png",
      "tipo": "Privada",
      "cidades": [
        "Diversos polos no Paraná",
        "Foz do Iguaçu"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Diversos polos no Paraná, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "uninga": {
      "nome": "Uningá",
      "imagem": "https://uninga.br/wp-content/themes/uninga/assets/img/logo_uninga.svg",
      "tipo": "Privada",
      "cidades": [
        "Maringá"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Maringá, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "iped": {
      "nome": "Faculdade IPED",
      "imagem": "https://www.iped.com.br/_img/logo.svg",
      "tipo": "Privada",
      "cidades": [
        "Curitiba",
        "Região Metropolitana de Curitiba"
      ],
      "bio": "Instituição privada de ensino superior com atuação em Curitiba e Região Metropolitana de Curitiba, conforme os cursos informados neste site. Confirme no site oficial os cursos, campi e condições de ingresso."
    },
    "unopar": {
      "nome": "Unopar",
      "imagem": "https://portalinstitucional-assets.azureedge.net/strapi/assets/unopar_8f493bde5b.png",
      "nomeCompleto": "Unopar — Universidade Norte do Paraná",
      "tipo": "Privada",
      "cidades": [
        "Diversos polos no Paraná"
      ],
      "bio": "Instituição de ensino superior particular com oferta de cursos de graduação no Paraná. (Texto de apresentação a atualizar.)"
    },
    "unifael": {
      "nome": "UniFAEL",
      "imagem": "https://fael.edu.br/SPA/img/logo-header.d6cfd4b8.png",
      "nomeCompleto": "UniFAEL — Centro Universitário FAEL",
      "tipo": "Privada",
      "cidades": [
        "Diversos polos no Paraná"
      ],
      "bio": "Instituição de ensino superior particular com oferta de cursos de graduação no Paraná. (Texto de apresentação a atualizar.)"
    },
    "unisenai": {
      "nome": "UniSenai/PR",
      "imagem": "https://unisenaipr.com.br/documents/d/unisenai/unisenai-logo-svg?download=true",
      "nomeCompleto": "UniSenai/PR — Centro Universitário SENAI Paraná",
      "tipo": "Privada",
      "cidades": [
        "São José dos Pinhais"
      ],
      "bio": "Instituição de ensino superior particular com oferta de cursos de graduação no Paraná. (Texto de apresentação a atualizar.)"
    }
  };
  const PUBLICAS_ORDER = ["unioeste","unila","ufpr","utfpr","ifpr","uffs","uab","uespar","uel","uem","uepg","unicentro","uenp"];
  const PRIVADAS_ORDER = ["fag","univel","unipar","pucpr","udc","uniamerica","uninter","cruzeirodosul","positivo","uniguacu","unimeo","estacio","santacruz","cesufoz","unificadasfoz","fasul","fama","isepe","fae","unicesumar","unicuritiba","utp","camporeal","anhanguera","unip","integrado","unimater","unidep","fpp","bagozzi","claretiano","uniandrade","senac","uninga","iped","unopar","unifael","unisenai"];
  const COURSES = [
    {
      "id": "direito",
      "nome": "Direito",
      "icon": "direito",
      "imagem": "https://img.magnific.com/vetores-premium/vector-advogado-e-ilustracao-do-logotipo-da-justica-ou-da-lei_678696-649.jpg?semt=ais_hybrid&w=740&q=80",
      "resumo": "Bacharelado em Direito, com 5 anos de duração. Combina teoria, prática jurídica, pesquisa e vivência acadêmica, passando por Direito Constitucional, Civil, Penal, Administrativo, do Trabalho, Empresarial e Tributário, entre outras áreas, além de estágio em prática jurídica, atividades de extensão e trabalho de conclusão de curso. A advocacia exige aprovação no Exame de Ordem da OAB e as carreiras públicas dependem de concurso. Currículo, horários e modalidade variam conforme a instituição.",
      "profissoes": [
        "Advogado(a)",
        "Promotor(a) de Justiça",
        "Juiz(a)",
        "Defensor(a) Público(a)",
        "Delegado(a) de Polícia",
        "Consultor(a) jurídico(a)",
        "Conciliador(a)/Mediador(a)",
        "Procurador(a) Público(a)",
        "Professor(a) e pesquisador(a) em Direito"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Foz do Iguaçu"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "4 anos (Noturno)",
          "preco": "~R$ 1.800 a R$ 2.400",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Jacarezinho",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Marechal Cândido Rondon",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "União da Vitória",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.200 a R$ 3.900",
          "precoOrdem": 3200,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.800 a R$ 2.400",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.500",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.700 a R$ 2.600",
          "precoOrdem": 1700,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.700 a R$ 2.600",
          "precoOrdem": 1700,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.400 a R$ 3.100",
          "precoOrdem": 2400,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "São José dos Pinhais",
          "duracao": "5 anos",
          "preco": "~R$ 2.400 a R$ 3.100",
          "precoOrdem": 2400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Pitanga",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "São Miguel do Iguaçu",
          "duracao": "5 anos (Noturno)",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos (Noturno)",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "computacao",
      "nome": "Ciência da Computação",
      "icon": "computacao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmFJ5a71nAfrz_A4hLOW1tawgJKnnP4NZrqmza_BQ-yA&s=10",
      "resumo": "Curso voltado à formação de profissionais capazes de projetar algoritmos, desenvolver software, trabalhar com inteligência artificial, redes e infraestrutura. Forte base em matemática e lógica, com projetos práticos ao longo da graduação.",
      "profissoes": [
        "Desenvolvedor(a) de Software",
        "Cientista de Dados",
        "Engenheiro(a) de IA",
        "Administrador(a) de Redes",
        "Analista de Segurança",
        "Engenheiro(a) de Software",
        "Professor(a) universitário(a)"
      ],
      "universidades": [
        {
          "instId": "unila",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Medianeira",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Santa Helena",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 3.000 a R$ 3.500",
          "precoOrdem": 3000,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.500 a R$ 2.200",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.500 a R$ 2.200",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "bagozzi",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 750 a R$ 1.200",
          "precoOrdem": 750,
          "modalidade": "Presencial"
        },
        {
          "instId": "claretiano",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 750 a R$ 1.200",
          "precoOrdem": 750,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniandrade",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 750 a R$ 1.200",
          "precoOrdem": 750,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 450 a R$ 800",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Pinhais",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "enfermagem",
      "nome": "Enfermagem",
      "icon": "enfermagem",
      "imagem": "https://i.pinimg.com/474x/0a/d0/77/0ad077ea3b11ec2c641c7f7b2911b754.jpg",
      "resumo": "O curso prepara profissionais para prestar cuidados diretos ao paciente, coordenar equipes de enfermagem e atuar na promoção e prevenção da saúde. Inclui estágios supervisionados em hospitais e unidades básicas de saúde da região.",
      "profissoes": [
        "Enfermeiro(a) Assistencial",
        "Enfermeiro(a) do Trabalho",
        "Enfermeiro(a) Obstetra",
        "Gestor(a) em Saúde",
        "Docente em Enfermagem",
        "Enfermeiro(a) de UTI"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Foz do Iguaçu"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Bandeirantes",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.400 a R$ 3.100",
          "precoOrdem": 2400,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "fpp",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.100",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Guaíra",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Medianeira",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 950 a R$ 1.350",
          "precoOrdem": 950,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Paranaguá",
          "duracao": "5 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "administracao",
      "nome": "Administração",
      "icon": "administracao",
      "imagem": "https://i.pinimg.com/564x/4e/6d/21/4e6d21e41a8d6977a887bdac352ed75b.jpg",
      "resumo": "Curso voltado à gestão de empresas, pessoas, finanças e processos. Aborda planejamento estratégico, marketing, logística e empreendedorismo, com forte conexão com o polo turístico e comercial de Foz do Iguaçu. Dura cerca de 4 anos; na Unioeste de Foz do Iguaçu é gratuito, presencial e noturno, com aproximadamente 3.166 horas. A modalidade (presencial, semipresencial ou EAD), as mensalidades e as formas de ingresso variam conforme a instituição.",
      "profissoes": [
        "Administrador(a) de Empresas",
        "Gestor(a) de Projetos",
        "Analista Financeiro(a)",
        "Empreendedor(a)",
        "Consultor(a) Empresarial",
        "Gestor(a) de Recursos Humanos"
      ],
      "universidades": [
        {
          "instId": "uniamerica",
          "duracao": "4 anos",
          "preco": "R$ 650",
          "precoOrdem": 650,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos (Noturno)",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "São Miguel do Iguaçu",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Matinhos",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Marechal Cândido Rondon",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Cornélio Procópio",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 2.500",
          "precoOrdem": 2500,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.150 a R$ 1.700",
          "precoOrdem": 1150,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 1.150 a R$ 1.700",
          "precoOrdem": 1150,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.300 a R$ 2.200",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.300 a R$ 2.200",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.800 a R$ 2.300",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "São José dos Pinhais",
          "duracao": "4 anos",
          "preco": "~R$ 1.800 a R$ 2.300",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.400",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.400",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.400",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.400",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.400",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.200",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.100",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Pitanga",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.100",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unip",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Pinhais",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ,
      {
        "instId": "unioeste",
        "cidade": "Francisco Beltrão",
        "duracao": "4 anos",
        "preco": "Gratuito",
        "precoOrdem": 0,
        "modalidade": "Presencial"
      }]
    },
    {
      "id": "producao",
      "nome": "Engenharia de Produção",
      "icon": "producao",
      "imagem": "https://down-br.img.susercontent.com/file/6657c1ffee18d92c352ce5b0f7dc927f",
      "resumo": "Forma engenheiros capazes de planejar, projetar e melhorar sistemas produtivos, unindo conhecimentos de engenharia, gestão e tecnologia. Forte ligação com o polo agroindustrial e industrial da região Oeste do Paraná.",
      "profissoes": [
        "Engenheiro(a) de Produção",
        "Analista de Processos",
        "Gestor(a) de Qualidade",
        "Engenheiro(a) de Logística",
        "Consultor(a) em Lean Manufacturing"
      ],
      "universidades": [
        {
          "instId": "utfpr",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        }
      ]
    },
    {
      "id": "pedagogia",
      "nome": "Pedagogia",
      "icon": "pedagogia",
      "imagem": "https://apsd.com.br/wp-content/uploads/2025/06/24937-simbolo-pedagogia-1200.webp",
      "resumo": "Curso voltado à formação de professores para a educação infantil e anos iniciais do ensino fundamental, além de preparar para a gestão e coordenação escolar. Inclui estágios em escolas públicas da região.",
      "profissoes": [
        "Professor(a) de Educação Infantil",
        "Professor(a) dos Anos Iniciais",
        "Coordenador(a) Pedagógico(a)",
        "Gestor(a) Escolar",
        "Psicopedagogo(a)"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Foz do Iguaçu"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Matinhos",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Cianorte",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Jacarezinho",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.500",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 600 a R$ 1.000",
          "precoOrdem": 600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 600 a R$ 1.000",
          "precoOrdem": 600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 600 a R$ 1.000",
          "precoOrdem": 600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 600 a R$ 1.000",
          "precoOrdem": 600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "claretiano",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "claretiano",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Astorga",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Colombo",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Curitiba",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Pitanga",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "veterinaria",
      "nome": "Medicina Veterinária",
      "icon": "veterinaria",
      "imagem": "https://bdta.ufra.edu.br/jspui/retrieve/35a60923-5e4c-42be-aaad-c79804aee07f",
      "resumo": "Bacharelado em Medicina Veterinária, com 5 anos (10 semestres), em período integral e presencial, por causa das atividades de laboratório, clínica e campo. Forma profissionais para prevenir, diagnosticar e tratar doenças em animais, além de atuar em saúde pública, reprodução, produção animal, inspeção de alimentos de origem animal e bem-estar animal. Inclui estágio supervisionado obrigatório nas etapas finais. Muito relevante para a economia agropecuária do Oeste do Paraná.",
      "profissoes": [
        "Médico(a) Veterinário(a) Clínico(a)",
        "Veterinário(a) de Grandes Animais",
        "Fiscal Agropecuário(a)",
        "Pesquisador(a) em Zootecnia",
        "Docente em Medicina Veterinária",
        "Médico(a) Veterinário(a) de Animais Silvestres",
        "Médico(a) Veterinário(a) em Saúde Pública",
        "Inspetor(a) de Produtos de Origem Animal"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Cascavel"
        },
        {
          "instId": "udc",
          "duracao": "5 anos (Noturno)",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Consulte a instituição"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Palotina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.000 a R$ 6.300",
          "precoOrdem": 3000,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 3.000 a R$ 6.300",
          "precoOrdem": 3000,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.000 a R$ 3.100",
          "precoOrdem": 2000,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 2.000 a R$ 3.100",
          "precoOrdem": 2000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 2.000",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "fag",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 2.000",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        }
      ]
    },
    {
      "id": "turismo",
      "nome": "Turismo",
      "icon": "turismo",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIOHUraTCtzarsBjFhSkh7nYchNBy24QEtqln2gqQXNQ&s=10",
      "resumo": "Curso estratégico para a região, que recebe milhões de turistas ao ano nas Cataratas do Iguaçu, Itaipu Binacional e Tríplice Fronteira. Forma profissionais para planejamento turístico, hotelaria e gestão de eventos, com forte viés internacional.",
      "profissoes": [
        "Gestor(a) de Turismo",
        "Guia de Turismo",
        "Gestor(a) Hoteleiro(a)",
        "Organizador(a) de Eventos",
        "Agente de Viagens",
        "Consultor(a) em Turismo Sustentável"
      ],
      "universidades": [
        {
          "instId": "unila",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        }
      ]
    },
    {
      "id": "civil",
      "nome": "Engenharia Civil",
      "icon": "civil",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhH6djSqlAnmvTiibh0WhJl6DxNdEKepxoYTr3Swg7IQ&s=10",
      "resumo": "Forma engenheiros para projetar, executar e fiscalizar obras de edificações, saneamento e infraestrutura urbana, acompanhando a expansão urbana de Foz do Iguaçu e cidades vizinhas como Santa Terezinha de Itaipu.",
      "profissoes": [
        "Engenheiro(a) Civil",
        "Engenheiro(a) de Obras",
        "Projetista Estrutural",
        "Fiscal de Obras",
        "Gestor(a) de Infraestrutura Urbana"
      ],
      "universidades": [
        {
          "instId": "uniamerica",
          "duracao": "5 anos",
          "preco": "R$ 980",
          "precoOrdem": 980,
          "modalidade": "Presencial"
        },
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Pontal do Paraná",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Campo Mourão",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Apucarana",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.800 a R$ 4.300",
          "precoOrdem": 3800,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 2.000 a R$ 2.700",
          "precoOrdem": 2000,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.800 a R$ 2.600",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.800 a R$ 2.600",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 1.800 a R$ 2.600",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.200 a R$ 2.900",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 450 a R$ 850",
          "precoOrdem": 450,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 200 a R$ 400",
          "precoOrdem": 200,
          "modalidade": "EAD"
        }
      ]
    },
    {
      "id": "ri",
      "nome": "Relações Internacionais",
      "icon": "ri",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWXyDVBPGlV3hmhqLBz1BrioMZnw3HkT7UkX0VIFzujw&s=10",
      "resumo": "Curso de destaque da UNILA, com forte vocação para o estudo da integração latino-americana. Aproveita a posição única da Tríplice Fronteira para formar profissionais em diplomacia, comércio exterior e organismos internacionais.",
      "profissoes": [
        "Diplomata",
        "Analista de Comércio Exterior",
        "Consultor(a) em Organismos Internacionais",
        "Assessor(a) de Relações Institucionais",
        "Pesquisador(a) em Política Internacional"
      ],
      "universidades": [
        {
          "instId": "unila",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 2.400 a R$ 3.100",
          "precoOrdem": 2400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.800",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.900",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "estacio",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 500",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 500",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 500",
          "precoOrdem": 200,
          "modalidade": "EAD"
        }
      ]
    },
    {
      "id": "agronomia",
      "nome": "Agronomia",
      "icon": "agronomia",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS95TwelapGBqgZ6kGHhAWjGNfKSq3GQYfZJ1cqDdyhxQ&s=10",
      "resumo": "Bacharelado em Engenharia Agronômica, com 5 anos (10 semestres), geralmente em período integral e presencial, por causa das aulas de laboratório e campo. Forma profissionais para planejar, orientar e gerir a produção vegetal e animal, do preparo do solo ao pós-colheita, com foco em produtividade, rentabilidade e sustentabilidade. Inclui estágio supervisionado, normalmente no último ano. Área estratégica para Santa Terezinha de Itaipu e o oeste do Paraná, ligado ao agronegócio, às cooperativas e à produção de grãos.",
      "profissoes": [
        "Engenheiro(a) Agrônomo(a)",
        "Consultor(a) Agrícola",
        "Pesquisador(a) em Ciências Agrárias",
        "Gestor(a) de Cooperativa Agrícola",
        "Extensionista Rural",
        "Especialista em Tecnologia de Sementes",
        "Consultor(a) Técnico(a) de Insumos Agrícolas",
        "Analista de Crédito Rural",
        "Perito(a) ambiental ou judicial (com a qualificação exigida)"
      ],
      "universidades": [
        {
          "instId": "utfpr",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Palotina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Dois Vizinhos",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Santa Helena",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Marechal Cândido Rondon",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Bandeirantes",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.400 a R$ 2.900",
          "precoOrdem": 2400,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 2.400 a R$ 2.900",
          "precoOrdem": 2400,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.800 a R$ 2.400",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.800 a R$ 2.400",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.500 a R$ 2.100",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.500 a R$ 2.100",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.500 a R$ 2.100",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "São José dos Pinhais",
          "duracao": "5 anos",
          "preco": "~R$ 2.100 a R$ 2.600",
          "precoOrdem": 2100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.800",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.600",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Pitanga",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.600",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "integrado",
          "cidade": "Campo Mourão",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.700",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 1.800",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Arapongas",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Arapongas",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Arapongas",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 700 a R$ 1.200",
          "precoOrdem": 700,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Arapongas",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Arapongas",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Arapongas",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 350 a R$ 600",
          "precoOrdem": 350,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Irati",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Ivaiporã",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "União da Vitória",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "sistemas",
      "nome": "Sistemas de Informação",
      "icon": "computacao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK5Yt5o5cfQo_LOp0kDUF5yrlBRAFosA1ykuUXj5QVTg&s=10",
      "resumo": "Curso que une desenvolvimento de sistemas com a gestão de processos empresariais, formando profissionais que fazem a ponte entre a área de TI e a estratégia dos negócios.",
      "profissoes": [
        "Analista de Sistemas",
        "Gestor(a) de TI",
        "Analista de Banco de Dados",
        "Consultor(a) em Tecnologia",
        "Product Manager"
      ],
      "universidades": [
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Ivaiporã",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 2.200 a R$ 2.900",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.500",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "EAD"
        }
      ]
    },
    {
      "id": "engsoftware",
      "nome": "Engenharia de Software",
      "icon": "computacao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvvps_wK0-Bn8CivtLoWp5DxQycJKcwsvfK4CTMYQ6IQ&s=10",
      "resumo": "Forma profissionais para projetar, construir e manter sistemas de software de grande porte, com foco em arquitetura, qualidade, testes e metodologias ágeis.",
      "profissoes": [
        "Engenheiro(a) de Software",
        "Arquiteto(a) de Software",
        "Desenvolvedor(a) Full Stack",
        "Analista de Qualidade (QA)",
        "Tech Lead"
      ],
      "universidades": [
        {
          "instId": "utfpr",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "São Miguel do Iguaçu",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "fag",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Consulte a instituição (Programa Passaporte 40+ com desconto)",
          "precoOrdem": null,
          "modalidade": "Presencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Irati",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Paranavaí",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "matematica",
      "nome": "Matemática",
      "icon": "computacao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuObPM7YRZp5s2WN11IlXmaiOnrwe0UME8Wb4SYvq7Zw&s=10",
      "resumo": "Estuda as propriedades, relações, estruturas e padrões de números, quantidades e formas geométricas, com foco que varia entre a pesquisa teórica e a resolução prática de problemas em áreas como negócios e finanças. Pode ser Licenciatura (formação de professores para ensino fundamental, médio e cursos preparatórios) ou Bacharelado (pesquisa teórica, matemática aplicada, ciência de dados, finanças e tecnologia). Dura 4 anos (8 semestres) e, no oeste do Paraná, costuma ser noturno. Disciplinas principais: Cálculo Diferencial e Integral, Álgebra Linear, Geometria Analítica, Equações Diferenciais, Estatística e Probabilidade e Análise Matemática, além de metodologia de ensino e estágio supervisionado nas licenciaturas.",
      "profissoes": [
        "Professor(a) de Matemática",
        "Estatístico(a)",
        "Analista de Dados",
        "Atuário(a)",
        "Pesquisador(a)",
        "Cientista de Dados",
        "Analista de Business Intelligence",
        "Analista Financeiro(a)",
        "Consultor(a) do mercado de capitais",
        "Professor(a) do ensino superior (com a qualificação exigida)"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "4 anos (Noturno)",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Foz do Iguaçu"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Jandaia do Sul",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Palotina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Cornélio Procópio",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 700 a R$ 1.100",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "positivo",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "positivo",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Campo Largo",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Capanema",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "ia",
      "nome": "Inteligência Artificial",
      "icon": "computacao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCp5XxEAoLwps8-E2ydSGMOUHcv8Q27F-BmY0C_q1oyA&s=10",
      "resumo": "Curso focado em aprendizado de máquina, visão computacional, processamento de linguagem natural e uso ético de dados para criar sistemas inteligentes. Na UFPR (Curitiba, com foco dentro de Ciência da Computação e Informática Biomédica) e na UTFPR (Curitiba, Ponta Grossa e Campo Mourão, com ênfase em IA nos cursos de Computação), a IA é uma ênfase dentro de outra graduação e não um curso próprio; por isso essas instituições constam em Ciência da Computação, e não como oferta deste curso.",
      "profissoes": [
        "Engenheiro(a) de IA",
        "Cientista de Dados",
        "Engenheiro(a) de Machine Learning",
        "Pesquisador(a) em IA",
        "Especialista em MLOps"
      ],
      "universidades": [
        {
          "instId": "uniamerica",
          "duracao": "4 anos",
          "preco": "R$ 890",
          "precoOrdem": 890,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 2.200 a R$ 2.800",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 900 a R$ 1.500",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 500",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        }
      ]
    },
    {
      "id": "quimica",
      "nome": "Química",
      "icon": "enfermagem",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOt7Rv6rWxreoQQ083SntCaTUiGV6WEXj2AWCKh6yZCg&s=10",
      "resumo": "Estuda a composição e as transformações da matéria, com atuação em laboratórios, indústria, controle de qualidade e ensino. Pode ser cursado como Bacharelado ou Licenciatura, conforme a instituição.",
      "profissoes": [
        "Químico(a) Industrial",
        "Analista de Laboratório",
        "Professor(a) de Química",
        "Perito(a) Químico(a)",
        "Pesquisador(a)"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Toledo"
        },
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Medianeira",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.300 a R$ 1.800",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 400",
          "precoOrdem": 180,
          "modalidade": "Semipresencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Cascavel",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Irati",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Jacarezinho",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Paranavaí",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Pitanga",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Umuarama",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "medicina",
      "nome": "Medicina",
      "icon": "enfermagem",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxWhwUbwVDRSuLJ9esDpy9p-uMs0YUDWtiPOcXMbUE5Q&s=10",
      "resumo": "Forma médicos para diagnóstico, tratamento e prevenção de doenças, com internato em hospitais e unidades de saúde da região.",
      "profissoes": [
        "Médico(a) Clínico(a) Geral",
        "Cirurgião(ã)",
        "Pediatra",
        "Médico(a) de Família",
        "Docente em Medicina"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Cascavel"
        },
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Toledo",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Francisco Beltrão",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "6 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "6 anos",
          "preco": "~R$ 13.300 a R$ 14.700",
          "precoOrdem": 13300,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Londrina",
          "duracao": "6 anos",
          "preco": "~R$ 13.300 a R$ 14.700",
          "precoOrdem": 13300,
          "modalidade": "Presencial"
        },
        {
          "instId": "fpp",
          "cidade": "Curitiba",
          "duracao": "6 anos",
          "preco": "~R$ 12.300 a R$ 13.000",
          "precoOrdem": 12300,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "6 anos",
          "preco": "~R$ 12.000 a R$ 13.500",
          "precoOrdem": 12000,
          "modalidade": "Presencial"
        },
        {
          "instId": "fag",
          "cidade": "Cascavel",
          "duracao": "6 anos",
          "preco": "~R$ 12.000 a R$ 13.200",
          "precoOrdem": 12000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "6 anos",
          "preco": "~R$ 12.000 a R$ 13.500",
          "precoOrdem": 12000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "6 anos",
          "preco": "~R$ 11.500 a R$ 12.800",
          "precoOrdem": 11500,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "6 anos",
          "preco": "~R$ 11.500 a R$ 12.800",
          "precoOrdem": 11500,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninga",
          "cidade": "Maringá",
          "duracao": "6 anos",
          "preco": "~R$ 11.000 a R$ 12.500",
          "precoOrdem": 11000,
          "modalidade": "Presencial"
        }
      ]
    },
    {
      "id": "psicologia",
      "nome": "Psicologia",
      "icon": "pedagogia",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBcxgFsLyk6qStQFFKpxtQk02-nHO10ZeCQE1OL5uqyQ&s=10",
      "resumo": "Bacharelado em Psicologia, com 5 anos de duração, na área de Ciências Humanas e da Saúde. Estuda o comportamento, os pensamentos, as emoções e as relações humanas, e forma profissionais para diversas áreas de atuação. As formas de ingresso dependem de cada instituição e processo seletivo (ENEM, SISU, vestibular, ProUni e FIES, quando disponíveis).",
      "profissoes": [
        "Psicólogo(a) Clínico(a)",
        "Psicólogo(a) Organizacional",
        "Psicólogo(a) Escolar",
        "Psicólogo(a) Jurídico(a)",
        "Psicólogo(a) Social",
        "Psicólogo(a) Hospitalar",
        "Neuropsicólogo(a)",
        "Psicólogo(a) do Esporte",
        "Pesquisador(a) e docente"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial",
          "cidade": "Foz do Iguaçu"
        },
        {
          "instId": "uniamerica",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Consulte a instituição (possíveis bolsas e descontos)",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos (10 semestres)",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.800 a R$ 3.700",
          "precoOrdem": 2800,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 2.800 a R$ 3.700",
          "precoOrdem": 2800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.500 a R$ 2.500",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.500 a R$ 2.500",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 2.100",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.900",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.900",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.900",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.900",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.000 a R$ 2.700",
          "precoOrdem": 2000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.600",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.600",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.600",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        }
      ]
    },
    {
      "id": "biomedicina",
      "nome": "Biomedicina",
      "icon": "enfermagem",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiQJEEWDFglfBeNapZuk68BIrLY_qf5BhucSntlz_LGQ&s=10",
      "resumo": "Forma profissionais para análises clínicas, pesquisa laboratorial, biotecnologia e diagnóstico por imagem.",
      "profissoes": [
        "Biomédico(a) em Análises Clínicas",
        "Pesquisador(a) em Biotecnologia",
        "Biomédico(a) Esteta",
        "Perito(a) Criminal",
        "Docente"
      ],
      "universidades": [
        {
          "instId": "uniamerica",
          "duracao": "4 anos",
          "preco": "R$ 820",
          "precoOrdem": 820,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 2.800 a R$ 3.400",
          "precoOrdem": 2800,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 2.800 a R$ 3.400",
          "precoOrdem": 2800,
          "modalidade": "Presencial"
        },
        {
          "instId": "fpp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.800 a R$ 2.100",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.300 a R$ 2.000",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.300 a R$ 2.000",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.400 a R$ 2.100",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.500",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.500",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 500 a R$ 900",
          "precoOrdem": 500,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 250 a R$ 450",
          "precoOrdem": 250,
          "modalidade": "EAD"
        }
      ]
    },
    {
      "id": "mecanica",
      "nome": "Engenharia Mecânica",
      "icon": "producao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXv-QAdHPxRdJU01wsk4TKYcmJay8uHzQa-UdS3auxzA&s=10",
      "resumo": "Projeta e mantém máquinas, motores e sistemas térmicos, com aplicação direta na indústria e no agronegócio da região.",
      "profissoes": [
        "Engenheiro(a) Mecânico(a)",
        "Projetista de Máquinas",
        "Engenheiro(a) de Manutenção",
        "Especialista em Automação",
        "Consultor(a) Industrial"
      ],
      "universidades": [
        {
          "instId": "utfpr",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Cornélio Procópio",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Medianeira",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.800 a R$ 4.200",
          "precoOrdem": 3800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.700 a R$ 2.500",
          "precoOrdem": 1700,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.700 a R$ 2.500",
          "precoOrdem": 1700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.200 a R$ 2.900",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Paranaguá",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "eletrica",
      "nome": "Engenharia Elétrica",
      "icon": "producao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLTEfz6efiWGbNbFMS9KC6_mGEhwJ47YF9FMogXSZ45g&s=10",
      "resumo": "Bacharelado em Engenharia Elétrica, com 5 anos (10 semestres), predominantemente presencial por causa dos laboratórios. Forma engenheiros para projetar, desenvolver, testar e supervisionar equipamentos, sistemas e redes elétricas, otimizar a eficiência energética e coordenar a manutenção. Abrange geração, transmissão e distribuição de energia, energias renováveis (solar, eólica e biomassa), automação, eletrônica e telecomunicações — área estratégica na região de Itaipu.",
      "profissoes": [
        "Engenheiro(a) Eletricista",
        "Engenheiro(a) de Energia",
        "Especialista em Automação",
        "Projetista Elétrico",
        "Engenheiro(a) de Manutenção",
        "Engenheiro(a) de Energias Renováveis",
        "Engenheiro(a) de Telecomunicações e Eletrônica",
        "Consultor(a) em Eficiência Energética"
      ],
      "universidades": [
        {
          "instId": "utfpr",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Apucarana",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Campo Mourão",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Cornélio Procópio",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Medianeira",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.400 a R$ 3.900",
          "precoOrdem": 3400,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.400",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 400 a R$ 850",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 400 a R$ 850",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 400 a R$ 850",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Campo Largo",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Paranavaí",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Telêmaco Borba",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "engcomputacao",
      "nome": "Engenharia de Computação",
      "icon": "computacao",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfis7mBLFdssqGNO5W47iTHA1mg8U0DfWeFLRTNDWf8A&s=10",
      "resumo": "Une hardware e software: sistemas embarcados, robótica, redes e desenvolvimento de sistemas computacionais completos.",
      "profissoes": [
        "Engenheiro(a) de Computação",
        "Desenvolvedor(a) de Sistemas Embarcados",
        "Engenheiro(a) de Robótica",
        "Especialista em IoT",
        "Arquiteto(a) de Hardware"
      ],
      "universidades": [
        {
          "instId": "utfpr",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Porto Rico",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.300 a R$ 3.850",
          "precoOrdem": 3300,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Telêmaco Borba",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "contabeis",
      "nome": "Ciências Contábeis",
      "icon": "administracao",
      "imagem": "https://images.seeklogo.com/logo-png/3/1/contabilidade-logo-png_seeklogo-34854.png",
      "resumo": "Bacharelado em Ciências Contábeis, com 4 anos (8 semestres). Ensina a gerir, planejar e controlar o patrimônio e as finanças de empresas e instituições, administrar obrigações tributárias e apoiar decisões de gestão. O exercício da profissão exige graduação e aprovação no Exame de Suficiência do CFC. Os valores indicados para instituições privadas são estimativas e variam com bolsas, descontos e promoções.",
      "profissoes": [
        "Contador(a)",
        "Auditor(a)",
        "Perito(a) Contábil",
        "Controller",
        "Consultor(a) Tributário(a)",
        "Empresário(a) contábil",
        "Contador(a) público(a)"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "4 anos (Noturno)",
          "preco": "~R$ 1.100 a R$ 1.500",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimeo",
          "cidade": "Assis Chateaubriand",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "São Miguel do Iguaçu",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Estimativa: R$ 650–R$ 950/mês",
          "precoOrdem": 650,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Estimativa: cerca de R$ 265/mês",
          "precoOrdem": 265,
          "modalidade": "EAD"
        },
        {
          "instId": "uniamerica",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Estimativa: R$ 350–R$ 700/mês (semipresencial ou EAD)",
          "precoOrdem": 350,
          "modalidade": "EAD"
        },
        {
          "instId": "udc",
          "cidade": "Medianeira",
          "duracao": "4 anos",
          "preco": "Estimativa: R$ 600–R$ 900/mês (presencial ou semipresencial)",
          "precoOrdem": 600,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Cianorte",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Marechal Cândido Rondon",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Cornélio Procópio",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.800 a R$ 2.300",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.700",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.600 a R$ 2.100",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "São José dos Pinhais",
          "duracao": "4 anos",
          "preco": "~R$ 1.600 a R$ 2.100",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.400",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.200",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.100",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Pitanga",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.100",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 600 a R$ 900",
          "precoOrdem": 600,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unip",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unip",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unip",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unip",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 300 a R$ 600",
          "precoOrdem": 300,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unip",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "~R$ 140 a R$ 300",
          "precoOrdem": 140,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Curitiba",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "hotelaria",
      "nome": "Hotelaria",
      "icon": "turismo",
      "imagem": "https://hotelariaamf.com.br/wp-content/uploads/2024/10/Simbolo-Hotelaria-2.png",
      "resumo": "Forma gestores para a operação de hotéis, pousadas e redes de hospitalidade, com forte demanda no polo turístico de Foz do Iguaçu, Cataratas e Tríplice Fronteira.",
      "profissoes": [
        "Gestor(a) Hoteleiro(a)",
        "Gerente de Hospedagem",
        "Consultor(a) em Hospitalidade",
        "Empreendedor(a) do setor hoteleiro",
        "Gestor(a) de Eventos"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Matinhos",
          "duracao": "Consulte a instituição",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 1.400 a R$ 1.900",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 800 a R$ 1.400",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 800 a R$ 1.400",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 800 a R$ 1.400",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 450",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 450",
          "precoOrdem": 200,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "senac",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 450",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "senac",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 450",
          "precoOrdem": 200,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 450",
          "precoOrdem": 200,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 200 a R$ 450",
          "precoOrdem": 200,
          "modalidade": "Semipresencial"
        }
      ]
    },
    {
      "id": "letras",
      "nome": "Letras (Português/Espanhol-Inglês)",
      "icon": "pedagogia",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBMk4wTMooUOR-cuvhXA-XLTLYZOhC3hl_v60SnaWzfWUJbaj7cc8mX_U&s=10",
      "resumo": "Licenciatura dupla em Língua Portuguesa e uma língua estrangeira (Espanhol ou Inglês), formando professores para a educação básica — especialmente relevante na Tríplice Fronteira, região multilíngue.",
      "profissoes": [
        "Professor(a) de Português",
        "Professor(a) de Espanhol",
        "Professor(a) de Inglês",
        "Tradutor(a)/Intérprete",
        "Revisor(a) de Textos"
      ],
      "universidades": [
        {
          "instId": "unioeste",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Apucarana",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Cornélio Procópio",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Jacarezinho",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 700 a R$ 1.100",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 700 a R$ 1.100",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 450",
          "precoOrdem": 150,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 450",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "claretiano",
          "cidade": "Diversos polos no Paraná",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 450",
          "precoOrdem": 150,
          "modalidade": "Presencial"
        },
        {
          "instId": "claretiano",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 450",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 450",
          "precoOrdem": 150,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 450",
          "precoOrdem": 150,
          "modalidade": "EAD"
        }
      ,
      {
        "instId": "unioeste",
        "cidade": "Cascavel",
        "duracao": "4 anos",
        "preco": "Gratuito",
        "precoOrdem": 0,
        "modalidade": "Presencial"
      },
      {
        "instId": "unioeste",
        "cidade": "Marechal Cândido Rondon",
        "duracao": "4 anos",
        "preco": "Gratuito",
        "precoOrdem": 0,
        "modalidade": "Presencial"
      }]
    },
    {
      "id": "arquitetura",
      "nome": "Arquitetura e Urbanismo",
      "icon": "civil",
      "imagem": "https://i.pinimg.com/736x/de/75/94/de75943a89c560688ef18fcf9b80187c.jpg",
      "resumo": "Bacharelado em Arquitetura e Urbanismo, geralmente com 5 anos (10 semestres), com ateliês, laboratórios e estágio supervisionado obrigatório presenciais. Forma profissionais para planejar, projetar e acompanhar a construção de casas, edifícios, interiores e espaços urbanos, além de atuar em consultoria, gerenciamento e fiscalização de obras. Na UNILA o curso é integral e inclui o Ciclo Comum de Estudos, com conteúdo latino-americano, metodologia e idiomas. Em Foz do Iguaçu há ainda oferta na UDC e na Uniamérica (instituições privadas).",
      "profissoes": [
        "Arquiteto(a)",
        "Urbanista",
        "Paisagista",
        "Designer de Interiores",
        "Consultor(a) em Sustentabilidade Urbana",
        "Profissional em Patrimônio Cultural",
        "Arquiteto(a) em construtoras e escritórios de engenharia"
      ],
      "universidades": [
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniamerica",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Campo Mourão",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "5 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 3.800 a R$ 4.800",
          "precoOrdem": 3800,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 2.200 a R$ 2.900",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.200 a R$ 3.100",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 2.200 a R$ 3.100",
          "precoOrdem": 2200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 1.600 a R$ 2.300",
          "precoOrdem": 1600,
          "modalidade": "Presencial"
        },
        {
          "instId": "fae",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 2.500 a R$ 3.200",
          "precoOrdem": 2500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.500 a R$ 2.200",
          "precoOrdem": 1500,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.000",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.800",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "5 anos",
          "preco": "~R$ 1.400 a R$ 2.300",
          "precoOrdem": 1400,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 1.200 a R$ 1.700",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unimater",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "unidep",
          "cidade": "Pato Branco",
          "duracao": "5 anos",
          "preco": "~R$ 1.300 a R$ 1.900",
          "precoOrdem": 1300,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 600 a R$ 1.100",
          "precoOrdem": 600,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "5 anos",
          "preco": "~R$ 300 a R$ 500",
          "precoOrdem": 300,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Umuarama",
            "duracao": "5 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "biologicas",
      "nome": "Ciências Biológicas",
      "icon": "agronomia",
      "imagem": "https://static.dicionariodesimbolos.com.br/upload/25/dd/simbolo-da-biologia-2_xl.png",
      "resumo": "Bacharelado com foco em Ecologia e Biodiversidade na UNILA, em Foz do Iguaçu: 4 anos (8 semestres), período integral e presencial. Estuda os organismos vivos, os ecossistemas, a fauna e a flora e contribui para a conservação ambiental. Disciplinas: Ecologia, Zoologia, Botânica, Biologia Celular e Molecular, Genética, Microbiologia, Biotecnologia e Biologia da Conservação. Inclui eventos acadêmicos, extensão, iniciação científica, monitoria e estágio obrigatório no último ano (parques, laboratórios, ONGs ou institutos de pesquisa). A região oferece oportunidades ligadas ao Parque Nacional do Iguaçu, a projetos ambientais da Itaipu, ao monitoramento de bacias e à consultoria ambiental para o setor agrícola.",
      "profissoes": [
        "Consultor(a) Ambiental",
        "Pesquisador(a)",
        "Perito(a) Ambiental",
        "Biólogo(a) da Conservação",
        "Reabilitação de fauna silvestre e zoológicos",
        "Profissional em Biotecnologia e laboratório (com a qualificação exigida)",
        "Professor(a) e pesquisador(a) universitário(a)"
      ],
      "universidades": [
        {
          "instId": "unila",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "ufpr",
          "cidade": "Palotina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Dois Vizinhos",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Santa Helena",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Porto Rico",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranaguá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "União da Vitória",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Cornélio Procópio",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Jacarezinho",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.900 a R$ 2.400",
          "precoOrdem": 1900,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.200 a R$ 1.800",
          "precoOrdem": 1200,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 1.000 a R$ 1.500",
          "precoOrdem": 1000,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.200",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 150 a R$ 350",
          "precoOrdem": 150,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Londrina",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        },
        {
            "instId": "ifpr",
            "cidade": "Umuarama",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "optometria",
      "nome": "Optometria",
      "icon": "enfermagem",
      "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUxb-DrEBhj9l3PsU0e8C0m-chq2DXtwuNg5MUplvmmj5Ra6KQ7cXko4E&s=10",
      "resumo": "Curso voltado à avaliação da função visual primária e à correção de erros refrativos; é diferente da Oftalmologia, que é uma especialidade médica. A duração média é de cerca de 4 anos. Nas opções a distância ou semipresenciais virtuais, a parte prática é feita em atividades presenciais. Confirme com a instituição o polo, as mensalidades e as condições de ingresso. No Paraná, o curso não é oferecido em universidades públicas; a oferta é privada, principalmente a distância ou semipresencial.",
      "profissoes": [
        "Optometrista Clínico(a)",
        "Técnico(a) Óptico(a) / Óptico(a) Responsável",
        "Especialista em Lentes de Contato",
        "Ortoptista / Terapeuta Visual",
        "Consultor(a) da Indústria Óptica"
      ],
      "universidades": [
        {
          "instId": "cruzeirodosul",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "EAD"
        },
        {
          "instId": "cruzeirodosul",
          "cidade": "Medianeira",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "EAD"
        },
        {
          "instId": "positivo",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Cascavel",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Londrina",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Maringá",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 250 a R$ 550",
          "precoOrdem": 250,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "iped",
          "cidade": "Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Consulte a instituição"
        },
        {
          "instId": "iped",
          "cidade": "Região Metropolitana de Curitiba",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 400 a R$ 800",
          "precoOrdem": 400,
          "modalidade": "Consulte a instituição"
        }
      ]
    },
    {
      "id": "educacaofisica",
      "nome": "Educação Física",
      "icon": "pedagogia",
      "imagem": "https://images.seeklogo.com/logo-png/35/1/educacao-fisica-logo-png_seeklogo-359379.png",
      "resumo": "Trabalha com exercício, esporte, saúde, educação, recreação e o desenvolvimento das capacidades físicas e motoras. Pode ser oferecido como Licenciatura (formação de professores para a educação escolar) ou como Bacharelado (treinamento, academias, esporte, saúde e atividade física fora da escola), conforme a instituição. A duração costuma ser de cerca de 4 anos e o estágio supervisionado é obrigatório.",
      "profissoes": [
        "Professor(a) de Educação Física",
        "Personal Trainer",
        "Preparador(a) Físico(a)",
        "Treinador(a) Esportivo(a)",
        "Gestor(a) Esportivo(a)",
        "Profissional de Saúde e Qualidade de Vida",
        "Profissional de Recreação e Lazer",
        "Pesquisador(a) e docente"
      ],
      "universidades": [
        {
          "instId": "cesufoz",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos (8 semestres, Noturno)",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Presencial"
        },
        {
          "instId": "uniguacu",
          "cidade": "São Miguel do Iguaçu",
          "duracao": "Consulte a instituição",
          "preco": "Consulte a instituição",
          "precoOrdem": null,
          "modalidade": "Consulte a instituição"
        },
        {
          "instId": "ufpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "utfpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uel",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uem",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uepg",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unioeste",
          "cidade": "Marechal Cândido Rondon",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicentro",
          "cidade": "Irati",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Paranavaí",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uespar",
          "cidade": "Campo Mourão",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "uenp",
          "cidade": "Jacarezinho",
          "duracao": "4 anos",
          "preco": "Gratuito",
          "precoOrdem": 0,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.800 a R$ 2.400",
          "precoOrdem": 1800,
          "modalidade": "Presencial"
        },
        {
          "instId": "pucpr",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.500",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "positivo",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 1.100 a R$ 1.600",
          "precoOrdem": 1100,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Maringá",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Londrina",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.400",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Umuarama",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Toledo",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Francisco Beltrão",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "unipar",
          "cidade": "Cianorte",
          "duracao": "4 anos",
          "preco": "~R$ 850 a R$ 1.300",
          "precoOrdem": 850,
          "modalidade": "Presencial"
        },
        {
          "instId": "utp",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 900 a R$ 1.300",
          "precoOrdem": 900,
          "modalidade": "Presencial"
        },
        {
          "instId": "univel",
          "cidade": "Cascavel",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.200",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "unicuritiba",
          "cidade": "Curitiba",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.300",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "camporeal",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 750 a R$ 1.100",
          "precoOrdem": 750,
          "modalidade": "Presencial"
        },
        {
          "instId": "udc",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 800 a R$ 1.200",
          "precoOrdem": 800,
          "modalidade": "Presencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 350 a R$ 650",
          "precoOrdem": 350,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "anhanguera",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "anhanguera",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "estacio",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Foz do Iguaçu",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Guarapuava",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Pato Branco",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Ponta Grossa",
          "duracao": "4 anos",
          "preco": "~R$ 180 a R$ 350",
          "precoOrdem": 180,
          "modalidade": "EAD"
        }
      ,
        {
            "instId": "ifpr",
            "cidade": "Palmas",
            "duracao": "4 anos",
            "preco": "Gratuito",
            "precoOrdem": 0,
            "modalidade": "Presencial"
        }
    ]
    },
    {
      "id": "logistica",
      "nome": "Logística (Tecnólogo)",
      "icon": "producao",
      "imagem": "https://repositorio.uniube.br/server/api/core/bitstreams/fa420c00-0692-4b7c-a96f-f2a637dd2368/content",
      "resumo": "Curso superior de tecnologia voltado à gestão do fluxo de materiais, estoques, transporte e distribuição. Prepara profissionais para organizar a cadeia de suprimentos de empresas industriais, comerciais e de serviços.",
      "profissoes": [
        "Analista de Logística",
        "Supervisor(a) de Transportes",
        "Gestor(a) de Armazém e Estoques",
        "Analista de Supply Chain",
        "Coordenador(a) de Distribuição"
      ],
      "universidades": [
        {
          "instId": "unopar",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 140 a R$ 190",
          "precoOrdem": 140,
          "modalidade": "EAD"
        },
        {
          "instId": "unopar",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 140 a R$ 190",
          "precoOrdem": 140,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "unicesumar",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 180 a R$ 230",
          "precoOrdem": 180,
          "modalidade": "EAD"
        },
        {
          "instId": "unicesumar",
          "cidade": "Consulte a instituição",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 700 a R$ 850",
          "precoOrdem": 700,
          "modalidade": "Presencial"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 220",
          "precoOrdem": 150,
          "modalidade": "EAD"
        },
        {
          "instId": "uninter",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 150 a R$ 220",
          "precoOrdem": 150,
          "modalidade": "Semipresencial"
        },
        {
          "instId": "pucpr",
          "duracao": "2 anos",
          "preco": "~R$ 272 a R$ 297",
          "precoOrdem": 272,
          "modalidade": "EAD"
        },
        {
          "instId": "positivo",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 190 a R$ 250",
          "precoOrdem": 190,
          "modalidade": "EAD"
        },
        {
          "instId": "unifael",
          "cidade": "Diversos polos no Paraná",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 120 a R$ 160",
          "precoOrdem": 120,
          "modalidade": "EAD"
        },
        {
          "instId": "unisenai",
          "cidade": "São José dos Pinhais",
          "duracao": "Consulte a instituição",
          "preco": "~R$ 550 a R$ 750",
          "precoOrdem": 550,
          "modalidade": "Presencial"
        }
      ]
    }
  ];

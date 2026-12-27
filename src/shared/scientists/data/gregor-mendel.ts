import { Field } from "../disciplinaryField.js";
import { mendel } from "./images/index.js";
import { FILE, NVI, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const mendelHartl = {
  title:
    "Daniel L. Hartl, Gregor Johann Mendel: From peasant to priest, pedagogue, and prelate (PNAS, 2022)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9335201/",
};
const mendelFairbanks = {
  title:
    "Daniel J. Fairbanks, Demystifying the mythical Mendel: a biographical review (Heredity, 2022)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273628/",
};
const mendelMuseum = {
  title: "Mendel Museum, Masaryk University, CV de G. J. Mendel (2014)",
  url: "https://web.archive.org/web/20190410150755/https://mendelmuseum.muni.cz/en/g-j-mendel/zivotopis",
};
const mendelPaper = {
  title:
    "Gregor Mendel, Experiments in Plant Hybridization, trad. Druery y Bateson (MendelWeb, 1901)",
  url: "http://www.mendelweb.org/Mendel.html",
};
const mendelRichter = {
  title:
    "Clemens Richter OSA, «Remembering Johann Gregor Mendel: a human, a Catholic priest, an Augustinian " +
    "monk, and abbot», Molecular Genetics & Genomic Medicine (2015)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4694133/",
};
const mendelGenome = {
  title:
    "National Human Genome Research Institute, Mendel, Johann (Gregor) (Talking Glossary)",
  url: "https://www.genome.gov/genetics-glossary/Gregor-Johann-Mendel",
};

export const gregorMendel: Scientist = {
  slug: "gregor-mendel",
  personal: {
    name: "Gregor Mendel",
    born: 1822,
    died: 1884,
    field: Field.Biology,
    hook:
      "Demasiado tímido para ser párroco y sin título de maestro, " +
      "encontró su lugar en el huerto de un monasterio.",
    portrait: {
      src: mendel,
      alt: "Fotografía de Gregor Mendel",
      attribution: commons("Gregor_Mendel_2.jpg"),
    },
  },
  editorial: { verified: true, featured: true },
  life: [
    {
      year: 1822,
      kind: K.Born,
      title: "Llega Johann",
      place: "Heinzendorf, Silesia",
      story:
        "Se llama *Johann*. Sus padres, *Anton* y *Rosine*, son campesinos. Anton le enseña a " +
        "*injertar* frutales. Johann es el segundo de cinco hijos, y en la casa una teja dice: «*Hágase " +
        "tu voluntad*».",
      reference: {
        ...mendelHartl,
        quote: "grafting of fruit trees, in all of which Johann excelled",
      },
    },
    {
      year: 1834,
      kind: K.Studied,
      title: "Clases para pagar las clases",
      place: "Opava",
      story:
        "Su maestro *Thomas Makitta* ve su talento, y su madre convence al padre de pagar los " +
        "estudios. En el gimnasio Johann se mantiene *dando clases particulares*.",
      reference: { ...mendelHartl, quote: "Long-time teacher Thomas Makitta" },
    },
    {
      year: 1838,
      kind: K.Family,
      title: "Un tronco y un padre herido",
      place: "Heinzendorf",
      story:
        "Un tronco *aplasta a su padre* durante el trabajo obligatorio para el señor. Anton ya no " +
        "puede ayudarlo con los estudios.",
      reference: {
        ...mendelHartl,
        quote: "a huge log had rolled over him and crushed part of his chest",
      },
    },
    {
      year: 1840,
      kind: K.Studied,
      title: "Estudiar con poco",
      place: "Olomouc",
      story:
        "Estudia *con muy poco dinero*. Una enfermedad nerviosa lo manda a casa por meses y le cuesta " +
        "un año. Escribirá que su juventud triste le enseñó *a trabajar*.",
      reference: { ...mendelHartl, quote: "a severe but unspecified illness" },
    },
    {
      year: 1841,
      kind: K.Family,
      title: "El regalo de Theresia",
      place: "Heinzendorf",
      story:
        "Su padre vende la granja al esposo de su hermana Veronika. Su hermana menor, *Theresia*, " +
        "cede parte de su dote para que Johann siga estudiando. Él pagará después *la educación de sus " +
        "hijos*.",
      reference: {
        ...mendelFairbanks,
        quote: "his father sold the farmstead to Alois Sturm",
      },
    },
    {
      year: 1843,
      kind: K.Faith,
      title: "Un nuevo nombre",
      place: "Brno",
      story:
        "Su profesor *Friedrich Franz* lo recomienda: «en mi materia es *casi el mejor*». Toma el " +
        "nombre de *Gregor*. El abad *Cyril Napp* ya se pregunta qué se hereda y cómo.",
      reference: {
        ...mendelHartl,
        quote: "In my own branch he is almost the best",
      },
    },
    {
      year: 1847,
      kind: K.Faith,
      title: "Entre sabios y monjes",
      place: "Brno",
      story:
        "Lo ordenan sacerdote. En la abadía vive entre sabios como el filósofo *Matouš Klácel*, su " +
        "mentor, y el compositor *Pavel Křížkovský*.",
      reference: {
        ...mendelHartl,
        quote: "both philosophers, and the composer",
      },
    },
    {
      year: 1849,
      kind: K.Work,
      title: "De la cabecera al aula",
      place: "Znojmo",
      story:
        "Como párroco fracasa: lo paraliza *una timidez invencible* junto a los enfermos. Napp " +
        "lo manda entonces a *enseñar* en un colegio.",
      reference: {
        ...mendelMuseum,
        quote: "Abbot Napp removed Mendel from his work in the parish",
      },
    },
    {
      year: 1850,
      kind: K.Studied,
      title: "Un examen que se escapa",
      place: "Imperio austríaco",
      story:
        "Se presenta al examen para ser profesor titular y *reprueba historia natural*, que había aprendido solo.",
      reference: {
        ...mendelHartl,
        quote: "awkwardly uninformed answers in natural history",
      },
    },
    {
      year: 1851,
      kind: K.Studied,
      title: "Física con Doppler",
      place: "Viena",
      story:
        "La abadía paga sus estudios. El obispo lo permite si no se aleja de *su vocación*. Aprende " +
        "física con *Christian Doppler* y botánica con *Franz Unger*.",
      reference: {
        ...mendelHartl,
        quote:
          "he attended lectures in experimental physics from Christian Andreas Doppler",
      },
    },
    {
      year: 1854,
      kind: K.Work,
      title: "Treinta y cuatro guisantes",
      place: "Brno",
      story:
        "Enseña física e historia natural en una escuela. En el jardín de la abadía prueba *34 " +
        "variedades de guisantes* para ver cuáles se mantienen puras.",
      reference: {
        ...mendelFairbanks,
        quote: "preliminary experiments with the commercial pea varieties",
      },
    },
    {
      year: 1856,
      kind: K.Discovery,
      title: "Contar cada semilla",
      place: "Brno",
      story:
        "Enferma durante su segundo examen y *nunca obtiene el título*. Pero empieza a cruzar " +
        "guisantes y a *contar cada semilla*.",
      reference: {
        ...mendelHartl,
        quote: "he fell ill during the written examination",
      },
    },
    {
      year: 1865,
      kind: K.Discovery,
      title: "Casi tres a uno",
      place: "Brno",
      story:
        "Lee su trabajo en dos reuniones de una sociedad de ciencias. De 7.324 semillas, 5.474 son " +
        "redondas y 1.850 rugosas: casi *tres a uno*.",
      reference: {
        ...mendelPaper,
        quote:
          "Among them were 5474 round or roundish ones and 1850 angular wrinkled ones",
      },
    },
    {
      year: 1866,
      kind: K.Published,
      title: "Un trabajo que nadie lee",
      place: "Brno",
      story:
        "Escribe que hace falta *algo de valor* para un trabajo tan largo, pero que es «el único " +
        "camino correcto». Le manda el artículo al botánico *Carl Nägeli*, que *no lo entiende*.",
      reference: {
        ...mendelPaper,
        quote: "It requires indeed some courage to undertake a labor",
      },
    },
    {
      year: 1868,
      kind: K.Work,
      title: "Le mandaría un telegrama",
      place: "Brno",
      story:
        "Muere Napp, y lo eligen *abad*. Antes le había escrito a su cuñado que, si lo elegían, cosa " +
        "que «apenas me atrevo a esperar», le mandaría *un telegrama*.",
      reference: { ...mendelHartl, quote: "which I hardly venture to hope" },
    },
    {
      year: 1874,
      kind: K.Controversy,
      title: "Sin pagar lo injusto",
      place: "Brno",
      story:
        "Se niega a pagar un impuesto a los monasterios, aun cuando *embargan* las tierras de la " +
        "abadía. Lamenta tener que *descuidar sus plantas y sus abejas*.",
      reference: {
        ...mendelHartl,
        quote: "having to neglect my plants and my bees so completely",
      },
    },
    {
      year: 1884,
      kind: K.Died,
      title: "Lo bello y lo bueno",
      place: "Brno",
      story:
        "Poco antes de morir dice que, pese a momentos amargos, *lo bello y lo bueno* prevalecieron. " +
        "Un antiguo alumno toca el órgano en su funeral. Años después redescubren su trabajo, y Mendel " +
        "pasa a ser *el padre de la genética*.",
      reference: { ...mendelHartl, quote: "the beautiful and good prevailed" },
    },
  ],
  gallery: {
    "1843-faith": [
      {
        src:
          `${UPLOAD}thumb/5/52/Br%C3%A1na_do_augustini%C3%A1nsk%C3%A9ho_opatstv%C3%AD.jpg/` +
          "1280px-Br%C3%A1na_do_augustini%C3%A1nsk%C3%A9ho_opatstv%C3%AD.jpg",
        alt: "Portón de entrada a un antiguo monasterio",
        caption:
          "La puerta de la abadía agustina de Brno, donde ingresó Mendel; foto actual.",
        credit: "Dominik Matus, CC BY-SA 4.0, vía Wikimedia Commons",
        source: `${FILE}Br%C3%A1na_do_augustini%C3%A1nsk%C3%A9ho_opatstv%C3%AD.jpg`,
      },
      {
        src:
          `${UPLOAD}thumb/0/0b/Brno_in_1850_by_Franz_Xaver_Sandmann.jpg/` +
          "1280px-Brno_in_1850_by_Franz_Xaver_Sandmann.jpg",
        alt: "Litografía de una ciudad con torres de iglesias y una fortaleza sobre una colina",
        caption: "Vista de Brno (Brünn) de Franz Xaver Sandmann, hacia 1850.",
        credit: PD,
        source: `${FILE}Brno_in_1850_by_Franz_Xaver_Sandmann.jpg`,
      },
    ],
    "1856-discovery": [
      {
        src: `${UPLOAD}5/5f/Mendel%C5%AFv_sklen%C3%ADk.JPG`,
        alt: "Cimientos de piedra de un invernadero en un jardín",
        caption:
          "Los cimientos del invernadero de Mendel en la abadía de Brno; foto actual.",
        credit: "Misa.jar, CC BY-SA 3.0, vía Wikimedia Commons",
        source: `${FILE}Mendel%C5%AFv_sklen%C3%ADk.JPG`,
      },
    ],
    "1865-discovery": [
      {
        src: `${UPLOAD}thumb/f/f9/Origin%C3%A1l_Mendelova_rukopisu.jpg/1280px-Origin%C3%A1l_Mendelova_rukopisu.jpg`,
        alt: "Hojas manuscritas en alemán expuestas en una vitrina",
        caption:
          "El manuscrito original de Mendel de sus experimentos con híbridos de plantas.",
        credit: "MusoBrno, CC BY-SA 4.0, vía Wikimedia Commons",
        source: `${FILE}Origin%C3%A1l_Mendelova_rukopisu.jpg`,
      },
    ],
    "1866-published": [
      {
        src: `${UPLOAD}c/c3/Mendel_paper.jpg`,
        alt: "Página impresa en alemán con el título Versuche über Pflanzen-Hybriden",
        caption:
          "Primera página de Versuche über Pflanzen-Hybriden, publicado en 1866.",
        credit: PD,
        source: `${FILE}Mendel_paper.jpg`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Católico (fraile agustino)",
      reference: {
        title:
          "Clemens Richter OSA, «Remembering Johann Gregor Mendel: a human, a Catholic priest, an Augustinian " +
          "monk, and abbot», Molecular Genetics & Genomic Medicine (2015)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4694133/",
        quote: "remember him as a human being and a Catholic priest as well",
      },
    },
    reflection: [
      "Hijo de campesinos que debían trabajo gratuito a su señor, Mendel aprendió de su padre a injertar " +
        "árboles. Estudió entre la pobreza y la enfermedad, en parte gracias a que su hermana Theresia " +
        "renunció a parte de su dote, y entró en la abadía agustina de Brno. Fracasó como párroco por su " +
        "timidez ante los enfermos y no logró el título de maestro; pero en el huerto del monasterio cruzó " +
        "guisantes durante ocho años y contó sus *semillas*.",
      "Su trabajo fue casi ignorado en vida, y como abad pasó sus últimos años en un pleito amargo por los " +
        "impuestos del monasterio. Su historia recuerda a la de *José*, olvidado por el copero al que había " +
        "ayudado (Génesis 40:23) hasta que llegó su tiempo. Poco antes de morir dijo que, aunque había vivido " +
        "muchos momentos amargos, lo bello y lo bueno habían prevalecido. Dieciséis años después, el mundo " +
        "redescubrió sus leyes.",
    ],
    verse: {
      text: "No nos cansemos de hacer el bien, porque a su debido tiempo cosecharemos si no nos damos por vencidos.",
      citation: "Gálatas 6:9",
      translation: NVI,
    },
  },
  detail: {
    biography: [
      "Johann Mendel nació en julio de 1822 en Heinzendorf (hoy Hynčice, República Checa), hijo de campesinos. Su " +
        "padre le enseñó a injertar árboles frutales. Estudió pagándose los gastos con clases particulares, y su " +
        "hermana menor, Theresia, renunció a parte de su herencia para que pudiera seguir estudiando.",
      "En 1843 entró en la abadía agustina de Santo Tomás, en Brno, donde tomó el nombre de Gregor; fue ordenado " +
        "sacerdote en 1847. Su timidez ante los enfermos lo hizo fracasar como párroco, así que su abad lo envió a " +
        "enseñar y, entre 1851 y 1853, a estudiar ciencias en la Universidad de Viena.",
      "Entre 1856 y 1863 cruzó guisantes en el huerto de la abadía y publicó sus resultados en 1866. En 1868 fue " +
        "elegido abad. Murió en Brno en 1884; su trabajo, casi ignorado en vida, fue redescubierto en 1900.",
    ],
    contributions: [
      {
        text:
          "Estudió la herencia rasgo por rasgo, contando cuántas plantas mostraban cada carácter en cada " +
          "generación. Por ejemplo, de 7.324 semillas, 5.474 eran redondas y 1.850 rugosas: una proporción de " +
          "2,96 a 1.",
        reference: {
          ...mendelPaper,
          quote: "Therefrom the ratio 2.96:1 is deduced",
        },
      },
      {
        text:
          "Propuso que los caracteres dependen de elementos hereditarios en pares que se separan al formarse " +
          "las células reproductoras, lo que hoy llamamos genes y meiosis.",
        reference: {
          ...mendelHartl,
          quote: "from each other again when reproductive cells are formed",
        },
      },
      {
        text: "Demostró con la planta Mirabilis que basta un solo grano de polen para la fecundación (1870).",
        reference: {
          ...mendelFairbanks,
          quote: "From fertilization with single pollen grains",
        },
      },
      {
        text: "Tras su redescubrimiento en 1900, sus experimentos se convirtieron en la base de la genética moderna.",
        reference: {
          ...mendelGenome,
          quote: "provided the basis of modern genetics",
        },
      },
    ],
    faith: [
      {
        text: "Fue fraile agustino, sacerdote católico y, desde 1868, abad de Santo Tomás de Brno.",
        reference: {
          ...mendelMuseum,
          quote: "Mendel became abbot after Abbot Napp",
        },
      },
      {
        text: "El obispo de Brno le permitió estudiar en Viena con la condición de que no se apartara de su vocación.",
        reference: {
          ...mendelHartl,
          quote: "not become estranged from his profession",
        },
      },
      {
        text:
          "En el esquema de un sermón tardío predicó que la injusticia del mundo es vencida por «la gloria " +
          "eterna y la omnipotencia de Dios» (traducción propia).",
        reference: {
          ...mendelRichter,
          quote: "overcome by the eternal glory and omnipotence of God",
        },
      },
      {
        text:
          "Meses antes de morir le dijo a un novicio: «Aunque he tenido que vivir muchos momentos amargos, debo " +
          "admitir con gratitud que lo bello y lo bueno prevalecieron» (traducción propia).",
        reference: {
          ...mendelHartl,
          quote:
            "I must admit with gratitude that the beautiful and good prevailed",
        },
      },
    ],
    controversies: [
      {
        title: "¿Datos demasiado perfectos?",
        summary:
          "En 1936 el estadístico Ronald Fisher sostuvo que sus resultados se ajustaban a lo esperado mejor de lo " +
          "que permite el azar. Un análisis de Franklin y otros (2008) concluyó que no hace falta suponer fraude " +
          "para explicarlo, aunque ese ajuste sigue sin una explicación completa.",
        references: [
          { ...mendelFairbanks, quote: "can be explained without any fraud" },
        ],
      },
      {
        title: "El pleito por el impuesto a los monasterios",
        summary:
          "Desde 1874 se negó a pagar un impuesto a los monasterios, incluso cuando en 1876 se embargaron bienes " +
          "de la abadía.",
        references: [
          {
            ...mendelHartl,
            quote:
              "the exasperated authorities sequestered the monasterial estates",
          },
        ],
      },
    ],
  },
};

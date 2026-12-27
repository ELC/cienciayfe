import { Field } from "../disciplinaryField.js";
import { faraday } from "./images/index.js";
import { FILE, NVI, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const faradayRi = {
  title:
    "Frank A. J. L. James, Michael Faraday: Brief Biography (Royal Institution, c. 2004)",
  url: "https://web.archive.org/web/20040312015850/http://www.rigb.org/rimain/heritage/faradaypage.jsp",
};
const faradayThompson = {
  title:
    "Silvanus P. Thompson, Michael Faraday, His Life and Work (Cassell, 1898; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/65735/pg65735-images.html",
};
const faradayGladstone = {
  title:
    "J. H. Gladstone, Michael Faraday (Macmillan, 1872; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/47396/pg47396-images.html",
};
const faradayMaxwell = {
  title:
    "James Clerk Maxwell, Faraday, Michael (Encyclopædia Britannica, 11.ª ed., 1911; Wikisource)",
  url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Faraday,_Michael",
};
const faradayMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, Michael Faraday (MacTutor, University of St Andrews, 2001)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Faraday/",
};
const faradayResearches = {
  title:
    "Michael Faraday, Experimental Researches in Electricity, vol. 1 (1839; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/14986/pg14986-images.html",
};
const faradayTyndall = {
  title:
    "John Tyndall, Faraday as a Discoverer (Longmans, 1868; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/1225/pg1225-images.html",
};
const faradayJerrold = {
  title: "Walter Jerrold, Michael Faraday, Man of Science (Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/46763/pg46763-images.html",
};

export const michaelFaraday: Scientist = {
  slug: "michael-faraday",
  personal: {
    name: "Michael Faraday",
    born: 1791,
    died: 1867,
    field: Field.Physics,
    hook: "Hijo de un herrero pobre, aprendiz de encuadernador, leía los libros que le daban para coser.",
    portrait: {
      src: faraday,
      alt: "Fotografía de Michael Faraday",
      attribution: commons("Michael_Faraday_sitting_crop.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      year: 1791,
      kind: K.Born,
      title: "Llega Michael",
      place: "Newington Butts, Londres",
      story:
        "Su padre, *James*, es herrero y tiene mala salud; su madre, *Margaret Hastwell*, es hija de " +
        "un granjero. Michael es el *tercer hijo*. La familia es pobre y pertenece a una pequeña iglesia, " +
        "los *sandemanianos*.",
      reference: { ...faradayMacTutor, quote: "was the daughter of a farmer" },
    },
    {
      year: 1804,
      kind: K.Work,
      title: "Diarios casa por casa",
      place: "Londres",
      story:
        "En la escuela apenas aprendió a leer, escribir y contar. Con trece años empieza a trabajar " +
        "*repartiendo diarios* para el librero *George Riebau*.",
      reference: {
        ...faradayRi,
        quote: "rudiments of reading, writing, and arithmetic",
      },
    },
    {
      year: 1805,
      kind: K.Studied,
      title: "Libros para leer y coser",
      place: "Londres",
      story:
        "Riebau lo toma como aprendiz de encuadernador. Michael encuaderna libros y *los lee*: le " +
        "encantan unas *conversaciones sobre química* y los artículos de electricidad de una enciclopedia.",
      reference: {
        ...faradayThompson,
        quote: "Whilst an apprentice I loved to read the scientific books",
      },
    },
    {
      year: 1810,
      kind: K.Studied,
      title: "Un hermano paga la entrada",
      place: "Londres",
      story:
        "Su hermano mayor, *Robert*, también herrero, le paga la entrada a unas clases de ciencia. " +
        "Allí conoce *amigos para toda la vida*.",
      reference: {
        ...faradayRi,
        quote: "Faraday joined the City Philosophical Society in 1810",
      },
    },
    {
      year: 1812,
      kind: K.Studied,
      title: "Notas que piden trabajo",
      place: "Londres",
      story:
        "Un cliente le regala entradas para escuchar al químico *Humphry Davy*. Michael pasa sus notas " +
        "en limpio, las encuaderna y se las manda pidiéndole *un trabajo en la ciencia*.",
      reference: { ...faradayRi, quote: "four tickets to hear Humphry Davy" },
    },
    {
      year: 1813,
      kind: K.Work,
      title: "Una amante dura",
      place: "Londres",
      story:
        "Davy le advierte que la ciencia es *una amante dura*. Pero cuando despiden a su ayudante, " +
        "contrata a Michael como *asistente químico*.",
      reference: {
        ...faradayRi,
        quote:
          "Faraday was appointed Chemical Assistant at the Royal Institution",
      },
    },
    {
      year: 1813,
      kind: K.Work,
      title: "El continente con Davy",
      place: "Europa",
      story:
        "Recorre el continente con Davy y conoce a *Ampère* y a *Volta*. También tiene que hacer de " +
        "*criado*, y eso le trae roces con la esposa de Davy.",
      reference: {
        ...faradayMacTutor,
        quote: "Faraday met Ampère and other scientists in Paris",
      },
    },
    {
      year: 1821,
      kind: K.Family,
      title: "Sarah",
      place: "Londres",
      story:
        "Se casa con *Sarah Barnard*, hija de un anciano de su iglesia. Dirá que nada contribuyó " +
        "más a *su felicidad en la tierra*.",
      reference: {
        ...faradayThompson,
        quote: "contributed to his earthly happiness",
      },
    },
    {
      year: 1821,
      kind: K.Faith,
      title: "Entre mi Dios y yo",
      place: "Londres",
      story:
        "Un mes después hace en público su *profesión de fe*, sin avisarle antes a Sarah. Según sus " +
        "biógrafos, cuando ella le pregunta por qué, responde: «Eso es *entre mi Dios y yo*».",
      reference: {
        ...faradayThompson,
        quote: "That is between me and my God",
      },
    },
    {
      year: 1821,
      kind: K.Discovery,
      title: "Algo que gira",
      place: "Londres",
      story:
        "Descubre cómo hacer girar algo con *electricidad y magnetismo*. Es el principio del *motor eléctrico*.",
      reference: {
        ...faradayRi,
        quote: "the principle behind the electric motor",
      },
    },
    {
      year: 1826,
      kind: K.Work,
      title: "Ciencia para Navidad",
      place: "Londres",
      story:
        "Crea unas *conferencias de Navidad* para chicos y jóvenes. Se siguen dando hoy, y hasta se " +
        "transmiten *por televisión*.",
      reference: {
        ...faradayRi,
        quote: "the Christmas Lectures for juveniles",
      },
    },
    {
      year: 1831,
      kind: K.Discovery,
      title: "Un imán que da corriente",
      place: "Londres",
      story:
        "Le escribe a un amigo que cree tener algo bueno, aunque «puede ser *un yuyo* en vez de un " +
        "pez». Es la *inducción electromagnética*: un imán en movimiento produce corriente.",
      reference: {
        ...faradayMaxwell,
        quote: "It may be a weed instead of a fish",
      },
    },
    {
      year: 1839,
      kind: K.Published,
      title: "Líneas de fuerza",
      place: "Londres",
      story:
        "Reúne años de trabajos *a precio moderado*. Sus libros no tienen ecuaciones: piensa en " +
        "*líneas de fuerza*. Ese esfuerzo le cuesta la salud, y durante un tiempo casi no investiga.",
      reference: {
        ...faradayRi,
        quote: "Faraday suffered a breakdown in health",
      },
    },
    {
      year: 1844,
      kind: K.Controversy,
      title: "Unas semanas fuera",
      place: "Londres",
      story:
        "Su iglesia lo aparta unas semanas de la comunión, por razones *absolutamente privadas*, que " +
        "nada tienen que ver con un conflicto entre *su fe y su ciencia*.",
      reference: {
        ...faradayJerrold,
        quote: "the reasons for this were absolutely private",
      },
    },
    {
      year: 1854,
      kind: K.Faith,
      title: "Pensar bien",
      place: "Londres",
      story:
        "Ante el príncipe Alberto, habla de cómo pensar bien. Dice que nunca vio nada incompatible " +
        "entre lo que el hombre puede conocer y *las cosas más altas* de su futuro.",
      reference: {
        ...faradayMaxwell,
        quote: "never seen anything incompatible between those things of man",
      },
    },
    {
      year: 1857,
      kind: K.Work,
      title: "Más ciencia que dinero",
      place: "Londres",
      story:
        "Le ofrecen la presidencia de la Royal Society y *dice que no*. Escribe que siempre amó *la " +
        "ciencia más que el dinero*.",
      reference: {
        ...faradayMacTutor,
        quote: "declined the offer of the Presidency of the Royal Society",
      },
    },
    {
      year: 1858,
      kind: K.Family,
      title: "Una casa regalada",
      place: "Hampton Court",
      story:
        "La reina Victoria le cede *una casa* para sus últimos años. Su sobrina *Jane* lo cuida. " +
        "Escribe: «Me inclino ante Aquel que es *Señor de todo*».",
      reference: {
        ...faradayGladstone,
        quote: "In 1858 the Queen offered him a house at Hampton Court",
      },
    },
    {
      year: 1867,
      kind: K.Died,
      title: "Silencio y lápida simple",
      place: "Hampton Court",
      story:
        "Muere sentado en su sillón, y lo entierran *en silencio*, con una lápida simple. Su inducción " +
        "convierte la electricidad en una *tecnología poderosa*, y [Maxwell](james-clerk-maxwell) da forma " +
        "matemática a sus líneas de fuerza.",
      reference: {
        ...faradayRi,
        quote: "buried in the Sandemanian plot in Highgate Cemetery",
      },
    },
  ],
  gallery: {
    "1812-studied": [
      {
        src: `${UPLOAD}thumb/6/62/Royal_Institution_Shepherd_TH.jpg/1280px-Royal_Institution_Shepherd_TH.jpg`,
        alt: "Fachada con columnas de un edificio en una calle londinense con carruajes",
        caption:
          "La Royal Institution en Albemarle Street, pintura de Thomas Hosmer Shepherd, hacia 1838.",
        credit: PD,
        source: `${FILE}Royal_Institution_Shepherd_TH.jpg`,
      },
    ],
    "1813-work": [
      {
        src: `${UPLOAD}b/b0/Laboratory_at_the_Royal_Institution_1819.png`,
        alt: "Grabado de un laboratorio con hornos, mesas y aparatos de química",
        caption: "El laboratorio de la Royal Institution en 1819.",
        credit: PD,
        source: `${FILE}Laboratory_at_the_Royal_Institution_1819.png`,
      },
    ],
    "1821-discovery": [
      {
        src: `${UPLOAD}0/05/Faraday_magnetic_rotation.jpg`,
        alt: "Dibujo de dos recipientes con imanes y alambres conectados a una pila",
        caption:
          "Dibujo de Faraday de su experimento de rotación electromagnética, 1821.",
        credit: PD,
        source: `${FILE}Faraday_magnetic_rotation.jpg`,
      },
    ],
    "1826-work": [
      {
        src: `${UPLOAD}b/b3/Faraday_Michael_Christmas_lecture.jpg`,
        alt: "Grabado de Faraday hablando ante un auditorio lleno en un anfiteatro",
        caption:
          "Faraday da una Conferencia de Navidad en la Royal Institution, 27 de diciembre de 1855.",
        credit: PD,
        source: `${FILE}Faraday_Michael_Christmas_lecture.jpg`,
      },
    ],
    "1831-discovery": [
      {
        src: `${UPLOAD}thumb/a/a7/Faradays_transformer.png/1280px-Faradays_transformer.png`,
        alt: "Dibujo de un anillo de hierro con dos bobinas de alambre enrolladas",
        caption:
          "El anillo de inducción de Faraday, con dos bobinas sobre un núcleo de hierro, 1831.",
        credit: PD,
        source: `${FILE}Faradays_transformer.png`,
      },
      {
        src: `${UPLOAD}thumb/c/c8/M_Faraday_Lab_H_Moore.jpg/1280px-M_Faraday_Lab_H_Moore.jpg`,
        alt: "Pintura de Faraday trabajando entre aparatos en un laboratorio con estanterías",
        caption:
          "Faraday en su laboratorio de la Royal Institution, pintura de Harriet Moore, siglo XIX.",
        credit: PD,
        source: `${FILE}M_Faraday_Lab_H_Moore.jpg`,
      },
    ],
    "1858-family": [
      {
        src:
          `${UPLOAD}thumb/0/0f/Hampton_Court_Green%2C_Faraday_House.jpg/` +
          "1280px-Hampton_Court_Green%2C_Faraday_House.jpg",
        alt: "Fachada de ladrillo de una casa georgiana frente a un prado",
        caption:
          "Faraday House, en Hampton Court Green, la casa que le cedió la reina; foto actual.",
        credit: "AndyScott, CC BY-SA 4.0, vía Wikimedia Commons",
        source: `${FILE}Hampton_Court_Green,_Faraday_House.jpg`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Sandemaniano",
      reference: {
        title:
          "Frank A. J. L. James, «Michael Faraday: Brief Biography», Royal Institution of Great Britain",
        url: "https://web.archive.org/web/20040312015850/http://www.rigb.org/rimain/heritage/faradaypage.jsp",
        quote: "a member of the Sandemanian sect of Christianity",
      },
    },
    reflection: [
      "Hijo de un herrero enfermo, Faraday dejó la escuela sabiendo apenas leer, escribir y contar. Como " +
        "aprendiz de encuadernador leyó los libros que pasaban por sus manos, asistió a las conferencias de " +
        "Davy y le envió sus apuntes encuadernados pidiendo trabajo. Sin matemáticas, descubrió la inducción " +
        "electromagnética. Un mes después de casarse con Sarah hizo profesión de fe en su pequeña iglesia; " +
        "a ella, según se cuenta, le dijo: «Eso es entre mi Dios y yo».",
      "Su vida recuerda a la de *Bezaleel*, el artesano a quien Dios llenó de sabiduría e inteligencia para " +
        "trabajar con sus manos (Éxodo 31:1–5). Faraday fue dos veces anciano de su congregación, quiso más a " +
        "la ciencia que al dinero y, al final de su vida, escribió que esperaba con paciencia el tiempo y el " +
        "modo en que Dios lo liberaría. Murió sentado en su sillón y fue enterrado en silencio, bajo una " +
        "lápida con su nombre y dos fechas.",
    ],
    verse: {
      text:
        "Pero Dios escogió lo tonto del mundo para avergonzar a los sabios, y escogió lo débil del mundo para " +
        "avergonzar a los poderosos. También escogió Dios lo más bajo y despreciado, y lo que no es nada, " +
        "para anular lo que es, a fin de que en su presencia nadie pueda jactarse.",
      citation: "1 Corintios 1:27–29",
      translation: NVI,
    },
  },
  detail: {
    biography: [
      "Michael Faraday nació en 1791 en Newington Butts, entonces un pueblo junto a Londres. Su padre era un " +
        "herrero de salud frágil y la familia era pobre. Pertenecían a los sandemanianos, una pequeña iglesia " +
        "cristiana, y apenas fue a la escuela.",
      "A los catorce años entró de aprendiz con un encuadernador y leía los libros científicos que pasaban por sus " +
        "manos. En 1812 asistió a unas conferencias de Humphry Davy, le envió sus notas encuadernadas y en 1813 " +
        "Davy lo contrató como asistente en la Royal Institution, donde trabajó el resto de su vida.",
      "En 1821 se casó con Sarah Barnard. En 1858 la reina Victoria le cedió una casa en Hampton Court, donde murió " +
        "en 1867. Fue enterrado en la parcela sandemaniana del cementerio de Highgate, con una lápida sencilla.",
    ],
    contributions: [
      {
        text: "En 1821 descubrió la rotación electromagnética, el principio del motor eléctrico.",
        reference: {
          ...faradayRi,
          quote: "culminated in his discovery of electro-magnetic rotation",
        },
      },
      {
        text:
          "En 1831 descubrió la inducción electromagnética, el principio del transformador y del generador, " +
          "que permitió convertir la electricidad en una tecnología poderosa.",
        reference: {
          ...faradayRi,
          quote:
            "This is the principle behind the electric transformer and generator",
        },
      },
      {
        text: "Pensaba en «líneas de fuerza» y campos, una idea a la que James Clerk Maxwell dio forma matemática.",
        reference: {
          ...faradayMacTutor,
          quote: "Maxwell was building on the foundations Faraday had created",
        },
      },
      {
        text:
          "Reunió sus artículos en Experimental Researches in Electricity; el primer volumen (1839) recogía las " +
          "catorce primeras series publicadas en las Philosophical Transactions de la Royal Society.",
        reference: {
          ...faradayResearches,
          quote:
            "collect in One Volume the Fourteen Series of Experimental Researches",
        },
      },
      {
        text:
          "Acuñó, con William Whewell, palabras como electrodo, ánodo, cátodo e ion, y fundó en la Royal " +
          "Institution las Conferencias de Navidad para jóvenes (1826), que todavía se dan.",
        reference: {
          ...faradayRi,
          quote: "he coined, with William Whewell, many of the words",
        },
      },
    ],
    faith: [
      {
        text:
          "Era sandemaniano, una iglesia que tenía la Biblia como única guía y ancianos no remunerados. En 1821 " +
          "hizo su profesión de fe ante la congregación y fue anciano dos veces (1840–1844 y 1860–1864).",
        reference: {
          ...faradayRi,
          quote: "made his Confession of Faith in the Sandemanian Church",
        },
      },
      {
        text:
          "En 1844 escribió a Ada Lovelace: «No hay filosofía en mi religión. Pertenezco a una secta de " +
          "cristianos muy pequeña y despreciada […] y nuestra esperanza se funda en la fe que es en Cristo» " +
          "(traducción propia).",
        reference: {
          ...faradayThompson,
          quote: "There is no philosophy in my religion",
        },
      },
      {
        text:
          "En una conferencia de 1854 citó Romanos 1:20 y dijo que nunca había visto incompatibilidad entre lo " +
          "que el hombre puede conocer por sí mismo y las cosas más altas sobre su futuro (traducción propia).",
        reference: {
          ...faradayMaxwell,
          quote: "those higher things concerning his future",
        },
      },
    ],
    controversies: [
      {
        title: "Su separación de la iglesia en 1844",
        summary:
          "En 1844 dejó de ser anciano y quedó apartado de la comunión durante unas semanas. Gladstone dice que " +
          "el motivo solo lo conocían los implicados; su sobrina Jane Barnard negó que tuviera algo que ver con " +
          "un conflicto entre su fe y su ciencia.",
        references: [
          {
            ...faradayGladstone,
            quote: "unknown except to the parties immediately concerned",
          },
          {
            ...faradayJerrold,
            quote:
              "had nothing to do with any conflict in his mind between his faith",
          },
        ],
      },
      {
        title: "La pensión de 1835",
        summary:
          "Rechazó una pensión del gobierno después de que lord Melbourne hablara de esas pensiones en términos " +
          "que le parecieron ofensivos (Tyndall recuerda la palabra «humbug», «patraña»). La aceptó cuando " +
          "Melbourne le escribió una carta conciliadora.",
        references: [
          {
            ...faradayGladstone,
            quote: "gave utterance to some hasty expressions",
          },
          {
            ...faradayTyndall,
            quote: "was incautiously employed by his Lordship",
          },
        ],
      },
    ],
  },
};

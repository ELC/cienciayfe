import { Field } from "../disciplinaryField.js";
import { maxwell } from "./images/index.js";
import { FILE, NVI, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const maxwellLife = {
  title:
    "Lewis Campbell y William Garnett, The Life of James Clerk Maxwell (Macmillan, 1882)",
  url: "https://archive.org/stream/lifeofjamesclerk00campuoft/lifeofjamesclerk00campuoft_djvu.txt",
};
const maxwellMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, James Clerk Maxwell (MacTutor, University of St Andrews, 1997)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Maxwell/",
};
const maxwellFoundation = {
  title:
    "James Clerk Maxwell Foundation, Who was James Clerk Maxwell? (clerkmaxwellfoundation.org)",
  url: "https://www.clerkmaxwellfoundation.org/html/about_maxwell.html",
};
const maxwellFaith = {
  title:
    "Mark McCartney, 'Great are the works of the Lord': The Christian faith of James Clerk Maxwell " +
    "(James Clerk Maxwell Foundation)",
  url: "https://www.clerkmaxwellfoundation.org/html/JCM_faith.html",
};
const maxwellTreatise = {
  title:
    "James Clerk Maxwell, A Treatise on Electricity and Magnetism, vol. I (Clarendon Press, 1873)",
  url: "https://archive.org/stream/bub_gb_92QSAAAAIAAJ/bub_gb_92QSAAAAIAAJ_djvu.txt",
};

export const jamesClerkMaxwell: Scientist = {
  slug: "james-clerk-maxwell",
  personal: {
    name: "James Clerk Maxwell",
    born: 1831,
    died: 1879,
    field: Field.Physics,
    hook: "En la escuela lo llamaban «Dafty». De niño solo quería saber una cosa: «¿cómo funciona eso?».",
    portrait: {
      src: maxwell,
      alt: "Fotografía de James Clerk Maxwell",
      attribution: commons("James-Clerk-Maxwell-1831-1879.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      year: 1831,
      kind: K.Born,
      title: "Llega James",
      place: "Edimburgo",
      story:
        "Su padre, *John Clerk Maxwell*, es abogado y aficionado a los experimentos; su madre es " +
        "*Frances Cay*. Crece en el campo preguntando por todo: «¿*cómo funciona eso*?».",
      reference: {
        ...maxwellLife,
        quote: "James Clerk Maxwell was born at No. 14 India Street, Edinburgh",
      },
    },
    {
      year: 1839,
      kind: K.Family,
      title: "¿Cómo funciona eso?",
      place: "Escocia",
      story:
        "Su madre lo educa y le enseña a mirar *la naturaleza hacia Dios*. Muere tras una operación " +
        "sin anestesia. Cuando le dicen que está en el cielo, James, de ocho años, dice: «Ahora *ya no le " +
        "va a doler*».",
      reference: {
        ...maxwellLife,
        quote: "Now she'll have no more pain",
      },
    },
    {
      year: 1846,
      kind: K.Discovery,
      title: "Óvalos con hilo",
      place: "Edimburgo",
      story:
        "En el colegio sus compañeros le dicen *«Dafty»*. Con catorce años escribe un trabajo sobre " +
        "cómo *dibujar óvalos* con hilo y alfileres, y un profesor lo lee ante los sabios.",
      reference: {
        ...maxwellMacTutor,
        quote: "Maxwell wrote a paper on ovals",
      },
    },
    {
      year: 1847,
      kind: K.Studied,
      title: "Aparatos prestados",
      place: "Edimburgo",
      story:
        "El profesor *James Forbes* le deja usar los aparatos de la clase para sus propios " +
        "experimentos. James se lleva a casa libros de *Newton* y Fourier.",
      reference: {
        ...maxwellMacTutor,
        quote:
          "being admitted to the free use of the class apparatus for original experiments",
      },
    },
    {
      year: 1850,
      kind: K.Studied,
      title: "Glorificar a Dios",
      place: "Cambridge",
      story:
        "Llega con un saber inmenso pero *desordenado*. Le escribe a su amigo *Lewis Campbell* que " +
        "cree que «el fin principal del hombre es *glorificar a Dios* y gozar de Él para siempre».",
      reference: {
        ...maxwellLife,
        quote: "is to glorify God and to enjoy him for ever",
      },
    },
    {
      year: 1854,
      kind: K.Studied,
      title: "Segundo entre los mejores",
      place: "Cambridge",
      story:
        "Termina *segundo* en los exigentes exámenes de matemáticas, y empata el primer puesto en un " +
        "premio. Empieza a estudiar *las líneas de fuerza* de [Faraday](michael-faraday).",
      reference: {
        ...maxwellMacTutor,
        quote: "he obtained the position of Second Wrangler",
      },
    },
    {
      year: 1856,
      kind: K.Family,
      title: "Un padre que se va",
      place: "Aberdeen",
      story:
        "Su padre enferma y *muere*. Ese mismo año James empieza a dar clases como *profesor* en otra " +
        "universidad.",
      reference: {
        ...maxwellMacTutor,
        quote:
          "father became ill and Maxwell wanted to be able to spend more time with him",
      },
    },
    {
      year: 1857,
      kind: K.Discovery,
      title: "Anillos hechos de partículas",
      place: "Aberdeen",
      story:
        "Gana un premio con un ensayo sobre *los anillos de Saturno*: dice que deben estar hechos de " +
        "muchas partículas pequeñas. Mucho después, las *sondas Voyager* le darán la razón.",
      reference: {
        ...maxwellFoundation,
        quote: "won the Adams Prize, University of Cambridge",
      },
    },
    {
      year: 1858,
      kind: K.Family,
      title: "Katherine",
      place: "Aberdeen",
      story:
        "Se casa con *Katherine Dewar*, hija del director del colegio. Le escribe: cuanto más entremos " +
        "juntos en *la obra de Cristo*, más lugar tendrá Él para obrar en nosotros.",
      reference: {
        ...maxwellFaith,
        quote: "He will have the more room to work His work in us",
      },
    },
    {
      year: 1860,
      kind: K.Work,
      title: "Clases para obreros",
      place: "Londres",
      story:
        "Un amigo le gana otra cátedra, y un diario duda de que sepa *explicar*. James consigue un " +
        "puesto donde enseña nueve meses al año, más *clases nocturnas para obreros*.",
      reference: {
        ...maxwellMacTutor,
        quote: "as the junior of the department, had to seek another post",
      },
    },
    {
      year: 1861,
      kind: K.Discovery,
      title: "Colores en una imagen",
      place: "Londres",
      story:
        "Muestra por primera vez cómo *reproducir colores* en una imagen. En esos años calcula " +
        "además que los efectos electromagnéticos viajan *a la velocidad de la luz*.",
      reference: {
        ...maxwellFoundation,
        quote: "first demonstration on colour reproduction",
      },
    },
    {
      year: 1865,
      kind: K.Published,
      title: "La luz es una onda",
      place: "Londres",
      story:
        "Presenta las ecuaciones del campo electromagnético y concluye que *la luz misma* es una onda " +
        "electromagnética. Después vuelve a vivir *al campo*.",
      reference: {
        ...maxwellFoundation,
        quote: "strong reason to conclude that light itself",
      },
    },
    {
      year: 1871,
      kind: K.Work,
      title: "Un laboratorio por diseñar",
      place: "Cambridge",
      story:
        "Acepta *a regañadientes* ser el primer profesor de física experimental de un nuevo " +
        "laboratorio. Él mismo *lo diseña*.",
      reference: {
        ...maxwellMacTutor,
        quote: "rather reluctantly, accepted an offer from Cambridge",
      },
    },
    {
      year: 1873,
      kind: K.Published,
      title: "Leer primero a Faraday",
      place: "Oxford",
      story:
        "Cuenta que, antes de leer matemáticas sobre el tema, *leyó entero a Faraday*, y que su forma " +
        "de pensar también era matemática. Aquí aparecen por primera vez completas *sus ecuaciones*.",
      reference: {
        ...maxwellTreatise,
        quote: "before I began the study of electricity I resolved to read no",
      },
    },
    {
      year: 1874,
      kind: K.Faith,
      title: "Grandes son las obras",
      place: "Cambridge",
      story:
        "Sobre la puerta del laboratorio hace tallar un salmo en latín: «*Grandes son las obras del " +
        "Señor*, dignas de estudio para todos los que se deleitan en ellas».",
      reference: {
        ...maxwellFaith,
        quote: "pondered by all who delight in them",
      },
    },
    {
      year: 1875,
      kind: K.Faith,
      title: "Aprender de Cristo",
      place: "Cambridge",
      story:
        "Lo invitan a una sociedad que busca armonizar ciencia y fe, y dice que no. Escribe que los " +
        "hombres de ciencia *necesitan aprender de Cristo*, pero que sus intentos de armonía no deben " +
        "llevar *el sello de una sociedad*.",
      reference: {
        ...maxwellLife,
        quote: "should not receive the stamp of a society",
      },
    },
    {
      year: 1879,
      kind: K.Died,
      title: "Nadie con más calma",
      place: "Cambridge",
      story:
        "Muere a los cuarenta y ocho años, de la *misma enfermedad* que su madre. Su médico dice que " +
        "nadie enfrentó la muerte *con más calma*. De sus ecuaciones nacen la *radio*, la televisión y la " +
        "relatividad de Einstein.",
      reference: {
        ...maxwellLife,
        quote: "No man ever met death more consciously or more calmly",
      },
    },
  ],
  gallery: {
    "1831-born": [
      {
        src:
          `${UPLOAD}thumb/6/67/` +
          "Edinburgh%2C_from_St_Anthony%27s_Chapel_engraving_by_William_Miller_after_C_Stanfield.jpg/" +
          "1280px-Edinburgh%2C_from_St_Anthony%27s_Chapel_engraving_by_William_Miller_after_C_Stanfield.jpg",
        alt: "Grabado de Edimburgo visto desde una colina con las ruinas de una capilla en primer plano",
        caption:
          "Edimburgo desde la capilla de San Antonio, grabado de William Miller según Stanfield, 1843.",
        credit: PD,
        source: `${FILE}Edinburgh,_from_St_Anthony%27s_Chapel_engraving_by_William_Miller_after_C_Stanfield.jpg`,
      },
    ],
    "1850-studied": [
      {
        src: `${UPLOAD}thumb/9/95/St._Peter%27s_College_Cambridge.jpg/1280px-St._Peter%27s_College_Cambridge.jpg`,
        alt: "Grabado coloreado de la fachada de un colegio universitario frente a una calle",
        caption:
          "Peterhouse (St. Peter's College), Cambridge, grabado publicado por Rudolph Ackermann, 1815.",
        credit: PD,
        source: `${FILE}St._Peter%27s_College_Cambridge.jpg`,
      },
    ],
    "1856-family": [
      {
        src:
          `${UPLOAD}thumb/2/2c/Marischal_College%2C_Aberdeen%2C_Scotland-LCCN2001703571.jpg/` +
          "1280px-Marischal_College%2C_Aberdeen%2C_Scotland-LCCN2001703571.jpg",
        alt: "Fotografía coloreada de un edificio universitario de granito con torre",
        caption:
          "El Marischal College de Aberdeen en un fotocromo de entre 1890 y 1900.",
        credit: PD,
        source: `${FILE}Marischal_College,_Aberdeen,_Scotland-LCCN2001703571.jpg`,
      },
    ],
    "1861-discovery": [
      {
        src: `${UPLOAD}7/7f/Tartan_Ribbon.jpg`,
        alt: "Fotografía en color de una cinta de tela escocesa con un lazo",
        caption:
          "La cinta de tartán, primera fotografía en color por el método de tres colores, 1861.",
        credit: PD,
        source: `${FILE}Tartan_Ribbon.jpg`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Iglesia de Escocia (presbiteriano)",
      reference: {
        title:
          "Mark McCartney, «\u2018Great are the works of the Lord\u2019: The Christian faith of James Clerk " +
          "Maxwell», James Clerk Maxwell Foundation",
        url: "https://www.clerkmaxwellfoundation.org/html/JCM_faith.html",
        quote: "a boy with a Presbyterian father",
      },
    },
    reflection: [
      "Maxwell creció preguntando «¿cómo funciona eso?». Su madre lo educó en casa, lo animó a mirar a " +
        "través de la naturaleza al Dios de la naturaleza y, según su biografía, a los ocho años podía recitar " +
        "entero el Salmo 119. Ese mismo año ella murió tras una operación sin anestesia. En la escuela lo " +
        "llamaban «Dafty»; a los catorce escribió su primer trabajo científico, y años después concluyó que " +
        "la *luz* es una perturbación electromagnética.",
      "Su vida recuerda a la de *Timoteo*, que desde la niñez conoció las Sagradas Escrituras por la fe de " +
        "su madre y de su abuela (2 Timoteo 1:5; 3:15). Maxwell fue anciano de su parroquia, hizo grabar en " +
        "la puerta de su laboratorio que grandes son las obras del Señor y murió a los cuarenta y ocho años, " +
        "de la misma enfermedad y a la misma edad que su madre. Su médico dijo que nadie afrontó la muerte con " +
        "más calma.",
    ],
    verse: {
      text: "Grandes son las obras del Señor; estudiadas por todos los que en ellas se deleitan.",
      citation: "Salmos 111:2",
      translation: NVI,
    },
  },
  detail: {
    biography: [
      "James Clerk Maxwell nació en Edimburgo en 1831 y creció en la finca familiar de Glenlair, en Escocia. De " +
        "niño preguntaba sin parar cómo funcionaban las cosas. Su madre murió cuando él tenía ocho años. A los " +
        "catorce escribió su primer artículo científico, sobre cómo dibujar óvalos con hilo y alfileres.",
      "Estudió en Edimburgo y en Cambridge, donde fue segundo de su promoción en matemáticas (1854). Fue profesor " +
        "en Aberdeen, donde se casó con Katherine Dewar, y después en el King's College de Londres (1860–1865).",
      "En 1871 fue el primer profesor Cavendish de física experimental en Cambridge y diseñó el Laboratorio " +
        "Cavendish. Murió en Cambridge en 1879, a los 48 años, de la misma enfermedad que su madre, y fue enterrado " +
        "en Parton, cerca de Glenlair.",
    ],
    contributions: [
      {
        text:
          "En 1865 presentó las ecuaciones del campo electromagnético y concluyó que la luz es una onda " +
          "electromagnética.",
        reference: {
          ...maxwellFoundation,
          quote: "an electromagnetic disturbance in the form of waves",
        },
      },
      {
        text:
          "Su Tratado de electricidad y magnetismo (1873) reunió esas ecuaciones en forma plenamente " +
          "desarrollada.",
        reference: {
          ...maxwellMacTutor,
          quote:
            "first appeared in fully developed form in Electricity and Magnetism",
        },
      },
      {
        text: "Junto con Boltzmann, e independientemente, fundó la teoría cinética de los gases.",
        reference: {
          ...maxwellMacTutor,
          quote: "he formulated, independently of Ludwig",
        },
      },
      {
        text:
          "Mostró que los anillos de Saturno deben estar formados por muchas partículas pequeñas (1857), algo " +
          "que confirmaron las sondas Voyager, y en 1861 hizo la primera demostración de fotografía en color.",
        reference: { ...maxwellFoundation, quote: "won the Adams Prize" },
      },
      {
        text:
          "En el prefacio del Tratado contó que antes de leer matemáticas sobre electricidad leyó entera la obra " +
          "de Faraday, cuyo modo de pensar consideraba matemático aunque no usara símbolos.",
        reference: {
          ...maxwellTreatise,
          quote: "the study of electricity I resolved to read no",
        },
      },
    ],
    faith: [
      {
        text:
          "Era presbiteriano, de la Iglesia de Escocia: como señor de Glenlair ayudó a sostener al pastor de la " +
          "parroquia de Corsock, y en 1863 fue nombrado anciano de esa congregación.",
        reference: {
          ...maxwellFaith,
          quote: "became an Elder in the congregation in 1863",
        },
      },
      {
        text:
          "En 1851 escribió: «Creo, con los teólogos de Westminster […], que “el fin principal del hombre es " +
          "glorificar a Dios y gozar de Él para siempre”» (traducción propia).",
        reference: {
          ...maxwellLife,
          quote: "I believe, with the Westminster Divines and their",
        },
      },
      {
        text:
          "Hizo grabar en latín sobre la puerta del Laboratorio Cavendish el Salmo 111:2: «Grandes son las " +
          "obras del Señor».",
        reference: {
          ...maxwellFaith,
          quote: "have inscribed on the main doors the words of Psalm 111",
        },
      },
      {
        text:
          "Escribió que los cristianos de mente científica deben estudiar la ciencia «para que su visión de la " +
          "gloria de Dios sea tan amplia como su ser lo permita» (traducción propia).",
        reference: {
          ...maxwellFaith,
          quote: "bound to study science that their view of the glory of God",
        },
      },
    ],
    controversies: [],
  },
};

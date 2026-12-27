import { Field } from "../disciplinaryField.js";
import { kepler } from "./images/index.js";
import { FILE, PD, RVR1960, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const newtonMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, Isaac Newton (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/",
};

const keplerMacTutor = {
  title:
    "J. V. Field, Johannes Kepler (MacTutor, University of St Andrews, 1999)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/",
};
const keplerSep = {
  title:
    "Daniel A. Di Liscia, Johannes Kepler (Stanford Encyclopedia of Philosophy, 2025)",
  url: "https://plato.stanford.edu/entries/kepler/",
};
const keplerGalileoProject = {
  title:
    "Albert Van Helden, Johannes Kepler (The Galileo Project, Rice University, 1995)",
  url: "http://galileo.rice.edu/sci/kepler.html",
};
const keplerFrisch = {
  title:
    "Christian Frisch (ed.), Joannis Kepleri astronomi opera omnia, vol. 8 (Heyder & Zimmer, 1871)",
  url: "https://archive.org/stream/p2operaomniaedid08kepluoft/p2operaomniaedid08kepluoft_djvu.txt",
};
const keplerDsb = {
  title:
    "Owen Gingerich, Kepler, Johannes (Complete Dictionary of Scientific Biography, Encyclopedia.com)",
  url: "https://www.encyclopedia.com/people/science-and-technology/astronomy-biographies/johannes-kepler",
};
const keplerQuotes = {
  title:
    "Quotations by Johannes Kepler, trad. J. V. Field (MacTutor, University of St Andrews)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/quotations/",
};

export const johannesKepler: Scientist = {
  slug: "johannes-kepler",
  personal: {
    name: "Johannes Kepler",
    born: 1571,
    died: 1630,
    field: Field.Astronomy,
    hook: "Un niño frágil, una madre acusada de bruja y un cielo que se negaba a ser un círculo.",
    portrait: {
      src: kepler,
      alt: "Retrato de Johannes Kepler",
      attribution: commons("JKepler.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      year: 1571,
      kind: K.Born,
      title: "Llega Johannes",
      place: "Weil der Stadt",
      story:
        "*Heinrich Kepler*, un soldado mercenario, y *Katharina Guldenmann* tienen su primer hijo: " +
        "*Johannes*. Nace antes de tiempo y crece frágil. Su abuelo es el alcalde del pueblo.",
      reference: {
        ...keplerFrisch,
        quote: "Avus  Sebaldus,  consul  oppidi  imperialis  Wilae",
      },
    },
    {
      year: 1575,
      kind: K.Family,
      title: "La viruela se lo quiso llevar",
      place: "Weil der Stadt",
      story:
        "Heinrich se va a pelear guerras ajenas. Johannes, con unos tres años, *casi muere de " +
        "viruela*. Él mismo anotará que le quedaron *las manos casi inútiles*.",
      reference: {
        ...keplerFrisch,
        quote: "Variolis  pene  enecatus  fui;  dein  duriter  habitus",
      },
    },
    {
      year: 1577,
      kind: K.Family,
      title: "Un cometa desde lo alto",
      place: "Leonberg",
      story:
        "Johannes tiene cinco años. Su madre, Katharina, lo lleva a un *lugar alto* para mirar " +
        "*un gran cometa*. Él lo recordará toda la vida.",
      reference: {
        ...keplerFrisch,
        quote: "etiam  sum  in  locum  altum  a  matre",
      },
    },
    {
      year: 1589,
      kind: K.Studied,
      title: "Un pastor que mira al cielo",
      place: "Tubinga",
      story:
        "Gracias a una beca, el chico frágil llega a la universidad para ser *pastor*. Su profesor " +
        "*Michael Mästlin* les muestra a unos pocos alumnos una idea que casi nadie acepta: la de " +
        "[Copérnico](nicolas-copernico), con *el Sol en el centro*. Johannes la cree verdadera.",
      reference: {
        ...keplerMacTutor,
        quote:
          "select pupils to whom he chose to teach more advanced astronomy",
      },
    },
    {
      year: 1594,
      kind: K.Work,
      title: "Calendarios que aciertan",
      place: "Graz",
      story:
        "Antes de terminar teología, acepta un puesto de *profesor de matemáticas*. Enseña también " +
        "a Virgilio y prepara calendarios. Cuando sus predicciones se cumplen, *se vuelve famoso*.",
      reference: {
        ...keplerSep,
        quote: "Before concluding his theology studies at Tübingen",
      },
    },
    {
      year: 1595,
      kind: K.Discovery,
      title: "Cinco sólidos perfectos",
      place: "Graz",
      story:
        "Un día cree ver *el orden detrás de los planetas*: cinco sólidos perfectos " +
        "encajados entre sus esferas. Le escribe a Mästlin: «Quería ser teólogo… Ahora, mirá: *Dios es " +
        "alabado* por mi trabajo también en la astronomía».",
      reference: {
        ...keplerQuotes,
        quote: "Now, behold, God is praised by my work even in astronomy",
      },
    },
    {
      year: 1596,
      kind: K.Published,
      title: "El secreto del cosmos",
      place: "Tubinga",
      story:
        "Mästlin cuida la impresión del libro, el *primero abiertamente copernicano* desde Copérnico. " +
        "Johannes se hace conocido de golpe y se lo manda a *Tycho Brahe*, que busca un ayudante.",
      reference: {
        ...keplerMacTutor,
        quote: "the book was seen through the press in Tübingen by",
      },
    },
    {
      year: 1597,
      kind: K.Family,
      title: "Un hogar con duelos tempranos",
      place: "Graz",
      story:
        "Se casa con *Barbara Müller*. Sus dos primeros hijos *mueren a los pocos meses*.",
      reference: {
        ...keplerGalileoProject,
        quote: "two had been born in Graz but died within months",
      },
    },
    {
      year: 1600,
      kind: K.Controversy,
      title: "Antes el destierro que callar",
      place: "Graz",
      story:
        "Ordenan a los protestantes convertirse o irse. Johannes *se niega* y es uno de los sesenta " +
        "y un hombres desterrados. Se va a trabajar con *Tycho Brahe*, el mejor observador del cielo.",
      reference: {
        ...keplerDsb,
        quote:
          "among the sixty-one men banished from Graz for refusing to change their faith",
      },
    },
    {
      year: 1601,
      kind: K.Work,
      title: "La herencia de Tycho",
      place: "Praga",
      story:
        "El trato con Tycho es *muy difícil*. Pero Tycho muere, y en dos días Johannes es nombrado " +
        "*matemático imperial* del emperador Rodolfo II. Hereda sus observaciones, que llamará " +
        "«este *regalo de Dios*».",
      reference: {
        ...keplerSep,
        quote: "succeeded him as Imperial Mathematician",
      },
    },
    {
      year: 1609,
      kind: K.Published,
      title: "Mil hojas sobre Marte",
      place: "Heidelberg",
      story:
        "Llena casi mil hojas de cálculos en su «guerra con Marte». Una diferencia mínima con los " +
        "datos de Tycho lo obliga a abandonar los círculos: la órbita es *una elipse* con el Sol en un " +
        "foco. Lleva *la física al cielo*.",
      reference: {
        ...keplerMacTutor,
        quote:
          "the orbit of Mars was an ellipse with the Sun in one of its foci",
      },
    },
    {
      year: 1610,
      kind: K.Published,
      title: "Respuesta al mensajero de las estrellas",
      place: "Praga",
      story:
        "Muchos dudan de los descubrimientos de [Galileo](galileo-galilei) con el telescopio. Johannes " +
        "los apoya *en público*. Escribe que la geometría brilla en *la mente de Dios*, y que compartirla " +
        "es parte de que el hombre sea su imagen.",
      reference: {
        ...keplerQuotes,
        quote: "Geometry is one and eternal shining in the mind of God",
      },
    },
    {
      year: 1611,
      kind: K.Family,
      title: "El año más oscuro",
      place: "Praga",
      story:
        "Barbara enferma gravemente y sus tres hijos tienen viruela. Muere su hijo preferido, " +
        "*Friedrich*, y después *muere Barbara*. El emperador que lo protegía es obligado a abdicar.",
      reference: { ...keplerSep, quote: "Barbara Müller, died" },
    },
    {
      year: 1613,
      kind: K.Family,
      title: "Volver a empezar",
      place: "Linz",
      story:
        "Empieza de nuevo y se casa con *Susanna Reuttinger*. Tienen seis hijos; *tres mueren " +
        "pequeños*. El pastor del lugar le niega *la comunión*, y eso le duele por años.",
      reference: { ...keplerSep, quote: "with whom he had six children" },
    },
    {
      year: 1615,
      kind: K.Controversy,
      title: "Un hijo defiende a su madre",
      place: "Wurtemberg",
      story:
        "Su madre, Katharina, es *acusada de brujería*. El proceso dura años, y Johannes mismo " +
        "dirige *su defensa*. Al final, ella queda libre.",
      reference: {
        ...keplerMacTutor,
        quote: "his mother was charged with witchcraft",
      },
    },
    {
      year: 1619,
      kind: K.Published,
      title: "La armonía del mundo",
      place: "Linz",
      story:
        "Mientras el libro está en imprenta encuentra *su tercera ley*: la que une el tamaño de cada " +
        "órbita con su tiempo. Escribe que con ella construye «un tabernáculo *para mi Dios*».",
      reference: { ...keplerQuotes, quote: "build a tabernacle to my God" },
    },
    {
      year: 1627,
      kind: K.Published,
      title: "Tablas que sobreviven al fuego",
      place: "Ulm",
      story:
        "Un incendio destruye gran parte de la impresión de sus tablas, y él las termina lejos. Le " +
        "dicen que para seguir al servicio del emperador debe hacerse católico; él busca *otro patrón*. " +
        "Sus tablas serán *precisas durante décadas*.",
      reference: {
        ...keplerSep,
        quote: "In pursuit of an accurate printer for the Tabulae Rudolphinae",
      },
    },
    {
      year: 1630,
      kind: K.Died,
      title: "Medí los cielos",
      place: "Ratisbona",
      story:
        "Le deben años de sueldo. Viaja a reclamarlo, cae con fiebre y *muere lejos de casa*. La " +
        "guerra borra su tumba, pero queda su epitafio: «Medí los cielos, ahora mido *las sombras de la " +
        "Tierra*». Con sus *tres leyes*, [Newton](isaac-newton) deducirá la ley de la gravedad.",
      reference: {
        ...newtonMacTutor,
        quote:
          "third law of planetary motion, Newton deduced the inverse-square law",
      },
    },
  ],
  gallery: {
    "1601-work": [
      {
        src: `${UPLOAD}thumb/e/eb/Praha_Hrad_1607.jpg/1280px-Praha_Hrad_1607.jpg`,
        alt: "Grabado panorámico del castillo de Praga y la Malá Strana sobre el río",
        caption:
          "El castillo de Praga en tiempos de Rodolfo II, grabado de Aegidius Sadeler, 1607.",
        credit: PD,
        source: `${FILE}Praha_Hrad_1607.jpg`,
      },
    ],
    "1613-family": [
      {
        src: `${UPLOAD}thumb/e/e5/LINSVM_AVSTRIAE_Anno_1594.JPG/1280px-LINSVM_AVSTRIAE_Anno_1594.JPG`,
        alt: "Grabado de una ciudad junto al Danubio con un castillo en la colina",
        caption:
          "Vista de Linz de Lucas van Valckenborch, publicada por Georg Hoefnagel, 1594.",
        credit: PD,
        source: `${FILE}LINSVM_AVSTRIAE_Anno_1594.JPG`,
      },
    ],
    "1630-died": [
      {
        src: `${UPLOAD}6/61/Braun_Regensburg_UBHD.jpg`,
        alt: "Grabado coloreado de una ciudad amurallada junto a un río con un largo puente de piedra",
        caption:
          "Vista de Ratisbona en las Civitates Orbis Terrarum de Braun y Hogenberg, 1572.",
        credit: PD,
        source: `${FILE}Braun_Regensburg_UBHD.jpg`,
      },
    ],
    "1596-published": [
      {
        src: `${UPLOAD}1/19/Kepler-solar-system-1.png`,
        alt: "Grabado de esferas y poliedros regulares encajados unos dentro de otros",
        caption:
          "El modelo de sólidos platónicos encajados del Mysterium Cosmographicum, 1596.",
        credit: PD,
        source: `${FILE}Kepler-solar-system-1.png`,
      },
    ],
    "1609-published": [
      {
        src: `${UPLOAD}6/62/Astronomia_Nova.jpg`,
        alt: "Portada impresa en latín de un libro antiguo con el título Astronomia nova",
        caption: "Portada de Astronomia nova, 1609.",
        credit: PD,
        source: `${FILE}Astronomia_Nova.jpg`,
      },
    ],
    "1627-published": [
      {
        src: `${UPLOAD}c/c8/Tabulae_Rudolphinae_-_Frontispiece.png`,
        alt: "Grabado de un templo con columnas donde conversan astrónomos de distintas épocas",
        caption:
          "Frontispicio de las Tablas rudolfinas, grabado por Georg Köler, 1627.",
        credit: PD,
        source: `${FILE}Tabulae_Rudolphinae_-_Frontispiece.png`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Luterano",
      reference: {
        title:
          "J. V. Field, «Johannes Kepler», MacTutor History of Mathematics",
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/",
        quote: "not entirely in accord with the orthodox Lutheranism",
      },
    },
    reflection: [
      "Kepler nació prematuro, casi murió de viruela a los tres años y creció con un padre que abandonó a la " +
        "familia. Quiso ser teólogo, pero lo enviaron a enseñar matemáticas. Desterrado de Graz por no renunciar " +
        "a su fe, perdió a su esposa Barbara y a varios hijos, su propia iglesia le negó la comunión y tuvo que " +
        "defender a su madre, acusada de brujería. Aun así escribió: «Ahora, he aquí, Dios es alabado por mi " +
        "obra también en la astronomía».",
      "Su vida recuerda a la de *Job*, que perdió a sus hijos (Job 1:18–19) y a quien Dios mismo, desde el " +
        "torbellino, invitó a mirar las Pléyades y el Orión (Job 38). Kepler se casó dos veces, enterró a " +
        "varios de sus hijos y murió lejos de casa, en Ratisbona, reclamando lo que se le debía; su tumba " +
        "desapareció en la guerra. Pero dejó escrito su epitafio: medía los cielos, y su mente era *celestial*.",
    ],
    verse: {
      text:
        "¿Podrás tú atar los lazos de las Pléyades, O desatarás las ligaduras de Orión? ¿Sacarás tú a su " +
        "tiempo las constelaciones de los cielos, O guiarás a la Osa Mayor con sus hijos? ¿Supiste tú las " +
        "ordenanzas de los cielos? ¿Dispondrás tú de su potestad en la tierra?",
      citation: "Job 38:31–33",
      translation: RVR1960,
    },
  },
  detail: {
    biography: [
      "Johannes Kepler nació en 1571 en Weil der Stadt (Württemberg, Alemania). Su padre fue un soldado mercenario " +
        "que terminó abandonando a la familia. Fue un niño frágil y miope; según sus propias notas, a los tres " +
        "años la viruela casi lo mata. Con becas del duque de Württemberg estudió en el seminario de Tubinga para " +
        "ser pastor luterano.",
      "En 1594 lo enviaron a enseñar matemáticas en Graz. En 1600 fue desterrado por negarse a hacerse católico y " +
        "se fue a Praga a trabajar con el astrónomo Tycho Brahe; a su muerte, en 1601, fue nombrado matemático " +
        "imperial. En 1611 perdió a su hijo Friedrich y a su esposa Barbara, y desde Linz tuvo que defender a su " +
        "madre, acusada de brujería.",
      "Terminó de imprimir las Tablas rudolfinas en Ulm en 1627. Le dijeron que debía hacerse católico para seguir " +
        "al servicio del emperador, y no lo hizo. Murió en Ratisbona en 1630, adonde había ido a reclamar el " +
        "dinero que le debían; su tumba desapareció durante la guerra de los Treinta Años.",
    ],
    contributions: [
      {
        text:
          "Su Mysterium cosmographicum (1596) fue el primer libro plenamente copernicano desde Copérnico y lo " +
          "hizo famoso de la noche a la mañana.",
        reference: {
          ...keplerMacTutor,
          quote:
            "Kepler saw his cosmological theory as providing evidence for the Copernican theory",
        },
      },
      {
        text:
          "En Astronomia nova (1609), tras años de cálculos con las observaciones de Tycho, mostró que Marte se " +
          "mueve en una elipse con el Sol en uno de sus focos y que barre áreas iguales en tiempos iguales: sus dos " +
          "primeras leyes.",
        reference: {
          ...keplerGalileoProject,
          quote: "which contained his first two laws",
        },
      },
      {
        text:
          "En Harmonices mundi (1619) publicó su tercera ley, que relaciona el tiempo que tarda cada planeta en " +
          "dar la vuelta al Sol con su distancia media.",
        reference: {
          ...keplerMacTutor,
          quote: "The Harmony of the World also contains what is now known as",
        },
      },
      {
        text:
          "En óptica dio la primera explicación correcta de cómo el ojo forma una imagen invertida en la " +
          "retina, y su diseño con dos lentes convexas se convirtió en el telescopio astronómico.",
        reference: {
          ...keplerMacTutor,
          quote:
            "the first correct explanation of the working of the human eye",
        },
      },
      {
        text:
          "Sus Tablas rudolfinas (1627) siguieron siendo precisas durante décadas, y esa precisión fue en sí " +
          "misma un argumento a favor de sus leyes.",
        reference: {
          ...keplerMacTutor,
          quote: "they proved to be accurate over decades",
        },
      },
    ],
    faith: [
      {
        text:
          "Era luterano y quiso ser teólogo. En 1595 le escribió a su maestro Maestlin: «Quería ser teólogo; " +
          "durante mucho tiempo estuve inquieto. Ahora, mira, Dios es alabado por mi obra también en la " +
          "astronomía» (traducción propia de la versión inglesa de J. V. Field).",
        reference: {
          ...keplerQuotes,
          quote: "I wanted to be a theologian; for a long time I was unhappy",
        },
      },
      {
        text:
          "No renunció a su fe para conservar su puesto: en 1600 fue uno de los 61 hombres desterrados de Graz " +
          "por negarse a convertirse.",
        reference: {
          ...keplerGalileoProject,
          quote: "forced to convert to Catholicism or leave the province",
        },
      },
      {
        text:
          "En Linz el pastor luterano le negó la comunión porque no quiso firmar la Fórmula de Concordia. Pese " +
          "a sus repetidas súplicas nunca se la devolvieron, lo que le causó mucho dolor.",
        reference: { ...keplerMacTutor, quote: "This caused him much pain" },
      },
      {
        text:
          "Escribió que la geometría «brilla en la mente de Dios» y que la parte de ella dada a los hombres es " +
          "una de las razones por las que el hombre es imagen de Dios (1610; traducción propia).",
        reference: {
          ...keplerQuotes,
          quote: "That share in it accorded to men is one of the reasons",
        },
      },
    ],
    controversies: [
      {
        title: "El juicio por brujería de su madre",
        summary:
          "Entre 1615 y 1620 su madre, Katharina, fue procesada por brujería en Württemberg. Kepler viajó para " +
          "dirigir él mismo su defensa, y ella fue liberada en 1620.",
        references: [
          {
            ...keplerMacTutor,
            quote: "his mother was charged with witchcraft",
          },
          {
            ...keplerGalileoProject,
            quote: "his own mother was accused of being a witch",
          },
        ],
      },
      {
        title: "¿Envenenó Kepler a Tycho Brahe?",
        summary:
          "Es una acusación de la ficción popular. La Stanford Encyclopedia la califica de charlatanería y " +
          "recuerda que ni siquiera está probado que Tycho muriera envenenado.",
        references: [
          {
            ...keplerSep,
            quote: "portraying him as the assassin of Tycho Brahe",
          },
        ],
      },
    ],
  },
};

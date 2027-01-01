import type { ScientistText } from "@scientist";
import { credits } from "../constants.js";
import { SpanishBible } from "../../bible/index.js";

const { es: credit } = credits;

export const es: ScientistText = {
  personal: {
    name: "Johannes Kepler",
    hook: "Un niño frágil, una madre acusada de bruja y un cielo que se negaba a ser un círculo.",
    riddle:
      "Escribí una de las primeras historias de ciencia ficción, un viaje " +
      "a la Luna, y tuve que defender a mi madre cuando la acusaron de bruja.",
    portraitAlt: "Retrato de Johannes Kepler",
  },
  life: {
    born: {
      title: "Llega Johannes",
      place: "Weil der Stadt",
      story:
        "*Heinrich Kepler*, un soldado mercenario, y *Katharina Guldenmann* tienen su primer hijo: " +
        "*Johannes*. Nace antes de tiempo y crece frágil. Su abuelo es el alcalde del pueblo.",
    },
    smallpox: {
      title: "La viruela se lo quiso llevar",
      place: "Weil der Stadt",
      story:
        "Heinrich se va a pelear guerras ajenas. Johannes, con unos tres años, *casi muere de " +
        "viruela*. Él mismo anotará que le quedaron *las manos casi inútiles*.",
    },
    comet: {
      title: "Un cometa desde lo alto",
      place: "Leonberg",
      story:
        "Johannes tiene cinco años. Su madre, Katharina, lo lleva a un *lugar alto* para mirar " +
        "*un gran cometa*. Él lo recordará toda la vida.",
    },
    tubingen: {
      title: "Un pastor que mira al cielo",
      place: "Tubinga",
      story:
        "Gracias a una beca, el chico frágil llega a la universidad para ser *pastor*. Su profesor " +
        "*Michael Mästlin* les muestra a unos pocos alumnos una idea que casi nadie acepta: la de " +
        "[Copérnico](nicolaus-copernicus), con *el Sol en el centro*. Johannes la cree verdadera.",
    },
    "graz-teacher": {
      title: "Calendarios que aciertan",
      place: "Graz",
      story:
        "Antes de terminar teología, acepta un puesto de *profesor de matemáticas*. Enseña también " +
        "a Virgilio y prepara calendarios. Cuando sus predicciones se cumplen, *se vuelve famoso*.",
    },
    "five-solids": {
      title: "Cinco sólidos perfectos",
      place: "Graz",
      story:
        "Un día cree ver *el orden detrás de los planetas*: cinco sólidos perfectos " +
        "encajados entre sus esferas. Le escribe a Mästlin: «Quería ser teólogo… Ahora, mirá: *Dios es " +
        "alabado* por mi trabajo también en la astronomía».",
    },
    mysterium: {
      title: "El secreto del cosmos",
      place: "Tubinga",
      story:
        "Mästlin cuida la impresión del libro, el *primero abiertamente copernicano* desde Copérnico. " +
        "Johannes se hace conocido de golpe y se lo manda a *Tycho Brahe*, que busca un ayudante.",
    },
    marriage: {
      title: "Un hogar con duelos tempranos",
      place: "Graz",
      story:
        "Se casa con *Barbara Müller*. Sus dos primeros hijos *mueren a los pocos meses*.",
    },
    banished: {
      title: "Antes el destierro que callar",
      place: "Graz",
      story:
        "Ordenan a los protestantes convertirse o irse. Johannes *se niega* y es uno de los sesenta " +
        "y un hombres desterrados. Se va a trabajar con *Tycho Brahe*, el mejor observador del cielo.",
    },
    "imperial-mathematician": {
      title: "La herencia de Tycho",
      place: "Praga",
      story:
        "El trato con Tycho es *muy difícil*. Pero Tycho muere, y en dos días Johannes es nombrado " +
        "*matemático imperial* del emperador Rodolfo II. Hereda sus observaciones, que llamará " +
        "«este *regalo de Dios*».",
    },
    "astronomia-nova": {
      title: "Mil hojas sobre Marte",
      place: "Heidelberg",
      story:
        "Llena casi mil hojas de cálculos en su «guerra con Marte». Una diferencia mínima con los " +
        "datos de Tycho lo obliga a abandonar los círculos: la órbita es *una elipse* con el Sol en un " +
        "foco. Lleva *la física al cielo*.",
    },
    galileo: {
      title: "Respuesta al mensajero de las estrellas",
      place: "Praga",
      story:
        "Muchos dudan de los descubrimientos de [Galileo](galileo-galilei) con el telescopio. Johannes " +
        "los apoya *en público*. Escribe que la geometría brilla en *la mente de Dios*, y que compartirla " +
        "es parte de que el hombre sea su imagen.",
    },
    "darkest-year": {
      title: "El año más oscuro",
      place: "Praga",
      story:
        "Barbara enferma gravemente y sus tres hijos tienen viruela. Muere su hijo preferido, " +
        "*Friedrich*, y después *muere Barbara*. El emperador que lo protegía es obligado a abdicar.",
    },
    remarriage: {
      title: "Volver a empezar",
      place: "Linz",
      story:
        "Empieza de nuevo y se casa con *Susanna Reuttinger*. Tienen seis hijos; *tres mueren " +
        "pequeños*. El pastor del lugar le niega *la comunión*, y eso le duele por años.",
    },
    "witch-trial": {
      title: "Un hijo defiende a su madre",
      place: "Wurtemberg",
      story:
        "Su madre, Katharina, es *acusada de brujería*. El proceso dura años, y Johannes mismo " +
        "dirige *su defensa*. Al final, ella queda libre.",
    },
    harmonices: {
      title: "La armonía del mundo",
      place: "Linz",
      story:
        "Mientras el libro está en imprenta encuentra *su tercera ley*: la que une el tamaño de cada " +
        "órbita con su tiempo. Escribe que con ella construye «un tabernáculo *para mi Dios*».",
    },
    "rudolphine-tables": {
      title: "Tablas que sobreviven al fuego",
      place: "Ulm",
      story:
        "Un incendio destruye gran parte de la impresión de sus tablas, y él las termina lejos. Le " +
        "dicen que para seguir al servicio del emperador debe hacerse católico; él busca *otro patrón*. " +
        "Sus tablas serán *precisas durante décadas*.",
    },
    died: {
      title: "Medí los cielos",
      place: "Ratisbona",
      story:
        "Le deben años de sueldo. Viaja a reclamarlo, cae con fiebre y *muere lejos de casa*. La " +
        "guerra borra su tumba, pero queda su epitafio: «Medí los cielos, ahora mido *las sombras de la " +
        "Tierra*». Con sus *tres leyes*, [Newton](isaac-newton) deducirá la ley de la gravedad.",
    },
  },
  gallery: {
    "1601-work": [
      {
        alt: "Grabado panorámico del castillo de Praga y la Malá Strana sobre el río",
        caption:
          "El castillo de Praga en tiempos de Rodolfo II, grabado de Aegidius Sadeler, 1607.",
        credit: credit(),
      },
    ],
    "1613-family": [
      {
        alt: "Grabado de una ciudad junto al Danubio con un castillo en la colina",
        caption:
          "Vista de Linz de Lucas van Valckenborch, publicada por Georg Hoefnagel, 1594.",
        credit: credit(),
      },
    ],
    "1630-died": [
      {
        alt: "Grabado coloreado de una ciudad amurallada junto a un río con un largo puente de piedra",
        caption:
          "Vista de Ratisbona en las Civitates Orbis Terrarum de Braun y Hogenberg, 1572.",
        credit: credit(),
      },
    ],
    "1596-published": [
      {
        alt: "Grabado de esferas y poliedros regulares encajados unos dentro de otros",
        caption:
          "El modelo de sólidos platónicos encajados del Mysterium Cosmographicum, 1596.",
        credit: credit(),
      },
    ],
    "1609-published": [
      {
        alt: "Portada impresa en latín de un libro antiguo con el título Astronomia nova",
        caption: "Portada de Astronomia nova, 1609.",
        credit: credit(),
      },
    ],
    "1627-published": [
      {
        alt: "Grabado de un templo con columnas donde conversan astrónomos de distintas épocas",
        caption:
          "Frontispicio de las Tablas rudolfinas, grabado por Georg Köler, 1627.",
        credit: credit(),
      },
    ],
  },
  epilogue: {
    denomination: "Luterano",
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
      translation: SpanishBible.RVR1960,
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
      "Su Mysterium cosmographicum (1596) fue el primer libro plenamente copernicano desde Copérnico y lo " +
        "hizo famoso de la noche a la mañana.",
      "En Astronomia nova (1609), tras años de cálculos con las observaciones de Tycho, mostró que Marte se " +
        "mueve en una elipse con el Sol en uno de sus focos y que barre áreas iguales en tiempos iguales: sus dos " +
        "primeras leyes.",
      "En Harmonices mundi (1619) publicó su tercera ley, que relaciona el tiempo que tarda cada planeta en " +
        "dar la vuelta al Sol con su distancia media.",
      "En óptica dio la primera explicación correcta de cómo el ojo forma una imagen invertida en la " +
        "retina, y su diseño con dos lentes convexas se convirtió en el telescopio astronómico.",
      "Sus Tablas rudolfinas (1627) siguieron siendo precisas durante décadas, y esa precisión fue en sí " +
        "misma un argumento a favor de sus leyes.",
    ],
    faith: [
      "Era luterano y quiso ser teólogo. En 1595 le escribió a su maestro Maestlin: «Quería ser teólogo; " +
        "durante mucho tiempo estuve inquieto. Ahora, mira, Dios es alabado por mi obra también en la " +
        "astronomía» (traducción propia de la versión inglesa de J. V. Field).",
      "No renunció a su fe para conservar su puesto: en 1600 fue uno de los 61 hombres desterrados de Graz " +
        "por negarse a convertirse.",
      "En Linz el pastor luterano le negó la comunión porque no quiso firmar la Fórmula de Concordia. Pese " +
        "a sus repetidas súplicas nunca se la devolvieron, lo que le causó mucho dolor.",
      "Escribió que la geometría «brilla en la mente de Dios» y que la parte de ella dada a los hombres es " +
        "una de las razones por las que el hombre es imagen de Dios (1610; traducción propia).",
    ],
    controversies: [
      {
        title: "El juicio por brujería de su madre",
        summary:
          "Entre 1615 y 1620 su madre, Katharina, fue procesada por brujería en Württemberg. Kepler viajó para " +
          "dirigir él mismo su defensa, y ella fue liberada en 1620.",
      },
      {
        title: "¿Envenenó Kepler a Tycho Brahe?",
        summary:
          "Es una acusación de la ficción popular. La Stanford Encyclopedia la califica de charlatanería y " +
          "recuerda que ni siquiera está probado que Tycho muriera envenenado.",
      },
    ],
  },
  quotes: [
    {
      quote: "Avus  Sebaldus,  consul  oppidi  imperialis  Wilae",
      from: "la",
      wording: "abuelo Sebaldo, cónsul de la ciudad imperial de Wila",
    },
    {
      quote: "Variolis  pene  enecatus  fui;  dein  duriter  habitus",
      from: "la",
      wording: "Casi muero de viruela; luego fui terco",
    },
    {
      quote: "etiam  sum  in  locum  altum  a  matre",
      from: "la",
      wording: "también me llevó mi madre a un lugar alto",
    },
    {
      quote: "select pupils to whom he chose to teach more advanced astronomy",
      from: "en",
      wording:
        "alumnos selectos a quienes eligió para enseñar astronomía más avanzada",
    },
    {
      quote: "Before concluding his theology studies at Tübingen",
      from: "en",
      wording: "Antes de concluir sus estudios de teología en Tubinga",
    },
    {
      quote: "Now, behold, God is praised by my work even in astronomy",
      from: "en",
      wording:
        "Ahora, he aquí que Dios es alabado por mi trabajo incluso en astronomía",
    },
    {
      quote: "the book was seen through the press in Tübingen by",
      from: "en",
      wording: "el libro fue visto a través de la imprenta en Tubinga por",
    },
    {
      quote:
        "among the sixty-one men banished from Graz for refusing to change their faith",
      from: "en",
      wording:
        "entre los sesenta y un hombres desterrados de Graz por negarse a cambiar de fe",
    },
    {
      quote: "succeeded him as Imperial Mathematician",
      from: "en",
      wording: "sucedió como matemático imperial",
    },
    {
      quote: "the orbit of Mars was an ellipse with the Sun in one of its foci",
      from: "en",
      wording:
        "la órbita de Marte era una elipse con el Sol en uno de sus focos",
    },
    {
      quote: "Geometry is one and eternal shining in the mind of God",
      from: "en",
      wording: "La geometría es una y eterna brillando en la mente de Dios",
    },
    {
      quote: "Barbara Müller, died",
      from: "en",
      wording: "Barbara Müller",
    },
    {
      quote: "with whom he had six children",
      from: "en",
      wording: "con quien tuvo seis hijos",
    },
    {
      quote: "his mother was charged with witchcraft",
      from: "en",
      wording: "su madre fue acusada de brujería",
    },
    {
      quote: "build a tabernacle to my God",
      from: "en",
      wording: "construirles un tabernáculo a mi Dios",
    },
    {
      quote: "In pursuit of an accurate printer for the Tabulae Rudolphinae",
      from: "en",
      wording: "En busca de un impresor fiable para las Tabulae Rudolphinae",
    },
    {
      quote:
        "third law of planetary motion, Newton deduced the inverse-square law",
      from: "en",
      wording:
        "tercera ley del movimiento planetario de Kepler , Newton dedujo la ley del inverso",
    },
    {
      quote: "not entirely in accord with the orthodox Lutheranism",
      from: "en",
      wording: "no estaban del todo de acuerdo con el luteranismo ortodoxo",
    },
    {
      quote:
        "Kepler saw his cosmological theory as providing evidence for the Copernican theory",
      from: "en",
      wording:
        "su teoría cosmológica proporcionaba evidencia para la teoría copernicana. Antes de",
    },
    {
      quote: "The Harmony of the World also contains what is now known as",
      from: "en",
      wording:
        "La Armonía del Mundo también contiene lo que hoy se conoce como",
    },
    {
      quote: "the first correct explanation of the working of the human eye",
      from: "en",
      wording:
        "la primera explicación correcta del funcionamiento del ojo humano",
    },
    {
      quote: "they proved to be accurate over decades",
      from: "en",
      wording: "demostraron ser precisas durante décadas",
    },
    {
      quote: "I wanted to be a theologian; for a long time I was unhappy",
      from: "en",
      wording: "Quería ser teólogo; durante mucho tiempo fui infeliz",
    },
    {
      quote: "This caused him much pain",
      from: "en",
      wording: "Esto le causó mucho dolor",
    },
    {
      quote: "That share in it accorded to men is one of the reasons",
      from: "en",
      wording: "concedida a los hombres es una de las razones por las que",
    },
    {
      quote: "portraying him as the assassin of Tycho Brahe",
      from: "en",
      wording: "retratándolo como el asesino de Tycho Brahe",
    },
  ],
};

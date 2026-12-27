import { Field } from "../disciplinaryField.js";
import { boyle } from "./images/index.js";
import { FILE, NVI, PD, UPLOAD, commons } from "./constants.js";
import { LifeEventKind as K, type Scientist } from "../types.js";

const boyleWorks = {
  title:
    "Robert Boyle, An Account of Philaretus, y Thomas Birch, The Life of Robert Boyle (Works, vol. 1, 1744)",
  url: "https://archive.org/stream/boyleworks01/boyleworks01_djvu.txt",
};
const boyleMacTutor = {
  title:
    "J. J. O'Connor y E. F. Robertson, Robert Boyle (MacTutor, University of St Andrews, 2000)",
  url: "https://mathshistory.st-andrews.ac.uk/Biographies/Boyle/",
};
const boyleSep = {
  title:
    "Peter Anstey y Jan-Erik Jones, Robert Boyle (Stanford Encyclopedia of Philosophy, 2025)",
  url: "https://plato.stanford.edu/entries/boyle/",
};
const boyleSceptical = {
  title:
    "Robert Boyle, The Sceptical Chymist (J. Cadwell para J. Crooke, 1661; Project Gutenberg)",
  url: "https://www.gutenberg.org/cache/epub/22914/pg22914-images.html",
};
const boyleVirtuoso = {
  title:
    "Robert Boyle, The Christian Virtuoso (Works, vol. 5, 1744; Internet Archive)",
  url: "https://archive.org/stream/boyleworks05/boyleworks05_djvu.txt",
};

export const robertBoyle: Scientist = {
  slug: "robert-boyle",
  personal: {
    name: "Robert Boyle",
    born: 1627,
    died: 1691,
    field: Field.Chemistry,
    hook: "Una tormenta en Ginebra le hizo creer que llegaba el día del juicio. Esa noche hizo una promesa.",
    portrait: {
      src: boyle,
      alt: "Retrato de Robert Boyle",
      attribution: commons("Robert_Boyle_by_Johann_Kerseboom.jpg"),
    },
  },
  editorial: { verified: true, featured: false },
  life: [
    {
      year: 1627,
      kind: K.Born,
      title: "Llega Robert",
      place: "Lismore, Irlanda",
      story:
        "Robert es el *decimocuarto de quince hijos* de *Richard Boyle*, conde de Cork, que llegó con " +
        "muy poco y levantó una de las mayores fortunas de su tiempo. Su madre, *Catherine Fenton*, muere " +
        "cuando él es muy chico. Lo crían lejos, con una *nodriza en el campo*.",
      reference: {
        ...boyleMacTutor,
        quote: "of his parents fifteen children",
      },
    },
    {
      year: 1635,
      kind: K.Studied,
      title: "Una pasión por saber",
      place: "Eton",
      story:
        "Con poco más de ocho años, su padre lo manda al colegio junto a su hermano *Francis*. Una " +
        "tormenta los obliga a volver en la primera travesía: Robert dirá que fue un *presagio*. El " +
        "director, *John Harrison*, le da una *fuerte pasión por saber*.",
      reference: {
        ...boyleWorks,
        quote: "was by a ftorm beaten back again",
      },
    },
    {
      year: 1641,
      kind: K.Faith,
      title: "Truenos en la noche",
      place: "Ginebra",
      story:
        "Viaja por Europa con un tutor. Una noche lo despiertan *truenos tan fuertes* que cree llegado " +
        "el día del juicio. Promete que, si sobrevive, vivirá *de un modo más religioso y vigilante*, y " +
        "desde ese día fecha *su conversión*.",
      reference: {
        ...boyleWorks,
        quote: "more religioufly and watchfully employed",
      },
    },
    {
      year: 1642,
      kind: K.Studied,
      title: "Un vecino ilustre se despide",
      place: "Florencia",
      story:
        "Mientras vive en esa ciudad, a muy poca distancia muere [Galileo](galileo-galilei). Robert " +
        "anota el hecho, y estudia la obra del *famoso Galileo*.",
      reference: {
        ...boyleWorks,
        quote: "lived at Florence, this famous Galileo died",
      },
    },
    {
      year: 1643,
      kind: K.Family,
      title: "Lejos y sin dinero",
      place: "Ginebra",
      story:
        "Una rebelión en Irlanda consume la fortuna de su padre, y el dinero que le mandan *nunca " +
        "llega*. Robert vive del crédito de su tutor, y su padre *muere*. Para volver a casa tendrá que " +
        "vender unas joyas.",
      reference: { ...boyleMacTutor, quote: "but the money never reached him" },
    },
    {
      year: 1660,
      kind: K.Published,
      title: "El aire hecho experimento",
      place: "Oxford",
      story:
        "Con su ayudante *Robert Hooke* construye una *bomba de vacío*. Muestra que el sonido no viaja " +
        "sin aire, y que *la llama y la vida* lo necesitan.",
      reference: {
        ...boyleMacTutor,
        quote: "with the help of Hooke whom he employed as his assistant",
      },
    },
    {
      year: 1660,
      kind: K.Work,
      title: "Entre los fundadores",
      place: "Londres",
      story:
        "Es uno de los *miembros fundadores* de la Royal Society. En la lista de fundadores su nombre " +
        "aparece *segundo*, después del presidente.",
      reference: {
        ...boyleSep,
        quote: "Boyle is second only to the President",
      },
    },
    {
      year: 1661,
      kind: K.Published,
      title: "El químico escéptico",
      place: "Londres",
      story:
        "Un personaje escéptico, *Carneades*, discute las ideas de los químicos sobre los elementos. " +
        "Boyle escribe que ama los *experimentos químicos*, pero que distingue entre ellos y las teorías.",
      reference: {
        ...boyleSceptical,
        quote: "great Lover of Chymical Experiments",
      },
    },
    {
      year: 1662,
      kind: K.Discovery,
      title: "Presión y volumen",
      place: "Oxford",
      story:
        "En un apéndice publica la relación entre *la presión y el volumen* de un gas: cuando una " +
        "sube, el otro baja. Hoy se la llama *ley de Boyle*.",
      reference: {
        ...boyleMacTutor,
        quote: "appears in an appendix written in 1662",
      },
    },
    {
      year: 1668,
      kind: K.Family,
      title: "Bajo el techo de Katherine",
      place: "Londres",
      story:
        "Se muda a la casa de su hermana *Katherine*, lady Ranelagh. Es la misma hermana que de chico " +
        "se burlaba de él por *unas ciruelas* que se comió. Vivirán juntos el resto de su vida.",
      reference: {
        ...boyleSep,
        quote: "the house of his sister Lady Ranelagh in Pall Mall",
      },
    },
    {
      year: 1680,
      kind: K.Faith,
      title: "Una conciencia sin juramentos",
      place: "Londres",
      story:
        "Le ofrecen la presidencia de la Royal Society. La rechaza: su *conciencia* no le permite " +
        "hacer los *juramentos* que exige el cargo.",
      reference: {
        ...boyleMacTutor,
        quote: "he could not swear to necessary oaths",
      },
    },
    {
      year: 1690,
      kind: K.Published,
      title: "El sabio cristiano",
      place: "Londres",
      story:
        "Le preocupa que crezca la incredulidad entre los sabios. Escribe que *estimar la experiencia " +
        "y venerar la religión* pueden ir juntas, y que estudiar la naturaleza es estudiar *la obra de " +
        "Dios*.",
      reference: {
        ...boyleSep,
        quote: "a heedful inspection into the works of God",
      },
    },
    {
      year: 1691,
      kind: K.Faith,
      title: "Ocho sermones al año",
      place: "Londres",
      story:
        "Agrega a su testamento una renta para pagar *ocho sermones al año* que defiendan la fe " +
        "cristiana frente a los incrédulos, sin entrar en *peleas entre cristianos*.",
      reference: {
        ...boyleWorks,
        quote: "and alfo to preach eight fermons in the year",
      },
    },
    {
      year: 1691,
      kind: K.Died,
      title: "Una semana después de ella",
      place: "Londres",
      story:
        "Él y Katherine están muy enfermos; ella muere primero y él *no la sobrevive más de una " +
        "semana*. Lo recuerdan como el *padre de la filosofía experimental*, y [Newton](isaac-newton) cita " +
        "«el vacío del señor Boyle» en su gran obra.",
      reference: {
        ...boyleWorks,
        quote: "He did not furvive her above a",
      },
    },
  ],
  gallery: {
    "1627-born": [
      {
        src:
          `${UPLOAD}thumb/b/b5/Lismore_Castle%2C_1835_%28IA_jstor-30003376%29_%28cropped%29.jpg/` +
          "1280px-Lismore_Castle%2C_1835_%28IA_jstor-30003376%29_%28cropped%29.jpg",
        alt: "Grabado de un castillo almenado sobre un barranco arbolado junto a un río",
        caption:
          "El castillo de Lismore, grabado del Dublin Penny Journal, 1835, dos siglos después.",
        credit: PD,
        source: `${FILE}Lismore_Castle,_1835_(IA_jstor-30003376)_(cropped).jpg`,
      },
    ],
    "1635-studied": [
      {
        src:
          `${UPLOAD}thumb/3/3a/Eton_College_by_Loggan_1690_-_R_-_slpl_ste02048_merge.jpeg/` +
          "1280px-Eton_College_by_Loggan_1690_-_R_-_slpl_ste02048_merge.jpeg",
        alt: "Grabado a vista de pájaro de un colegio con patios, capilla gótica y jardines",
        caption:
          "Vista a vuelo de pájaro del Eton College grabada por David Loggan, 1690.",
        credit: PD,
        source: `${FILE}Eton_College_by_Loggan_1690_-_R_-_slpl_ste02048_merge.jpeg`,
      },
    ],
    "1660-published": [
      {
        src: `${UPLOAD}3/31/Boyle_air_pump.jpg`,
        alt: "Grabado de una gran esfera de vidrio montada sobre un cilindro con manivela y soporte de madera",
        caption:
          "La bomba de vacío de Boyle, grabado de New Experiments Touching the Spring of the Air (ed. 1661).",
        credit: PD,
        source: `${FILE}Boyle_air_pump.jpg`,
      },
    ],
    "1661-published": [
      {
        src:
          `${UPLOAD}thumb/d/db/Sceptical_chymist_1661_Boyle_Title_page_AQ18_%283%29.jpg/` +
          "1280px-Sceptical_chymist_1661_Boyle_Title_page_AQ18_%283%29.jpg",
        alt: "Portada impresa en inglés de un libro antiguo con el título The Sceptical Chymist",
        caption: "Portada de The Sceptical Chymist, 1661.",
        credit: PD,
        source: `${FILE}Sceptical_chymist_1661_Boyle_Title_page_AQ18_(3).jpg`,
      },
    ],
  },
  epilogue: {
    denomination: {
      label: "Anglicano",
      reference: {
        title:
          "Thomas Birch, «The Life of the Honourable Robert Boyle», en The Works of the Honourable Robert " +
          "Boyle, vol. 1 (Londres, 1744)",
        url: "https://archive.org/stream/boyleworks01/boyleworks01_djvu.txt",
        quote: "difcipline of the church of England, yet without that",
      },
    },
    reflection: [
      "Decimocuarto hijo de uno de los hombres más ricos de su época, Boyle creció lejos de sus padres, " +
        "perdió pronto a su madre y a los doce años salió de viaje por Europa. Una noche de verano en Ginebra, " +
        "despertado por una tormenta que tomó por el día del juicio, prometió que, si sobrevivía, viviría con " +
        "más piedad; desde entonces fechó su *conversión*. Estaba en Florencia cuando murió Galileo, y quedó " +
        "varado en el extranjero cuando la rebelión irlandesa consumió la fortuna familiar.",
      "Su vida recuerda a la de *Jacob*, que lejos de casa hizo voto en Betel: si Dios lo guardaba en el " +
        "camino, Jehová sería su Dios (Génesis 28:20–21). Boyle vio en el estudio de la naturaleza un deber " +
        "religioso, rechazó presidir la Royal Society por no poder jurar en conciencia y dejó en su testamento " +
        "unas conferencias para defender la fe cristiana. Murió una semana después de su hermana Katherine, " +
        "con quien había vivido más de veinte años.",
    ],
    verse: {
      text:
        "Porque desde la creación del mundo las cualidades invisibles de Dios, es decir, su eterno poder y su " +
        "naturaleza divina, se perciben claramente a través de lo que él creó, de modo que nadie tiene " +
        "excusa.",
      citation: "Romanos 1:20",
      translation: NVI,
    },
  },
  detail: {
    biography: [
      "Robert Boyle nació en 1627 en Lismore (Irlanda), el decimocuarto de los quince hijos de Richard Boyle, conde " +
        "de Cork, uno de los hombres más ricos de su tiempo. Estudió en Eton desde los ocho años y luego viajó por " +
        "Europa con un tutor; vivía en Florencia cuando murió Galileo, en 1642.",
      "Hacia 1654–1656 se instaló en Oxford y se unió al grupo de John Wilkins. Nunca tuvo un cargo universitario. " +
        "Con su ayudante Robert Hooke construyó una bomba de vacío, y en 1660 fue uno de los fundadores de la " +
        "Royal Society.",
      "Desde 1668 vivió en Londres en casa de su hermana Katherine, lady Ranelagh. Murió apenas una semana después " +
        "que ella, a fines de diciembre de 1691, y fue enterrado en St Martin-in-the-Fields.",
    ],
    contributions: [
      {
        text:
          "Con la bomba de vacío mostró que el sonido no se propaga en el vacío y que tanto la llama como la " +
          "vida necesitan aire (1660).",
        reference: {
          ...boyleMacTutor,
          quote: "he had proved that flame required air as did life",
        },
      },
      {
        text:
          "En 1662 publicó la ley que lleva su nombre: a temperatura constante, la presión de un gas y su " +
          "volumen son inversamente proporcionales.",
        reference: {
          ...boyleMacTutor,
          quote: "which relates volume and pressure in a gas",
        },
      },
      {
        text:
          "En El químico escéptico (1661) cuestionó tanto los cuatro elementos de Aristóteles como los tres " +
          "principios de los alquimistas, y propuso que la materia está hecha de pequeñas partículas.",
        reference: {
          ...boyleSceptical,
          quote: "actually divided into little Particles of several sizes",
        },
      },
      {
        text:
          "Defendió el método experimental, que a comienzos del siglo XVIII se volvió la forma dominante de " +
          "estudiar la naturaleza; por eso se lo llama «padre de la filosofía experimental».",
        reference: {
          ...boyleSep,
          quote: "often called the father of experimental philosophy",
        },
      },
    ],
    faith: [
      {
        text:
          "Era anglicano. Siendo adolescente, en Ginebra, una tormenta nocturna le hizo creer que llegaba el día " +
          "del juicio; prometió vivir de un modo «más religioso y vigilante» y, según escribió, desde ese día fechó " +
          "su conversión (traducción propia).",
        reference: {
          ...boyleWorks,
          quote: "that from that day he dated his converfion",
        },
      },
      {
        text:
          "En El virtuoso cristiano (1690) defendió que «una gran estima por la experiencia y una alta " +
          "veneración por la religión» son compatibles en una misma persona (traducción propia).",
        reference: {
          ...boyleSep,
          quote:
            "a great Esteem of Experience, and a high Veneration for Religion",
        },
      },
      {
        text:
          "Escribió que cuantas más cosas maravillosas se descubren en las obras de la naturaleza, más pruebas " +
          "se encuentran de que hay un Dios (traducción propia).",
        reference: {
          ...boyleVirtuoso,
          quote: "the more auxiliary proofs he meets with to eftablifh",
        },
      },
      {
        text:
          "En su testamento financió sermones anuales en defensa del cristianismo frente a los incrédulos, " +
          "«sin descender a las controversias que hay entre cristianos»: las Conferencias Boyle (traducción propia).",
        reference: {
          ...boyleWorks,
          quote:
            "not defcending lower to any controverfies, that are among Christians",
        },
      },
    ],
    controversies: [],
  },
};

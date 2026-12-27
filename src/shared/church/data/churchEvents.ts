import { ChurchEventListSchema, type ChurchEvent } from "../types.js";

export const churchEvents: ChurchEvent[] = ChurchEventListSchema.parse([
  {
    start: 1517,
    title: "Lutero publica las 95 tesis",
    denominations: ["lutheran", "catholic"],
    summary:
      "Martín Lutero cuestiona la venta de indulgencias en Wittenberg; el debate desencadena la Reforma protestante.",
    source: {
      title: "Wikipedia: Ninety-five Theses",
      url: "https://en.wikipedia.org/wiki/Ninety-five_Theses",
      quote:
        "The Theses are retrospectively considered to have launched the Protestant Reformation and the " +
        "birth of Protestantism",
    },
  },
  {
    start: 1530,
    title: "Confesión de Augsburgo",
    denominations: ["lutheran"],
    summary:
      "Melanchthon redacta la declaración de fe que los príncipes luteranos presentan a Carlos V; sigue " +
      "siendo el credo central luterano.",
    source: {
      title: "Wikipedia: Augsburg Confession",
      url: "https://en.wikipedia.org/wiki/Augsburg_Confession",
      quote:
        "is the primary confession of faith of the Lutheran Church and one of the most important " +
        "documents of the Protestant Reformation",
    },
  },
  {
    start: 1534,
    title: "Acta de Supremacía: nace la Iglesia de Inglaterra",
    denominations: ["anglican", "catholic"],
    summary:
      "El Parlamento declara a Enrique VIII cabeza suprema de la Iglesia en Inglaterra, rompiendo con Roma.",
    source: {
      title: "Wikipedia: Acts of Supremacy",
      url: "https://en.wikipedia.org/wiki/Acts_of_Supremacy",
      quote:
        "The 1534 act declared King Henry VIII and his successors as the Supreme Head of the Church, " +
        "replacing the Pope.",
    },
  },
  {
    start: 1545,
    end: 1563,
    title: "Concilio de Trento",
    denominations: ["catholic"],
    summary:
      "Concilio de la Reforma católica: fija doctrina sobre Escritura, justificación y sacramentos, y reforma el clero.",
    source: {
      title: "Wikipedia: Council of Trent",
      url: "https://en.wikipedia.org/wiki/Council_of_Trent",
      quote:
        "The council issued key statements and clarifications of the Catholic Church's doctrine and " +
        "teachings, including scripture, the biblical canon, sacred tradition, original sin, " +
        "justification",
    },
  },
  {
    start: 1549,
    title: "Primer Libro de Oración Común",
    denominations: ["anglican"],
    summary:
      "Thomas Cranmer publica la liturgia en inglés que dará forma al culto anglicano.",
    source: {
      title: "Wikipedia: Book of Common Prayer",
      url: "https://en.wikipedia.org/wiki/Book_of_Common_Prayer",
      quote:
        "The 1549 work was the first prayer book to include the complete forms of service for daily and " +
        "Sunday worship in English.",
    },
  },
  {
    start: 1555,
    title: "Paz de Augsburgo",
    denominations: ["lutheran", "catholic"],
    summary:
      "Reconoce el luteranismo en el Imperio: cada príncipe elige la confesión de su territorio (cuius regio, eius religio).",
    source: {
      title: "Wikipedia: Peace of Augsburg",
      url: "https://en.wikipedia.org/wiki/Peace_of_Augsburg",
      quote:
        "allowing rulers to choose either Lutheranism or Roman Catholicism as the official confession of " +
        "their state",
    },
  },
  {
    start: 1559,
    title: "Primer Índice de libros prohibidos",
    denominations: ["catholic"],
    summary:
      "Pablo IV promulga el primer Índice romano; tras Trento, en 1571, se crea una Congregación dedicada a mantenerlo.",
    source: {
      title: "Wikipedia: Index Librorum Prohibitorum",
      url: "https://en.wikipedia.org/wiki/Index_Librorum_Prohibitorum",
      quote:
        "In 1571, a special congregation was created, the Sacred Congregation of the Index",
    },
  },
  {
    start: 1560,
    title: "Reforma escocesa y Confesión Escocesa",
    denominations: ["presbyterian"],
    summary:
      "El Parlamento escocés adopta la confesión redactada por John Knox y rompe con Roma; nace la Iglesia " +
      "de Escocia reformada.",
    source: {
      title: "Wikipedia: Scots Confession",
      url: "https://en.wikipedia.org/wiki/Scots_Confession",
      quote:
        "In August 1560 the Parliament of Scotland agreed to reform the religion of the country.",
    },
  },
  {
    start: 1571,
    title: "Los 39 Artículos anglicanos",
    denominations: ["anglican"],
    summary:
      "Iniciados por la Convocación de 1563 y fijados en 1571, definen la doctrina de la Iglesia de Inglaterra.",
    source: {
      title: "Wikipedia: Thirty-nine Articles",
      url: "https://en.wikipedia.org/wiki/Thirty-nine_Articles",
      quote:
        "the Thirty-nine Articles of Religion were initiated by the Convocation of 1563, under the " +
        "direction of Matthew Parker, the Archbishop of Canterbury.",
    },
  },
  {
    start: 1577,
    title: "Fórmula de Concordia",
    denominations: ["lutheran"],
    summary:
      "Declaración de fe que unifica al luteranismo; en 1580 se integra en el Libro de Concordia.",
    source: {
      title: "Wikipedia: Formula of Concord",
      url: "https://en.wikipedia.org/wiki/Formula_of_Concord",
      quote:
        "The promulgation and subscription of this document was a major factor in the unification and " +
        "preservation of Lutheranism.",
    },
  },
  {
    start: 1582,
    title: "Calendario gregoriano",
    denominations: ["catholic"],
    summary:
      "Gregorio XIII reforma el calendario juliano con cálculos astronómicos; los países protestantes tardan en adoptarlo.",
    source: {
      title: "Wikipedia: Gregorian calendar",
      url: "https://en.wikipedia.org/wiki/Gregorian_calendar",
      quote:
        "Many Protestant countries initially objected to adopting a Catholic innovation",
    },
  },
  {
    start: 1600,
    title: "Giordano Bruno es quemado en Roma",
    denominations: ["catholic"],
    summary:
      "Condenado por la Inquisición por herejías teológicas; su cosmología de mundos infinitos formó parte del proceso.",
    source: {
      title: "Wikipedia: Giordano Bruno",
      url: "https://en.wikipedia.org/wiki/Giordano_Bruno",
      quote:
        "Bruno was tried for heresy by the Roman Inquisition on charges of denial of several core " +
        "Catholic doctrines, including eternal damnation, the Trinity, the deity of Christ",
    },
  },
  {
    start: 1616,
    title: "Decreto contra el copernicanismo",
    denominations: ["catholic"],
    summary:
      "La Congregación del Índice suspende el libro de Copérnico «hasta ser corregido» y declara contraria " +
      "a la Escritura la movilidad de la Tierra.",
    source: {
      title: "Wikipedia: Galileo affair",
      url: "https://en.wikipedia.org/wiki/Galileo_affair",
      quote:
        "ordered that Foscarini's Letter be banned, and Copernicus' De revolutionibus suspended until " +
        "corrected",
    },
  },
  {
    start: 1618,
    end: 1648,
    title: "Guerra de los Treinta Años",
    denominations: ["catholic", "lutheran"],
    summary:
      "Guerra europea de raíz religiosa entre estados católicos y protestantes; termina con la Paz de Westfalia.",
    source: {
      title: "Wikipedia: Thirty Years' War",
      url: "https://en.wikipedia.org/wiki/Thirty_Years%27_War",
      quote:
        "Fighting ended with the 1648 Peace of Westphalia, whose terms included greater autonomy for " +
        "states like Electorate of Bavaria",
    },
  },
  {
    start: 1633,
    title: "Proceso de Galileo",
    denominations: ["catholic"],
    summary:
      "La Inquisición romana condena a Galileo por «vehementemente sospechoso de herejía» y lo obliga a abjurar.",
    source: {
      title: "Wikipedia: Galileo affair",
      url: "https://en.wikipedia.org/wiki/Galileo_affair",
      quote:
        'the Roman Inquisition tried Galileo in 1633 and found him "vehemently suspect of heresy", ' +
        "sentencing him to house arrest",
    },
  },
  {
    start: 1638,
    title: "Pacto Nacional escocés",
    denominations: ["presbyterian"],
    summary:
      "Los escoceses se comprometen a defender la Iglesia reformada frente a la liturgia impuesta por Carlos I.",
    source: {
      title: "Wikipedia: National Covenant",
      url: "https://en.wikipedia.org/wiki/National_Covenant",
      quote:
        "was an agreement signed by many people of Scotland during 1638, opposing the proposed Laudian " +
        "reforms of the Church of Scotland (also known as the Kirk) by King Charles I",
    },
  },
  {
    start: 1646,
    title: "Confesión de Westminster",
    denominations: ["presbyterian"],
    summary:
      "La Asamblea de Westminster completa la confesión, adoptada en 1647 por la Iglesia de Escocia como norma de fe.",
    source: {
      title: "Wikipedia: Westminster Confession of Faith",
      url: "https://en.wikipedia.org/wiki/Westminster_Confession_of_Faith",
      quote:
        "The Church of Scotland adopted the document, without amendment, in 1647",
    },
  },
  {
    start: 1653,
    title: "Inocencio X condena las cinco proposiciones jansenistas",
    denominations: ["catholic"],
    summary:
      "La bula Cum occasione abre la controversia en la que Pascal defenderá a Port-Royal en sus Provinciales.",
    source: {
      title: "Wikipedia: Cum occasione",
      url: "https://en.wikipedia.org/wiki/Cum_occasione",
      quote:
        "is an apostolic constitution in the form of a papal bull promulgated by Pope Innocent X in 1653 " +
        "which condemned five propositions said to have been found in Cornelius Jansen's Augustinus as " +
        "heretical",
    },
  },
  {
    start: 1662,
    title: "Libro de Oración Común y Acta de Uniformidad",
    denominations: ["anglican"],
    summary:
      "Tras la Restauración se impone la liturgia de 1662; unos dos mil clérigos disidentes pierden sus parroquias.",
    source: {
      title: "Wikipedia: Act of Uniformity 1662",
      url: "https://en.wikipedia.org/wiki/Act_of_Uniformity_1662",
      quote:
        "over 2,000 clergymen refused to take the oath and were expelled from the Church of England in " +
        "what became known as the Great Ejection of 1662",
    },
  },
  {
    start: 1713,
    title: "Bula Unigenitus contra el jansenismo",
    denominations: ["catholic"],
    summary:
      "Clemente XI condena 101 proposiciones de Pasquier Quesnel, golpe decisivo contra el jansenismo.",
    source: {
      title: "Wikipedia: Unigenitus",
      url: "https://en.wikipedia.org/wiki/Unigenitus",
      quote: "Unigenitus censured 101 propositions of Pasquier Quesnel",
    },
  },
  {
    start: 1730,
    title: "John Glas es depuesto: nacen las iglesias glasitas",
    denominations: ["sandemanian", "presbyterian"],
    summary:
      "La Iglesia de Escocia depone a Glas por rechazar las iglesias nacionales; su yerno Robert Sandeman " +
      "difundirá el movimiento.",
    source: {
      title: "Wikipedia: John Glas",
      url: "https://en.wikipedia.org/wiki/John_Glas",
      quote:
        "For these opinions he was in 1728 suspended from his ministerial functions, and finally deposed " +
        "in 1730",
    },
  },
  {
    start: 1817,
    title: "Unión prusiana de iglesias",
    denominations: ["lutheran"],
    summary:
      "Federico Guillermo III une luteranos y reformados en una sola iglesia de Prusia; los «viejos luteranos» se resisten.",
    source: {
      title: "Wikipedia: Prussian Union of Churches",
      url: "https://en.wikipedia.org/wiki/Prussian_Union_of_Churches",
      quote:
        "emerged in 1817 from a series of decrees by Frederick William III of Prussia that united both " +
        "Lutheran and Reformed denominations",
    },
  },
  {
    start: 1833,
    title: "Movimiento de Oxford",
    denominations: ["anglican"],
    summary:
      "Keble, Newman y Pusey reivindican la herencia católica del anglicanismo, renovando su liturgia y teología.",
    source: {
      title: "Wikipedia: Oxford Movement",
      url: "https://en.wikipedia.org/wiki/Oxford_Movement",
      quote:
        "The movement, whose original devotees were mostly associated with the University of Oxford, " +
        "argued for the reinstatement of some older Christian traditions",
    },
  },
  {
    start: 1843,
    title: "La Disrupción en la Iglesia de Escocia",
    denominations: ["presbyterian"],
    summary:
      "Unos 474 de 1.200 ministros abandonan la Iglesia de Escocia por la injerencia civil y fundan la Iglesia Libre.",
    source: {
      title: "Wikipedia: Disruption of 1843",
      url: "https://en.wikipedia.org/wiki/Disruption_of_1843",
      quote:
        "474 of about 1,200 ministers left the Church of Scotland for the Free Church.",
    },
  },
  {
    start: 1869,
    end: 1870,
    title: "Concilio Vaticano I",
    denominations: ["catholic"],
    summary:
      "Define la infalibilidad papal y, en Dei Filius, que fe y razón no pueden contradecirse.",
    source: {
      title: "Wikipedia: Dei Filius",
      url: "https://en.wikipedia.org/wiki/Dei_Filius",
      quote:
        "there can never be any real discrepancy between faith and reason, since the same God who " +
        "reveals mysteries and infuses faith has bestowed the light",
    },
  },
  {
    start: 1891,
    title: "León XIII refunda el Observatorio Vaticano",
    denominations: ["catholic"],
    summary:
      "El papa lo establece para mostrar que la Iglesia apoya la ciencia; participa en la Carte du Ciel.",
    source: {
      title: "Wikipedia: Vatican Observatory",
      url: "https://en.wikipedia.org/wiki/Vatican_Observatory",
      quote:
        "Pope Leo XIII formally re-founded the Specola Vaticana (Vatican Observatory) in 1891.",
    },
  },
  {
    start: 1929,
    title: "Reunificación de la Iglesia de Escocia",
    denominations: ["presbyterian"],
    summary:
      "La Iglesia de Escocia se une con la Iglesia Libre Unida, cerrando buena parte de la división de 1843.",
    source: {
      title: "Wikipedia: Church of Scotland",
      url: "https://en.wikipedia.org/wiki/Church_of_Scotland",
      quote:
        "the church was able to unite with the United Free Church of Scotland in 1929",
    },
  },
  {
    start: 1936,
    title: "Pío XI funda la Academia Pontificia de las Ciencias",
    denominations: ["catholic"],
    summary:
      "Heredera de la Accademia dei Lincei; Lemaître fue miembro fundador y la presidió desde 1960.",
    source: {
      title: "Wikipedia: Georges Lemaître",
      url: "https://en.wikipedia.org/wiki/Georges_Lema%C3%AEtre",
      quote:
        "He was elected a member of the Pontifical Academy of Sciences in 1936, and took an active role " +
        "there, serving as its president from March 1960 until his death.",
    },
  },
  {
    start: 1950,
    title: "Encíclica Humani generis",
    denominations: ["catholic"],
    summary:
      "Pío XII admite investigar la evolución del cuerpo humano, manteniendo la creación directa del alma.",
    source: {
      title: "Pío XII, Humani generis (vatican.va)",
      url: "https://www.vatican.va/content/pius-xii/en/encyclicals/documents/hf_p-xii_enc_12081950_humani-generis.html",
      quote:
        "as far as it inquires into the origin of the human body as coming from pre-existent and living " +
        "matter",
    },
  },
  {
    start: 1962,
    end: 1965,
    title: "Concilio Vaticano II",
    denominations: ["catholic"],
    summary:
      "Renueva liturgia y ecumenismo; Gaudium et spes reconoce la legítima autonomía de la ciencia.",
    source: {
      title: "Concilio Vaticano II, Gaudium et spes (vatican.va)",
      url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651207_gaudium-et-spes_en.html",
      quote: "then it is entirely right to demand that autonomy.",
    },
  },
  {
    start: 1966,
    title: "Se suprime el Índice de libros prohibidos",
    denominations: ["catholic"],
    summary:
      "La Congregación para la Doctrina de la Fe declara que el Índice ya no tiene fuerza de ley eclesiástica.",
    source: {
      title: "Wikipedia: Index Librorum Prohibitorum",
      url: "https://en.wikipedia.org/wiki/Index_Librorum_Prohibitorum",
      quote:
        "no longer has the force of ecclesiastical law with the associated censures.",
    },
  },
  {
    start: 1992,
    title: "Juan Pablo II reconoce los errores del caso Galileo",
    denominations: ["catholic"],
    summary:
      "Ante la Academia Pontificia de las Ciencias cierra la comisión de estudio abierta en 1981.",
    source: {
      title:
        "Juan Pablo II, discurso a la Academia Pontificia de las Ciencias (vatican.va)",
      url:
        "https://www.vatican.va/content/john-paul-ii/fr/speeches/1992/october/" +
        "documents/hf_jp-ii_spe_19921031_accademia-scienze.html",
      quote:
        "Une commission d’étude a été constituée dans ce but le 3 juillet 1981",
    },
  },
  {
    start: 1999,
    title: "Declaración conjunta sobre la justificación",
    denominations: ["lutheran", "catholic"],
    summary:
      "La Federación Luterana Mundial y la Iglesia católica declaran superadas las condenas mutuas del " +
      "siglo XVI sobre la justificación.",
    source: {
      title: "Wikipedia: Joint Declaration on the Doctrine of Justification",
      url: "https://en.wikipedia.org/wiki/Joint_Declaration_on_the_Doctrine_of_Justification",
      quote:
        "the churches acknowledged that the condemnations set forth in the Lutheran Confessions do not " +
        "apply to the Catholic teaching",
    },
  },
]);

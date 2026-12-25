import { Field } from "../disciplinaryField.js";
import type { Scientist } from "../types.js";
import { ScientistCollection } from "../scientistCollection.js";
import {
  boyle,
  copernicus,
  faraday,
  galileo,
  kepler,
  lemaitre,
  maxwell,
  mendel,
  newton,
  pascal,
} from "./images/index.js";

function commons(file: string): string {
  return `Wikimedia Commons, File:${file}`;
}

const unsorted: Scientist[] = [
  {
    slug: "nicolas-copernico",
    personal: {
      name: "Nicolás Copérnico",
      born: 1473,
      died: 1543,
      field: Field.Astronomy,
      hook:
        "Huérfano de padre a los diez años y canónigo sin ser sacerdote, " +
        "tardó casi treinta años en publicar su idea.",
      portrait: {
        src: copernicus,
        alt: "Retrato de Nicolás Copérnico",
        attribution: commons("Nikolaus_Kopernikus_MOT.jpg"),
      },
    },
    references: {
      scientific: [
        {
          title:
            "Sheila Rabin, Nicolaus Copernicus (Stanford Encyclopedia of Philosophy, 2023)",
          url: "https://plato.stanford.edu/entries/copernicus/",
          quote:
            "Copernicus decided that he could achieve his goal only through a heliocentric model",
        },
      ],
      faith: [
        {
          title:
            "J. J. O'Connor y E. F. Robertson, Nicolaus Copernicus (MacTutor, University of St Andrews, 2002)",
          url: "https://mathshistory.st-andrews.ac.uk/Biographies/Copernicus/",
          quote:
            "his uncle put his name forward for the position of canon at Frauenburg Cathedral",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: false },
  },
  {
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
    references: {
      scientific: [
        {
          title:
            "Albert Van Helden, Johannes Kepler (The Galileo Project, Rice University, 1995)",
          url: "http://galileo.rice.edu/sci/kepler.html",
          quote:
            "planets move in elliptical orbits with the sun as one of the foci",
        },
      ],
      faith: [
        {
          title:
            "Quotations by Johannes Kepler, trad. J. V. Field (MacTutor, University of St Andrews)",
          url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/quotations/",
          quote: "Geometry is one and eternal shining in the mind of God",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: false },
  },
  {
    slug: "galileo-galilei",
    personal: {
      name: "Galileo Galilei",
      born: 1564,
      died: 1642,
      field: Field.Astronomy,
      hook: "Pensó en ser monje, pulió sus propias lentes y acabó ciego, confinado en una villa junto a Florencia.",
      portrait: {
        src: galileo,
        alt: "Retrato de Galileo Galilei",
        attribution: commons("Galileo_Galilei_(1564-1642)_RMG_BHC2700.tiff"),
      },
    },
    references: {
      scientific: [
        {
          title:
            "Albert Van Helden, Chronology of Galileo's Life (The Galileo Project, Rice University, 1995)",
          url: "http://galileo.rice.edu/chron/galileo.html",
          quote:
            "Galileo duplicates the invention and makes a three-powered telescope",
        },
      ],
      faith: [
        {
          title:
            "Galileo Galilei, Letter to the Grand Duchess Christina, trad. Stillman Drake (Inters.org)",
          url: "https://inters.org/galilei-madame-christina-Lorraine",
          quote:
            "we need not have an extraordinary esteem for the passages of holy Scripture",
        },
      ],
    },
    controversies: [
      {
        title: "El proceso de 1633",
        summary:
          "En 1633 fue hallado «vehementemente sospechoso de herejía» y confinado en su villa; leer su caso " +
          "como una guerra entre ciencia y fe es una interpretación posterior.",
        references: [
          {
            title:
              "David Marshall Miller, Galileo Galilei (Stanford Encyclopedia of Philosophy, 2025)",
            url: "https://plato.stanford.edu/entries/galileo/",
            quote: "I have been judged vehemently suspect of heresy",
          },
        ],
      },
    ],
    editorial: { verified: true, featured: true },
  },
  {
    slug: "blaise-pascal",
    personal: {
      name: "Blaise Pascal",
      born: 1623,
      died: 1662,
      field: Field.Mathematics,
      hook: "Una noche de 1654 escribió «Fuego» en un papel y lo llevó cosido a su ropa hasta la muerte.",
      portrait: {
        src: pascal,
        alt: "Retrato de Blaise Pascal",
        attribution: commons("Blaise_Pascal_Versailles,_circa_1690.JPG"),
      },
    },
    references: {
      scientific: [
        {
          title:
            "J. J. O'Connor y E. F. Robertson, Blaise Pascal (MacTutor, University of St Andrews, 1996)",
          url: "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/",
          quote:
            "In August of 1648 Pascal observed that the pressure of the atmosphere",
        },
      ],
      faith: [
        {
          title:
            "Blaise Pascal, Pensées, trad. W. F. Trotter (Dutton, 1958; Project Gutenberg)",
          url: "https://www.gutenberg.org/cache/epub/18269/pg18269-images.html",
          quote: "the God of Christians, is a God of love",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: false },
  },
  {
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
    references: {
      scientific: [
        {
          title:
            "Robert Boyle, The Sceptical Chymist (J. Cadwell para J. Crooke, 1661; Project Gutenberg)",
          url: "https://www.gutenberg.org/cache/epub/22914/pg22914-images.html",
          quote: "Illustrate the Doctrine of the Elements",
        },
      ],
      faith: [
        {
          title:
            "Robert Boyle, The Christian Virtuoso (Works, vol. 5, 1744; Internet Archive)",
          url: "https://archive.org/stream/boyleworks05/boyleworks05_djvu.txt",
          quote:
            "for the encouragement of the printing that part of the holy Scriptures",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: false },
  },
  {
    slug: "isaac-newton",
    personal: {
      name: "Isaac Newton",
      born: 1643,
      died: 1727,
      field: Field.Physics,
      hook: "Nació tan pequeño que habría cabido en una jarra. De joven escribió a Dios la lista de sus pecados.",
      portrait: {
        src: newton,
        alt: "Retrato de Isaac Newton",
        attribution: commons(
          "Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg",
        ),
      },
    },
    references: {
      scientific: [
        {
          title:
            "J. J. O'Connor y E. F. Robertson, Isaac Newton (MacTutor, University of St Andrews)",
          url: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/",
          quote: "which culminated in the theory of universal gravitation",
        },
      ],
      faith: [
        {
          title:
            "Isaac Newton, General Scholium, trad. Andrew Motte (1729; The Newton Project)",
          url: "https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00056",
          quote: "he is wont to be called Lord God",
        },
      ],
    },
    controversies: [
      {
        title: "Sus creencias antitrinitarias",
        summary:
          "Creyente devoto en Dios y en la Escritura, rechazaba en secreto la doctrina de la Trinidad.",
        references: [
          {
            title:
              "The Newton Project, Newton's Life and Work at a Glance (University of Oxford)",
            url: "https://www.newtonproject.ox.ac.uk/his-life-and-work-at-a-glance",
            quote:
              "the doctrine of the Trinity is a heretical error introduced in the 4th century AD",
          },
        ],
      },
    ],
    editorial: { verified: true, featured: true },
  },
  {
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
    references: {
      scientific: [
        {
          title:
            "Michael Faraday, Experimental Researches in Electricity, vol. 1 (1839; Project Gutenberg)",
          url: "https://www.gutenberg.org/cache/epub/14986/pg14986-images.html",
          quote: "Evolution of Electricity from Magnetism",
        },
      ],
      faith: [
        {
          title:
            "Silvanus P. Thompson, Michael Faraday, His Life and Work (Cassell, 1898; Project Gutenberg)",
          url: "https://www.gutenberg.org/cache/epub/65735/pg65735-images.html",
          quote:
            "Faraday made his profession of faith before the Sandemanian church",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: false },
  },
  {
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
    references: {
      scientific: [
        {
          title:
            "Gregor Mendel, Experiments in Plant Hybridization, trad. Druery y Bateson (MendelWeb, 1901)",
          url: "http://www.mendelweb.org/Mendel.html",
          quote:
            "The striking regularity with which the same hybrid forms always reappeared",
        },
      ],
      faith: [
        {
          title:
            "Daniel L. Hartl, Gregor Johann Mendel: From peasant to priest, pedagogue, and prelate (PNAS, 2022)",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9335201/",
          quote: "Gregor Mendel was an Augustinian priest",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: true },
  },
  {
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
    references: {
      scientific: [
        {
          title:
            "James Clerk Maxwell Foundation, Who was James Clerk Maxwell? (clerkmaxwellfoundation.org)",
          url: "https://www.clerkmaxwellfoundation.org/html/about_maxwell.html",
          quote: "Maxwell's discovery of the laws of the electromagnetic field",
        },
      ],
      faith: [
        {
          title:
            "Lewis Campbell y William Garnett, The Life of James Clerk Maxwell (Macmillan, 1882)",
          url: "https://archive.org/stream/lifeofjamesclerk00campuoft/lifeofjamesclerk00campuoft_djvu.txt",
          quote: "Almighty God, who hast created man in Thine own image",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: false },
  },
  {
    slug: "georges-lemaitre",
    personal: {
      name: "Georges Lemaître",
      born: 1894,
      died: 1966,
      field: Field.Cosmology,
      hook: "Soldado en las trincheras, sacerdote después. A Einstein, su gran idea le pareció «abominable».",
      portrait: {
        src: lemaitre,
        alt: "Fotografía de Georges Lemaître",
        attribution: commons("GLemaitre30.jpg"),
      },
    },
    references: {
      scientific: [
        {
          title:
            "Jean-Pierre Luminet, Editorial note to 'A Homogeneous Universe…' (Gen. Rel. Grav., 2013)",
          url: "https://arxiv.org/html/1305.6470",
          quote: "Lemaître was able to connect the expansion of space",
        },
      ],
      faith: [
        {
          title:
            "Archives Georges Lemaître, Qui était Georges Lemaître ? (UCLouvain, IRMP)",
          url:
            "https://uclouvain.be/system/files/uclouvain_assetmanager/groups/cms-editors-irmp/" +
            "Qui%20e%CC%81tait%20Georges%20Lemaitre.pdf",
          quote: "il entre au séminaire de Malines et est ordonné prêtre",
        },
      ],
    },
    controversies: [],
    editorial: { verified: true, featured: true },
  },
];

export const scientists = new ScientistCollection(unsorted);

// Modifie ce fichier pour raconter ton voyage — textes, dates, photos.
function img(path, caption = "") {
  return { src: `images/${path}`, caption: caption || path.split("/").pop() };
}

const tripData = {
  eyebrow: "Voyage 2025",
  title: "Hélo en Asie",
  subtitle: "Un carnet de voyage à partager avec ma famille",
  heroImage: "images/photo de couverture.jpg.jpg",
  intro:
    "Chers proches — je vous emmène avec moi à travers l'Asie. Ce site grandit au fil de mes déplacements : " +
    "cliquez sur un pays, puis sur une ville, pour découvrir l'histoire du lieu, mes photos, mes ressentis, " +
    "et parfois un carnet plus artistique. Laissez-moi un mot en bas de chaque destination — j'ai hâte de vous lire.",

  countries: [
    {
      id: "taiwan",
      name: "Taïwan",
      date: "Mars – Mai 2025",
      lat: 23.7,
      lng: 121.0,
      bounds: [[21.8, 119.5], [25.4, 122.1]],
      history:
        "Île aux mille visages, entre montagnes brumeuses, temples anciens et villes futuristes. " +
        "Mon aventure taïwanaise commence ici — cliquez sur une ville pour entrer dans le récit.",
      cities: [
        {
          id: "hsinchu",
          name: "Hsinchu",
          date: "Mars – Avril 2025",
          lat: 24.8138,
          lng: 120.9675,
          history:
            "Hsinchu, la ville du vent et des puces. C'est ici que je me suis installée, " +
            "entre marchés nocturnes, temples et collines verdoyantes.",
          feelings:
            "Une ville qui ne se laisse pas deviner tout de suite — il faut prendre le temps. " +
            "J'y ai trouvé mon rythme, mes repères, et des soirées BBQ inoubliables.",
          images: [
            img("hsinchu/IMG_0998.JPG", "Premiers pas à Hsinchu"),
            img("hsinchu/IMG_7199.JPG", "Balade en ville"),
            img("hsinchu/IMG_7208.jpg.jpg", "Lumière du soir"),
            img("hsinchu/IMG_8701 2.jpg.jpg", "Un moment suspendu"),
          ],
          artistic: {
            text: "Hsinchu m'a appris la lenteur — à observer la brume sur les collines, à écouter le vent. " +
              "Ici je commence à dessiner, à noter, à peindre ce que les mots ne disent pas encore.",
            paintings: [],
          },
          focuses: [
            {
              id: "bbq",
              emoji: "🍖",
              title: "Focus BBQ",
              text:
                "Les soirées BBQ à Hsinchu sont devenues un rituel : la fumée, les rires, " +
                "les plats qui tournent sur le grill et les conversations qui s'étirent jusqu'à tard. " +
                "C'est simple, c'est chaleureux — et c'est exactement ce que j'avais envie de vous partager.",
              images: [
                img("hsinchu/BBQ/IMG_2407 4.JPG", "Le grill s'allume"),
                img("hsinchu/BBQ/IMG_5515 2.jpg.jpg", "Ambiance du soir"),
                img("hsinchu/BBQ/IMG_6418 3.JPG", "À table !"),
                img("hsinchu/BBQ/IMG_6423 3.JPG", "Un dernier pour la route"),
              ],
            },
          ],
        },
        {
          id: "tainan",
          name: "Tainan",
          date: "Avril 2025",
          lat: 22.9997,
          lng: 120.227,
          history:
            "Ancienne capitale de Taïwan, Tainan est une ville de temples, de ruelles et de douceur. " +
            "Chaque coin de rue raconte plusieurs siècles d'histoire.",
          feelings:
            "J'ai marché des heures sans but précis. Tainan se savoure à pied, " +
            "entre un bol de nouilles et un temple où le parfum d'encens flotte encore.",
          images: [
            img("tainan/tainan.JPG", "Tainan"),
            img("tainan/tiana.JPG", "Ruelles de Tainan"),
            img("tainan/IMG_5297 2.jpg", "Un matin calme"),
            img("tainan/IMG_5340.JPG", "Couleurs du sud"),
            img("tainan/EBEE687C-E5EF-417B-90D5-D0C57ED553E1.JPG", "Détails du quotidien"),
          ],
          artistic: {
            text: "Tainan, c'est l'ancien et le vivant qui coexistent. " +
              "J'ai envie de peindre ces façades usées par le temps, ces lanternes au crépuscule.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "kaohsiung",
          name: "Kaohsiung",
          date: "Avril 2025",
          lat: 22.6273,
          lng: 120.3014,
          history:
            "Grand port du sud, Kaohsiung mêle front de mer, art contemporain et marchés animés. " +
            "Une ville qui surprend par son énergie.",
          feelings:
            "Le port au coucher du soleil, les vélos le long du canal — " +
            "Kaohsiung m'a donné l'impression d'une ville qui avance sans oublier d'où elle vient.",
          images: [
            img("Gaoshung/15917a96-4ad5-4e02-936c-e1194aa98e28.JPG", "Kaohsiung"),
            img("Gaoshung/377d349c-3668-409b-9d0b-b3c8d7f3c1b6.JPG", "Le port"),
            img("Gaoshung/5a319bb5-6109-4583-88f0-269ff875c777.JPG", "Balade urbaine"),
            img("Gaoshung/IMG_3958.jpg.jpg", "Lumières du soir"),
            img("Gaoshung/be548b3d-8723-4c86-80dd-61ed4c4fc243.JPG", "Un instant capturé"),
          ],
          artistic: {
            text: "Les lignes du port, les reflets sur l'eau — Kaohsiung inspire des compositions graphiques, presque abstraites.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "taipei",
          name: "Taipei",
          date: "Avril 2025",
          lat: 25.033,
          lng: 121.5654,
          history:
            "Capitale vibrante, Taipei est un mélange de gratte-ciels, de temples et de marchés de nuit. " +
            "Une ville qui ne dort jamais vraiment.",
          feelings:
            "Vertigineuse et accueillante à la fois. J'ai monté en téléphérique, " +
            "perdu dans des marchés, et senti l'énergie d'une métropole asiatique à son plein.",
          images: [
            img("Taipei/taipei.jpg", "Taipei"),
            img("Taipei/5ad98123-e2fa-465e-9f37-dce99886cf5d.JPG", "Vue sur la ville"),
            img("Taipei/IMG_6182 2.jpg.jpg", "Rues animées"),
            img("Taipei/IMG_6207.jpg.jpg", "Un moment à Taipei"),
          ],
          artistic: {
            text: "Taipei en mouvement — je voudrais capturer cette foule, ces néons, cette pluie fine sur les trottoirs.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "jiufen",
          name: "Jiufen",
          date: "Avril 2025",
          lat: 25.1095,
          lng: 121.844,
          history:
            "Village perché sur la montagne, Jiufen est célèbre pour ses ruelles étroites, " +
            "ses lanternes rouges et ses thés — une ambiance unique.",
          feelings:
            "Comme un décor de film. La brume, les lumières, les escaliers sans fin — " +
            "Jiufen m'a fait sentir que j'étais entrée dans une autre époque.",
          images: [
            img("Jiufen/IMG_6016.jpg.jpg", "Jiufen dans la brume"),
            img("Jiufen/IMG_6091.jpg.jpg", "Lanternes rouges"),
            img("Jiufen/IMG_6097.jpg.jpg", "Ruelles étroites"),
            img("Jiufen/IMG_6102 2.jpg.jpg", "Vue sur la vallée"),
            img("Jiufen/IMG_6118 2.jpg.jpg", "Fin de journée"),
          ],
          artistic: {
            text: "Jiufen, c'est la lumière dorée sur les toits et le rouge des lanternes — " +
              "un tableau qui se dessine tout seul devant mes yeux.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "alishan",
          name: "Alishan",
          date: "Avril 2025",
          lat: 23.51,
          lng: 120.802,
          history:
            "Montagne mythique de Taïwan, Alishan est connue pour ses forêts de cyprès, " +
            "son chemin de fer et ses levers de soleil au-dessus des nuages.",
          feelings:
            "Le froid du matin, l'odeur des pins, le silence — Alishan m'a reconnectée à quelque chose de très simple et de très grand.",
          images: [
            img("Alishan/IMG_4385 2.jpg.jpg", "Forêt de cyprès"),
            img("Alishan/IMG_4442 2.jpg.jpg", "Au-dessus des nuages"),
          ],
          artistic: {
            text: "La brume d'Alishan — je voudrais la peindre en couches, comme si on pouvait la toucher.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "yilan",
          name: "Yilan",
          date: "Avril 2025",
          lat: 24.757,
          lng: 121.753,
          history:
            "Entre mer et montagnes, Yilan est une région verdoyante connue pour ses sources chaudes et ses paysages apaisants.",
          feelings:
            "Un souffle de nature après l'agitation des villes. Yilan m'a offert du calme, de l'eau chaude, et de longues promenades.",
          images: [
            img("Yilan/IMG_3712.JPG", "Yilan"),
            img("Yilan/IMG_6240 2.jpg.jpg", "Paysages verts"),
            img("Yilan/IMG_6261.jpg.jpg", "Un matin tranquille"),
            img("Yilan/60b8e3c3-7f88-4e76-93c5-0c18e14fbe53.jpg.jpg", "Nature et lumière"),
          ],
          artistic: {
            text: "Le vert de Yilan — une couleur que je n'avais jamais vue avec autant de nuances.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "lambai",
          name: "Lambai Island",
          date: "Avril 2025",
          lat: 22.339,
          lng: 120.372,
          history:
            "Petite île au large de Kaohsiung, Lambai (Xiaoliuqiu) est un paradis de corail, de tortues marines et d'eau turquoise.",
          feelings:
            "Sable, soleil, masque et tuba — une parenthèse enchantée. " +
            "J'ai nagé avec des tortues et je n'oublierai pas ce bleu.",
          images: [
            img("Lambai Island/f1d7f871-f668-4856-9914-17af5428c1f8.JPG", "L'île"),
            img("Lambai Island/IMG_6670.jpg.jpg", "Eau turquoise"),
            img("Lambai Island/IMG_6709.jpg.jpg", "Plage"),
            img("Lambai Island/IMG_6726.jpg.jpg", "Coucher de soleil"),
          ],
          artistic: {
            text: "Le bleu de Lambai — impossible à reproduire exactement, mais je veux essayer.",
            paintings: [],
          },
          focuses: [],
        },
      ],
    },
    {
      id: "philippines",
      name: "Philippines",
      date: "Mai 2025",
      lat: 12.0,
      lng: 122.0,
      bounds: [[11.5, 119.5], [12.5, 120.5]],
      history:
        "Archipel de rêve — eau cristalline, îles sauvages, sourires chaleureux. " +
        "Mes Philippines commencent à Coron.",
      cities: [
        {
          id: "coron",
          name: "Coron",
          date: "Mai 2025",
          lat: 12.005,
          lng: 120.204,
          history:
            "Coron, dans l'archipel de Palawan, est célèbre pour ses lacs aux eaux turquoise, " +
            "ses falaises de calcaire et ses épaves de la Seconde Guerre mondiale.",
          feelings:
            "Chaque île est un monde. Kayak, snorkeling, silence — Coron m'a fait sentir toute petite face à l'immensité du monde.",
          images: [
            img("Philipines/philipines.jpg.jpg", "Coron"),
            img("Philipines/IMG_0211.JPG", "Les îles"),
            img("Philipines/IMG_0469.JPG", "Eau turquoise"),
            img("Philipines/IMG_0482.JPG", "Falaises de calcaire"),
            img("Philipines/013B071E-6EC7-4AF0-BB64-32CFDDD8F005.JPG", "Un matin sur l'eau"),
            img("Philipines/95b7adec-2caf-42e6-9697-407bad4de58d.JPG", "Aventures en mer"),
          ],
          artistic: {
            text: "Coron — des formes de rochers qui semblent flotter, une mer d'un bleu irréel. " +
              "Mon carnet de croquis déborde.",
            paintings: [],
          },
          focuses: [],
        },
      ],
    },
  ],

  annexes: [
    {
      id: "people",
      emoji: "🤝",
      title: "Personnes rencontrées",
      intro:
        "Des rencontres qui font le voyage — hôtes, passants, amis de passage. " +
        "Cliquez pour découvrir les visages et les histoires qui m'ont marquée.",
      entries: [
        {
          name: "À compléter",
          text: "Ajoutez ici les personnes que vous avez rencontrées — un prénom, un souvenir, une photo si vous le souhaitez.",
          image: null,
        },
      ],
    },
    {
      id: "courses",
      emoji: "📚",
      title: "Mes cours",
      intro:
        "Mes apprentissages sur place — langue, cuisine, artisanat. " +
        "Un espace pour partager ce que j'apprends en chemin.",
      entries: [
        {
          name: "Cours de mandarin",
          text: "Chaque jour un peu de vocabulaire, des gestes, des rires quand je me trompe de ton. À compléter avec vos notes !",
          image: null,
        },
      ],
    },
  ],
};

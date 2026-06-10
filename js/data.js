// Modifie ce fichier pour raconter ton voyage — textes, dates, photos.
function img(path, caption = "") {
  return { src: `images/${path}`, caption: caption || path.split("/").pop() };
}

const tripData = {
  eyebrow: "Voyage 2025",
  title: "Hélo en Asie",
  subtitle: "Un carnet de voyage à partager avec ma famille",
  heroImage: "images/photo de couverture.jpg",
  intro:
    "Je vous présente mon voyage en Asie à travers ce site internet que j’ai codé à l’aide de tous les ingénieurs qui m’entourent sur le campus à Hsinchu, parc industriel des semi-conducteurs à Taiwan. J’ai décidé de tirer à profit cette particularité de mon échange qui n’était pas prévu : je suis la seule étudiante en commerce. Et à défaut d’être moquée car mes études leur semblent futiles (je ne leur en veux pas ils n’ont pas tord), je sais maintenant créer avec site (avec l’ai vous n’êtes pas dupes). C’est un exercice intéressant qui me permet de vous partager mon voyage d’une manière nouvelle au gré de ma créativité.",

  countries: [
    {
      id: "taiwan",
      name: "Taïwan",
      date: "Février – Juin 2025",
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
          date: "20 février au 23 juin 2025",
          lat: 24.8138,
          lng: 120.9675,
          history:
            "Hsinchu, la ville du vent, abrite le parc industriel des semi-conducteurs, leader mondial de la technologie, ainsi que l'université nationale NYCU où j'effectue mon échange universitaire.",
          feelings:
            "Arrivée le 20 février 2025 à 7h00. Je vais loger à Hsinchu pour les 5 premiers mois. Notamment avec ma coloc, Aimee qui vient de Chine, Xi’an. Une colocation géniale et le début d'une vie quotidienne passionnante au milieu de ce grand campus technologique !",
          images: [
            img("hsinchu/IMG_0998.JPG", "Premiers pas à Hsinchu"),
            img("hsinchu/IMG_7199.JPG", "Balade en ville"),
            img("hsinchu/IMG_7208.jpg", "Lumière du soir"),
            img("hsinchu/IMG_8701 2.jpg", "Un moment suspendu"),
            img("hsinchu/IMG_3620 2.jpg", "Sur le campus"),
            img("hsinchu/IMG_5400.jpg", "Les environs verdoyants"),
          ],
          artistic: {
            text: "Hsinchu m'a appris la lenteur — à observer la brume sur les collines, à écouter le vent. " +
              "Ici je commence à dessiner, à noter, à peindre ce que les mots ne disent pas encore.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "pingxi",
          name: "Pingxi",
          date: "27 février 2025",
          lat: 25.0261,
          lng: 121.7397,
          history:
            "Pingxi est un district montagneux historique célèbre pour ses voies ferrées pittoresques et pour son traditionnel festival des lanternes célestes. Les gens y écrivent leurs souhaits sur des lanternes en papier avant de les envoyer s'élever dans la nuit.",
          feelings:
            "Première excursion avec un petit groupe d’internationaux : festival des lanternes. Il pleuvait mais c’était très poétique et absolument magique de voir ces centaines de lueurs monter dans la brume humide.",
          images: [
            img("Pingxi-27:0é/IMG_3708.jpg", "L'envol des lanternes"),
            img("Pingxi-27:0é/IMG_3692.jpg", "Lanternes prêtes pour le départ"),
            img("Pingxi-27:0é/IMG_3705.jpg", "Écriture de nos vœux"),
            img("Pingxi-27:0é/IMG_3717.jpg", "Ambiance sous la pluie"),
            img("Pingxi-27:0é/IMG_3793 2.JPG", "Groupe d'internationaux réunis"),
          ],
          artistic: {
            text: "La lueur des lanternes se reflétant sur la pluie de Pingxi — une image indélébile.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "kaohsiung",
          name: "Kaohsiung",
          date: "5 au 8 mars 2025",
          lat: 22.6273,
          lng: 120.3014,
          history:
            "Grand port du sud de Taïwan, Kaohsiung est une métropole vibrante réputée pour ses parcs d'art contemporain, ses marchés de nuit animés et ses temples grandioses construits au bord de l'eau.",
          feelings:
            "Au programme : visite de superbes temples taoïstes et bouddhistes, notamment le majestueux monastère de Fo Guang Shan. On a rencontré un ami sur place, Curtys, qui nous a fait faire toutes les visites. Et surtout, la découverte incroyable des marchés de nuit et de leur street food !",
          images: [
            img("Gaoshung 05:03 au 08:03/15917a96-4ad5-4e02-936c-e1194aa98e28.JPG", "Le port et la ville"),
            img("Gaoshung 05:03 au 08:03/377d349c-3668-409b-9d0b-b3c8d7f3c1b6.JPG", "Architecture moderne"),
            img("Gaoshung 05:03 au 08:03/5a319bb5-6109-4583-88f0-269ff875c777.JPG", "Balade au bord de l'eau"),
            img("Gaoshung 05:03 au 08:03/IMG_3958.jpg", "Lumières de Kaohsiung"),
            img("Gaoshung 05:03 au 08:03/be548b3d-8723-4c86-80dd-61ed4c4fc243.JPG", "Instant capturé"),
            img("Gaoshung 05:03 au 08:03/IMG_3871.jpg", "Monastère de Fo Guang Shan"),
            img("Gaoshung 05:03 au 08:03/IMG_3876.jpg", "Statues du temple"),
          ],
          artistic: {
            text: "Les couleurs chaudes des temples et le bouillonnement des marchés de nuit sous mon pinceau.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "alishan",
          name: "Alishan",
          date: "21 au 25 mars 2025",
          lat: 23.51,
          lng: 120.802,
          history:
            "Alishan est une célèbre zone de montagne de Taïwan, réputée pour ses forêts de cyprès géants sacrés, son train forestier historique à vapeur et sa mer de nuages légendaire observée au lever du soleil.",
          feelings:
            "Le froid vivifiant du matin, l'odeur réconfortante des pins, le silence de la forêt... Alishan m'a offert un retour à la nature extrêmement apaisant et ressourçant.",
          images: [
            img("Alishan- 21:03-25:03/IMG_4385 2.jpg", "Forêt de cyprès géants"),
            img("Alishan- 21:03-25:03/IMG_4442 2.jpg", "Lever de soleil sur les nuages"),
            img("Alishan- 21:03-25:03/IMG_1616.jpg", "Sentier de montagne"),
            img("Alishan- 21:03-25:03/IMG_4473.jpg", "Chemin de fer historique"),
          ],
          artistic: {
            text: "La brume d'Alishan — je voudrais la peindre en couches superposées, pour lui donner cette texture mystique.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "sunmoonlake",
          name: "Sun Moon Lake",
          date: "22 au 28 avril 2025",
          lat: 23.856,
          lng: 120.916,
          history:
            "Le lac de la Lune et du Soleil (Sun Moon Lake) est le plus grand plan d'eau de Taïwan. Entouré de pics montagneux majestueux, son côté est ressemble à un soleil tandis que son côté ouest évoque un croissant de lune. C'est la terre ancestrale de la tribu autochtone Thao.",
          feelings:
            "Un lieu d'une sérénité absolue. Nous avons loué des vélos pour faire le tour du lac par les pistes cyclables élues parmi les plus belles du monde, et visité de magnifiques temples surplombant les eaux calmes.",
          images: [
            img("Sun Moon Lake 22:04-28:04/IMG_5642.jpg", "Vue panoramique sur le lac"),
            img("Sun Moon Lake 22:04-28:04/IMG_5654.jpg", "Brumes matinales"),
            img("Sun Moon Lake 22:04-28:04/IMG_5792 3.jpg", "Temple au bord de l'eau"),
            img("Sun Moon Lake 22:04-28:04/IMG_5650.jpg", "Balade à vélo"),
            img("Sun Moon Lake 22:04-28:04/IMG_5836 2.jpg", "Coucher de soleil doré"),
          ],
          artistic: {
            text: "L'eau miroitant sous la brume de montagne, déclinée en nuances de bleus et de gris.",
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
            img("Taipei/5ad98123-e2fa-465e-9f37-dce99886cf5d.JPG", "Vue sur la ville depuis les hauteurs"),
            img("Taipei/IMG_6182 2.jpg", "Rues animées de Taipei"),
            img("Taipei/IMG_6207.jpg", "Un moment à Taipei"),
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
          date: "29 avril au 1er mai 2025",
          lat: 25.1095,
          lng: 121.844,
          history:
            "Village de montagne pittoresque, Jiufen est mondialement connu pour ses ruelles pavées étroites en pente raide, ses maisons de thé chaleureuses et ses alignements de lanternes rouges suspendues qui s'allument à la nuit tombée.",
          feelings:
            "Comme projetée dans un film. La brume flottant sur les toits, le mystère des escaliers dérobés et le parfum de thé chaud... Jiufen m'a donné l'impression de voyager dans le temps.",
          images: [
            img("Jiufen 29:04-01:05/IMG_6016.jpg", "Jiufen dans la brume"),
            img("Jiufen 29:04-01:05/IMG_6091.jpg", "Lanternes rouges caractéristiques"),
            img("Jiufen 29:04-01:05/IMG_6097.jpg", "Ruelles étroites et animées"),
            img("Jiufen 29:04-01:05/IMG_6102 2.jpg", "Vue sur la côte et la mer"),
            img("Jiufen 29:04-01:05/IMG_6118 2.jpg", "Jiufen s'illumine le soir"),
          ],
          artistic: {
            text: "Jiufen, c'est la lumière dorée sur les toits et le rouge des lanternes — " +
              "un tableau qui se dessine tout seul devant mes yeux.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "yilan",
          name: "Yilan",
          date: "2 au 4 mai 2025",
          lat: 24.757,
          lng: 121.753,
          history:
            "Région côtière verdoyante du nord-est de Taïwan, Yilan est célèbre pour ses vastes plaines de rizières, ses sources d'eau chaude naturelles et ses paysages apaisants entre océan et relief montagneux.",
          feelings:
            "Un véritable bol d'air pur après le rythme effréné des métropoles. Les bains d'eau chaude de Jiaoxi, le vert tendre des rizières et de longues balades tranquilles sous une lumière douce.",
          images: [
            img("Yilan 02:05-04:05/IMG_3712.JPG", "Paysages côtiers de Yilan"),
            img("Yilan 02:05-04:05/IMG_6240 2.jpg", "Les plaines verdoyantes"),
            img("Yilan 02:05-04:05/IMG_6261.jpg", "Un matin calme à Yilan"),
            img("Yilan 02:05-04:05/60b8e3c3-7f88-4e76-93c5-0c18e14fbe53.jpg.jpg", "Rizière et reflets"),
          ],
          artistic: {
            text: "Le vert de Yilan — une couleur d'une vitalité incroyable, que je m'amuse à décliner en croquis.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "lambai",
          name: "Lambai Island",
          date: "15 au 17 mai 2025",
          lat: 22.339,
          lng: 120.372,
          history:
            "Petite île de corail située au sud-ouest de Taïwan, Lambai (Xiaoliuqiu) est réputée pour ses récifs coralliens foisonnants, ses eaux chaudes et limpides et sa colonie résidente de majestueuses tortues marines vertes.",
          feelings:
            "Une parenthèse tropicale magique. Nous avons passé nos journées dans l'eau chaude avec masque et tuba, et nagé aux côtés de tortues de mer géantes. Des couchers de soleil inoubliables sur le rivage de corail.",
          images: [
            img("Lambai Island 15:05-17:05/f1d7f871-f668-4856-9914-17af5428c1f8.JPG", "Les côtes rocheuses de Lambai"),
            img("Lambai Island 15:05-17:05/IMG_6670.jpg", "L'eau d'un bleu cristallin"),
            img("Lambai Island 15:05-17:05/IMG_6709.jpg", "Rivage paisible"),
            img("Lambai Island 15:05-17:05/IMG_6726.jpg", "Coucher de soleil sur l'océan"),
          ],
          artistic: {
            text: "Le bleu de Lambai — impossible à reproduire exactement, mais je tente de capter sa transparence.",
            paintings: [],
          },
          focuses: [],
        },
        {
          id: "tainan",
          name: "Tainan",
          date: "29 au 31 mai 2025",
          lat: 22.9997,
          lng: 120.227,
          history:
            "Ancienne capitale de Taïwan, Tainan est une ville de temples, de ruelles et de douceur. " +
            "Chaque coin de rue raconte plusieurs siècles d'histoire.",
          feelings:
            "J'ai marché des heures sans but précis. Tainan se savoure à pied, " +
            "entre un bol de nouilles et un temple où le parfum d'encens flotte encore.",
          images: [
            img("tainan 29:05-31:05/tainan.JPG", "Temple de Tainan"),
            img("tainan 29:05-31:05/tiana.JPG", "Ruelle historique"),
            img("tainan 29:05-31:05/IMG_5297 2.jpg", "Détail de toit de temple"),
            img("tainan 29:05-31:05/IMG_5340.JPG", "Lanternes suspendues"),
            img("tainan 29:05-31:05/EBEE687C-E5EF-417B-90D5-D0C57ED553E1.JPG", "Scène de vie quotidienne"),
          ],
          artistic: {
            text: "Tainan, c'est l'ancien et le vivant qui coexistent. " +
              "J'ai envie de peindre ces façades usées par le temps, ces lanternes au crépuscule.",
            paintings: [],
          },
          focuses: [],
        },
      ],
    },
    {
      id: "philippines",
      name: "Philippines",
      date: "Mars – Avril 2025",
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
          date: "28 mars au 8 avril 2025",
          lat: 12.005,
          lng: 120.204,
          history:
            "Coron, située dans l'archipel de Palawan aux Philippines, est mondialement célèbre pour ses lacs intérieurs sacrés entourés de gigantesques falaises karstiques de calcaire noir, son eau bleu cobalt et ses récifs parsemés d'épaves japonaises de la Seconde Guerre mondiale.",
          feelings:
            "Chaque île est un nouveau paradis. Nous avons loué des bateaux pour naviguer de lagon en lagon, nagé dans des lacs d'eau douce au milieu des rochers et fait du snorkeling au-dessus de jardins de coraux et d'épaves englouties. Un périple fantastique !",
          images: [
            img("Philipines 28:03-08:04/philipines.jpg", "Les falaises de Coron"),
            img("Philipines 28:03-08:04/IMG_0211.JPG", "Lagon secret"),
            img("Philipines 28:03-08:04/IMG_0469.JPG", "Eau turquoise translucide"),
            img("Philipines 28:03-08:04/IMG_0482.JPG", "Bateaux traditionnels (Banka)"),
            img("Philipines 28:03-08:04/013B071E-6EC7-4AF0-BB64-32CFDDD8F005.JPG", "Matin sur la mer"),
            img("Philipines 28:03-08:04/95b7adec-2caf-42e6-9697-407bad4de58d.JPG", "Exploration côtière"),
          ],
          artistic: {
            text: "Coron — des formes de rochers noirs acérés émergeant d'un océan turquoise. " +
              "Mon carnet de croquis déborde de ces contrastes intenses.",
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
      title: "Personnes",
      intro:
        "Des rencontres exceptionnelles qui ponctuent mon séjour — colocataires, amis de voyage et étudiants du campus. Chaque visage raconte une part de mon expérience taïwanaise.",
      entries: [
        {
          name: "Aimee",
          text: "Ma formidable colocataire qui vient de Xi'an en Chine. On partage notre appartement à Hsinchu pour ces 5 mois d'échange, un vrai bonheur au quotidien de vivre cette expérience internationale ensemble.",
          image: "images/personne/IMG_4452 2.jpg",
        },
        {
          name: "Curtys",
          text: "Un super ami rencontré à Kaohsiung qui a généreusement pris le temps de nous faire visiter sa ville, ses temples sacrés et ses recoins cachés. Des moments inoubliables grâce à lui !",
          image: "images/personne/IMG_3795 2.JPG",
        },
        {
          name: "Groupe d'échange",
          text: "Que ce soit pour le festival des lanternes de Pingxi ou des virées dans le sud de Taïwan, ce groupe d'étudiants internationaux rend l'aventure encore plus belle.",
          image: "images/personne/IMG_3628 4.jpg",
        },
      ],
    },
    {
      id: "courses",
      emoji: "📚",
      title: "Cours",
      intro:
        "Mon échange à l'université nationale NYCU de Hsinchu s'articule autour de trois cours très différents et enrichissants, alliant technologie locale et culture générale.",
      entries: [
        {
          name: "Chip Society",
          text: "Un cours fascinant pour comprendre l'écosystème mondial des puces électroniques. Le point d'orgue a été la visite exceptionnelle d'une clean-room (salle blanche), le cœur de la fabrication de semi-conducteurs à Hsinchu.",
          image: "images/cours/IMG_4117 2.jpg",
        },
        {
          name: "Woman’s Literature",
          text: "Un cours de littérature passionnant qui explore les écrits et perspectives féminines à travers différentes époques et cultures. Un espace de réflexion littéraire très stimulant.",
          image: "images/cours/IMG_4114.jpg",
        },
        {
          name: "Chinese Conversation",
          text: "L'apprentissage et la pratique du mandarin au quotidien pour communiquer avec les habitants, commander à manger et échanger avec la population locale.",
          image: "images/cours/IMG_4125 2.jpg",
        },
      ],
    },
    {
      id: "food",
      emoji: "🍲",
      title: "Nourriture",
      intro:
        "La gastronomie est une partie essentielle du voyage en Asie. Taïwan est réputée pour sa cuisine de rue unique, son thé et ses saveurs parfois surprenantes mais toujours mémorables.",
      entries: [
        {
          name: "Street Food & Marchés de nuit",
          text: "Des étals animés proposant des raviolis vapeurs (dumplings), du poulet frit croustillant taïwanais, des omelettes aux huîtres et bien sûr le fameux tofu puant pour les plus courageux.",
          image: "images/Gaoshung 05:03 au 08:03/IMG_3958.jpg",
        },
        {
          name: "Bubble Tea & Boissons",
          text: "Inventé à Taïwan, le Bubble Tea (thé aux perles de tapioca) se déguste à tous les coins de rue. Le rituel quotidien parfait !",
          image: "images/hsinchu/IMG_7208.jpg",
        },
      ],
    },
    {
      id: "bbq",
      emoji: "🍖",
      title: "BBQ sur le campus",
      intro:
        "Les barbecues improvisés sur le campus de l'université à Hsinchu sont devenus un rituel incontournable de mon échange, mêlant convivialité et grillades savoureuses.",
      entries: [
        {
          name: "BBQ sur le campus",
          text: "J'ai organisé plusieurs soirées BBQ directement sur le campus avec les autres étudiants. De grandes tablées, de la bonne nourriture cuite sur le grill, de la musique et des conversations mémorables qui durent tard dans la nuit.",
          image: "images/hsinchu/BBQ/IMG_6418 3.JPG",
        },
        {
          name: "Préparation des brochettes",
          text: "Tout le monde met la main à la pâte : découper les ingrédients, assembler les brochettes et surveiller le feu sous la fraîcheur du soir de Hsinchu.",
          image: "images/hsinchu/BBQ/IMG_2407 4.JPG",
        },
        {
          name: "Ambiance conviviale",
          text: "Ces moments simples restent gravés comme des points d'ancrage essentiels de ma vie sur le campus taïwanais.",
          image: "images/hsinchu/BBQ/IMG_5350.jpg",
        },
      ],
    },
  ],
};

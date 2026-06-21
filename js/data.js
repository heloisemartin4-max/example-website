// Modifie ce fichier pour raconter ton voyage — textes, dates, photos.
function img(path, caption = "") {
  return { src: `images/${path}`, caption: caption || path.split("/").pop() };
}

const tripData = {
  eyebrow: "Voyage 2025",
  title: "Hélo en Asie",
  subtitle: "Un carnet de voyage à partager avec ma famille",
  wishes: "Bonne fête Papa ❤️",
  heroImage: "images/photo de couverture.jpg",
  intro:
    "Je vous présente mon voyage en Asie à travers ce site internet que j’ai codé avec l’aide de tous les ingénieurs qui m’entourent sur le campus de Hsinchu. J’ai décidé de tirer parti de la particularité inattendue de mon échange : je suis la seule étudiante en commerce. À défaut d’être moquée parce que mes études semblent parfois un peu futiles à mes camarades ingénieurs (c’est de bonne guerre), j’ai au moins appris à créer un site internet ( avec l’IA, vous n’êtes pas dupes). C’est un exercice inédit et stimulant qui me permet de partager mon voyage d’une manière nouvelle, au gré de ma créativité.",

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
        "Mon aventure taïwanaise commence ici — ouvrez une destination pour entrer dans le récit.",
      cities: [
        {
          id: "hsinchu",
          name: "Hsinchu",
          date: "20 février – 23 juin 2025",
          lat: 24.8138,
          lng: 120.9675,
          history:
            "Surnommée la « Silicon Valley taïwanaise », Hsinchu accueille depuis les années 1980 le Hsinchu Science Park, un immense parc technologique qui concentre une grande partie de la production mondiale de semi-conducteurs. On y trouve notamment les sièges et usines de géants comme TSMC. J’étudie à la National Yang Ming Chiao Tung University (NYCU), l’une des universités les plus prestigieuses de Taïwan, particulièrement reconnue pour ses formations en ingénierie et en technologies.",
          feelings:
            "Je suis arrivée le 20 février 2025 à 7 h du matin. J’allais vivre à Hsinchu pendant les cinq premiers mois de mon échange, notamment avec ma colocataire chinoise Aimee, dans les dortoirs du campus. Sur le campus, à part travailler, manger dans les différents restaurants et faire du sport, il n’y a pas énormément d’activités il faut le souligner. J’ai été un peu déçue en arrivant, notamment lorsque j’ai réalisé que le campus se trouvait à plus d’une heure de Taipei. Avec du recul, c’est pourtant ici que j’ai rencontré le plus de monde et vécu une véritable vie de campus, une expérience que je ne revivrai probablement jamais ailleurs.",
          images: [
            img("hsinchu/IMG_0998.JPG", "Premiers pas à Hsinchu"),
            img("hsinchu/IMG_7199.JPG", "Balade en ville"),
            img("hsinchu/IMG_7208.jpg", "Lumière du soir"),
            img("hsinchu/IMG_8701 2.jpg", "Un moment suspendu"),
            img("hsinchu/IMG_3620 2.jpg", "Sur le campus"),
            img("hsinchu/IMG_5400.jpg", "Les environs verdoyants"),
            img("hsinchu/IMG_2937.jpg", "Partage quotidien"),
            img("hsinchu/IMG_3637 3.jpg", "Échanges sur le campus"),
            img("hsinchu/IMG_3806 2.jpg", "Rencontres amicales"),
            img("hsinchu/IMG_6376.jpg", "Atmosphère nocturne"),
            img("hsinchu/IMG_6380.jpg", "Douces lumières"),
            img("hsinchu/IMG_7760 2.jpg", "La vie étudiante à Hsinchu"),
          ],
          artistic: {
            text: "Hsinchu m'a appris la lenteur — à observer la brume sur les collines, à écouter le vent. " +
              "Ici je commence à dessiner, à noter, à peindre ce que les mots ne disent pas encore.",
            paintings: [],
          },
        },
        {
          id: "taipei",
          name: "Taipei",
          date: "Pendant tout l'échange",
          lat: 25.033,
          lng: 121.5654,
          history:
            "Capitale de Taïwan, Taipei mêle gratte-ciels modernes, temples traditionnels et marchés de nuit animés. La ville s’est développée rapidement après l’arrivée du gouvernement nationaliste chinois en 1949 et constitue aujourd’hui le centre politique, économique et culturel du pays.",
          feelings:
            "Je me suis rendue à Taipei à de nombreuses reprises pendant tout mon échange. À 1h du campus en bus, on s’y rend notamment pour faire la fête… et pour toutes les sorties culturelles à faire, bien sûr !",
          images: [
            img("Taipei/taipei.jpg", "Taipei 101"),
            img("Taipei/5ad98123-e2fa-465e-9f37-dce99886cf5d.JPG", "Vue sur la ville depuis les hauteurs"),
            img("Taipei/IMG_6182 2.jpg", "Rues animées de Taipei"),
            img("Taipei/IMG_6207.jpg", "Un moment à Taipei"),
            img("Taipei/IMG_3779 3.jpg", "En plein cœur de Taipei"),
            img("Taipei/IMG_4949.JPG", "Ruelle typique"),
            img("Taipei/IMG_5001.JPG", "Balade au crépuscule"),
          ],
          artistic: {
            text: "Taipei en mouvement — je voudrais capturer cette foule, ces néons, cette pluie fine sur les trottoirs.",
            paintings: [],
          },
        },
        {
          id: "pingxi",
          name: "Pingxi",
          date: "27 février 2025",
          lat: 25.0261,
          lng: 121.7397,
          history:
            "Cette tradition consiste à écrire ses vœux sur une lanterne en papier avant de la laisser s’envoler dans le ciel, célébrée notamment pour le nouvel an chinois.",
          feelings:
            "Première excursion avec un petit groupe d’étudiants internationaux. Nous avons participé au Festival des Lanternes de Pingxi. Il pleuvait ce soir-là, mais l’ambiance était très poétique.",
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
        },
        {
          id: "kaohsiung",
          name: "Kaohsiung",
          date: "5 au 8 mars 2025",
          lat: 22.6273,
          lng: 120.3014,
          history:
            "Ancienne ville portuaire devenue la deuxième plus grande ville de Taïwan, Kaohsiung a longtemps été le centre industriel et maritime du pays.",
          feelings:
            "Nous avons rencontré Curtys, un Taïwanais passionné qui aime rencontrer des voyageurs afin de pratiquer son anglais. Il nous a servi de guide pendant tout notre séjour. Cette visite a également été ma première véritable découverte du bouddhisme. Un guide particulièrement croyant nous a expliqué sa vision du monde. Il nous a raconté qu’à plusieurs reprises, en rencontrant certaines personnes, il avait eu l’impression d’être face à la réincarnation de sa mère ou d’autres proches disparus ! Et surtout : découverte des marchés de nuit !",
          images: [
            img("Gaoshung 05:03 au 08:03/15917a96-4ad5-4e02-936c-e1194aa98e28.JPG", "Le port et la ville"),
            img("Gaoshung 05:03 au 08:03/377d349c-3668-409b-9d0b-b3c8d7f3c1b6.JPG", "Architecture moderne"),
            img("Gaoshung 05:03 au 08:03/5a319bb5-6109-4583-88f0-269ff875c777.JPG", "Balade au bord de l'eau"),
            img("Gaoshung 05:03 au 08:03/IMG_3958.jpg", "Lumières de Kaohsiung"),
            img("Gaoshung 05:03 au 08:03/be548b3d-8723-4c86-80dd-61ed4c4fc243.JPG", "Instant capturé"),
            img("Gaoshung 05:03 au 08:03/IMG_3871.jpg", "Monastère de Fo Guang Shan"),
            img("Gaoshung 05:03 au 08:03/IMG_3876.jpg", "Statues du temple"),
            img("Gaoshung 05:03 au 08:03/IMG_3817 2.jpg", "Détail de temple"),
            img("Gaoshung 05:03 au 08:03/IMG_3830 2.jpg", "Reflets au crépuscule"),
            img("Gaoshung 05:03 au 08:03/IMG_3851 2.jpg", "Fo Guang Shan grandiose"),
            img("Gaoshung 05:03 au 08:03/IMG_3881.jpg", "Architecture sacrée"),
            img("Gaoshung 05:03 au 08:03/IMG_3972.jpg", "Ambiance portuaire"),
            img("Gaoshung 05:03 au 08:03/IMG_4057 2.jpg", "Découverte culturelle"),
            img("Gaoshung 05:03 au 08:03/IMG_4058.jpg", "Rencontres locales"),
          ],
          artistic: {
            text: "Les couleurs chaudes des temples et le bouillonnement des marchés de nuit sous mon pinceau.",
            paintings: [],
          },
        },
        {
          id: "alishan",
          name: "Alishan et Chiayi",
          date: "21 au 25 mars 2025",
          lat: 23.51,
          lng: 120.802,
          history:
            "Alishan est une région montagneuse située au centre de Taïwan, célèbre pour ses forêts de cèdres géants, ses plantations de thé et ses chemins de fer historiques construits durant l’occupation japonaise.",
          feelings:
            "Au programme : randonnées au milieu des forêts et découverte des plantations de thé. À Chiayi, nous avons dégusté une soupe de poisson exceptionnelle, rendue célèbre par un documentaire Netflix que Raphaël m’avait montré avant mon départ.",
          images: [
            img("Alishan- 21:03-25:03/IMG_4385 2.jpg", "Forêt de cyprès géants"),
            img("Alishan- 21:03-25:03/IMG_4442 2.jpg", "Lever de soleil sur les nuages"),
            img("Alishan- 21:03-25:03/IMG_1616.jpg", "Sentier de montagne"),
            img("Alishan- 21:03-25:03/IMG_4473.jpg", "Chemin de fer historique"),
            img("Alishan- 21:03-25:03/IMG_1717.jpg", "Cèdres sacrés"),
            img("Alishan- 21:03-25:03/IMG_1752 2.jpg", "Plantations de thé"),
            img("Alishan- 21:03-25:03/IMG_4409 3.jpg", "Randonnée brumeuse"),
            img("Alishan- 21:03-25:03/IMG_4481.jpg", "Chemins forestiers"),
            img("Alishan- 21:03-25:03/IMG_4483 2.jpg", "Rails de légende"),
            img("Alishan- 21:03-25:03/IMG_4516.jpg", "Mousses et géants"),
          ],
          artistic: {
            text: "La brume d'Alishan — je voudrais la peindre en couches superposées, pour lui donner cette texture mystique.",
            paintings: [],
          },
        },
        {
          id: "sunmoonlake",
          name: "Sun Moon Lake",
          date: "22 au 28 avril 2025",
          lat: 23.856,
          lng: 120.916,
          history:
            "Le Sun Moon Lake est le plus grand lac naturel de l’île. Il est considéré comme un symbole national et occupe une place importante dans la culture des peuples autochtones.",
          feelings:
            "Papa et Maman sont venus me rendre visite pendant huit jours. Nous avons loué une voiture pour explorer le nord et le centre de Taïwan. L’endroit était très paisible. Nous avons même aperçu des singes. Ils semblent avoir apprécié l’expérience.",
          images: [
            img("Sun Moon Lake 22:04-28:04/IMG_5650.jpg", "Balade à vélo"),
            img("Sun Moon Lake 22:04-28:04/IMG_5654.jpg", "Brumes matinales"),
            img("Sun Moon Lake 22:04-28:04/IMG_5792 3.jpg", "Temple au bord de l'eau"),
            img("Sun Moon Lake 22:04-28:04/IMG_5836 2.jpg", "Coucher de soleil doré"),
          ],
          artistic: {
            text: "L'eau miroitant sous la brume de montagne, déclinée en nuances de bleus et de gris.",
            paintings: [],
          },
        },
        {
          id: "jiufen",
          name: "Jiufen",
          date: "29 avril au 1er mai 2025",
          lat: 25.1095,
          lng: 121.844,
          history:
            "Ancien village minier construit pendant la ruée vers l’or taïwanaise de la fin du XIXe siècle. Avec ses ruelles escarpées, ses lanternes rouges et son architecture d’inspiration japonaise, Jiufen est aujourd’hui l’un des villages les plus emblématiques de Taïwan.",
          feelings:
            "Comme projetée dans un film. La brume flottant sur les toits, le mystère des escaliers dérobés et le parfum de thé chaud... Jiufen m'a donné l'impression de voyager dans le temps. Se promener dans ces ruelles illuminées le soir par les lanternes est un moment magique.",
          images: [
            img("Jiufen 29:04-01:05/IMG_6016.jpg", "Jiufen dans la brume"),
            img("Jiufen 29:04-01:05/IMG_6091.jpg", "Lanternes rouges caractéristiques"),
            img("Jiufen 29:04-01:05/IMG_6097.jpg", "Ruelles étroites et animées"),
            img("Jiufen 29:04-01:05/IMG_6102 2.jpg", "Vue sur la côte et la mer"),
            img("Jiufen 29:04-01:05/IMG_6118 2.jpg", "Jiufen s'illumine le soir"),
            img("Jiufen 29:04-01:05/IMG_5911.jpg", "Architecture de bois"),
            img("Jiufen 29:04-01:05/IMG_5932.jpg", "Détail de lanterne"),
            img("Jiufen 29:04-01:05/IMG_5938.jpg", "Escaliers escarpés"),
            img("Jiufen 29:04-01:05/IMG_5949.jpg", "Brume lointaine"),
            img("Jiufen 29:04-01:05/IMG_5959.jpg", "Maisons de thé traditionnelles"),
            img("Jiufen 29:04-01:05/IMG_5988.jpg", "Échappée visuelle"),
            img("Jiufen 29:04-01:05/IMG_6061.jpg", "Perspective sur la côte"),
            img("Jiufen 29:04-01:05/IMG_6109 2.jpg", "Ambiance au crépuscule"),
          ],
          artistic: {
            text: "Jiufen, c'est la lumière dorée sur les toits et le rouge des lanternes — un tableau qui se dessine tout seul devant mes yeux.",
            paintings: [],
          },
        },
        {
          id: "yilan",
          name: "Yilan",
          date: "2 au 4 mai 2025",
          lat: 24.757,
          lng: 121.753,
          history:
            "La région d’Yilan est réputée pour ses sources chaudes, ses montagnes et ses plages tournées vers l’océan Pacifique.",
          feelings:
            "Week-end surf sur la côte est. Nous avons passé deux nuits dans une petite station balnéaire très charmante et réalisé plusieurs randonnées.",
          images: [
            img("Yilan 02:05-04:05/IMG_3712.JPG", "Paysages côtiers de Yilan"),
            img("Yilan 02:05-04:05/IMG_6240 2.jpg", "Les plaines verdoyantes"),
            img("Yilan 02:05-04:05/IMG_6261.jpg.jpg", "Un matin calme à Yilan"),
            img("Yilan 02:05-04:05/IMG_3657.JPG", "Session de surf"),
            img("Yilan 02:05-04:05/IMG_3664.JPG", "Montagnes côtières"),
          ],
          artistic: {
            text: "Le vert de Yilan — une couleur d'une vitalité incroyable, que je m'amuse à décliner en croquis.",
            paintings: [],
          },
        },
        {
          id: "lambai",
          name: "Little Liuqiu (Lambai Island)",
          date: "15 au 17 mai 2025",
          lat: 22.339,
          lng: 120.372,
          history:
            "Petite île située au large de Kaohsiung, sur la côte sud-ouest de Taïwan. Accessible en ferry, elle est particulièrement connue pour ses tortues marines, ses récifs coralliens et ses routes idéales pour circuler en scooter.",
          feelings:
            "Nous y sommes partis le temps d’un week-end pour explorer l’île et observer les tortues dans leur habitat naturel.",
          images: [
            img("Lambai Island 15:05-17:05/f1d7f871-f668-4856-9914-17af5428c1f8.JPG", "Les côtes rocheuses de Lambai"),
            img("Lambai Island 15:05-17:05/IMG_6670.jpg", "L'eau d'un bleu cristallin"),
            img("Lambai Island 15:05-17:05/IMG_6709.jpg", "Rivage paisible"),
            img("Lambai Island 15:05-17:05/IMG_6726.jpg", "Coucher de soleil sur l'océan"),
            img("Lambai Island 15:05-17:05/388e533f-9cdb-4d6f-b272-ee2408f90df0.JPG", "Scooter autour de l'île"),
          ],
          artistic: {
            text: "Le bleu de Lambai — impossible à reproduire exactement, mais je tente de capter sa transparence.",
            paintings: [],
          },
        },
        {
          id: "tainan",
          name: "Tainan",
          date: "29 au 31 mai 2025",
          lat: 22.9997,
          lng: 120.227,
          history:
            "Ancienne capitale de Taïwan, Tainan est une ville de temples, de ruelles et de douceur. Chaque coin de rue raconte plusieurs siècles d'histoire.",
          feelings:
            "J'ai marché des heures sans but précis. Tainan se savoure à pied, entre un bol de nouilles et un temple où le parfum d'encens flotte encore.",
          images: [
            img("tainan 29:05-31:05/tainan.JPG", "Temple de Tainan"),
            img("tainan 29:05-31:05/tiana.JPG", "Ruelle historique"),
            img("tainan 29:05-31:05/IMG_5297 2.jpg", "Détail de toit de temple"),
            img("tainan 29:05-31:05/IMG_5340.JPG", "Lanternes suspendues"),
            img("tainan 29:05-31:05/EBEE687C-E5EF-417B-90D5-D0C57ED553E1.JPG", "Scène de vie quotidienne"),
            img("tainan 29:05-31:05/7C986A8F-57BD-4E91-A6C2-A5D8407259F6.JPG", "Trésors cachés"),
            img("tainan 29:05-31:05/IMG_5225.jpg", "Cour de temple"),
            img("tainan 29:05-31:05/IMG_5283.JPG", "Façades anciennes"),
            img("tainan 29:05-31:05/IMG_5331.jpg", "Ferveur locale"),
          ],
          artistic: {
            text: "Tainan, c'est l'ancien et le vivant qui coexistent. J'ai envie de peindre ces façades usées par le temps, ces lanternes au crépuscule.",
            paintings: [],
          },
        },
        {
          id: "hualien",
          name: "Hualien",
          date: "14 au 16 juin 2025",
          lat: 23.9756,
          lng: 121.6046,
          history:
            "Hualien est située sur la côte est de Taïwan et constitue la porte d’entrée du célèbre parc national de Taroko, connu pour ses impressionnantes gorges de marbre, ses montagnes abruptes et ses paysages naturels spectaculaires.",
          feelings:
            "Début du road trip avec Mliha, Marius, Jana et Olivia (trois Allemands) ainsi que Favour (Nigérian). Nous sommes partis pour 7 jours en voiture à travers le sud de Taïwan. Tous dans la voiture, on écoute les musiques préférées de chacun et on part à l’aventure. Hualien était notre point de départ pour découvrir les gorges de Taroko. Malheureusement, à la suite d’un récent tremblement de terre, la majority des sentiers de randonnée étaient fermés. Malgré cela, nous avons parcouru les routes du parc en voiture et profité de paysages magnifiques entre montagnes et falaises. Nous avons même eu la chance d’apercevoir plusieurs singes au bord de la route.",
          images: [
            img("hualien/IMG_5749.jpeg", "Gorges de Taroko"),
            img("hualien/IMG_5766.jpeg", "Paysages spectaculaires"),
            img("hualien/IMG_7514.jpg", "Entrée des gorges"),
            img("hualien/IMG_7519 3.jpg", "Falaises impressionnantes"),
            img("hualien/IMG_7523.jpg", "Singes sur la route"),
            img("hualien/IMG_7524.jpg", "En route pour l'aventure"),
          ]
        },
        {
          id: "taitung",
          name: "Taitung",
          date: "17 au 18 juin 2025",
          lat: 22.756,
          lng: 121.15,
          history:
            "Taitung est une région réputée pour ses espaces naturels préservés, ses rizières et son littoral spectaculaire. Elle offre certains des plus beaux panoramas de la côte est de Taïwan.",
          feelings:
            "Pour rejoindre Taitung, nous avons emprunté une route exceptionnelle longeant la mer, entre falaises et montagnes. L’eau turquoise contrastait avec la végétation luxuriante. On s’arrêtait à chaque point de vu pour admirer ces paysages. Sur place, nous avons découvert les campagnes à vélo et traversé de vastes cultures de riz. Les champs arboraient une couleur verte tirant légèrement vers le jaune, créant des paysages presque irréels.",
          images: [
            img("Taitung/IMG_5817.jpeg", "Route côtière"),
            img("Taitung/IMG_5828.jpeg", "Panoramas de la côte est"),
            img("Taitung/IMG_5834.jpeg", "Végétation luxuriante"),
            img("Taitung/IMG_5850.jpeg", "Arrêt point de vue"),
            img("Taitung/IMG_5855.jpeg", "Eau turquoise"),
            img("Taitung/IMG_5864.jpeg", "Balade à vélo"),
            img("Taitung/IMG_5899.jpeg", "Champs de riz verdoyants"),
            img("Taitung/IMG_7540.jpg", "Cultures de riz"),
            img("Taitung/IMG_7544.jpg", "Littoral spectaculaire"),
            img("Taitung/IMG_7554.jpg", "Paysage presque irréel"),
            img("Taitung/IMG_7575.JPG", "Mer turquoise"),
            img("Taitung/IMG_7580.jpg", "Entre mer et montagnes"),
            img("Taitung/IMG_7606.jpg", "Campagne à vélo"),
          ]
        },
        {
          id: "kenting",
          name: "Kenting",
          date: "19 au 21 juin 2025",
          lat: 21.9483,
          lng: 120.7972,
          history:
            "Située à l’extrémité sud de Taïwan, Kenting est l’une des stations balnéaires les plus populaires de l’île. Elle est connue pour ses plages, son climat tropical, ses sentiers de randonnée et son célèbre marché de nuit.",
          feelings:
            "Nous avons terminé notre road trip à Kenting. Entre randonnées et moments de détente sur la plage, nous avons pu profiter pleinement de l’ambiance estivale du sud de Taïwan. Le soir, nous avons découvert l’immense marché de nuit, très animé et fréquenté par de nombreux Taïwanais. Après ces quelques jours, il était déjà temps de reprendre la route vers le campus.",
          images: [
            img("Kenting/IMG_7616.jpg", "Plage de Kenting"),
            img("Kenting/IMG_7619.jpg", "Randonnée côtière"),
            img("Kenting/IMG_7636.jpg", "Climat tropical"),
            img("Kenting/IMG_7647.jpg", "Détente sur la plage"),
            img("Kenting/IMG_7651.jpg", "Ambiance estivale"),
            img("Kenting/IMG_7665.jpg", "Marché de nuit animé"),
            img("Kenting/IMG_7666.jpg", "Soirée à Kenting"),
            img("Kenting/IMG_7676.jpg", "Retour vers le campus"),
          ]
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
        "Mon aventure philippine commence à Coron.",
      cities: [
        {
          id: "coron",
          name: "Philippines – Île de Coron",
          date: "28 mars au 8 avril 2025",
          lat: 12.005,
          lng: 120.204,
          history:
            "Les Philippines sont un pays magnifique. Les habitants sont incroyablement chaleureux. Ils adorent chanter au karaoké et danser. Leur culture mélange des influences asiatiques, espagnoles et anglaises ce qui donne parfois l’impression d’être dans une version asiatique de l’Amérique latine.",
          feelings:
            "Je profite de quelques jours de vacances pour partir aux Philippines avec Mliha, une Française rencontrée récemment sur le campus. Nous avons réservé les billets presque sur un coup de tête. Mais ce voyage sera une véritable révélation amicale. Après un atterrissage à Manille, nous embarquons pour un ferry de près de vingt heures jusqu'à Coron. Alors que la plupart des voyageurs ne restent que quelques jours avant de rejoindre les célèbres croisières de l’archipel, nous décidons de parcourir l’île en scooter et de dormir dans de petites auberges au bord de la plage. Meilleure décision possible car nous rencontrons Grace et sa famille, qui nous accueillent dans leurs cabanes en bord de mer. Nous passons même une nuit à la belle étoile sur une île déserte. Poisson fraîchement pêché au harpon, snorkeling au milieu des récifs, eau turquoise : les Philippines nous en mettent plein les yeux.",
          images: [
            img("Philipines 28:03-08:04/philipines.jpg", "Les falaises de Coron"),
            img("Philipines 28:03-08:04/IMG_0211.JPG", "Lagon secret"),
            img("Philipines 28:03-08:04/IMG_0469.JPG", "Eau turquoise translucide"),
            img("Philipines 28:03-08:04/IMG_0482.JPG", "Bateaux traditionnels (Banka)"),
            img("Philipines 28:03-08:04/013B071E-6EC7-4AF0-BB64-32CFDDD8F005.JPG", "Matin sur la mer"),
            img("Philipines 28:03-08:04/95b7adec-2caf-42e6-9697-407bad4de58d.JPG", "Exploration côtière"),
            img("Philipines 28:03-08:04/IMG_0235.JPG", "Cabanes au bord de l'eau"),
            img("Philipines 28:03-08:04/IMG_0320.JPG", "Nuit étoilée"),
            img("Philipines 28:03-08:04/IMG_1987.jpg", "Ciel de feu"),
            img("Philipines 28:03-08:04/IMG_2028.jpg", "Notre scooter de voyage"),
            img("Philipines 28:03-08:04/IMG_2136.jpg", "Poissons tropicaux"),
            img("Philipines 28:03-08:04/IMG_4568.jpg", "Grace et sa famille"),
            img("Philipines 28:03-08:04/IMG_4656.jpg", "Bord de plage"),
            img("Philipines 28:03-08:04/IMG_4707.jpg", "Snorkeling à Coron"),
            img("Philipines 28:03-08:04/IMG_4787.jpg", "Eau translucide"),
            img("Philipines 28:03-08:04/IMG_4795.jpg", "Récifs coralliens"),
            img("Philipines 28:03-08:04/IMG_4819.jpg", "Pêche locale"),
            img("Philipines 28:03-08:04/IMG_4825 2.jpg", "Sourires philippins"),
          ],
          artistic: {
            text: "Coron — des formes de rochers noirs acérés émergeant d'un océan turquoise. Mon carnet de croquis déborde de ces contrastes intenses.",
            paintings: [],
          },
        },
      ],
    },
  ],

  annexes: [
    {
      id: "bbq",
      emoji: "🍖",
      title: "Barbecues Internationaux",
      intro:
        "Il n’existe pas énormément d’événements organisés pour les étudiants internationaux, mais le campus dispose d'un espace dédié aux BBQ. " +
        "J'ai pris à cœur d'y insuffler la convivialité à la française !",
      entries: [
        {
          name: "L'organisation",
          text: "Étant la seule étudiante en management, il fallait que je prouve ma valeur. J’ai donc organisé un premier barbecue avec communication, affiches et formulaire d’inscription. Puis un deuxième sur le thème de la France. Nous avons préparé les courses pour tout le monde et cuisiné ensemble : poulet mariné, salade de crudités, pain au fromage et fruits rôtis. Les Allemands ont ensuite pris le relais, suivis par les Slovaques. Une véritable réussite.",
          image: "images/hsinchu/BBQ/IMG_6418 3.JPG",
        },
        {
          name: "Cuisiner ensemble",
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
    {
      id: "markets",
      emoji: "🍲",
      title: "Les marchés de nuit",
      intro:
        "Les marchés de nuit sont une véritable invitation à la gourmandise. Des stands partout, des lumières, des odeurs, de la fumée, du bruit : une ambiance unique.",
      entries: [
        {
          name: "L'ambiance unique",
          text: "Des stands partout, des lumières, des odeurs, de la fumée, du bruit : une atmosphère festive et chaleureuse qui s'active dès la tombée de la nuit.",
          image: "images/marché de nuit/IMG_3929.jpg",
        },
        {
          name: "Le rituel du repérage",
          text: "Le principe est simple : on parcourt d’abord toutes les allées pour repérer ce qui nous fait envie. Puis on revient sur ses pas pour faire son choix. En groupe, chacun achète quelque chose de différent afin de partager et goûter le plus de spécialités possibles. C’est une véritable symphonie des sens : le goût, l’odorat, la vue et le plaisir du partage.",
          image: "images/marché de nuit/IMG_3968.jpg",
        },
        {
          name: "Chaque marché a son identité",
          text: "Chaque marché possède sa propre identité : certains sont axés sur les fruits de mer, d'autres s'organisent autour d'un temple, proposent des jeux forains ou des spécialités locales uniques.",
          image: "images/marché de nuit/IMG_6590.jpg",
        },
        {
          name: "Mes découvertes préférées",
          text: "• Pepper bread\n• Pain feuilleté taïwanais\n• Scallion pancake\n• Glace coriandre-cacahuète\n• Omelette aux huîtres",
          image: "images/marché de nuit/IMG_4021.jpg",
        },
      ],
    },
    {
      id: "taiwanese",
      emoji: "🤝",
      title: "Les Taïwanais",
      intro:
        "Un peuple discret mais généreux. Les Taïwanais ne viennent pas spontanément vers vous, mais dès que vous demandez de l’aide, vous pouvez compter sur eux.",
      entries: [
        {
          name: "Leur générosité",
          text: "Combien de fois me suis-je perdue dans les transports avant qu’un inconnu ne m’accompagne jusqu’au bon quai ou au bon wagon ? Ils sont gentils, drôles, respectueux et parfois même un peu trop : ils n’expriment pas toujours lorsqu’une situation les dérange.",
          image: "images/personne/IMG_3795 2.JPG",
        },
      ],
    },
    {
      id: "practical",
      emoji: "🏪",
      title: "Le pays du pratique",
      intro:
        "À Taïwan, tout semble conçu pour faire gagner du temps et simplifier le quotidien.",
      entries: [
        {
          name: "Convenience Stores",
          text: "Les convenience stores comme Seven Eleven ou FamilyMart sont ouverts 24 heures sur 24 et proposent absolument tout : repas chauds, billets de train, paiement de factures, retrait de colis, produits du quotidien ou recharge de cartes de transport.",
          image: "images/Taipei/IMG_6182 2.jpg",
        },
      ],
    },
    {
      id: "china_relation",
      emoji: "🌏",
      title: "La relation avec la Chine",
      intro:
        "Avant mon départ, chaque fois que j’annonçais partir à Taïwan, on me parlait du risque d’un conflit avec la Chine. Une fois sur place, j’ai découvert une réalité différente.",
      entries: [
        {
          name: "Un sujet peu visible au quotidien",
          text: "Une fois sur place, j’ai découvert que ce n’était pas un sujet omniprésent dans la vie quotidienne. Les exercices militaires chinois autour de l’île sont fréquents et font malheureusement partie du paysage géopolitique habituel. Les seuls rappels visibles sont les panneaux indiquant les abris anti-aériens.",
          image: "images/relation chine/IMG_6757.JPG",
        },
        {
          name: "Différences de perception",
          text: "Les opinions politiques varient selon les générations. Les personnes plus âgées sont souvent davantage favorables à un rapprochement avec la Chine, tandis que les jeunes soutiennent plus volontiers l’identité propre de Taïwan. Malgré tout, le sujet reste étonnamment peu présent dans les conversations du quotidien.",
          image: "images/relation chine/IMG_6759.JPG",
        },
      ],
    },
    {
      id: "internationals",
      emoji: "🎓",
      title: "Les étudiants internationaux",
      intro:
        "Sur le campus de la NYCU, j'ai rencontré des profils variés, tous partageant une passion commune pour la technologie.",
      entries: [
        {
          name: "Origines et profils",
          text: "Environ 40 % des étudiants internationaux que j’ai rencontrés sont français et 40 % allemands. Le reste du groupe est composé d’Espagnols, d’Américains, de Polonais, de Tchèques, de Suédois et de Suisses. Parmi les doctorants et étudiants en master complet, on trouve également des Iraniens, des Turcs, des Indiens, des Vietnamiens ou encore des Guatémaltèques. Point commun : ils étudient tous l’ingénierie.",
          image: "images/personne/IMG_3628 4.jpg",
        },
      ],
    },
    {
      id: "semiconductors",
      emoji: "💾",
      title: "Les semi-conducteurs",
      intro:
        "C’est LE sujet incontournable lorsque l’on vit sur le parc scientifique de Hsinchu, au cœur des enjeux technologiques mondiaux.",
      entries: [
        {
          name: "clean-room et géopolitique",
          text: "Grâce à mon cours de géopolitique des semi-conducteurs, j’ai pu visiter des laboratoires, des usines et même des agences recrutant des travailleurs migrants, notamment philippins.",
          image: "images/semi-conducteur/IMG_4117 2.jpg",
        },
        {
          name: "L'envers du décor humain",
          text: "Certains vivent ici depuis plus de dix ans. Ils envoient la quasi-totalité de leur salaire à leur famille restée au pays. Ils vivent parfois à douze dans un dortoir et voient rarement leurs enfants. Cette visite m’a profondément marquée. Elle m’a permis de découvrir l’envers du décor et les conséquences humaines cachées derrière les chaînes de valeur mondialisées.",
          image: "images/semi-conducteur/IMG_4114.jpg",
        },
      ],
    },
    {
      id: "chinese",
      emoji: "🗣️",
      title: "Mon chinois",
      intro:
        "L'apprentissage d'une langue à tons comme le mandarin réserve bien des surprises et beaucoup d'humilité.",
      entries: [
        {
          name: "Les défis des 4 tons",
          text: "J’apprends le chinois depuis plusieurs mois maintenant. Je savais déjà que je n’étais pas particulièrement douée pour les langues, mais cette expérience me l’a confirmé. J’ai toujours eu un accent en anglais ou en espagnol, mais tant qu’on me comprenait, cela ne posait pas de problème. Avec les quatre tons du chinois, c’est une autre histoire. J’apprends du vocabulaire et des phrases utiles, mais dans la rue, personne ne me comprend. Heureusement, je peux m’entraîner avec ma colocataire Aimee, qui me répète régulièrement que je suis la meilleure.",
          image: "images/personne/IMG_4452 2.jpg",
        },
      ],
    },
  ],

  upcoming: {
    title: "Voyages à venir",
    subtitle: "Mes prochaines escales après cet échange",
    trips: [
      {
        country: "Chine",
        date: "Été 2025",
        text: "Après mon échange à Taïwan, je prévois de voyager pendant quinze jours en Chine. Je visiterai notamment Xi’an, ville d’origine de ma colocataire Aimee, qui m’a invitée à découvrir sa région.",
        image: "images/relation chine/IMG_6759.JPG",
      },
    ],
  },
};

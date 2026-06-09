// Edit this file to tell YOUR story — swap names, dates, stories, and image paths.
const tripData = {
  eyebrow: "Summer 2025",
  title: "My European Adventure",
  subtitle: "A journey through places that stole my heart",
  heroImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80",
  intro:
    "Dear family — I wanted to share this trip with you in a way that feels personal. " +
    "Each pin on the map is a chapter of my journey: what I saw, what I felt, and the moments " +
    "I wished you were there beside me. Click any place to read my story and see the photos.",

  places: [
    {
      id: "paris",
      name: "Paris",
      country: "France",
      date: "June 3 – 7",
      lat: 48.8566,
      lng: 2.3522,
      story: [
        "Paris greeted me with grey skies that cleared by afternoon — classic, I thought, and somehow perfect.",
        "I spent my first morning wandering the Marais with no plan, just coffee and croissants from a tiny boulangerie on Rue des Rosiers. The smell alone made me call home.",
        "By evening I was on the Seine, watching the light turn gold on the bridges. I sat there longer than I meant to, thinking about all of you.",
      ],
      images: [
        {
          src: "images/Paris 1.jpg",
          caption: "Taking in the view — a moment I'll never forget",
        },
        {
          src: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=900&q=80",
          caption: "A quiet moment by the Seine",
        },
        {
          src: "https://images.unsplash.com/photo-1431278653679-41f27e9c9025?w=900&q=80",
          caption: "Croissants worth waking up early for",
        },
      ],
    },
    {
      id: "lyon",
      name: "Lyon",
      country: "France",
      date: "June 8 – 10",
      lat: 45.764,
      lng: 4.8357,
      story: [
        "Lyon surprised me. Everyone talks about Paris, but this city has a warmth that wraps around you.",
        "I explored the traboules — those hidden passageways between buildings — and felt like I'd stepped into a secret world.",
        "Dinner in Vieux Lyon was the best meal of the trip: quenelles, Beaujolais, and a waiter who insisted I try the tarte aux pralines. You would have loved it, Mom.",
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=900&q=80",
          caption: "The old town at dusk",
        },
        {
          src: "https://images.unsplash.com/photo-1559331645-1eb5cc5d1bf2?w=900&q=80",
          caption: "Dinner that I'll never forget",
        },
      ],
    },
    {
      id: "barcelona",
      name: "Barcelona",
      country: "Spain",
      date: "June 11 – 15",
      lat: 41.3874,
      lng: 2.1686,
      story: [
        "Barcelona is color and noise and life. I arrived tired from the train and within an hour the city had woken me up completely.",
        "Gaudí's Sagrada Família left me speechless — I've seen photos a hundred times, but standing inside with the stained glass flooding the nave is something else entirely.",
        "I spent an afternoon at Barceloneta, toes in the sand, reading and people-watching. Simple, happy, sun-warmed.",
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=900&q=80",
          caption: "Sagrada Família — even more stunning in person",
        },
        {
          src: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=900&q=80",
          caption: "Afternoon at Barceloneta beach",
        },
        {
          src: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=900&q=80",
          caption: "Park Güell colors",
        },
      ],
    },
    {
      id: "rome",
      name: "Rome",
      country: "Italy",
      date: "June 16 – 20",
      lat: 41.9028,
      lng: 12.4964,
      story: [
        "Rome doesn't feel like a museum — it feels like a city that happens to have two thousand years of history in every corner.",
        "I tossed a coin in the Trevi Fountain (yes, really) and made a wish I won't tell you yet.",
        "The best gelato of my life was near the Pantheon. Three scoops: pistachio, stracciatella, and fig. I went back the next day.",
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=80",
          caption: "The Colosseum at golden hour",
        },
        {
          src: "https://images.unsplash.com/photo-1529260830195-0e8e4f4b5b0e?w=900&q=80",
          caption: "Streets made for wandering",
        },
      ],
    },
    {
      id: "santorini",
      name: "Santorini",
      country: "Greece",
      date: "June 21 – 25",
      lat: 36.3932,
      lng: 25.4615,
      story: [
        "Santorini was my last stop, and I saved the best for last — or so I thought, until every stop became 'the best.'",
        "The white villages clinging to the caldera look unreal. I kept checking that I wasn't in a postcard.",
        "I watched the sunset from Oia with strangers who felt like friends by the end. We clapped when the sun dipped below the horizon. It sounds silly. It was perfect.",
        "This is the place I want to bring you all someday. Promise.",
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900&q=80",
          caption: "Oia at sunset — no filter needed",
        },
        {
          src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900&q=80",
          caption: "Blue domes and whitewashed walls",
        },
        {
          src: "https://images.unsplash.com/photo-1601580119319-8171b3a35ab8?w=900&q=80",
          caption: "The caldera view from my terrace",
        },
      ],
    },
  ],
};

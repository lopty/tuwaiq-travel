/**
 * Page text for each UAE hotel and experience. One page per entry, so each can rank on its own.
 * Hotel facts were checked against public sources on 14 December 2026. Counts that sources disagree on are left out.
 */

export interface UaeDetail {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  paragraphs: string[];
  facts: [string, string][];
  faqs: { question: string; answer: string }[];
  /** Set while the hotel is shut; the page then offers alternatives instead of booking. */
  closed?: string;
}

export const HOTEL_DETAILS: Record<string, UaeDetail> = {
  'burj-al-arab': {
    seoTitle: 'Burj Al Arab Booking & Reopening | Tuwaiq Travel',
    seoDescription: 'Burj Al Arab is closed for restoration until late 2027. Register your dates with Tuwaiq Travel or ask us for a comparable Dubai hotel.',
    h1: 'Booking Burj Al Arab Jumeirah',
    closed: 'Closed for restoration since April 2026. Reopening is targeted for October 2027 and is not yet confirmed.',
    paragraphs: [
      'Burj Al Arab is the sail-shaped hotel on its own island off Jumeirah Beach, joined to the shore by a private bridge. Every room is a suite set over two floors, which is why it is so often chosen for honeymoons, anniversaries and once in a lifetime family trips.',
      'The hotel is being restored and is not taking stays at the moment. If you are planning ahead, send us your preferred dates and we will contact you about reopening. If you are travelling sooner, we can suggest open beachfront hotels with a similar sense of occasion.',
    ],
    facts: [['Area', 'Umm Suqeim, Dubai'], ['Setting', 'Private island with bridge access'], ['Room type', 'Duplex suites only'], ['Status', 'Closed for restoration']],
    faqs: [
      { question: 'Can I book Burj Al Arab now?', answer: 'No. The hotel closed in April 2026 for restoration, with reopening targeted for October 2027.' },
      { question: 'Which hotels can I book instead?', answer: 'Guests who want a landmark beach stay often look at Atlantis The Royal or Bvlgari Resort Dubai.' },
    ],
  },
  'emirates-palace': {
    seoTitle: 'Book Emirates Palace Abu Dhabi | Tuwaiq Travel',
    seoDescription: 'Request rates for Emirates Palace Mandarin Oriental on the Abu Dhabi Corniche, with transfers from Dubai arranged by Tuwaiq Travel.',
    h1: 'Booking Emirates Palace Mandarin Oriental',
    paragraphs: [
      'Emirates Palace is the grand landmark at the western end of the Abu Dhabi Corniche, now run by Mandarin Oriental. It sits behind its own long private beach, with resort pools, water sports and a large choice of places to eat without leaving the grounds.',
      'It suits guests who want Abu Dhabi to be the holiday rather than a day trip: mornings on the sand, then the Louvre Abu Dhabi, Sheikh Zayed Grand Mosque or Yas Island a short drive away. Families and couples flying into Dubai can add a private transfer on the same request.',
    ],
    facts: [['Area', 'West Corniche, Abu Dhabi'], ['Operator', 'Mandarin Oriental'], ['Beach', 'Private'], ['Good for', 'Families, couples, celebrations']],
    faqs: [
      { question: 'Can you arrange a transfer from Dubai to Emirates Palace?', answer: 'Yes. We can add a private car from Dubai or from either airport to your hotel request.' },
      { question: 'How do I get a rate for Emirates Palace?', answer: 'Send your dates and number of guests through the form and we reply with the room options and price.' },
    ],
  },
  'atlantis-the-royal': {
    seoTitle: 'Book Atlantis The Royal Dubai | Tuwaiq Travel',
    seoDescription: 'Request rates for Atlantis The Royal on Palm Jumeirah: celebrity chef dining, the Cloud 22 rooftop pool and sea view suites.',
    h1: 'Booking Atlantis The Royal',
    paragraphs: [
      'Atlantis The Royal stands on the outer crescent of Palm Jumeirah, beside Atlantis The Palm. Its stacked towers hold rooms and suites looking to the sea or back to the Dubai skyline, and its Cloud 22 rooftop pool is one of the best known in the city.',
      'Food is a large part of the draw, with restaurants led by well known chefs including Heston Blumenthal and Nobu. Tell us if a particular table matters to you, so we can raise it when we arrange the stay rather than after you arrive.',
    ],
    facts: [['Area', 'Palm Jumeirah, Dubai'], ['Setting', 'Beach resort on the crescent'], ['Known for', 'Cloud 22 and chef-led dining'], ['Good for', 'Couples, food lovers, celebrations']],
    faqs: [
      { question: 'Is Aquaventure Waterpark close to Atlantis The Royal?', answer: 'It is next door at Atlantis The Palm. Ask us which park access your room rate includes before booking.' },
      { question: 'Can you reserve restaurant tables with the room?', answer: 'Tell us which restaurant and date you want and we will request it, subject to availability.' },
    ],
  },
  bvlgari: {
    seoTitle: 'Book Bvlgari Resort Dubai | Tuwaiq Travel',
    seoDescription: 'Request rates for Bvlgari Resort Dubai on Jumeirah Bay Island: rooms, suites and villas with a marina and beach club.',
    h1: 'Booking Bvlgari Resort Dubai',
    paragraphs: [
      'Bvlgari Resort sits on Jumeirah Bay, a small man-made island joined to the Jumeirah coast by a bridge. The buildings are low and spread out, with a marina, a yacht club and a beach club, so it feels separate from the city while Downtown stays within an easy drive.',
      'Alongside rooms and suites there are villas with their own pools, which is the option to ask about if you are travelling as a family or want privacy. Il Ristorante by Niko Romito looks out over the marina.',
    ],
    facts: [['Area', 'Jumeirah Bay Island, Dubai'], ['Stays', 'Rooms, suites and pool villas'], ['On site', 'Marina, yacht club, beach club'], ['Good for', 'Privacy and quiet luxury']],
    faqs: [
      { question: 'Does Bvlgari Resort Dubai have private pool villas?', answer: 'Yes, the resort has villas with private pools. Ask us for villa availability on your dates.' },
      { question: 'Can I arrange a yacht from the resort?', answer: 'We can quote a private yacht charter for your stay and confirm the boarding point with you.' },
    ],
  },
  'mandarin-oriental-jumeira': {
    seoTitle: 'Book Mandarin Oriental Jumeira | Tuwaiq Travel',
    seoDescription: 'Request rates for Mandarin Oriental Jumeira, Dubai: a beachfront hotel with pools, spa and dining close to Downtown.',
    h1: 'Booking Mandarin Oriental Jumeira',
    paragraphs: [
      'Mandarin Oriental Jumeira is a beach hotel on the Jumeirah shore, close to the older city and to Downtown. It works well for visitors who want sand and sea in the morning and dinner, shopping or the Burj Khalifa in the evening without a long drive across town.',
      'There are several outdoor pools, including one for children, a spa, and restaurants such as Tasca by José Avillez and the Japanese Netsu. If you are travelling with young children, mention their ages so we can ask about connecting rooms.',
    ],
    facts: [['Area', 'Jumeira 1, Dubai'], ['Setting', 'Beachfront'], ['On site', 'Pools, spa, restaurants'], ['Good for', 'Families and short city breaks']],
    faqs: [
      { question: 'Is Mandarin Oriental Jumeira near Downtown Dubai?', answer: 'Yes, it is one of the closer beach hotels to Downtown, usually a short drive depending on traffic.' },
      { question: 'Can you request connecting rooms for a family?', answer: 'We can request them with your booking. The hotel confirms them subject to availability.' },
    ],
  },
  'one-and-only-zaabeel': {
    seoTitle: "Book One&Only One Za'abeel | Tuwaiq Travel",
    seoDescription: "Request rates for One&Only One Za'abeel, the Dubai city resort with dining in The Link, the cantilever between two towers.",
    h1: "Booking One&Only One Za'abeel",
    paragraphs: [
      "One&Only One Za'abeel is a resort in the middle of the city, inside the two towers of One Za'abeel near the financial district. Much of its dining is in The Link, the long cantilever that joins the towers high above the road.",
      'Choose it if your trip is about restaurants, meetings or exhibitions at the World Trade Centre more than the beach. The rooftop Tapasake pool is for adults only, so ask us about pool arrangements if children are coming with you.',
    ],
    facts: [['Area', "Za'abeel, Dubai"], ['Setting', 'City resort in two linked towers'], ['Known for', 'The Link and its restaurants'], ['Good for', 'Business, food lovers, short stays']],
    faqs: [
      { question: "Is One&Only One Za'abeel on the beach?", answer: 'No, it is a city resort. Ask us about a split stay if you want beach days as well.' },
      { question: "Can children use the rooftop pool at One Za'abeel?", answer: 'The Tapasake rooftop pool is for adults aged 21 and over. Check the current family pool options with us.' },
    ],
  },
  'one-and-only-the-palm': {
    seoTitle: 'Book One&Only The Palm Dubai | Tuwaiq Travel',
    seoDescription: 'Request rates for One&Only The Palm: a quiet beach resort on Palm Jumeirah with beachfront villas and marina views.',
    h1: 'Booking One&Only The Palm',
    paragraphs: [
      'One&Only The Palm is the smaller, quieter side of Palm Jumeirah: a low garden resort with its own stretch of beach and views across the water to the Marina towers. It is a common choice for couples who want calm without leaving Dubai.',
      'There are beachfront villas with private plunge pools as well as rooms and suites, and dining is led by the chef Yannick Alléno. Ask for the villa options if you want your own outdoor space.',
    ],
    facts: [['Area', 'Palm Jumeirah, Dubai'], ['Stays', 'Rooms, suites and beach villas'], ['Beach', 'Private'], ['Good for', 'Honeymoons and quiet breaks']],
    faqs: [
      { question: 'Is One&Only The Palm good for a honeymoon?', answer: 'Its low buildings, gardens and beach make it one of the calmer choices for couples in Dubai.' },
      { question: 'Are there villas with private pools?', answer: 'Yes, the resort has beach villas with private plunge pools, subject to availability.' },
    ],
  },
  'the-lana': {
    seoTitle: 'Book The Lana Dubai, Dorchester | Tuwaiq Travel',
    seoDescription: 'Request rates for The Lana, Dorchester Collection, on Marasi Bay: rooftop pool, Dior Spa and Downtown Dubai close by.',
    h1: 'Booking The Lana, Dorchester Collection',
    paragraphs: [
      'The Lana opened in 2024 as the first Dorchester Collection hotel in the Middle East. It stands on Marasi Bay in Business Bay, facing the canal and the marina, with Downtown Dubai and Burj Khalifa just across from it.',
      'Guests get a rooftop infinity pool, the first Dior Spa in the United Arab Emirates and restaurants by the chefs Martín Berasategui and Jean Imbert. Our own office is in Business Bay, so arrangements here are close to hand.',
    ],
    facts: [['Area', 'Marasi Bay, Business Bay, Dubai'], ['Operator', 'Dorchester Collection'], ['Known for', 'Rooftop pool and Dior Spa'], ['Good for', 'City breaks and business']],
    faqs: [
      { question: 'Is The Lana close to Dubai Mall?', answer: 'Yes, Downtown Dubai and Dubai Mall are a short drive from Marasi Bay.' },
      { question: 'Can you book spa treatments with the stay?', answer: 'Tell us the treatments and dates you have in mind and we will request them with your room.' },
    ],
  },
  'four-seasons-jumeirah': {
    seoTitle: 'Book Four Seasons Jumeirah Beach | Tuwaiq Travel',
    seoDescription: "Request rates for Four Seasons Resort Dubai at Jumeirah Beach, with a complimentary children's club for ages 4 to 12.",
    h1: 'Booking Four Seasons Resort Dubai at Jumeirah Beach',
    paragraphs: [
      'Four Seasons Resort Dubai sits on Jumeirah Beach Road with the sea on one side and Downtown a short drive inland. It is one of the easier beach resorts for families, because the city and the sand are both close.',
      'The Kids For All Seasons programme offers supervised activities for children aged 4 to 12 at no extra charge, and family rooms can often be connected. Tell us your children’s ages when you send your dates.',
    ],
    facts: [['Area', 'Jumeirah Beach, Dubai'], ['Operator', 'Four Seasons'], ['Children', 'Complimentary club, ages 4 to 12'], ['Good for', 'Families']],
    faqs: [
      { question: "Is the children's club at Four Seasons Jumeirah Beach free?", answer: 'Yes, the Kids For All Seasons programme is complimentary for children aged 4 to 12.' },
      { question: 'Can we have adjoining rooms?', answer: 'We can ask for connecting rooms with your booking, subject to availability.' },
    ],
  },
  armani: {
    seoTitle: 'Armani Hotel Dubai Booking & Reopening | Tuwaiq',
    seoDescription: 'Armani Hotel Dubai in Burj Khalifa is closed for refurbishment until about March 2027. Register dates or ask for another hotel.',
    h1: 'Booking Armani Hotel Dubai',
    closed: 'Closed for refurbishment since April 2026. Reopening is expected around March 2027, with no exact day announced.',
    paragraphs: [
      'Armani Hotel Dubai occupies floors of Burj Khalifa beside Dubai Mall, with interiors designed around Giorgio Armani’s style. Guests choose it to stay inside the tower itself, with the fountain and the mall at the door.',
      'The hotel is being refurbished and is not taking stays. Send us your dates and we will tell you when rooms go back on sale. For a visit before then, we can quote other Downtown and Business Bay hotels, and Burj Khalifa observation tickets remain a separate booking.',
    ],
    facts: [['Area', 'Downtown Dubai'], ['Setting', 'Inside Burj Khalifa'], ['Next to', 'Dubai Mall'], ['Status', 'Closed for refurbishment']],
    faqs: [
      { question: 'Can I still visit Burj Khalifa while the hotel is closed?', answer: 'Yes, observation deck tickets are booked separately and we can include them in your trip.' },
      { question: 'Which Downtown hotel can I book instead?', answer: 'The Lana on Marasi Bay is close by. Tell us your budget and dates and we suggest options.' },
    ],
  },
  'al-maha': {
    seoTitle: 'Book Al Maha Desert Resort Dubai | Tuwaiq Travel',
    seoDescription: 'Request rates for Al Maha desert resort near Dubai: villas with private pools inside a protected conservation reserve.',
    h1: 'Booking Al Maha Desert Resort & Spa',
    paragraphs: [
      'Al Maha is a small resort inside the Dubai Desert Conservation Reserve, about 45 minutes by road from the city. Each villa has its own temperature-controlled pool and a deck facing open sand towards the Hajar Mountains.',
      'Desert activities such as dune drives, falconry and nature walks form part of the stay. Many visitors spend two nights here before or after their days in Dubai. The resort has age limits for children, so tell us who is travelling.',
    ],
    facts: [['Area', 'Dubai Desert Conservation Reserve'], ['Drive from Dubai', 'About 45 minutes'], ['Stays', 'Villas with private pools'], ['Good for', 'Couples and nature']],
    faqs: [
      { question: 'Are children allowed at Al Maha?', answer: 'There is a minimum age. Send us your children’s ages and we confirm with the resort before you pay.' },
      { question: 'Do I need a car to reach Al Maha?', answer: 'We can arrange a private transfer from your Dubai hotel or the airport.' },
    ],
  },
  'qasr-al-sarab': {
    seoTitle: 'Book Qasr Al Sarab Desert Resort | Tuwaiq Travel',
    seoDescription: 'Request rates for Qasr Al Sarab by Anantara in the Liwa Desert: dunes, pool villas, camel treks and falconry.',
    h1: 'Booking Qasr Al Sarab Desert Resort by Anantara',
    paragraphs: [
      'Qasr Al Sarab is built like a fort among the high dunes of Liwa, on the edge of the Empty Quarter. It is around two hours by road from Abu Dhabi airport, and the distance is the point: there is very little around it but sand.',
      'Guests can choose dune drives, camel treks, falconry, archery and desert walks, some at extra cost, and return to a large pool, a spa with a hammam or a villa with its own plunge pool. Two or three nights suit it best.',
    ],
    facts: [['Area', 'Liwa Desert, Abu Dhabi'], ['From Abu Dhabi airport', 'About two hours'], ['Activities', 'Dunes, camels, falconry'], ['Good for', 'Families and desert lovers']],
    faqs: [
      { question: 'How far is Qasr Al Sarab from Dubai?', answer: 'Allow roughly three to four hours by road from Dubai. We can arrange a private transfer.' },
      { question: 'Are the desert activities included?', answer: 'Several carry an extra charge. We set out what is included when we send your price.' },
    ],
  },
};

const tour = (seoTitle: string, seoDescription: string, h1: string, paragraphs: string[], facts: [string, string][], faqs: [string, string][]): UaeDetail => ({
  seoTitle, seoDescription, h1, paragraphs, facts, faqs: faqs.map(([question, answer]) => ({ question, answer })),
});

export const EXPERIENCE_DETAILS: Record<string, UaeDetail> = {
  'desert-safari': tour('Book a Desert Safari in Dubai | Tuwaiq Travel', 'Morning, evening and premium desert safaris from Dubai and Abu Dhabi, with quad biking options. Ask Tuwaiq for a price.', 'Desert Safari Tours in Dubai & Abu Dhabi',
    ['A desert safari takes you out of the city into the dunes by four-wheel drive. The evening version is the most popular, timed for sunset with dinner at a camp, while the morning version is shorter and cooler and leaves the rest of the day free.',
     'Tell us how many are travelling, any young children or anyone who should skip dune bashing, and whether you prefer a shared vehicle or a private one. We then quote the safari that fits rather than the standard package.'],
    [['Where', 'Dubai and Abu Dhabi deserts'], ['Best months', 'October to April'], ['Options', 'Morning, evening, premium, quad biking']],
    [['Is dune bashing suitable for everyone?', 'No. It is not advised in pregnancy or with back or heart conditions. Ask for a gentle drive instead.'], ['What should I wear on a desert safari?', 'Light clothes, closed or easy shoes and a layer for winter evenings.']]),
  'burj-khalifa': tour('Burj Khalifa Tickets & Sky Views | Tuwaiq Travel', 'Book Burj Khalifa At The Top or SKY tickets, Sky Views Dubai and the fountain lake ride with help from Tuwaiq Travel.', 'Burj Khalifa Tickets & Dubai Sky Views',
    ['Burj Khalifa has two main visits: At The Top, on levels 124 and 125, and SKY, on level 148 with a hosted lounge. Sunset slots go first, so choose your date early if the view at dusk matters to you.',
     'You can add the Dubai Aquarium, a lake ride by the fountains, or see the tower itself from Sky Views Dubai across the road. We time the tickets around the rest of your day in Downtown.'],
    [['Where', 'Downtown Dubai'], ['Visit levels', '124, 125 and 148'], ['Tip', 'Book sunset slots early']],
    [['Which Burj Khalifa ticket should I choose?', 'At The Top suits most visitors. SKY adds the higher level and a quieter lounge.'], ['Can tickets be combined with the aquarium?', 'Yes, combined tickets are available and we can quote them.']]),
  'theme-parks': tour('Dubai & Abu Dhabi Theme Park Tickets | Tuwaiq', 'Tickets for Ferrari World, IMG Worlds, Snow Abu Dhabi, iFly and AYA Universe, with transfers from Dubai if you need them.', 'Theme Park Tickets in Dubai & Abu Dhabi',
    ['The UAE has large theme parks in both cities, many of them indoors, so they work even in summer. Ferrari World is on Yas Island in Abu Dhabi, IMG Worlds of Adventure is in Dubai, and Snow Abu Dhabi offers real snow under a roof.',
     'For a day in Abu Dhabi from Dubai, add a return transfer so nobody has to drive back tired. Send children’s heights as well as ages, because several rides set height limits.'],
    [['Where', 'Dubai and Yas Island'], ['Weather', 'Many parks are indoors'], ['Tip', 'Check ride height limits']],
    [['Can you include transport to Ferrari World from Dubai?', 'Yes, we can quote the ticket with a return transfer from your Dubai hotel.'], ['Are theme parks open in summer?', 'The indoor parks run through summer. Opening days can change, so we confirm your date.']]),
  'water-parks': tour('Dubai Water Park Tickets | Tuwaiq Travel', 'Tickets for Atlantis Aquaventure, Wild Wadi, Yas Water World, Legoland Water Park and the Lost World Aquarium.', 'Water Park Tickets in Dubai & Abu Dhabi',
    ['Aquaventure at Atlantis The Palm is the big day out on Palm Jumeirah, Wild Wadi sits by the Jumeirah coast, and Yas Water World is the Abu Dhabi choice. Legoland Water Park is aimed at younger children.',
     'Some hotel rates include a water park, so ask before buying tickets separately. If you are staying with us, we check what your room already includes and only quote what is missing.'],
    [['Where', 'Dubai and Abu Dhabi'], ['For young children', 'Legoland Water Park'], ['Add on', 'Lost World Aquarium']],
    [['Which water park is best for small children?', 'Legoland Water Park is designed around younger children.'], ['Does my hotel include water park entry?', 'Some Palm Jumeirah rates do. We check your booking before quoting tickets.']]),
  'dhow-cruises': tour('Dhow Dinner Cruise Dubai Booking | Tuwaiq', 'Dinner cruises in Dubai Marina, on Dubai Creek and in Abu Dhabi, plus Musandam and Khasab day trips to Oman.', 'Dhow Dinner Cruises in Dubai & Abu Dhabi',
    ['A dhow is a traditional wooden boat, now fitted for dinner on the water. The Marina route shows the towers lit at night, while the Creek route passes old Dubai with its souks and wind towers, and is usually the calmer and cheaper of the two.',
     'For a full day out, the Musandam Dibba and Khasab trips cross into Oman for the coast and its inlets. You will need your passport and the right entry permission for Oman, so send your nationality with your request.'],
    [['Where', 'Marina, Creek, Abu Dhabi'], ['Day trips', 'Musandam and Khasab, Oman'], ['Bring', 'Passport for Oman trips']],
    [['Marina or Creek dinner cruise?', 'Marina for skyscrapers and lights, Creek for old Dubai and a quieter evening.'], ['Do I need a visa for the Oman trips?', 'It depends on your nationality and residence. We check before you book.']]),
  yachts: tour('Yacht Rental Dubai With Captain | Tuwaiq Travel', 'Private yacht rental, superyacht experiences, canal cruises and dinner cruises in Dubai for couples, families and groups.', 'Yacht Rental & Boat Cruises in Dubai',
    ['A private charter gives you the boat, captain and crew for your group, with routes usually passing Dubai Marina, Palm Jumeirah and the coast by Burj Al Arab. Shared superyacht and dinner cruises cost less if you are only two.',
     'Tell us the number of guests, how long you want on the water and whether you are marking an occasion. Food, decoration and swimming stops are arranged in advance with the operator.'],
    [['Where', 'Dubai Marina and Dubai Canal'], ['Options', 'Private or shared'], ['Occasions', 'Birthdays, proposals, anniversaries']],
    [['How many people can join a private yacht?', 'It depends on the boat. Give us your group size and we offer suitable yachts.'], ['Can we have food on board?', 'Yes, catering can be arranged ahead with most charters.']]),
  'water-activities': tour('Water Sports in Dubai: Book Online | Tuwaiq', 'Kayaking, parasailing, deep sea fishing and surfing in Dubai, arranged with timings and transfers by Tuwaiq Travel.', 'Water Activities in Dubai',
    ['Dubai’s coast offers quiet options and lively ones: kayaking in calm water, parasailing above the sea, surfing sessions and half day fishing trips into the Arabian Gulf.',
     'Sea conditions decide what runs on a given day, mornings are generally calmer, and summer heat is strong on the water. Let us know who can swim and whether this is a first time, so we match the operator to you.'],
    [['Where', 'Dubai coast'], ['Calmest', 'Mornings'], ['Best months', 'October to April']],
    [['Do I need to know how to swim?', 'For most activities you should be comfortable in water. Tell us if you are not.'], ['What happens in bad weather?', 'Operators move or cancel trips for safety. We confirm the terms when we quote.']]),
  adventure: tour('Adventure Activities in Dubai | Tuwaiq Travel', 'Desert buggies, Dinner in the Sky, camel riding and Deep Dive Dubai, booked through Tuwaiq.', 'Adventure & Thrill Experiences in the UAE',
    ['For something bigger than a sightseeing tour: drive a buggy across the dunes, dine at a table held in the air, dive in the deep indoor pool at Deep Dive Dubai, or head up Jebel Jais in Ras Al Khaimah, where the zipline is closed for now.',
     'Most of these set limits on age, weight or health. Send us the details of everyone taking part before you pick a date, so nobody is turned away at the gate.'],
    [['Where', 'Dubai and Ras Al Khaimah'], ['Check', 'Age, weight and health limits'], ['Book ahead', 'Zipline and dive slots']],
    [['Are there age limits?', 'Yes, each activity sets its own. We confirm them for your group.'], ['Can a beginner try Deep Dive Dubai?', 'Introductory dives are offered for first timers, subject to a health check.']]),
  'helicopter-balloon': tour('Helicopter & Balloon Rides Dubai | Tuwaiq', 'Helicopter tours over Palm Jumeirah and Downtown, and sunrise hot air balloon flights, shared or private.', 'Helicopter Tours & Hot Air Balloon Flights in Dubai',
    ['A helicopter flight shows the Palm, the coast and the Downtown towers in a matter of minutes. A balloon flight is the opposite: a pre-dawn start, then a slow drift over the desert as the sun comes up.',
     'Both depend on the weather, and balloons usually fly only in the cooler months. Keep a spare morning in your plan in case a flight is moved.'],
    [['Balloon timing', 'Sunrise'], ['Flights', 'Shared or private'], ['Tip', 'Keep a spare day']],
    [['What if the flight is cancelled for weather?', 'Operators offer another date or follow their refund terms, which we share before booking.'], ['Are private flights available?', 'Yes, both private helicopter and private balloon flights can be quoted.']]),
  'city-tours': tour('Dubai & Abu Dhabi City Tours | Tuwaiq Travel', 'Guided city tours of Dubai, Abu Dhabi and Al Ain, shared or private, including a combined Ferrari World day.', 'City Tours of Dubai, Abu Dhabi & Al Ain',
    ['A city tour is the quickest way to get your bearings. In Dubai it usually joins the old quarter, the Creek and the modern landmarks. Abu Dhabi adds the Grand Mosque and the Corniche, and Al Ain offers forts and date palm oasis.',
     'Choose a private car if you are travelling with older relatives or want to set your own pace. Tell us the language you would like your guide to speak and we check who is available.'],
    [['Cities', 'Dubai, Abu Dhabi, Al Ain'], ['Format', 'Shared or private'], ['Dress', 'Modest clothing for mosques']],
    [['What should I wear at Sheikh Zayed Grand Mosque?', 'Long sleeves and trousers or a long skirt, and a head covering for women.'], ['Can I get a guide in my language?', 'English is standard. Other languages depend on availability.']]),
  culture: tour('Dubai Attraction Tickets & Museums | Tuwaiq', 'Dubai Frame, Louvre Abu Dhabi, The View at The Palm, Dubai Safari Park and Miracle Garden tickets.', 'Culture & Attraction Tickets in the UAE',
    ['Some of the UAE’s best days are quiet ones: the Louvre Abu Dhabi under its patterned dome on Saadiyat Island, the Dubai Frame in Zabeel Park, or the view over the whole Palm from The View.',
     'Dubai Safari Park and Miracle Garden are seasonal and close for the hottest months. Send your travel dates first, and we suggest what is actually open while you are here.'],
    [['Where', 'Dubai and Saadiyat Island'], ['Seasonal', 'Safari Park and Miracle Garden'], ['Good for', 'All ages']],
    [['Is Miracle Garden open all year?', 'No, it opens for the cooler season. We check your dates.'], ['Can you book several attractions together?', 'Yes, send your list and we plan them by area and day.']]),
  dining: tour('Special Dining Experiences Dubai | Tuwaiq Travel', 'Tables at Atlantis, Emirates Palace, Dubai restaurants and immersive dinners, requested for you by Tuwaiq Travel.', 'Dining Experiences in Dubai & Abu Dhabi',
    ['A special dinner can be the high point of a trip, from Atlantis on the Palm to Emirates Palace in Abu Dhabi, or an immersive show where the walls change with each course.',
     'Venues change their menus, dress codes and opening days, and some are closed for renovation, including those inside Burj Al Arab until it reopens. We confirm the table before you plan the evening around it.'],
    [['Where', 'Dubai and Abu Dhabi'], ['Check', 'Dress code'], ['Tell us', 'Allergies and diet needs']],
    [['Can I eat at Burj Al Arab now?', 'Not while the hotel is closed for restoration. We can suggest another landmark table.'], ['Can you note dietary needs?', 'Yes, add them to your request and we pass them to the restaurant.']]),
  events: tour('Dubai Events, Shows & New Year | Tuwaiq Travel', 'New Year parties in Dubai Marina, the Dubai Racing Carnival, concerts, comedy and private celebrations.', 'Dubai Events, Shows & Celebrations',
    ['The cooler months fill Dubai’s calendar: racing at Meydan, concerts and comedy at venues such as Coca-Cola Arena, and New Year nights around the Marina and Downtown.',
     'Programmes change from season to season, so tell us your dates and what you enjoy. For a birthday, engagement or company evening, we can plan the venue and transport together.'],
    [['Peak season', 'November to March'], ['Venues', 'Meydan, Coca-Cola Arena, Marina'], ['Book early', 'New Year']],
    [['When should I book New Year in Dubai?', 'As early as you can, since popular venues and hotels fill weeks ahead.'], ['Can you organise a private celebration?', 'Yes, send the date, guest number and budget.']]),
  transfers: tour('Dubai Airport Transfers & Driver | Tuwaiq', 'Airport pick-up and drop-off, a private car with driver, Abu Dhabi to Dubai transfers and Marhaba meet and assist.', 'Airport Transfers & Private Drivers in the UAE',
    ['Land, find your driver and go straight to the hotel. We arrange airport pick-ups and drop-offs, a car with a driver for a full day of visits, and transfers between Dubai and Abu Dhabi.',
     'Send your flight number, the number of passengers and how much luggage you carry, including pushchairs or golf bags, so the vehicle is the right size. Marhaba meet and assist can be added for help through the airport.'],
    [['Airports', 'Dubai and Abu Dhabi'], ['Options', 'Transfer or full day driver'], ['Send', 'Flight number and luggage']],
    [['What if my flight is late?', 'Give us the flight number so the pick-up can follow the arrival time.'], ['Can I get a child seat?', 'Ask when you book and state the child’s age.']]),
  'abu-dhabi': tour('Abu Dhabi Tours From Dubai | Tuwaiq Travel', 'Abu Dhabi day trips and stays: Grand Mosque city tour, Louvre, Snow Abu Dhabi, desert safari and transfers.', 'Abu Dhabi Tours & Experiences',
    ['Abu Dhabi is an easy day from Dubai and rewards a night or two. A full day tour takes in the Sheikh Zayed Grand Mosque and the Corniche, with the Louvre on Saadiyat Island or the Yas Island parks as additions.',
     'If you want the desert too, the capital has its own safaris, and the Liwa dunes lie further south for an overnight stay. Tell us how long you have and we set a realistic route.'],
    [['From Dubai', 'About 90 minutes by road'], ['Highlights', 'Grand Mosque, Louvre, Yas Island'], ['Stay', 'Emirates Palace or Liwa']],
    [['Can I see Abu Dhabi in one day?', 'Yes, the main sights fit in a day. Parks on Yas Island deserve their own day.'], ['Do you arrange overnight stays?', 'Yes, we can quote a hotel with your tour.']]),
  'ras-al-khaimah': tour('Ras Al Khaimah Tours From Dubai | Tuwaiq', 'Jebel Jais visits, desert safari with dinner, city tour and sunrise balloon flights in Ras Al Khaimah.', 'Ras Al Khaimah Tours & Adventures',
    ['Ras Al Khaimah is the mountain and desert emirate north of Dubai. Jebel Jais, the highest peak in the UAE, has big views and cooler air (its zipline is closed for now), and the dunes below host safaris with dinner.',
     'It can be done as a long day from Dubai or as a short beach stay. Add a transfer if you would rather not drive the mountain road yourself after an active day.'],
    [['From Dubai', 'About 90 minutes by road'], ['Highest point', 'Jebel Jais'], ['Highlights', 'Mountain, safari, balloon']],
    [['Is Jebel Jais cooler than Dubai?', 'Yes, temperatures on the mountain are noticeably lower.'], ['Can you pick us up from Dubai?', 'Yes, we can quote return transport with your activities.']]),
};

export interface GuideSection { heading: string; paragraphs: string[] }

export const HOTEL_GUIDE: GuideSection[] = [
  { heading: 'How to choose a luxury hotel in the UAE', paragraphs: [
    'Start with what you want to wake up to. Palm Jumeirah gives you resort life with the sea on both sides, the Jumeirah shore keeps the beach near the city, Downtown and Business Bay put shopping and restaurants at the door, and the desert resorts trade all of that for silence.',
    'Then think about who is travelling. Families tend to need connecting rooms and a children’s club, couples often prefer a quieter garden resort, and business visitors save hours by sleeping near the financial district.' ] },
  { heading: 'When to book a Dubai or Abu Dhabi hotel', paragraphs: [
    'November to March is the high season, with mild days and the highest rates, and New Year and large exhibitions fill the best rooms first. Summer brings far lower prices, when indoor attractions and hotel pools carry the holiday.',
    'We quote for your exact dates, set out what the rate includes and flag anything closed for renovation before you pay.' ] },
];

export const EXPERIENCE_GUIDE: GuideSection[] = [
  { heading: 'Planning things to do in Dubai and Abu Dhabi', paragraphs: [
    'Group your days by area. Downtown pairs Burj Khalifa with the fountains and the mall, the Marina pairs a dhow dinner with a yacht or a walk on the beach, and Abu Dhabi deserves a full day of its own.',
    'Leave the desert safari and any balloon or helicopter flight early in your trip, so there is room to move them if the weather changes.' ] },
  { heading: 'Booking tours as a visitor to the UAE', paragraphs: [
    'You can ask for one activity or a whole itinerary with hotel and transfers. Give us your dates, ages and the language you prefer, and we confirm what is open and what it costs before anything is booked.',
    'Visitors from Saudi Arabia, Europe and North America often add a private driver, which makes several stops in a day far easier.' ] },
];

/**
 * UAE experiences and luxury hotels, from the deck prepared by Mr. Ahmed Mohsen (December 2026).
 * Prices are on request on purpose: the deck's figures are supplier prices before Tuwaiq's margin,
 * so they must not be published.
 */

export interface UaeCategory {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export interface UaeHotel {
  slug: string;
  name: string;
  area: string;
  image: string;
  imageAlt: string;
  note: string;
}

const img = (name: string) => `/images/uae/${name}.webp`;

export const UAE_CATEGORIES: UaeCategory[] = [
  { slug: 'desert-safari', name: 'Desert Safari', image: img('desert-safari'), imageAlt: 'Four-wheel drive on a sand dune at sunset',
    items: ['Evening desert safari', 'Morning desert safari', 'Premium desert safari', 'Desert safari with quad biking', 'Desert safari in Abu Dhabi'] },
  { slug: 'burj-khalifa', name: 'Burj Khalifa & Sky Views', image: img('burj-khalifa-views'), imageAlt: 'Burj Khalifa above the Dubai skyline',
    items: ['Burj Khalifa At The Top tickets', 'Burj Khalifa SKY tickets', 'Burj Khalifa and Aquarium tickets', 'Sky Views Dubai', 'Dubai Fountain show and lake ride'] },
  { slug: 'theme-parks', name: 'Theme Parks', image: img('theme-parks'), imageAlt: 'Classic blue sports car on display at Ferrari World Abu Dhabi',
    items: ['Ferrari World', 'IMG Worlds of Adventure', 'Snow Abu Dhabi', 'iFly Dubai', 'AYA Universe Dubai'] },
  { slug: 'water-parks', name: 'Water Parks', image: img('water-parks'), imageAlt: 'Slides and pools at Aquaventure on Palm Jumeirah',
    items: ['Atlantis Aquaventure', 'Wild Wadi', 'Yas Water World', 'Legoland Water Park', 'Lost World Aquarium (The Lost Chambers)'] },
  { slug: 'dhow-cruises', name: 'Dhow Dinner Cruises', image: img('dhow-cruises'), imageAlt: 'Dubai Marina towers seen from the water',
    items: ['Dinner cruise in Dubai Marina', 'Dinner cruise on Dubai Creek', 'Dhow cruise in Abu Dhabi', 'Musandam Dibba tour', 'Khasab tour in Oman'] },
  { slug: 'yachts', name: 'Yachts & Boat Cruises', image: img('yachts'), imageAlt: 'Motor yachts moored in front of Burj Al Arab',
    items: ['Private luxury yacht rental', 'Superyacht experience', 'Dubai Canal luxury cruise', 'Yacht dinner cruise', 'Anniversary party on a dhow'] },
  { slug: 'water-activities', name: 'Water Activities', image: img('water-activities'), imageAlt: 'Palm Jumeirah beachfront seen from the sea',
    items: ['Kayaking', 'Parasailing', 'Deep sea fishing', 'Surfing'] },
  { slug: 'adventure', name: 'Adventure & Thrills', image: img('adventure'), imageAlt: 'Skydivers above Palm Jumeirah',
    items: ['Desert buggy driving', 'Dinner in the Sky', 'Camel riding', 'Deep Dive Dubai', 'Jebel Jais zipline (closed for now)'] },
  { slug: 'helicopter-balloon', name: 'Helicopter & Hot Air Balloon', image: img('helicopter-balloon'), imageAlt: 'Red helicopter on a helipad at JBR',
    items: ['Helicopter tour of Dubai', 'Private helicopter tour', 'Hot air balloon flight', 'Private balloon flight', 'Breakfast in the Sky with a balloon flight'] },
  { slug: 'city-tours', name: 'City Tours', image: img('city-tours'), imageAlt: 'Old watchtower in the Al Fahidi district of Dubai',
    items: ['Dubai city tour', 'Abu Dhabi city tour from Dubai', 'Full day Abu Dhabi city tour', 'Al Ain city tour', 'Abu Dhabi tour with Ferrari World'] },
  { slug: 'culture', name: 'Culture & Attractions', image: img('culture'), imageAlt: 'Museum of the Future among Dubai office towers',
    items: ['Dubai Frame', 'Louvre Abu Dhabi', 'The View at The Palm', 'Dubai Safari Park', 'Dubai Miracle Garden'] },
  { slug: 'dining', name: 'Dining Experiences', image: img('dining'), imageAlt: 'Gilded entrance hall inside a Dubai hotel',
    items: ['Landmark hotel dining', 'Lunch or dinner at Atlantis', 'Dining at Emirates Palace', 'Seven Paintings immersive dinner', 'Gastronomy restaurant in Dubai'] },
  { slug: 'events', name: 'Events, Shows & Celebrations', image: img('events'), imageAlt: 'Coca-Cola Arena in Dubai lit red at night',
    items: ['New Year parties in Dubai Marina', 'Dubai Racing Carnival', 'Concerts and live comedy', 'Private celebrations'] },
  { slug: 'transfers', name: 'Transfers & Airport Services', image: img('transfers'), imageAlt: 'Passenger aircraft at a Dubai airport gate',
    items: ['Airport pick-up and drop-off', 'Private vehicle with driver for a full day', 'Abu Dhabi to Dubai transfers', 'Marhaba meet and assist'] },
];

export const UAE_EMIRATES: UaeCategory[] = [
  { slug: 'abu-dhabi', name: 'Abu Dhabi', image: img('abu-dhabi'), imageAlt: 'Palm-lined walkway towards Sheikh Zayed Grand Mosque',
    items: ['Desert safari', 'Snow Abu Dhabi', 'Full day city tour', 'Louvre Abu Dhabi', 'Transfers to and from Dubai'] },
  { slug: 'ras-al-khaimah', name: 'Ras Al Khaimah', image: img('ras-al-khaimah'), imageAlt: 'Jebel Jais mountain under a wide sky',
    items: ['Desert safari with dinner', 'City tour', 'Jebel Jais zipline (closed for now)', 'Sunrise hot air balloon', 'Dubai Fountain lake ride from Ras Al Khaimah'] },
];

export const UAE_HOTELS: UaeHotel[] = [
  { slug: 'burj-al-arab', name: 'Burj Al Arab Jumeirah', area: 'Umm Suqeim, Dubai', image: img('burj-al-arab'), imageAlt: 'Burj Al Arab lit at night behind palm trees', note: 'All-suite duplex hotel on its own island.' },
  { slug: 'emirates-palace', name: 'Emirates Palace Mandarin Oriental', area: 'West Corniche, Abu Dhabi', image: img('emirates-palace'), imageAlt: 'Gilded interior galleries of Emirates Palace', note: 'Palace hotel on the Abu Dhabi Corniche.' },
  { slug: 'atlantis-the-royal', name: 'Atlantis The Royal', area: 'Palm Jumeirah, Dubai', image: img('atlantis-the-royal'), imageAlt: 'Stacked towers of Atlantis The Royal on Palm Jumeirah', note: 'Resort on the outer crescent of Palm Jumeirah.' },
  { slug: 'bvlgari', name: 'Bvlgari Resort Dubai', area: 'Jumeirah Bay Island, Dubai', image: img('bvlgari-area'), imageAlt: 'Dubai skyline at sunset, seen from the coast', note: 'Low-rise resort on a private island off Jumeirah.' },
  { slug: 'mandarin-oriental-jumeira', name: 'Mandarin Oriental Jumeira', area: 'Jumeira 1, Dubai', image: img('mandarin-jumeira-area'), imageAlt: 'Jumeirah beach seen from the water', note: 'Beachfront hotel close to the city centre.' },
  { slug: 'one-and-only-zaabeel', name: "One&Only One Za'abeel", area: "Za'abeel, Dubai", image: img('one-zaabeel'), imageAlt: "The two linked towers of One Za'abeel", note: "City resort in the linked towers of One Za'abeel." },
  { slug: 'one-and-only-the-palm', name: 'One&Only The Palm', area: 'Palm Jumeirah, Dubai', image: img('one-and-only-palm-area'), imageAlt: 'Palm Jumeirah seen from a distance', note: 'Quiet resort on the west side of the Palm.' },
  { slug: 'the-lana', name: 'The Lana, Dorchester Collection', area: 'Marasi Bay, Business Bay, Dubai', image: img('the-lana-area'), imageAlt: 'Dubai Water Canal lit at night', note: 'Waterfront hotel on the Dubai Canal.' },
  { slug: 'four-seasons-jumeirah', name: 'Four Seasons Resort Dubai at Jumeirah Beach', area: 'Jumeirah Beach, Dubai', image: img('four-seasons-area'), imageAlt: 'Sandy beach with Dubai towers behind', note: 'Family-friendly beach resort on Jumeirah Road.' },
  { slug: 'armani', name: 'Armani Hotel Dubai', area: 'Burj Khalifa, Downtown Dubai', image: img('armani-burj-khalifa'), imageAlt: 'Burj Khalifa, home of the Armani Hotel', note: 'Hotel inside Burj Khalifa, beside Dubai Mall.' },
  { slug: 'al-maha', name: 'Al Maha, a Luxury Collection Desert Resort & Spa', area: 'Dubai Desert Conservation Reserve', image: img('al-maha'), imageAlt: 'Desert resort among trees, seen from the air', note: 'Desert suites inside a protected reserve.' },
  { slug: 'qasr-al-sarab', name: 'Qasr Al Sarab Desert Resort by Anantara', area: 'Liwa Desert, Abu Dhabi', image: img('qasr-al-sarab-area'), imageAlt: 'Red dunes of the Liwa desert', note: 'Desert resort among the dunes of the Empty Quarter.' },
];

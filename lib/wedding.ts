import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Ralph and Juna": the site shows the groom first.
  groom: "Ralph",
  bride: "Juna",
  groomFull: "Ar. Ralph Christian N. Maniago",
  brideFull: "Dr. Juna Jezelle Jane L. Kinazo",
  monogram: ["R", "J"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the dark loading screen and the hero photo (made from coupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "#RalphAndJuna2027", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 2:00 PM, reception to follow
  dateISO: "2027-01-22T14:00:00+08:00",
  dateLabel: "January 22, 2027",
  endISO: "2027-01-22T21:00:00+08:00", // after the reception (for search engines' event listing)

  meta: {
    title: "Ralph & Juna · January 22, 2027 · Wedding Invitation",
    description: "Together with their families, Ralph & Juna joyfully invite you to celebrate their wedding on Friday, January 22, 2027 — ceremony at 2:00 PM at San Carlos Borromeo Parish Church, Isulan, Sultan Kudarat, and reception to follow at SK Convention Center, Tacurong City. Open your invitation and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (og/link-preview-ralph-juna-v2.jpg, a 1200px JPG made from og/newLinkPreview.png)
    image: "/og/link-preview-ralph-juna-v2.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 628,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Christina%20Perri%20-%20A%20Thousand%20Years%20(Piano%20Cello%20Cover).mp3",

  // Ceremony at the parish church, reception at the convention center (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "San Carlos Borromeo Parish Church",
    address: "Isulan, Sultan Kudarat",
    time: "2:00 PM",
    image: "ceremony",
    images: ["/images/details/ceremony.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=San+Carlos+Borromeo+Parish+Church+Isulan+Sultan+Kudarat",
  },
  reception: {
    label: "Reception",
    name: "SK Convention Center",
    address: "Along National Highway, EJC, Montilla, Tacurong City",
    time: "To follow",
    image: "reception",
    images: ["/images/details/reception.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SK+Convention+Center+Tacurong+City+Sultan+Kudarat",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // "" hides the section — paste the couple's film link in the dashboard
    thumbnail: "/images/landscape/couples%20(7).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "Two Hearts, One Story",
    intro: "“Love is patient, love is kind… It always protects, always trusts, always hopes, always perseveres.” — 1 Corinthians 13:4, 7",
    chapters: [
      { when: "The beginning", title: "Two Callings", image: "/images/portrait/couples%20(8).webp",
        text: "He designs spaces where life happens; she cares for the lives within them. An architect and a doctor — two busy hearts, each walking a path that was quietly leading toward the other." },
      { when: "Getting to know you", title: "Endless Conversations", image: "/images/portrait/couples%20(6).webp",
        text: "Long talks over good food, laughter that made the hours disappear, and the comfort of finding someone who simply understands. Somewhere between the stories and the smiles, a friendship became something more." },
      { when: "Growing together", title: "Through Every Season", image: "/images/portrait/couples%20(10).webp",
        text: "Through busy days and quiet ones, they learned to pray together, to listen, and to choose each other again and again — building, like any good design, on a foundation that lasts." },
      { when: "The question", title: "Forever Starts with Yes", image: "/images/portrait/couples%20(7).webp",
        text: "One unforgettable moment, one ring and one heartfelt question. Ralph asked Juna to spend the rest of her life with him — and she said yes." },
      { when: "January 22, 2027", title: "Our Forever Begins", image: "/images/portrait/couples%20(2).webp",
        text: "“So they are no longer two, but one.” — Matthew 19:6. On January 22, 2027, before God, our families and our dearest friends, we will say “I do” at San Carlos Borromeo Parish Church — and we would love for you to be there." },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "1:30 PM", label: "Guest Arrival", place: "San Carlos Borromeo Parish Church", note: "Kindly be seated 30 minutes before the ceremony" },
    { time: "2:00 PM", label: "Wedding Ceremony", place: "San Carlos Borromeo Parish Church" },
    { time: "To follow", label: "Reception", place: "SK Convention Center, Tacurong City", icon: "program" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful — and we want you to rest well. Here are a few places close to the reception in Tacurong City that we happily recommend.",
    note: "Rooms in Tacurong are few and may fill up around our wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to message us — we’d love to help.",
    // photos: the hotels' own listing photos, credited on each card (lib: public/images/stay)
    hotels: [
      {
        name: "Wyattel Suites",
        address: "National Highway, Brgy. San Emmanuel, Tacurong City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Wyattel+Suites+Tacurong+City",
        note: "Our top pick: right along the national highway, just minutes from downtown and an easy drive to SK Convention Center. Comfortable rooms, warm staff and a restaurant on site — perfect after a long night of celebrating with us.",
        images: ["/images/stay/wyattel-1.webp", "/images/stay/wyattel-2.webp"],
        credit: "Wyattel Suites via Travelmyth",
        creditUrl: "https://www.travelmyth.com/Tacurong-City/Hotels",
      },
      {
        name: "King Bayya Residences",
        address: "Isulan Road, Brgy. New Carmen, Tacurong City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=King+Bayya+Residences+Tacurong+City",
        note: "A cozy, homey stay on the road between Isulan and Tacurong — handy for both the church and the reception. Spacious rooms that are great for families or friends travelling together.",
        images: ["/images/stay/king-bayya-1.webp"],
        credit: "King Bayya Residences via Trip.com",
        creditUrl: "https://www.trip.com/hotels/tacurong-city-hotel-detail-45723365/king-bayya-residences",
      },
      {
        name: "Sodela Events Place & Inn",
        address: "Katungal, Tacurong City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Sodela+Events+Place+and+Inn+Tacurong+City",
        note: "“A home away from home” — and it truly feels that way. Clean, air-conditioned family rooms, free parking and a 24-hour front desk, only a short ride from the reception.",
        images: ["/images/stay/sodela-1.webp"],
        credit: "Sodela Events Place & Inn via Travelmyth",
        creditUrl: "https://www.travelmyth.com/Tacurong-City/Hotels",
      },
      {
        name: "Residencia Helen",
        address: "Katungal, Tacurong City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Residencia+Helen+Tacurong+City",
        note: "A charming, quiet bed-and-breakfast with lovely wooden interiors — highly rated by guests and a peaceful place to rest before and after our big day.",
        images: ["/images/stay/residencia-helen-1.webp"],
        credit: "Residencia Helen via Travelmyth",
        creditUrl: "https://www.travelmyth.com/Tacurong-City/Hotels",
      },
    ] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Sultan Kudarat",
    intro: "Staying a little longer? Here are a few places we love near the church and the reception.",
    spots: [] as Spot[],
  },

  // Guest attire color palette
  motif: [
    { name: "Royal Blue", hex: "#10226E" },
    { name: "Magenta", hex: "#DA489B" },
    { name: "Pastel Pink", hex: "#EBBFCE" },
    { name: "Champagne", hex: "#EEE0D7" },
    { name: "Navy", hex: "#121A3F" },
  ],

  dressCode: {
    // content revision: a Dress Code saved in the dashboard before this revision is replaced by the one below
    // (lib/content.ts). Bump it when the built-in dress code must win over an older saved one.
    rev: 2,
    subtitle: "Strictly Formal Attire", // under the title (the motif's name); "" = none
    guideImage: "", // attire illustration under the banner; "" = none
    showGuide: true,
    kind: "", // heading above the color circles (shown right after the groups); "" = none
    showMotif: true, // the color circles
    // one item per line = a bulleted list; a line in CAPITALS = its heading. "" = none
    intro: "",
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Black Suit & Gray Necktie",
        ladies: "Long Gown in Shades of Gray",
        colors: [],
        image: "/images/details/principalsponsors.webp",
        hidden: false,
      },
      {
        title: "Secondary Sponsors",
        gentlemen: "Black Suit & Dark Blue Necktie",
        ladies: "Long Gown in Midnight Blue",
        colors: [],
        image: "/images/details/secondarysponsors.webp",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "Long Sleeves Polo & Slacks",
        ladies: "Long Dress/Gown",
        colors: [], // the guests' colors are the palette right under this group (motif above)
        image: "/images/details/guest.webp",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, in the printed order, two to a row (left, right);
  // role Ninong/Ninang only sets the invitation's wording. Role "Principal Sponsor" sits alone on its own row, centred. Order = the printed entourage.
  invites: [
    { name: "Mr. Adonis C. Maniago", nickname: "", role: "Parent of the Groom", status: "approved" },
    { name: "Mrs. Beverly N. Maniago", nickname: "", role: "Parent of the Groom", status: "approved" },
    { name: "PCMS Junfel A. Kinazo (Ret.)", nickname: "", role: "Parent of the Bride", status: "approved" },
    { name: "Mrs. Nancy L. Kinazo", nickname: "", role: "Parent of the Bride", status: "approved" },
    { name: "Sec. Suharto T. Mangudadatu, PH.D.", nickname: "", role: "Ninong", status: "approved" },
    { name: "Hon. Bai Mariam S. Mangudadatu", nickname: "", role: "Ninang", status: "approved" },
    { name: "Hon. Charles Federic R. Ploteña", nickname: "", role: "Ninong", status: "approved" },
    { name: "Hon. Anabelle Midtimbang-Ploteña", nickname: "", role: "Ninang", status: "approved" },
    { name: "Hon. Bai Rihan M. Sakaluran", nickname: "", role: "Ninang", status: "approved" },
    { name: "Hon. Atty. Arnold H. Armada", nickname: "", role: "Ninong", status: "approved" },
    { name: "Hon. Elizer David Segura, MPA", nickname: "", role: "Principal Sponsor", status: "approved" },
    { name: "Hon. Basilio San Miguel", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Genevieve San Miguel", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Jeffrey Galinato", nickname: "", role: "Ninong", status: "approved" },
    { name: "Dr. Gina C. Galinato", nickname: "", role: "Ninang", status: "approved" },
    { name: "Dr. Gilson L. Laspiñas", nickname: "", role: "Ninong", status: "approved" },
    { name: "Dra. Maevic Bermejo-Laspiñas", nickname: "", role: "Ninang", status: "approved" },
    { name: "Dr. Erwin Equipado", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Abeth G. Equipado", nickname: "", role: "Ninang", status: "approved" },
    { name: "BGen. Ramil Labastida (Ret.)", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Monique Labastida", nickname: "", role: "Ninang", status: "approved" },
    { name: "COL. Noel U. Kinazo (Ret.)", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Cora Kinazo", nickname: "", role: "Ninang", status: "approved" },
    { name: "COL. Ferdinand Buscato (Ret.)", nickname: "", role: "Ninong", status: "approved" },
    { name: "Dra. Lorrevi Joy A. Delfin", nickname: "", role: "Ninang", status: "approved" },
    { name: "PLTCOL. Richard F. Buletic", nickname: "", role: "Ninong", status: "approved" },
    { name: "Dra. Arlene Reyes-Buletic", nickname: "", role: "Ninang", status: "approved" },
    { name: "PLTCOL. Basman Macarangal Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "PLTCOL. Sheryll O. Macarangal", nickname: "", role: "Ninang", status: "approved" },
    { name: "PLTCOL. Ariel S. Genotiva", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Charina E. Genotiva, RMT", nickname: "", role: "Ninang", status: "approved" },
    { name: "LT. Roel R. Reyes (Ret.)", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Derhana B. Reyes, MPA", nickname: "", role: "Ninang", status: "approved" },
    { name: "PEMS Efren V. Emma", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Liezel U. Emma", nickname: "", role: "Ninang", status: "approved" },
    { name: "F/CINSP. Junily A. Kinazo (Ret.)", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Liezl Kinazo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Atty. Renato Consebit", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Arvie Consebit", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Allan Peter Lu. Linayan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Suriana Kalid", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Joselito Mercado", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Grace Mercado", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Mauro Del Socorro", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Betty P. Quezon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Armando Tueres", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Mary Grace Tueres", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Edgar M. Gatmaitan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Jocelyn M. Gatmaitan", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. John Frederick U. Kinazo", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Celeris S. Kinazo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Rixor L. Legada", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Rachel G. Legada", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Lemuel J. Timbad", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Hayde Timbad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Engr. Noel J. Timbad", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Amelita M. Timbad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Ar. Jim Harris Bastes", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Sylvette Bastes", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Danilo Jamison", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Rosila P. Jamison", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Carlito M. Abrera", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Aida B. Abrera", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Johnfred Galor", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Sabina Galor", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rolando H. Yap", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Arlene A. Yap", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Leo Benson Rubin", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Leslie D. Rubin", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Edwin Lee", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Marilyn Lee", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Arnel Tobia", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Maregene Tobia", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Renato Sambrano", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Luningning Sambrano", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Efren B. Espinosa Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "EnP. Marites Espinosa", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Danilo Barnuevo", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Millie Barnuevo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Efren Dalaygon", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Nancy Dalaygon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Larry Lozada", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Anilyn Lozada", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Eric Tumlad", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Zenaida S. Tumlad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Raymund J. Leaño", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Emily Leaño, RM", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Celso Abaya", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Evangeline N. Abaya", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jonathan Gentugaya", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Genevieve Gentugaya", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Roque Goroy", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Lourdes Goroy", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jonathan Natividad", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Majalil P. Natividad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Virgilio Gadiane", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Susan Gadiane", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Mamerto Mallari", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Virginia Mallari", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Neil S. Labuen", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Macla Feljun K. Labuen", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Josefino Rizano", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Sanchisa Rizano", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Noel L. Lozada", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Elpha S. Lozada", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rene T. Pastolero", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Irene Pastolero", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Dionisio B. Borja", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Myelene E. Borja", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rey D. Larroza, RMT", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Grace T. Larroza, RMT", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Alexandro D. Janiya", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Grace P. Janiya", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Dominador Castillanes", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mr. Jaime A. Garcia", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mr. Teody Maniago Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mr. Diosdado Maniago", nickname: "", role: "Ninong", status: "approved" },
    { name: "Dra. Haida Januto", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Gina N. Baliwan", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Evangeline D. Mercado", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Ruth P. Palada", nickname: "", role: "Ninang", status: "approved" },
    { name: "Ms. Josephine T. Lastica", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Emily L. Dapilaga", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Margarita M. Gaston", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Rosanta Alvarado", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Emelyn Detablan", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Gina Garaygay", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Riza G. Cagas, MPA", nickname: "", role: "Ninang", status: "approved" },
    { name: "Ms. Gloria Natividad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Angelita A. Hernandez", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Jeannette M. Calzado", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Ma. Lerma G. Sidon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Alma C. Panes", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Marivic L. Lasalita", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Lolita Fadrigo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Pat. Ceasar Ian Aquino", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Mrs. Krizza Marie K. Aquino", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Mr. Mark Jim G. Basilango, RN", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Mrs. Charity Hope S. Basilango, RN", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Mr. Kevin Llyod Calvo", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Dra. Rica Burgos-Calvo", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Rafael N. Maniago", nickname: "", role: "Best Man", status: "approved" },
    { name: "Krizza Marie K. Aquino", nickname: "", role: "Matron of Honor", status: "approved" },
    { name: "Sheena Adah D. Mercado", nickname: "", role: "Maid of Honor", status: "approved" },
    { name: "Dr. John Patrick Gentugaya", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Dr. Arsenio Gentugaya", nickname: "", role: "Groomsman", status: "approved" },
    { name: "FINSP. Jan McNeil K. Labuen", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Engr. April Garaygay", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Junille F. Kinazo", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Rayjan N. Maniago", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Jan Gabriel L. Dapilaga", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Melbin L. Dapilaga", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Paul Christian Gaston", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Renz Christopher Goroy", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Feliza Mee Q. Tupaz, RMT", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Christine Jensen Manjares, LPT", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jessiebelle L. Dapilaga, LPT", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Lou-niel C. Manglicmot, LPT", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jiezel F. Kinazo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jelsey Maeille K. Labuen", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Mary Natalie Eliza C. Kinazo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Stacey Krystyl Nohlin K. De Peralta", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Princess Alexa P. Natividad", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Mica Alona P. Natividad", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Patrick D. Moises, RMT", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Karl Alfred P. Natividad", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Rico D. Odiaman", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "James Lawrence N. Goroy", nickname: "", role: "Coin Bearer", status: "approved" },
    { name: "Kaiden Rhys G. Maniago", nickname: "", role: "Banner Bearer for the Groom", status: "approved" },
    { name: "Anaiah Brielle K. Aquino", nickname: "", role: "Banner Bearer for the Groom", status: "approved" },
    { name: "Mrs. Felisa A. Kinazo", nickname: "", role: "Banner Bearer for the Bride", status: "approved" },
    { name: "Eliana Felicity S. Basilango", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Krizarian Bless D. Dichosa", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Olivia Ysabel G. Matinong", nickname: "", role: "Flower Girl", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    // content revision: a deadline/message saved in the dashboard before this revision is replaced by the ones below
    rev: 1,
    deadline: "January 2, 2027",
    // "A note on guests"
    message:
      "Our wedding is strictly by personal invitation only, with a limited number of guests. Only guests included in our official guest list will be allowed to enter — plus ones are not allowed unless personally invited. Kindly confirm your attendance through this website on or before January 2, 2027.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Wedding Reminders" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Wedding Reminders",
    intro: "A few notes to help everyone enjoy our celebration.",
    photos: [
      "/images/portrait/couples%20(1).webp", "/images/portrait/couples%20(2).webp",
      "/images/portrait/couples%20(3).webp", "/images/portrait/couples%20(4).webp",
    ] as string[],
    items: [
      { title: "Strictly Formal Attire", text: "Gentlemen: long sleeves polo and slacks. Ladies: long dress or gown — in royal blue, magenta, pastel pink, champagne or navy." },
      { title: "By Personal Invitation Only", text: "Our celebration is strictly by personal invitation, with a limited number of guests. Only guests on our official guest list will be admitted." },
      { title: "Plus One", text: "Plus ones are not allowed unless personally invited. Guests not found on the guest list will not be admitted." },
      { title: "Arrival", text: "Kindly arrive at San Carlos Borromeo Parish Church, Isulan, by 1:30 PM. The wedding ceremony begins at 2:00 PM." },
      { title: "Reception", text: "After the ceremony, join us at SK Convention Center, along the National Highway, EJC, Montilla, Tacurong City." },
      { title: "Gift Guide", text: "Your prayers and presence are what we wish for above all else. However, monetary gifts for our future as we begin married life would be much appreciated." },
      { title: "Unplugged Ceremony", text: "We kindly ask for minimal photography during the ceremony, and please avoid blocking our official photographers. Feel free to take pictures after the vows and share them with #RalphAndJuna2027." },
      { title: "RSVP", text: "Kindly confirm your attendance through our website on or before January 2, 2027." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "We request your prayers and presence above all else. However, monetary gifts for our future as we begin married life together would be much appreciated.\n\nThank you for being part of our love story.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // account cards appear once one is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Send us the photos you take on our day — we would love to see our celebration through your eyes.",
    albumUrl: "",
    scan: false, // QR code + "Save QR" ("open the invitation on any phone")
    share: false, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["explore", "story", "stay"] as string[], // Explore: no places listed; Love Story and Where to Stay removed at the couple's request
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the church is named above it on the card; the convention center below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "01 · 22 · 27"] as string[],
    bouquet: "/decoration/envelope-deco.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      schedule: { d: "/images/landscape/couples%20(1).webp" }, // Order of the Day banner (used on phones too)
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(11).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(9).webp" },
      envRight: { m: "/images/portrait/couples%20(7).webp" },
      envCenter: { m: "/images/portrait/couples%20(11).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(4).webp",
      "/images/portrait/couples%20(10).webp",
      "/images/portrait/couples%20(6).webp",
      "/images/portrait/couples%20(1).webp",
    ] as string[],
    // "Our Story in Frames" swipe carousel: 5 portrait photos
    gallery: [
      "/images/g1-m.webp", "/images/g3-m.webp", "/images/g5-m.webp", "/images/g7-m.webp", "/images/g9-m.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/portrait/couples%20(5).webp", d: "/images/landscape/couples%20(9).webp" },
      { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      { m: "/images/portrait/couples%20(8).webp", d: "/images/landscape/couples%20(6).webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  schedule: "Order of the Day banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}

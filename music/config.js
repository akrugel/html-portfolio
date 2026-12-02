/* =====================================================================
   YOUR MUSIC SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit. Change the text between the
   quotes, save, and refresh the page. Leave a link as "" to hide it.
   ===================================================================== */

window.SITE = {
  artistName: "Arrie K",
  tagline: "Afrikaanse musiek met hart. Press play and turn it up.",
  bio: "Arrie K writes Afrikaans music for everyday life: braai-side sing-alongs, road-trip and family songs, a bit of humour, and heartfelt songs of faith. With more than 50 releases (and a few in English too), there is a song here for every moment.",
  location: "",
  genre: "Afrikaanse Musiek",

  // Full web address of this site once it's live (used for sharing previews)
  siteUrl: "",

  // Optional: a photo of you. Put the image in music/images/ and write e.g. "images/me.jpg"
  photo: "https://yt3.googleusercontent.com/frr_J1g8K40Z_g7P6ejspAbJzs1iTTlHiMr2ZNOnaGC0gllxFT8DV4l2_WoxbO-le560IMtLng=s900-c-k-c0x00ffffff-no-rj",

  /* ---------------- Where people can listen & follow ---------------- */
  links: {
    youtube: "https://www.youtube.com/channel/UCRThmeIgc7Ar4Czd3eKrbLA",
    youtubeMusic: "https://music.youtube.com/channel/UCRThmeIgc7Ar4Czd3eKrbLA",
    spotify: "",
    appleMusic: "",
    soundcloud: "",
    audiomack: "",
    tiktok: "",
    instagram: "",
    facebook: "",
    x: ""
  },

  // "Play all" button: a YouTube playlist with all your songs
  playAllUrl: "https://www.youtube.com/playlist?list=OLAK5uy_l6ghPta3fPsrZnj2zkxgj4pr3xnZudZy4",

  /* ---------------- Ways fans can support you (money) ---------------- */
  support: {
    tipLink: "",      // e.g. https://www.buymeacoffee.com/you or https://paypal.me/you or https://cash.app/$you
    merchLink: "",    // e.g. your Shopify / Bandcamp / Teespring store
    bandcamp: "",     // sell downloads directly to fans
    patreon: ""       // monthly fan membership
  },

  /* ---------------- Contact & mailing list ---------------- */
  bookingEmail: "",   // shown on the "Book me" button

  // Free mailing list: create a form at https://formspree.io and paste its URL here.
  // If left empty, the signup button will open an email to bookingEmail instead.
  newsletterFormUrl: "",

  /* ---------------- YOUR SONGS ----------------
     For each song, copy the YouTube video ID: the part after "v=" in the link.
     Example: https://www.youtube.com/watch?v=AbC123xYz  ->  youtubeId: "AbC123xYz"
     The first song marked featured: true is shown big at the top.
     Optional per song: type ("Single", "Gospel", ...) adds filter buttons; year adds a date.
     Add as many songs as you like by copying a { ... }, block.
  */
  songs: [
    { title: "My Toekoms Is in Sy Hande", youtubeId: "8hxSKOWZVRM" },
    {
      title: "Ewe Groot, Ewe Lief",
      youtubeId: "CRK0siPjVWo",
      featured: true,
      description: "The newest release from Arrie K. Press play and share it with someone you love."
    },
    { title: "U is my Toevlug", youtubeId: "W0WSRYbBdg4" },
    { title: "Lekker Verjaar Madelaine", youtubeId: "VbMwhhAbFhI" },
    { title: "Chili Cha Cha Ramp", youtubeId: "3xuLlrB7x_o" },
    { title: "Dans in die Donker", youtubeId: "Xg8Wsg-rw44" },
    { title: "Vuur van Pinkster", youtubeId: "56lWXD80kuA" },
    { title: "Hier by Weesgerus", youtubeId: "wg_Kds0gAp0" },
    { title: "Vrot Pote", youtubeId: "O7WkIwijVQU" },
    { title: "Dasse Spinnekop", youtubeId: "4YIYEJTv7Qg" },
    { title: "Digital Business Solutions", youtubeId: "Gd7v0Cpt_cM" },
    { title: "Waar's my Foon", youtubeId: "jwMwx1KzZSA" },
    { title: "Die Taxi Ry", youtubeId: "igrZ9nxM8P0" },
    { title: "Speedcop", youtubeId: "rI_Ue3KequE" },
    { title: "Rooi Rooi Wyn", youtubeId: "whCRbevs1KY" },
    { title: "Die Muskiet", youtubeId: "GMhbiegh-Sw" },
    { title: "Die Wekker Gil", youtubeId: "NPMHuvpY4sQ" },
    { title: "Elke Sondag-Middag, Sonder Faal", youtubeId: "S_xp_af_4SI" },
    { title: "By Fanie se Vuur", youtubeId: "rP5lGnMIub0" },
    { title: "Hoe moet 'n Man", youtubeId: "MgbUOtOV2yA" },
    { title: "My Brein Werk Net Anders", youtubeId: "G8uUQQTfXGA" },
    { title: "U Gee My Nuwe Krag", youtubeId: "p0V_BNt026Y" },
    { title: "Kom Braai in Houtstraat", youtubeId: "Pwcsz1BgzEk" },
    { title: "Die Lang Bome (Rap Weergawe)", youtubeId: "8fQwO_akuWw" },
    { title: "Gatvol in die Verkeer", youtubeId: "uS9YnwRZuQA" },
    { title: "Zollie's Birthday Ride", youtubeId: "ENsiFSLHEnY" },
    { title: "Onder U Vlerke", youtubeId: "fi70RHhg9fM" },
    { title: "Wurm in my Appel", youtubeId: "vZUTgRNm5Tc" },
    { title: "Ek gaan my Kop Verloor", youtubeId: "tY9VbefacdM" },
    { title: "Pa se Meisiekinders", youtubeId: "TKjpq5AFVIQ" },
    { title: "Mardeck Dae", youtubeId: "Pp19BbMbyes" },
    { title: "Die Lang Bome", youtubeId: "H1sFphzpzGo" },
    { title: "Tande Muis", youtubeId: "PaguRBCT59I" },
    { title: "Finally Comin' Back Around", youtubeId: "gml0zk_etCE" },
    { title: "Fluit oor die Muur", youtubeId: "OvKkTF1TSSc" },
    { title: "Uniondale Spook", youtubeId: "RETPu5ZPS-E" },
    { title: "Waar is My Goedjies", youtubeId: "EecVJBFJNMo" },
    { title: "Die Drie Broers van die Wilde Weste", youtubeId: "MNFjrUXzlJI" },
    { title: "A Thousand Steps to You", youtubeId: "0wgApgmVFsk" },
    { title: "My Rug Het Gaan Sit", youtubeId: "KKc5z_BUT7Y" },
    { title: "Honda NC750X", youtubeId: "NUoYWZDgvQs" },
    { title: "Ej's Pub", youtubeId: "5sb3T9Cdpy0" },
    { title: "Let It Go", youtubeId: "ySlUey3UNqU" },
    { title: "Madelaine & Andre", youtubeId: "FjnSr28szKI" },
    { title: "One of Our Friends", youtubeId: "6x3Bcaaeuaw" },
    { title: "Toe Die Lewe Nog Eenvoudig Was", youtubeId: "4itOjQ6gHkw" },
    { title: "Pa Jy's My Held", youtubeId: "4KXzdylUGHk" },
    { title: "Keep on Walking", youtubeId: "u3mLY2zJr_4" },
    { title: "Pa se Meisiekinders (Weergawe 2)", youtubeId: "CpV5T7ZTooQ" },
    { title: "Rekmerke & Krapmerke", youtubeId: "Z-yWQXOkyCM" },
    { title: "Buffering", youtubeId: "aGut57SXLJg" },
    { title: "Elke Tree Wat Jy Gee", youtubeId: "RwUzGB-z7ng" },
    { title: "Môre Begin Ek", youtubeId: "8kXzXO23RiA" },
    { title: "Drie Boeties Braai", youtubeId: "WZk1UvI7sMQ" },
    { title: "Wat Nou?", youtubeId: "50IuMekKkjU" },
    { title: "Drie Varkies Reggae", youtubeId: "hGUasObL12Y" },
    { title: "Twee Linkervoete", youtubeId: "WvcgkFK1Wno" },
    { title: "Final Calling", youtubeId: "RljViHQOeB8" }
  ]
};

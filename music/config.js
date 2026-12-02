/* =====================================================================
   YOUR MUSIC SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit. Change the text between the
   quotes, save, and refresh the page. Leave a link as "" to hide it.
   ===================================================================== */

window.SITE = {
  artistName: "Arrie K",
  tagline: "Afrikaanse musiek met hart. Press play and turn it up.",
  bio: "Arrie K makes Afrikaans music straight from the heart: songs about love, friendship, family and the future, from heartfelt ballads to a rap remix of a classic. Every release is on YouTube, YouTube Music and the major streaming platforms.",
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
     Add as many songs as you like by copying a { ... }, block.
  */
  songs: [
    {
      title: "Ewe Groot, Ewe Lief",
      youtubeId: "CRK0siPjVWo",
      type: "Single",
      featured: true,
      description: "The newest release from Arrie K. Press play and share it with someone you love."
    },
    { title: "Zollie's Birthday Ride",       youtubeId: "ENsiFSLHEnY", type: "Single" },
    { title: "One of Our Friends",           youtubeId: "6x3Bcaaeuaw", type: "Single" },
    { title: "My Toekoms Is in Sy Hande",    youtubeId: "8hxSKOWZVRM", type: "Single" },
    { title: "Wurm in my Appel",             youtubeId: "vZUTgRNm5Tc", type: "Single" },
    { title: "Die Lang Bome (Rap Weergawe)", youtubeId: "8fQwO_akuWw", type: "Single" }
  ]
};

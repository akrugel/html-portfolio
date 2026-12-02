/* =====================================================================
   YOUR MUSIC SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit. Change the text between the
   quotes, save, and refresh the page. Leave a link as "" to hide it.
   ===================================================================== */

window.SITE = {
  artistName: "Your Artist Name",
  tagline: "New music every month. Press play and turn it up.",
  bio: "Write a short story about yourself here: where you're from, what your music sounds like, and what inspires you. Two or three sentences is perfect. Fans love knowing the person behind the songs.",
  location: "Your City, Country",
  genre: "Hip-Hop / R&B / Pop",

  // Full web address of this site once it's live (used for sharing previews)
  siteUrl: "",

  // Optional: a photo of you. Put the image in music/images/ and write e.g. "images/me.jpg"
  photo: "",

  /* ---------------- Where people can listen & follow ---------------- */
  links: {
    youtube: "https://www.youtube.com/@YourChannel",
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
      title: "Song Title One",
      youtubeId: "",
      year: "2026",
      type: "Single",
      featured: true,
      spotify: "",
      appleMusic: "",
      description: "Your latest release. Tell fans what it's about."
    },
    { title: "Song Title Two",   youtubeId: "", year: "2026", type: "Single" },
    { title: "Song Title Three", youtubeId: "", year: "2025", type: "Music Video" },
    { title: "Song Title Four",  youtubeId: "", year: "2025", type: "Live" },
    { title: "Song Title Five",  youtubeId: "", year: "2025", type: "Single" },
    { title: "Song Title Six",   youtubeId: "", year: "2024", type: "Remix" }
  ]
};

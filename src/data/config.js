/**
 * 🎀 PERSONALIZE YOUR CHRISTMAS GIFT HERE
 * Edit any text, names, secret password, or music path below.
 */

export const SITE_CONFIG = {
  // Names & greeting
  partnerName: 'My Love',
  senderName: 'Yours Forever',
  welcomeTitle: 'Merry Christmas, My Love ♡',
  welcomeSubtitle: 'I made something special just for you.',
  welcomeButton: 'OPEN YOUR GIFT 🎁',

  // Cozy room personalized greeting
  homeBadge: 'Welcome to Our Little Wonderland',
  homeTitle: 'A Cozy Corner Made Just for You',
  homeMessage:
    'Every twinkling light, falling snowflake, and tiny ribbon in this room holds a piece of how much you mean to me. Take your time and open every little surprise I hid for you. ♡',

  // Love Letter content (displayed with a gentle typewriter animation)
  loveLetter: {
    salutation: 'My dearest love,',
    paragraphs: [
      'Merry Christmas! As the snow drifts softly down and the fairy lights glow a little warmer tonight, I keep thinking about how lucky I am to have you in my life.',
      'You turned ordinary afternoons into my favorite memories—from silly laughs over warm drinks to quiet moments where simply sitting beside you feels like coming home.',
      'Thank you for your kindness, your gentle heart, your adorable smile, and the way you make even the coldest winter days feel wonderfully pink and warm.',
      'I hope this little digital gift brings a smile to your face and reminds you, whenever you want to visit it, how deeply you are cherished.',
    ],
    closing: 'With all my heart, always,',
    signature: 'Your Person ♡',
    dateLabel: 'December 25 · Under the Fairy Lights',
  },

  // Secret Message section (playful surprise lock, not for sensitive info)
  secretMessage: {
    // Password check is case-insensitive and ignores leading/trailing spaces
    password: 'snow',
    hint: 'Hint: Soft, white, fluffy, and falls softly from the winter sky... (4 letters) ❄️',
    lockedTitle: 'Only For Your Eyes',
    lockedSubtitle: 'Whisper the secret winter word to break the seal and read what I hid inside.',
    unlockedTitle: 'You Found My Secret Note ♡',
    unlockedMessage:
      'If I could ask Santa for just one wish every single year, it wouldn’t be wrapped in shiny paper or tied with gold ribbons. It would simply be more time with you—more sleepy Sunday mornings, more spontaneous adventures, more late-night talks, and a lifetime of holding your hand through every winter to come.',
    unlockedPromise: 'P.S. Look under my pillow tonight for one extra hug & a real Christmas surprise. 🎀',
    unlockedSignature: 'Forever & Always Yours ♡',
  },

  // Background Music Player
  music: {
    title: 'Pink Snow Music Box',
    artist: 'A Little Christmas Melody',
    // Drop your own MP3 inside /public/music/christmas-song.mp3 and change this path to './music/christmas-song.mp3'.
    // Using './' works on both root domains (Vercel/Netlify) and subpaths (GitHub Pages /xmas/).
    // When left empty (or if the file isn't found), a delicate built-in Web Audio Christmas music box plays automatically!
    src: '',
    defaultVolume: 0.45,
  },

  // Final Christmas Message
  finalMessage: {
    lines: [
      "And that's the end of our little Christmas journey...",
      'Thank you for being part of my happiest memories.',
      'I hope we get to create many more beautiful memories together.',
      'Merry Christmas, My Favorite Person. ♡',
    ],
    footerNote: 'Made with endless love, pastel ribbons, and warm cocoa.',
  },
};

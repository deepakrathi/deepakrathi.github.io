/**
 * App data: the ONE place to add, edit or remove apps.
 * The home page, the app windows, the privacy list and the
 * data deletion form are all built from this list.
 *
 * To add an app: copy a block, change the values, save.
 *   id        short, lowercase, unique. Used in the link: index.html#your-app
 *   shortName label under the icon (keep it under 14 letters)
 *   stat      one line under the app name
 *   points    3 or 4 short facts
 *   field     background colour behind the phone
 *   For apps outside Google Play, use downloadUrl, downloadLabel and
 *   sourceUrl instead of playStoreUrl. note is optional small print.
 *   websiteUrl and websiteLabel add a button to the app's own website.
 *   demo      leave "" for new apps; the first screenshot is shown instead
 */
const APPS = [
  {
    id: "app-saver",
    name: "App Saver",
    shortName: "App Saver",
    stat: "100K+ downloads on Google Play",
    tagline: "Back up any app on your phone, then reinstall it later, even if it leaves the Play Store.",
    points: [
      "One-tap backup, with a guided restore when you need it",
      "No internet and no root needed",
      "Share a saved APK to another phone or computer",
      "Backups are ordinary files you can move anywhere"
    ],
    icon: "https://play-lh.googleusercontent.com/Hh1R1y-w1a4mkzPtnkzTNJrlXIMfkdXM4cCP5rM4DmsfGmCkVYgiH6KCuRKO6CT3bNUYlXGpd_JzLfuLrrC8=w256-h256",
    screenshots: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=in.appbox",
    privacyPolicyUrl: "https://docs.google.com/document/d/16Mwb80eRTjl0hwkqQS-dn995FGvrMTcPkkwD6gHo6bA/edit?usp=sharing",
    field: "#f0b93a",
    demo: "saver"
  },
  {
    id: "uno",
    name: "Uno",
    shortName: "Uno",
    stat: "Free, for macOS 14.6 or later",
    tagline: "You talk. Your Mac types. Hold fn, speak, and let go, and your words appear at your cursor.",
    points: [
      "Works without internet, and your voice stays on your Mac",
      "Types into the app you're already using",
      "Tidies up \"um\" and words you repeat by accident",
      "Say \"Uno, open Notes\" to open an app",
      "Understands English"
    ],
    note: "Uno used to be called whisperFree. The first time you open it, macOS may block it. If it does, go to System Settings > Privacy & Security and click Open Anyway.",
    icon: "uno-icon.svg",
    screenshots: [],
    websiteUrl: "https://uno.getuno.workers.dev/",
    websiteLabel: "Visit Uno's website",
    downloadUrl: "https://github.com/deepakrathi/whisperFree-downloads/releases/latest",
    downloadLabel: "Download for Mac",
    privacyPolicyUrl: "index.html#uno",
    field: "#3350e8",
    demo: "whisper"
  },
  {
    id: "aab-installer",
    name: "AAB Installer",
    shortName: "AAB Installer",
    stat: "1K+ downloads on Google Play",
    tagline: "Install app bundle files your phone refuses to open. No computer and no command line.",
    points: [
      "Opens .apks bundles and plain .apk files",
      "Shows the app name, version and splits before you install",
      "Clear errors when a file is broken or incomplete",
      "Files never leave your phone"
    ],
    icon: "https://play-lh.googleusercontent.com/ohYdyj_pf2Jssm4ifcwma2K33aPHg5IVsKGMueM5ZKdCELw5pI7yFjRg_1XGZ1XxXRt8aTjeuzBiCID8kK9rcQ=w256-h256",
    screenshots: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.droid.aabinstaller",
    privacyPolicyUrl: "https://docs.google.com/document/d/1Cs63kwPJmZP4B8phX0GOpMzCGDG_ioVZ1zLA-quXLOY/edit?tab=t.0",
    field: "#8fe3ae",
    demo: "aab"
  },
  {
    id: "ludo-legends",
    name: "Ludo Legends",
    shortName: "Ludo Legends",
    stat: "Board game on Google Play",
    tagline: "The classic board game for friends, family or players around the world.",
    points: ["Private lobbies for friends", "Quick matches online", "Pass & Play on one phone"],
    icon: "https://play-lh.googleusercontent.com/q3RqteZRRDLv3EGr5Q2uQ6fJzlGH3EhD5p2Yp1BtXlLZBXVX0M7aFdr7ILDl855G12uO465Kf1ITJneFIgR-=w256-h256",
    screenshots: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.mac.ludolegends",
    privacyPolicyUrl: "https://docs.google.com/document/d/1sviZKuHk9Dw1Mol9yuxu-nlWtymkdQXrMMDtAiIUH5c/edit?usp=sharing",
    field: "#f6cf4a",
    demo: "ludo"
  },
  {
    id: "mala-counter",
    name: "Naam Jap Mala Counter",
    shortName: "Mala Counter",
    stat: "Free on Google Play",
    tagline: "A simple counter for naam jaap and mantra. Tap once per bead and keep your eyes closed.",
    points: ["Works fully offline", "No account or sign-up", "Set a target, such as 108"],
    icon: "https://play-lh.googleusercontent.com/P46xJ4u6BFOlWK7G0WcIeVJtdiwpVLngwiKurCdItQKnSzIB4Cwk7oGGCvjJGEpm1o3Det4UySd8xvOeEaVVeg=w256-h256",
    screenshots: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.counter.free",
    privacyPolicyUrl: "https://docs.google.com/document/d/1tbds3qW3OnlFO_R0XXbV2kFQXQj-rdCbknHdRLI2WVA/edit?tab=t.0",
    field: "#c9d5ff",
    demo: "mala"
  },
  {
    id: "mala-counter-pro",
    name: "Mala Counter Pro",
    shortName: "Mala Pro",
    stat: "On Google Play, with in-app purchases",
    tagline: "For a daily practice: every mantra gets its own counter, and every session is remembered.",
    points: [
      "Unlimited counters, one for each mantra",
      "Full history of completed sessions",
      "Targets of 108, 1008 or any number",
      "Counts stay on your phone"
    ],
    icon: "https://play-lh.googleusercontent.com/V94jkObnVB2bAFByjLX_KCY1ACpn58xnvTIK6slMRLs_mN-2ROjsRzuhye3OO9A7yGxsDyq-ox9fSrQEC4Fx=w256-h256",
    screenshots: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.counter.paid",
    privacyPolicyUrl: "https://docs.google.com/document/d/1tbds3qW3OnlFO_R0XXbV2kFQXQj-rdCbknHdRLI2WVA/edit?tab=t.0",
    field: "#ffcfa6",
    demo: "mala-pro"
  }
];

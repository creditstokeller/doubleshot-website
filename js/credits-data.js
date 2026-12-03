// Credits shown on the Video Production page (video-production.html).
// To add a credit, add a line to the right list below. Keep the order you want shown.
//
//   title    the film or project name (shown in italics)
//   note     optional plain text after the title, e.g. "(animated)"
//   tag      optional small label after the title, e.g. "Feature, upcoming"
//   year     year it came out (or comes out)
//   role     your role
//   director leave "" if not known yet (the cell stays empty)
//   group    On set only: "Assistant Director", "Producing", or "Crew"
window.SITE_CREDITS = {
  // "More post credits": post work with no artwork or link
  post: [
    { title: "Basic AF", year: "2026", role: "ADR Specialist" }
  ],

  // On set: crew credits, grouped under small labels in this order
  onSet: [
    { group: "Assistant Director", title: "It's Not Your Fault Walt", tag: "Feature, upcoming", year: "2027", role: "1st Assistant Director", director: "Ben Sliwa" },
    { group: "Assistant Director", title: "Unsettled", year: "2026", role: "1st Assistant Director", director: "Andrew Golucki" },
    { group: "Assistant Director", title: "Did I Wait Too Long?", year: "2026", role: "1st Assistant Director", director: "Jay Cline III" },
    { group: "Assistant Director", title: "I Can Be Killed", year: "2025", role: "1st Assistant Director", director: "Horatio Allen" },
    { group: "Assistant Director", title: "Rose Tinted Glasses", year: "2025", role: "1st Assistant Director", director: "Jack Connelly" },

    { group: "Producing", title: "The Misfired Affair", year: "2026", role: "Producer", director: "James E. Kaltenecker" },
    { group: "Producing", title: "Country of Ghosts", year: "2026", role: "Line Producer", director: "Jonna Lutz" },
    { group: "Producing", title: "Laced in Smoke", note: "(animated)", year: "2025", role: "Producer", director: "K.J. Roberts" },

    { group: "Crew", title: "5000 // 20", year: "2025", role: "Best Boy Electric", director: "Ross Jeffers" },
    { group: "Crew", title: "The Launchpad", note: "(podcast)", year: "2026", role: "Camera Operator", director: "" },
    { group: "Crew", title: "Best Buddies Cleveland 2026 Banquet Video", year: "2026", role: "Assistant Camera", director: "" }
  ]
};

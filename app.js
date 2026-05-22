(function () {
  "use strict";

  var START_DATE = new Date(2026, 4, 22);
  var CONTENT_DAYS = 800;
  var STORAGE_KEY = "raybanLakersDaily.offset.v1";

  var LENSES = [
    {
      label: "POISE",
      line: "I breathe first, see the floor, and make the next right play."
    },
    {
      label: "WORK",
      line: "I let preparation make confidence feel automatic."
    },
    {
      label: "JOY",
      line: "I bring energy that makes the people around me better."
    },
    {
      label: "CLOSER",
      line: "I stay ready for the final possession and trust my work."
    },
    {
      label: "TRUST",
      line: "I win more when I move with my team instead of forcing the moment."
    },
    {
      label: "RESOLVE",
      line: "I can absorb pressure without letting it change who I am."
    },
    {
      label: "PACE",
      line: "I do not rush greatness; I stack one clean rep after another."
    },
    {
      label: "VOICE",
      line: "I lead with calm words, sharp choices, and steady body language."
    },
    {
      label: "EDGE",
      line: "I compete with purpose and keep my focus bigger than the scoreboard."
    },
    {
      label: "LEGACY",
      line: "I honor the past by giving today my full attention."
    }
  ];

  var MOMENTS = [
    {
      era: "MINNEAPOLIS",
      player: "George Mikan",
      title: "Mikan Sets The First Standard",
      detail: "George Mikan made the early Lakers basketball's first giant problem and gave the franchise its first championship identity.",
      spark: "command"
    },
    {
      era: "MINNEAPOLIS",
      player: "George Mikan",
      title: "The First Lakers Crown",
      detail: "The 1949 Minneapolis Lakers won the BAA title before the NBA name even arrived, turning a young franchise into a target.",
      spark: "first step"
    },
    {
      era: "MINNEAPOLIS",
      player: "Jim Pollard",
      title: "The Kangaroo Kid Rises",
      detail: "Jim Pollard's leaping game helped the Minneapolis Lakers play above the league before above-the-rim basketball was common.",
      spark: "lift"
    },
    {
      era: "MINNEAPOLIS",
      player: "Vern Mikkelsen",
      title: "The Frontcourt Does The Work",
      detail: "Vern Mikkelsen brought the bruising steadiness that let the Mikan-era Lakers keep winning through every scouting report.",
      spark: "steady work"
    },
    {
      era: "MINNEAPOLIS",
      player: "George Mikan",
      title: "Five Titles Before The Move",
      detail: "By 1954, the Minneapolis Lakers had stacked five championships and built the foundation every later Lakers team inherited.",
      spark: "foundation"
    },
    {
      era: "ELGIN",
      player: "Elgin Baylor",
      title: "Baylor Changes The Altitude",
      detail: "Elgin Baylor brought hang time, power, and creativity to Los Angeles, showing that grace and force can share the same lane.",
      spark: "elevation"
    },
    {
      era: "ELGIN",
      player: "Elgin Baylor",
      title: "Sixty-One On The Finals Stage",
      detail: "Baylor's 61-point Finals game in 1962 still stands as one of the boldest scoring nights the league has ever seen.",
      spark: "belief"
    },
    {
      era: "WEST",
      player: "Jerry West",
      title: "The Logo Keeps Coming",
      detail: "Jerry West kept attacking huge postseason moments with a scorer's nerve and a craftsman's attention to detail.",
      spark: "precision"
    },
    {
      era: "WEST",
      player: "Jerry West",
      title: "The Sixty-Foot Answer",
      detail: "West's long heave in the 1970 Finals forced overtime and became a reminder that the play is alive until the horn.",
      spark: "range"
    },
    {
      era: "WILT",
      player: "Wilt Chamberlain",
      title: "Wilt Arrives In Gold",
      detail: "Wilt Chamberlain joined the Lakers in 1968 and gave Los Angeles a center who could bend the game with patience and size.",
      spark: "presence"
    },
    {
      era: "1972",
      player: "Wilt Chamberlain",
      title: "Thirty-Three Straight",
      detail: "The 1971-72 Lakers won 33 games in a row, the kind of streak that only happens when standards survive boredom.",
      spark: "consistency"
    },
    {
      era: "1972",
      player: "Gail Goodrich",
      title: "Goodrich Keeps The Pace",
      detail: "Gail Goodrich's scoring punch helped the 1972 Lakers turn their rhythm into one of the greatest regular seasons ever.",
      spark: "tempo"
    },
    {
      era: "1972",
      player: "Wilt Chamberlain",
      title: "Defense Seals The Title",
      detail: "Wilt controlled the paint in the 1972 Finals and won Finals MVP as the Lakers finally finished the climb.",
      spark: "protection"
    },
    {
      era: "1972",
      player: "Jerry West",
      title: "West Gets His Ring",
      detail: "After years of heartbreak, Jerry West lifted the 1972 championship with the relief only persistence can earn.",
      spark: "resolve"
    },
    {
      era: "KAREEM",
      player: "Kareem Abdul-Jabbar",
      title: "The Skyhook Comes To L.A.",
      detail: "Kareem arrived in 1975 with the league's most dependable shot and a model for winning without wasted motion.",
      spark: "craft"
    },
    {
      era: "MAGIC",
      player: "Magic Johnson",
      title: "Magic Joins The Story",
      detail: "The Lakers drafted Magic Johnson in 1979 and added a smile, a pass, and a new sense of possibility.",
      spark: "joy"
    },
    {
      era: "1980",
      player: "Magic Johnson",
      title: "Rookie Starts At Center",
      detail: "Magic started at center in 1980 Finals Game 6 and delivered 42 points, 15 rebounds, and 7 assists to clinch the title.",
      spark: "fearlessness"
    },
    {
      era: "1980",
      player: "Kareem Abdul-Jabbar",
      title: "Kareem Carries The Series",
      detail: "Before the ankle injury, Kareem had powered the 1980 Finals with veteran patience and the cleanest shot in the building.",
      spark: "mastery"
    },
    {
      era: "1980",
      player: "Jamaal Wilkes",
      title: "Silk Scores Thirty-Seven",
      detail: "Jamaal Wilkes scored 37 in the 1980 title clincher, a smooth reminder that history often needs more than one hero.",
      spark: "support"
    },
    {
      era: "SHOWTIME",
      player: "Norm Nixon",
      title: "The Break Finds Another Gear",
      detail: "Norm Nixon helped the early Showtime Lakers turn rebounds into decisions before defenses could catch their breath.",
      spark: "speed"
    },
    {
      era: "1982",
      player: "Magic Johnson",
      title: "Showtime Takes Another Crown",
      detail: "The 1982 Lakers won the title with Magic leading a fast, connected group that trusted the pass as much as the shot.",
      spark: "connection"
    },
    {
      era: "SHOWTIME",
      player: "Pat Riley",
      title: "The Standard Gets Sharper",
      detail: "Pat Riley's Showtime teams made style and discipline live together, proving flair works best when habits are hard.",
      spark: "standards"
    },
    {
      era: "KAREEM",
      player: "Kareem Abdul-Jabbar",
      title: "The Scoring Record Skyhook",
      detail: "Kareem passed Wilt Chamberlain's career scoring record in 1984 with the same skyhook that carried him for decades.",
      spark: "patience"
    },
    {
      era: "1985",
      player: "Kareem Abdul-Jabbar",
      title: "Boston Finally Falls",
      detail: "The 1985 Lakers beat the Celtics in the Finals, and Kareem answered Game 1 criticism with a champion's response.",
      spark: "response"
    },
    {
      era: "1987",
      player: "Magic Johnson",
      title: "The Junior Sky Hook",
      detail: "Magic's running hook in 1987 Finals Game 4 floated over Boston and gave the Lakers one of their signature finishes.",
      spark: "touch"
    },
    {
      era: "1987",
      player: "James Worthy",
      title: "Big Game James Runs Wide",
      detail: "James Worthy's speed and timing made the Showtime lanes feel bigger than the court itself.",
      spark: "timing"
    },
    {
      era: "1987",
      player: "Michael Cooper",
      title: "Defense Has A Star",
      detail: "Michael Cooper's perimeter defense made the Showtime machine harder, smarter, and more complete.",
      spark: "accountability"
    },
    {
      era: "1988",
      player: "James Worthy",
      title: "Triple-Double In Game 7",
      detail: "Worthy's 36-point triple-double in 1988 Finals Game 7 gave the Lakers the last word of the series.",
      spark: "delivery"
    },
    {
      era: "1988",
      player: "Byron Scott",
      title: "Byron Spaces The Dynasty",
      detail: "Byron Scott's shooting and speed stretched defenses while the Lakers chased a rare repeat.",
      spark: "spacing"
    },
    {
      era: "1988",
      player: "A.C. Green",
      title: "The Iron Man Habit",
      detail: "A.C. Green's durability showed that availability can be its own form of leadership.",
      spark: "reliability"
    },
    {
      era: "SHOWTIME",
      player: "Kurt Rambis",
      title: "Rambis Does The Dirty Work",
      detail: "Kurt Rambis made hustle visible, giving Showtime a hard edge beneath the highlights.",
      spark: "hustle"
    },
    {
      era: "SHOWTIME",
      player: "Bob McAdoo",
      title: "McAdoo Gives The Bench A Flame",
      detail: "Bob McAdoo brought championship scoring off the bench, proving a smaller role can still swing a huge game.",
      spark: "acceptance"
    },
    {
      era: "SHOWTIME",
      player: "Mychal Thompson",
      title: "Mychal Adds Size Late",
      detail: "Mychal Thompson joined the late Showtime frontcourt and helped the Lakers protect another title push.",
      spark: "fit"
    },
    {
      era: "MAGIC",
      player: "Magic Johnson",
      title: "The All-Star Return",
      detail: "Magic's 1992 All-Star Game return became a public lesson in courage, joy, and refusing to vanish.",
      spark: "courage"
    },
    {
      era: "BRIDGE",
      player: "Vlade Divac",
      title: "Vlade Keeps The Ball Moving",
      detail: "Vlade Divac bridged eras with touch passing from the center spot and a feel for easy shots.",
      spark: "feel"
    },
    {
      era: "BRIDGE",
      player: "Eddie Jones",
      title: "Eddie Brings Two-Way Energy",
      detail: "Eddie Jones gave the 1990s Lakers speed, defense, and a jolt that helped the next era take shape.",
      spark: "energy"
    },
    {
      era: "BRIDGE",
      player: "Nick Van Exel",
      title: "Nick The Quick Pushes Tempo",
      detail: "Nick Van Exel played with edge and imagination, reminding L.A. that swagger still needed skill.",
      spark: "nerve"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "The Draft-Night Bet",
      detail: "The 1996 trade for Kobe Bryant was a bet on work ethic, imagination, and a teenager's impossible ceiling.",
      spark: "vision"
    },
    {
      era: "SHAQ",
      player: "Shaquille O'Neal",
      title: "Shaq Changes The Gravity",
      detail: "Shaq signed in 1996 and made every possession feel like the rim had moved closer to Los Angeles.",
      spark: "gravity"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "The Dunk Contest Signal",
      detail: "Kobe's 1997 dunk contest win announced a young Laker who wanted the bright lights early.",
      spark: "audacity"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Youngest All-Star Starter",
      detail: "Kobe started the 1998 All-Star Game at 19 and treated the stage like a place he already belonged.",
      spark: "belonging"
    },
    {
      era: "THREE-PEAT",
      player: "Phil Jackson",
      title: "The Triangle Lands",
      detail: "Phil Jackson arrived in 1999 and gave the Lakers a structure that could hold two giant talents at once.",
      spark: "structure"
    },
    {
      era: "2000",
      player: "Shaquille O'Neal",
      title: "Shaq's MVP Season",
      detail: "Shaq's 2000 MVP season was dominance with footwork, force, and a nightly demand for answers.",
      spark: "dominance"
    },
    {
      era: "2000",
      player: "Kobe Bryant",
      title: "The Lob That Opened The Door",
      detail: "Kobe's alley-oop to Shaq in 2000 Western Conference Finals Game 7 became the sound of a new dynasty arriving.",
      spark: "trust"
    },
    {
      era: "2000",
      player: "Shaquille O'Neal",
      title: "The First Title Of The Run",
      detail: "The 2000 Lakers survived pressure and lifted the franchise's first championship since Showtime.",
      spark: "arrival"
    },
    {
      era: "SHAQ",
      player: "Shaquille O'Neal",
      title: "Sixty-One On His Birthday",
      detail: "Shaq scored 61 on his birthday in 2000 and turned celebration into a reminder of his force.",
      spark: "force"
    },
    {
      era: "2001",
      player: "Kobe Bryant",
      title: "Fifteen And One",
      detail: "The 2001 Lakers went 15-1 in the playoffs, playing with a certainty that made hard games feel brief.",
      spark: "certainty"
    },
    {
      era: "2001",
      player: "Derek Fisher",
      title: "Fisher Makes The Simple Play Hurt",
      detail: "Derek Fisher's shooting and calm gave the three-peat Lakers a guard who understood exactly when to strike.",
      spark: "calm"
    },
    {
      era: "2002",
      player: "Robert Horry",
      title: "Big Shot Rob Answers",
      detail: "Robert Horry's Game 4 winner against Sacramento in 2002 kept the Lakers alive and made space for another ring.",
      spark: "readiness"
    },
    {
      era: "2002",
      player: "Kobe Bryant",
      title: "Three Straight",
      detail: "The 2002 title completed the three-peat, a run built from star power, sacrifice, and late-game nerve.",
      spark: "finish"
    },
    {
      era: "2004",
      player: "Derek Fisher",
      title: "Point-Four",
      detail: "Fisher's 0.4-second jumper in San Antonio proved a tiny opening is still an opening.",
      spark: "precision"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Sixty-Two In Three Quarters",
      detail: "Kobe outscored Dallas by himself through three quarters in 2005, then sat before the number could get louder.",
      spark: "control"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Eighty-One",
      detail: "Kobe's 81-point game in 2006 became a monument to rhythm, conditioning, and refusing ordinary limits.",
      spark: "limitlessness"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Four Straight Fifty-Point Games",
      detail: "Kobe's 2007 scoring streak turned every defensive adjustment into another problem to solve.",
      spark: "adaptation"
    },
    {
      era: "PAU",
      player: "Pau Gasol",
      title: "Pau Brings Balance",
      detail: "The 2008 trade for Pau Gasol gave Kobe a brilliant partner and gave the Lakers their next championship shape.",
      spark: "balance"
    },
    {
      era: "2008",
      player: "Kobe Bryant",
      title: "Back To The Finals",
      detail: "The 2008 Lakers returned to the Finals and learned exactly what the next step would demand.",
      spark: "lesson"
    },
    {
      era: "2009",
      player: "Trevor Ariza",
      title: "Ariza Reads The Pass",
      detail: "Trevor Ariza's playoff steals in 2009 turned anticipation into transition and gave the Lakers extra possessions.",
      spark: "anticipation"
    },
    {
      era: "2009",
      player: "Kobe Bryant",
      title: "Kobe's First Finals MVP",
      detail: "Kobe won the 2009 Finals MVP by leading a new group all the way from expectation to proof.",
      spark: "proof"
    },
    {
      era: "2009",
      player: "Lamar Odom",
      title: "Odom Connects The Pieces",
      detail: "Lamar Odom's versatility gave the 2009 champions a shape-shifter who could solve problems quietly.",
      spark: "flexibility"
    },
    {
      era: "2010",
      player: "Pau Gasol",
      title: "Pau Owns The Glass",
      detail: "Gasol's rebounding and touch in 2010 Finals Game 7 helped the Lakers win a rock-fight with Boston.",
      spark: "persistence"
    },
    {
      era: "2010",
      player: "Ron Artest",
      title: "The Corner Three Lands",
      detail: "Ron Artest's late three in 2010 Finals Game 7 rewarded trust, patience, and a teammate's green light.",
      spark: "trust"
    },
    {
      era: "2010",
      player: "Kobe Bryant",
      title: "Kobe's Fifth Ring",
      detail: "Kobe's 2010 Finals MVP came through an ugly Game 7, the kind of win that cares more about resolve than style.",
      spark: "grit"
    },
    {
      era: "2010",
      player: "Derek Fisher",
      title: "Fisher Keeps The Huddle Calm",
      detail: "Fisher's late-game presence helped a tense champion remember its habits when the noise got heavy.",
      spark: "composure"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Two Free Throws On A Torn Achilles",
      detail: "Kobe made both free throws after tearing his Achilles in 2013, turning pain into one last act of focus.",
      spark: "focus"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Passing Jordan",
      detail: "Kobe passed Michael Jordan on the all-time scoring list in 2014, another marker in a career built rep by rep.",
      spark: "pursuit"
    },
    {
      era: "KOBE",
      player: "Kobe Bryant",
      title: "Sixty On The Way Out",
      detail: "Kobe scored 60 in his final game in 2016, ending the night with one more impossible comeback.",
      spark: "goodbye"
    },
    {
      era: "LEBRON",
      player: "LeBron James",
      title: "LeBron Chooses L.A.",
      detail: "LeBron signed in 2018 and brought a new era's weight, ambition, and spotlight to the Lakers.",
      spark: "ambition"
    },
    {
      era: "AD",
      player: "Anthony Davis",
      title: "A New Co-Star Arrives",
      detail: "The 2019 trade for Anthony Davis gave the Lakers a two-way anchor for the next title chase.",
      spark: "partnership"
    },
    {
      era: "LEBRON",
      player: "LeBron James",
      title: "LeBron Climbs The Scoring List",
      detail: "LeBron moved past Kobe on the all-time scoring list as a Laker, showing how greatness can respect greatness while still climbing.",
      spark: "respect"
    },
    {
      era: "2020",
      player: "Anthony Davis",
      title: "A.D. At The Buzzer",
      detail: "Davis hit the 2020 Western Conference Finals Game 2 winner and shouted a franchise name into the quiet arena.",
      spark: "moment"
    },
    {
      era: "2020",
      player: "LeBron James",
      title: "Game 6 Control",
      detail: "LeBron closed the 2020 Finals with a triple-double, managing the game like every possession had a job.",
      spark: "control"
    },
    {
      era: "2020",
      player: "Anthony Davis",
      title: "Defense Travels",
      detail: "Davis protected the rim, switched in space, and reminded the 2020 Finals that winning travels through defense.",
      spark: "defense"
    },
    {
      era: "2020",
      player: "LeBron James",
      title: "Seventeen",
      detail: "The 2020 Lakers won the franchise's 17th championship and turned a strange season into a shared finish.",
      spark: "finish"
    },
    {
      era: "2020",
      player: "Kentavious Caldwell-Pope",
      title: "K.C.P. Keeps Firing",
      detail: "Kentavious Caldwell-Pope's Finals shooting rewarded a player who stayed ready through every doubt.",
      spark: "readiness"
    },
    {
      era: "2020",
      player: "Dwight Howard",
      title: "Dwight Embraces The Role",
      detail: "Dwight Howard returned to the Lakers with humility, screens, rebounds, and the joy of doing what the team needed.",
      spark: "humility"
    },
    {
      era: "2020",
      player: "Alex Caruso",
      title: "Caruso Starts The Closeout",
      detail: "Alex Caruso started the 2020 title-clincher and gave the Lakers defense, cutting, and a jolt of trust.",
      spark: "trust"
    },
    {
      era: "LEBRON",
      player: "LeBron James",
      title: "The Scoring King In Purple And Gold",
      detail: "LeBron became the NBA's all-time scoring leader in 2023 while wearing a Lakers uniform.",
      spark: "longevity"
    },
    {
      era: "2023",
      player: "Austin Reaves",
      title: "Reaves Meets The Moment",
      detail: "Austin Reaves' 2023 playoff rise gave the Lakers a reminder that confidence can come from clean reads.",
      spark: "growth"
    },
    {
      era: "2023",
      player: "Rui Hachimura",
      title: "Rui Changes The Matchup",
      detail: "Rui Hachimura's 2023 playoff scoring bursts gave the Lakers a calm pressure release when defenses loaded up.",
      spark: "poise"
    },
    {
      era: "2023",
      player: "LeBron James",
      title: "Back To The West Finals",
      detail: "The 2023 Lakers rebuilt their season midstream and still fought their way to the Western Conference Finals.",
      spark: "reset"
    },
    {
      era: "NBA CUP",
      player: "LeBron James",
      title: "First In-Season Tournament Champs",
      detail: "The Lakers won the first NBA In-Season Tournament in 2023 with LeBron setting the tone for the new stage.",
      spark: "buy-in"
    },
    {
      era: "NBA CUP",
      player: "Anthony Davis",
      title: "A.D. Owns Vegas",
      detail: "Davis delivered 41 points and 20 rebounds in the 2023 tournament final, turning force into a trophy.",
      spark: "ownership"
    },
    {
      era: "LEBRON",
      player: "LeBron James",
      title: "Forty Thousand",
      detail: "LeBron reached 40,000 career points in 2024, a milestone built from years of answering the bell.",
      spark: "durability"
    }
  ];

  var dom = {};
  var currentOffset = getInitialOffset();

  function init() {
    dom.dateLabel = document.getElementById("date-label");
    dom.dayCount = document.getElementById("day-count");
    dom.eraLabel = document.getElementById("era-label");
    dom.title = document.getElementById("entry-title");
    dom.moment = document.getElementById("moment-copy");
    dom.affirmation = document.getElementById("affirmation-copy");
    dom.player = document.getElementById("player-label");
    dom.lens = document.getElementById("lens-label");

    bindControls();
    bindDpadNavigation();
    renderOffset(currentOffset);
    focusPreferredControl();

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("./service-worker.js").catch(function () {});
      });
    }
  }

  function bindControls() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-action]"), function (button) {
      button.addEventListener("click", function () {
        handleAction(button.getAttribute("data-action"));
      });
    });
  }

  function handleAction(action) {
    if (action === "prev") {
      renderOffset(currentOffset - 1);
    }
    if (action === "today") {
      renderOffset(getTodayOffset());
    }
    if (action === "next") {
      renderOffset(currentOffset + 1);
    }
    if (action === "random") {
      renderOffset(Math.floor(Math.random() * CONTENT_DAYS));
    }
  }

  function bindDpadNavigation() {
    document.addEventListener("keydown", function (event) {
      var key = event.key;
      if (key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight") {
        event.preventDefault();
        moveFocus(key);
      }
      if (key === "Enter" || key === " ") {
        var target = document.activeElement;
        if (target && target.classList.contains("focusable")) {
          event.preventDefault();
          target.click();
        }
      }
      if (key === "Escape" || key === "Backspace") {
        event.preventDefault();
        renderOffset(getTodayOffset());
      }
    });
  }

  function focusPreferredControl() {
    var preferred = document.querySelector("[data-preferred-focus]") || document.querySelector(".focusable");
    if (preferred) {
      preferred.focus();
      updateFocusClass(preferred);
    }
  }

  function moveFocus(key) {
    var items = Array.prototype.filter.call(document.querySelectorAll(".focusable"), function (item) {
      return !item.disabled && item.offsetParent !== null;
    });
    if (!items.length) {
      return;
    }

    var current = document.activeElement && document.activeElement.classList.contains("focusable")
      ? document.activeElement
      : items[0];
    var currentRect = current.getBoundingClientRect();
    var currentCenter = centerOf(currentRect);
    var best = null;
    var bestScore = Infinity;

    items.forEach(function (item) {
      if (item === current) {
        return;
      }
      var rect = item.getBoundingClientRect();
      var center = centerOf(rect);
      var dx = center.x - currentCenter.x;
      var dy = center.y - currentCenter.y;
      var primary = 0;
      var secondary = 0;

      if (key === "ArrowRight" && dx > 0) {
        primary = dx;
        secondary = Math.abs(dy);
      } else if (key === "ArrowLeft" && dx < 0) {
        primary = Math.abs(dx);
        secondary = Math.abs(dy);
      } else if (key === "ArrowDown" && dy > 0) {
        primary = dy;
        secondary = Math.abs(dx);
      } else if (key === "ArrowUp" && dy < 0) {
        primary = Math.abs(dy);
        secondary = Math.abs(dx);
      } else {
        return;
      }

      var score = primary + secondary * 1.75;
      if (score < bestScore) {
        bestScore = score;
        best = item;
      }
    });

    if (!best) {
      var index = items.indexOf(current);
      if (key === "ArrowRight" || key === "ArrowDown") {
        best = items[(index + 1) % items.length];
      } else {
        best = items[(index - 1 + items.length) % items.length];
      }
    }

    best.focus();
    updateFocusClass(best);
  }

  function centerOf(rect) {
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  }

  function updateFocusClass(active) {
    Array.prototype.forEach.call(document.querySelectorAll(".focusable"), function (item) {
      item.classList.toggle("is-focused", item === active);
    });
  }

  function renderOffset(offset) {
    currentOffset = wrapOffset(offset);
    var entry = getEntry(currentOffset);

    setText(dom.dateLabel, formatDate(entry.date));
    setText(dom.dayCount, "DAY " + pad(entry.dayNumber, 3));
    setText(dom.eraLabel, entry.moment.era);
    setText(dom.title, entry.moment.title);
    setText(dom.moment, entry.moment.detail);
    setText(dom.affirmation, entry.lens.line);
    setText(dom.player, entry.moment.player + " / " + entry.moment.spark);
    setText(dom.lens, entry.lens.label);

    dom.title.classList.toggle("is-long", entry.moment.title.length > 28);
    dom.moment.classList.toggle("is-long", entry.moment.detail.length > 138);
    dom.affirmation.classList.toggle("is-long", dom.affirmation.textContent.length > 118);
    localStorage.setItem(STORAGE_KEY, String(currentOffset));
  }

  function getEntry(offset) {
    var safeOffset = wrapOffset(offset);
    return {
      dayNumber: safeOffset + 1,
      date: addDays(START_DATE, safeOffset),
      moment: MOMENTS[safeOffset % MOMENTS.length],
      lens: LENSES[Math.floor(safeOffset / MOMENTS.length) % LENSES.length]
    };
  }

  function getInitialOffset() {
    var saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(saved) && saved >= 0 && saved < CONTENT_DAYS) {
      return saved;
    }
    return getTodayOffset();
  }

  function getTodayOffset() {
    var today = new Date();
    var localToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var diff = Math.floor((localToday.getTime() - START_DATE.getTime()) / 86400000);
    if (diff < 0) {
      return 0;
    }
    return diff % CONTENT_DAYS;
  }

  function wrapOffset(offset) {
    return ((offset % CONTENT_DAYS) + CONTENT_DAYS) % CONTENT_DAYS;
  }

  function addDays(date, amount) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
  }

  function formatDate(date) {
    return date.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    });
  }

  function pad(number, length) {
    var value = String(number);
    while (value.length < length) {
      value = "0" + value;
    }
    return value;
  }

  function setText(element, value) {
    element.textContent = value;
  }

  window.RAYBAN_LAKERS_DAILY = {
    contentDays: CONTENT_DAYS,
    startDate: "2026-05-22",
    moments: MOMENTS.length,
    lenses: LENSES.length,
    getEntry: getEntry
  };

  init();
})();

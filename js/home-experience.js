/* CrowRules Sports 2027 — homepage modules. Adds discovery paths without fabricating scores or schedules. */
(() => {
  const onReady = () => {
    if ((document.body.dataset.page || "home") !== "home") return;
    const main = document.querySelector("#app .container");
    if (!main || document.querySelector(".home-quicknav")) return;

    const quick = document.createElement("nav");
    quick.className = "home-quicknav";
    quick.setAttribute("aria-label", "Sports shortcuts");
    quick.innerHTML = [
      ["Live & Scores","scores.html"],["Schedule","schedule.html"],["Standings","standings.html"],
      ["Leaders & Rankings","rankings.html"],["Pick'em","pickem.html"],["Shows","shows.html"],
      ["Fan Zone","chat.html"],["Pacific Northwest","pnw.html"]
    ].map(([label,url]) => '<a href="'+url+'">'+label+'</a>').join("");
    main.prepend(quick);

    const sports = [
      ["FOOTBALL","NFL · College · High school","https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85","scores.html"],
      ["BASKETBALL","NBA · WNBA · College","https://images.unsplash.com/photo-1471295253337-3ceaaedca402?auto=format&fit=crop&w=900&q=85","scores.html"],
      ["BASEBALL","MLB · Minor league · College","https://images.unsplash.com/photo-1508344928928-7165b0d4c7c4?auto=format&fit=crop&w=900&q=85","minor-leagues.html"],
      ["SOCCER","MLS · Global competitions","https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=85","schedule.html"],
      ["HOCKEY","NHL · AHL · College","https://images.unsplash.com/photo-1580748141549-71748dbe0e2c?auto=format&fit=crop&w=900&q=85","scores.html"],
      ["TENNIS","ATP · WTA · Grand Slams","https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=85","schedule.html"],
      ["COMBAT","Wrestling · MMA · Boxing","https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=85","combat.html"],
      ["MOTORSPORTS","Racing · Global series","https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=85","schedule.html"]
    ];
    const section = (cls, eyebrow, title, subtitle, body) => {
      const el = document.createElement("section");
      el.className = "home-section "+cls;
      el.innerHTML = '<div class="home-section-head"><div><span class="eyebrow">'+eyebrow+'</span><h2>'+title+'</h2></div><p>'+subtitle+'</p></div>'+body;
      return el;
    };
    const sportGrid = '<div class="home-sport-grid">'+sports.map(s =>
      '<a class="home-sport" href="'+s[3]+'"><img loading="lazy" src="'+s[2]+'" alt="'+s[0]+' action photography"><div class="home-sport-copy"><span>EXPLORE SPORT</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div></a>'
    ).join("")+'</div>';
    const features = [
      ["◉","SCORES & GAME CENTER","Follow published events, verified results and game details.","scores.html","OPEN SCOREBOARD"],
      ["▤","STANDINGS & LEADERS","Explore league directories, rankings and statistical leaders as verified data becomes available.","standings.html","VIEW STANDINGS"],
      ["✦","PICK’EM CHALLENGE","Make your calls, track your picks and compete for community bragging rights.","pickem.html","MAKE YOUR PICKS"]
    ];
    const featureGrid = '<div class="home-feature-grid">'+features.map(f =>
      '<article class="home-feature"><div class="feature-icon" aria-hidden="true">'+f[0]+'</div><h3>'+f[1]+'</h3><p>'+f[2]+'</p><a href="'+f[3]+'">'+f[4]+' ↗</a></article>'
    ).join("")+'</div>';
    const shows = [
      ["THE SPORTS DESK","Headlines, game recaps and the stories shaping the sports world.","https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85"],
      ["THE PNW SPORTS REPORT","Teams, athletes and sports culture across the Pacific Northwest.","https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85"],
      ["BEYOND THE SCOREBOARD","The people, journeys and moments behind competition.","https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=85"]
    ];
    const showGrid = '<div class="home-show-grid">'+shows.map(s =>
      '<article class="home-show"><img loading="lazy" src="'+s[2]+'" alt="Sports show visual"><div class="home-show-copy"><span class="eyebrow">CROWRULES ORIGINALS</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><a href="shows.html">EXPLORE SHOWS ↗</a></div></article>'
    ).join("")+'</div>';
    main.append(
      section("home-sports","FIND YOUR GAME","ONE NETWORK. <em>EVERY SPORT.</em>","Explore professional, college, amateur and international competition.",sportGrid),
      section("home-features","YOUR SPORTS DESK","FOLLOW THE GAME. <em>OWN THE MOMENT.</em>","Scores, standings and fan competition—clearly labeled and grounded in published data.",featureGrid),
      section("home-shows","ORIGINAL PROGRAMMING","THE CONVERSATION <em>GOES BEYOND THE GAME.</em>","Meet the shows and voices that make CrowRules Sports a media destination.",showGrid)
    );
    const cta = document.createElement("section");
    cta.className = "home-final-cta";
    cta.innerHTML = '<div><span class="eyebrow">YOUR PICKS. YOUR PEOPLE. YOUR SPORTS UNIVERSE.</span><h2>DON’T JUST WATCH. <em>GET IN THE GAME.</em></h2><p>Join the CrowRules Sports community, explore the Pick’em preview and follow the sports you love.</p></div><a class="btn-red" href="pickem.html">ENTER PICK’EM ↗</a>';
    main.appendChild(cta);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady, {once:true});
  else onReady();
})();

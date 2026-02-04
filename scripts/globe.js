(function () {
  // ===== ÁLLÍTHATÓK =====
  var FINAL_SIDE = "left"; // "left" vagy "right"
  var EDGE_MARGIN = 16; // px távolság a széltől
  var SCALE_END_DESKTOP = 0.55;
  var SCALE_END_MOBILE = 0.68;

  // ===== HELYSZÍNEK (a táblázatodból) =====
  // popup: title = hely neve, meta = path (kontinens • régió • ország • stb.)
  var places = [
    // North America
    {
      id: "cuba",
      title: "Cuba",
      path: ["North America", "Caribbean"],
      lat: 23.1136,
      lon: -82.3666,
    },
    {
      id: "belize",
      title: "Belize",
      path: ["North America", "Central America"],
      lat: 17.251,
      lon: -88.759,
    },
    {
      id: "guatemala",
      title: "Guatemala",
      path: ["North America", "Central America"],
      lat: 14.6349,
      lon: -90.5069,
    },
    {
      id: "honduras",
      title: "Honduras",
      path: ["North America", "Central America"],
      lat: 14.0723,
      lon: -87.1921,
    },
    {
      id: "nicaragua",
      title: "Nicaragua",
      path: ["North America", "Central America"],
      lat: 12.114,
      lon: -86.2362,
    },
    {
      id: "elsalvador",
      title: "El Salvador",
      path: ["North America", "Central America"],
      lat: 13.6929,
      lon: -89.2182,
    },
    {
      id: "mexico",
      title: "Mexico",
      path: ["North America"],
      lat: 19.4326,
      lon: -99.1332,
    },

    // Oceania – Australia (államok)
    {
      id: "wa",
      title: "Western Australia",
      path: ["Oceania", "Australia"],
      lat: -31.9523,
      lon: 115.8613,
    }, // Perth
    {
      id: "sa",
      title: "South Australia",
      path: ["Oceania", "Australia"],
      lat: -34.9285,
      lon: 138.6007,
    }, // Adelaide
    {
      id: "vic",
      title: "Victoria",
      path: ["Oceania", "Australia"],
      lat: -37.8136,
      lon: 144.9631,
    }, // Melbourne
    {
      id: "tas",
      title: "Tasmania",
      path: ["Oceania", "Australia"],
      lat: -42.8821,
      lon: 147.3272,
    }, // Hobart
    {
      id: "nsw",
      title: "New South Wales",
      path: ["Oceania", "Australia"],
      lat: -33.8688,
      lon: 151.2093,
    }, // Sydney
    {
      id: "qld",
      title: "Queensland",
      path: ["Oceania", "Australia"],
      lat: -27.4698,
      lon: 153.0251,
    }, // Brisbane

    // Oceania – New Zealand
    {
      id: "nz-north",
      title: "North Island",
      path: ["Oceania", "New Zealand"],
      lat: -36.8485,
      lon: 174.7633,
    }, // Auckland
    {
      id: "nz-south",
      title: "South Island",
      path: ["Oceania", "New Zealand"],
      lat: -43.532,
      lon: 172.6362,
    }, // Christchurch

    // Asia – Southeast Asia
    {
      id: "th",
      title: "Thailand",
      path: ["Asia", "Southeast Asia"],
      lat: 13.7563,
      lon: 100.5018,
    }, // Bangkok
    {
      id: "vn",
      title: "Vietnam",
      path: ["Asia", "Southeast Asia"],
      lat: 21.0278,
      lon: 105.8342,
    }, // Hanoi
    {
      id: "my",
      title: "Malaysia",
      path: ["Asia", "Southeast Asia"],
      lat: 3.139,
      lon: 101.6869,
    }, // Kuala Lumpur
    {
      id: "sg",
      title: "Singapore",
      path: ["Asia", "Southeast Asia"],
      lat: 1.3521,
      lon: 103.8198,
    },
    {
      id: "id",
      title: "Indonesia",
      path: ["Asia", "Southeast Asia"],
      lat: -6.2088,
      lon: 106.8456,
    }, // Jakarta
    {
      id: "bali",
      title: "Bali",
      path: ["Asia", "Southeast Asia", "Indonesia"],
      lat: -8.6705,
      lon: 115.2126,
    }, // Denpasar
    {
      id: "borneo",
      title: "Borneo",
      path: ["Asia", "Southeast Asia"],
      lat: 5.9804,
      lon: 116.0735,
    }, // Kota Kinabalu (jó “közép”)
    {
      id: "la",
      title: "Laos",
      path: ["Asia", "Southeast Asia"],
      lat: 17.9757,
      lon: 102.6331,
    }, // Vientiane
    {
      id: "ph",
      title: "Philippines",
      path: ["Asia", "Southeast Asia"],
      lat: 14.5995,
      lon: 120.9842,
    }, // Manila

    // Asia – East Asia
    {
      id: "jp",
      title: "Japan",
      path: ["Asia", "East Asia"],
      lat: 35.6762,
      lon: 139.6503,
    }, // Tokyo
    {
      id: "cn",
      title: "China",
      path: ["Asia", "East Asia"],
      lat: 39.9042,
      lon: 116.4074,
    }, // Beijing
    {
      id: "kr",
      title: "South Korea",
      path: ["Asia", "East Asia"],
      lat: 37.5665,
      lon: 126.978,
    }, // Seoul
    {
      id: "tw",
      title: "Taiwan",
      path: ["Asia", "East Asia"],
      lat: 25.033,
      lon: 121.5654,
    }, // Taipei

    // Asia – South Asia
    {
      id: "np",
      title: "Nepal",
      path: ["Asia", "South Asia"],
      lat: 27.7172,
      lon: 85.324,
    }, // Kathmandu
    {
      id: "ebc",
      title: "Everest base camp trek",
      path: ["Asia", "South Asia", "Nepal"],
      lat: 28.0026,
      lon: 86.8528,
    },

    // Europe – England
    {
      id: "liverpool",
      title: "Liverpool",
      path: ["Europe", "England"],
      lat: 53.4084,
      lon: -2.9916,
    },
    {
      id: "london",
      title: "London",
      path: ["Europe", "England"],
      lat: 51.5074,
      lon: -0.1278,
    },
    {
      id: "manchester",
      title: "Manchester",
      path: ["Europe", "England"],
      lat: 53.4808,
      lon: -2.2426,
    },

    // Europe – France/Germany/Hungary/Georgia/Spain
    {
      id: "paris",
      title: "Paris",
      path: ["Europe", "France"],
      lat: 48.8566,
      lon: 2.3522,
    },
    {
      id: "berlin",
      title: "Berlin",
      path: ["Europe", "Germany"],
      lat: 52.52,
      lon: 13.405,
    },
    {
      id: "budapest",
      title: "Budapest",
      path: ["Europe", "Hungary"],
      lat: 47.4979,
      lon: 19.0402,
    },
    {
      id: "tbilisi",
      title: "Tbilisi",
      path: ["Europe", "Georgia"],
      lat: 41.7151,
      lon: 44.8271,
    },
    {
      id: "barcelona",
      title: "Barcelona",
      path: ["Europe", "Spain"],
      lat: 41.3851,
      lon: 2.1734,
    },
    {
      id: "madrid",
      title: "Madrid",
      path: ["Europe", "Spain"],
      lat: 40.4168,
      lon: -3.7038,
    },

    // Europe – Canary Islands
    {
      id: "fuerteventura",
      title: "Fuerteventura",
      path: ["Europe", "Spain", "Canary Islands"],
      lat: 28.3587,
      lon: -14.0537,
    },
    {
      id: "lanzarote",
      title: "Lanzarote",
      path: ["Europe", "Spain", "Canary Islands"],
      lat: 29.0469,
      lon: -13.5899,
    },
  ];

  var hero = document.getElementById("hero");
  var globeWrap = document.getElementById("globeWrap");
  var globeEl = document.getElementById("globe");

  var isTouchLike = false;
  try {
    isTouchLike = window.matchMedia("(hover: none)").matches;
  } catch (e) {}

  // ===== GLOBE INIT =====
  var world = Globe()(globeEl)
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .bumpImageUrl(
      "https://unpkg.com/three-globe/example/img/earth-topology.png",
    )
    .backgroundColor("rgba(0,0,0,0)");

  // HTML pin + popup (pin fölött)
  world
    .htmlElementsData(places)
    .htmlLat(function (d) {
      return d.lat;
    })
    .htmlLng(function (d) {
      return d.lon;
    })
    .htmlAltitude(0.02)
    .htmlElement(function (d) {
      var el = document.createElement("div");
      el.className = "html-marker";
      el.innerHTML =
        '<div class="pin"></div>' +
        '<div class="popup">' +
        '<div class="t-title">' +
        esc(d.title) +
        "</div>" +
        '<div class="t-meta">' +
        esc(d.path.join(" • ")) +
        "</div>" +
        "</div>";

      el.addEventListener("mouseenter", function () {
        if (!isTouchLike) el.classList.add("open");
      });
      el.addEventListener("mouseleave", function () {
        if (!isTouchLike) el.classList.remove("open");
      });

      el.addEventListener("click", function (e) {
        e.stopPropagation();
        if (isTouchLike) el.classList.toggle("open");
        else el.classList.add("open");

        world.pointOfView({ lat: d.lat, lng: d.lon, altitude: 1.25 }, 800);
      });

      return el;
    });

  world.pointOfView({ lat: 20, lng: 0, altitude: 1.9 }, 0);

  var controls = world.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.7;

  globeWrap.addEventListener("click", function () {
    var open = globeWrap.querySelectorAll(".html-marker.open");
    for (var i = 0; i < open.length; i++) open[i].classList.remove("open");
  });

  // ===== Méretezés =====
  function resizeGlobeToWrap() {
    var w = globeWrap.clientWidth;
    var h = globeWrap.clientHeight;
    world.width(w);
    world.height(h);
  }
  window.addEventListener(
    "resize",
    function () {
      resizeGlobeToWrap();
      updateAnim();
    },
    { passive: true },
  );
  setTimeout(resizeGlobeToWrap, 0);

  // ===== Animáció: center (p=0) -> edge (p=1) + scale =====
  function clamp01(x) {
    return Math.max(0, Math.min(1, x));
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // Ez a verzió azért jobb, mert mindegy mi van a hero felett,
  // mindig pontos 0..1 progresset ad.
  function progressInHero() {
    var heroTop = hero.offsetTop;
    var total = hero.offsetHeight - window.innerHeight;
    if (total <= 0) return 1;
    return clamp01((window.scrollY - heroTop) / total);
  }

  function updateAnim() {
    var p = progressInHero();

    var isMobile = window.innerWidth < 900;
    var sEnd = isMobile ? SCALE_END_MOBILE : SCALE_END_DESKTOP;
    var s = lerp(1, sEnd, p);

    var baseW = globeWrap.clientWidth; // unscaled
    var endVisibleW = baseW * sEnd;

    var startCenterX = window.innerWidth / 2;

    var endCenterX =
      FINAL_SIDE === "left"
        ? EDGE_MARGIN + endVisibleW / 2
        : window.innerWidth - EDGE_MARGIN - endVisibleW / 2;

    var tx = lerp(0, endCenterX - startCenterX, p);

    document.documentElement.style.setProperty("--tx", tx.toFixed(2) + "px");
    document.documentElement.style.setProperty("--s", s.toFixed(4));

    controls.autoRotateSpeed = 0.7 * (1 - p * 0.65);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      updateAnim();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateAnim();

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();

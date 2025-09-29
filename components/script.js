$(document).ready(function(){

    $("#site-header-sr").load("../components/header_sr.html");

    $(".lang-btn").click(function(){
        const lan = this.innerHTML === "SR" ? "serbian" : "english";
        const path = window.location.pathname; 
        let newPath = path.replace(/\/(serbian|english)\//, `/${lan}/`);
        window.location.href = newPath;
    });

    $(".btn-send-msg").click(function(){
        const $ta  = $("#contactMessage");
        const text = $ta.val().trim();
        if(!text){
            $("#submitMessage").css("color", "white");
        }
        if(text){
            $ta.val("");
            $("#submitMessage").css("color", "#181D54");
        }
    });


    const arrangements_sr = [

        { id:"LON", group:"EVROPA", name:"London 7 noći", price:499, img:"../photos/london_cover.jpg",
            start:"2025-09-18", short:"Proživite istoriju Londona u svakodnevnim izletima i posetama."},
        { id:"BAR", group:"EVROPA", name:"Barselona 5 noći", price:229, img:"../photos/barcelona_cover.jpg",
            start:"2025-04-05", short:"Obiđite ovaj predivan grad sa iskusnim vodičem i zanimljivim programom." },
        { id:"BUD", group:"EVROPA", name:"Budimpešta vikend", price:109, img:"../photos/budapest_cover.jpg",
            start:"2025-10-12", short:"Plovite Dunavom i ugledajte se lepoti Mađarske arhitekture." },

        { id:"MAL", group:"LETO 2025", name:"Maldivi letovanje 8 noći", price:839, img:"../photos/maldives_cover.jpg",
            start:"2025-07-10", short:"Odmor iz snova na prelepim plažama i odmaralištima." },
        { id:"ZAK", group:"LETO 2025", name:"Zakintos letovanje 9 noći", price:309, img:"../photos/zakynthos_cover.jpg",
            start:"2025-06-13", short:"Letovanje koje kombinuje nezaboravnu zabavu i predivne pejzaže." },
        { id:"KUS", group:"LETO 2025", name:"Kušadasi letovanje 10 noći", price:349, img:"../photos/kusadasi_cover.jpg",
            start:"2025-08-01", short:"Zabavno letovanje u gradu koji ne spava." },

        { id:"NOR", group:"ZIMA 2025", name:"Norveška 4 noći", price:319, img:"../photos/norway_cover.jpg",
            start:"2025-12-20", short:"Prelepe šetnje i polarna svetlost." },
        { id:"ALP", group:"ZIMA 2025", name:"Alpi skijanje 10 noći", price:579, img:"../photos/alpes_cover.jpg",
            start:"2026-01-04", short:"Zabavite se u najboljem ski centru u Evropi." },
        { id:"KOP", group:"ZIMA 2025", name:"Kopaonik skijanje 7 noći", price:199, img:"../photos/kopaonik_cover.jpg",
            start:"2026-01-12", short:"Uživajte u najvećem srpskom skijalištu u vrhuncu sezone." },
    ];

    const arrangements_en = [

        { id:"LON", group:"EUROPE", name:"London 7 nights", price:499, img:"../photos/london_cover.jpg",
            start:"2025-09-18", short:"Experience London's history on daily tours and visits." },
        { id:"BAR", group:"EUROPE", name:"Barcelona 5 nights", price:229, img:"../photos/barcelona_cover.jpg",
            start:"2025-04-05", short:"Tour this beautiful city with an experienced guide and an interesting program." },
        { id:"BUD", group:"EUROPE", name:"Weekend in Budapest", price:109, img:"../photos/budapest_cover.jpg",
            start:"2025-10-12", short:"Sail along the Danube and admire the beauty of Hungarian architecture." },

        // LETO 2025
        { id:"MAL", group:"SUMMER 2025", name:"Maldives vacation 8 nights", price:839, img:"../photos/maldives_cover.jpg",
            start:"2025-07-10", short:"A vacation from dreams on beautiful beaches and resorts." },
        { id:"ZAK", group:"SUMMER 2025", name:"Zakynthos vacation 9 nights", price:309, img:"../photos/zakynthos_cover.jpg",
            start:"2025-06-13", short:"A vacation that combines unforgettable fun and beautiful landscapes." },
        { id:"KUS", group:"SUMMER 2025", name:"Kusadasi vacation 10 nights", price:349, img:"../photos/kusadasi_cover.jpg",
            start:"2025-08-01", short:"A fun vacation in the city that never sleeps." },

        // ZIMA 2025
        { id:"NOR", group:"WINTER 2025", name:"Norway 4 nights", price:319, img:"../photos/norway_cover.jpg",
            start:"2025-12-20", short:"Beautiful walks and aurora borealis." },
        { id:"ALP", group:"WINTER 2025", name:"Alpes ski trip 10 nights", price:579, img:"../photos/alpes_cover.jpg",
            start:"2026-01-04", short:"Have fun in the best ski center in Europe." },
        { id:"KOP", group:"WINTER 2025", name:"Kopaonik ski trip 7 nights", price:199, img:"../photos/kopaonik_cover.jpg",
            start:"2026-01-12", short:"Enjoy the largest Serbian ski resort in the peak of the season." },
    ];

    const LS_KEYS = {
        res: "adi_reservations",
        rate: "adi_ratings"
    };

    const PAST_RATINGS = {
        LON: { avg: 4.4, count: 10 },
        BAR: { avg: 4.7, count: 10 },
        BUD: { avg: 4.2, count: 10 },
        MAL: { avg: 4.0, count: 10 },
        ZAK: { avg: 3.4, count: 10 },
        KUS: { avg: 3.2, count: 10 },
        NOR: { avg: 4.9, count: 10 },
        ALP: { avg: 4.8, count: 10 },
        KOP: { avg: 4.1, count: 10 }
    };

    function getRes(){ 
        return JSON.parse(localStorage.getItem(LS_KEYS.res)||"[]");
    }

    function setRes(v){ 
        localStorage.setItem(LS_KEYS.res, JSON.stringify(v)); 
    }

    function getUserRatings(){
        return JSON.parse(localStorage.getItem(LS_KEYS.rate)||"{}");
    }

    function setUserRatings(v){ 
        localStorage.setItem(LS_KEYS.rate, JSON.stringify(v)); 
    }

    function avgRating(pkgId){
        const userRatings = getUserRatings();
        const res = getRes().filter(r => r.pkgId===pkgId && userRatings[r.id]);
        const pastRatings = PAST_RATINGS[pkgId] || { avg: 0, count: 0};
        if(res.length + pastRatings.count == 0) return "—";

        const sum = res.reduce((a,r)=> a + (userRatings[r.id]||0), 0) 
                    + pastRatings.avg * pastRatings.count;
        return (sum / (res.length + pastRatings.count)).toFixed(1);
    }

    function initArrangementsPage_sr(){
        const file = location.pathname.split("/").pop();
        const fileToGroup = {
            "arrangements_europe.html": "EVROPA",
            "arrangements_summer2025.html": "LETO 2025",
            "arrangements_winter2025.html": "ZIMA 2025"
        };
        const group = fileToGroup[file] || null;

        function render(){
            const q = ($("#a-search").val()||"").toLowerCase();
            const sort = $("#a-sort").val();

            let list = arrangements_sr.filter(a => !group || a.group===group);
            list = list.filter(a => a.name.toLowerCase().includes(q) || String(a.price).includes(q));

            list.sort((a,b)=>{
                if (sort==="nameAsc") return a.name.localeCompare(b.name);
                if (sort==="nameDesc") return b.name.localeCompare(a.name);
                if (sort==="priceAsc") return a.price-b.price;
                if (sort==="priceDesc") return b.price-a.price;
                return 0;
            });

            const $grid = $("#a-grid-sr").empty();
            list.forEach(a=>{
                const card = $(`
                    <div class="col-12 col-sm-6 col-lg-4">
                    <div class="card h-100">
                        <img class="card-img-top" src="${a.img}" alt="${a.name}" style="height:160px;object-fit:cover">
                        <div class="card-body d-flex flex-column">
                        <h3 class="h6 mb-1">${a.name}</h3>
                        <div class="small mb-2">${a.group}</div>
                        <div class="mb-2"><strong>${a.price} €</strong></div>
                        <div class="small mb-3">Prosečna ocena: ${avgRating(a.id)}</div>
                        <div class="mt-auto">
                            <button class="btn btn-prim btn-sm" data-open="${a.id}">Detalji & rezerviši</button>
                        </div>
                        </div>
                    </div>
                    </div>
                `);
                $grid.append(card);
            });
        }

        $(document).on("input", "#a-search", render);
        $(document).on("change", "#a-sort", render);
        $(document).on("click", "[data-open]", function(){
            const id = $(this).data("open");
            const a = arrangements_sr.find(x=>x.id===id);
            if(!a) return;

            $("#aId").val(a.id);
            $("#aTitle").text(a.name);
            $("#aImg").attr({src:a.img, alt:a.name});
            $("#aShort").text(a.short);
            $("#aPrice").text(a.price + " €");
            $("#resDate").val(a.start);
            $("#resMsg").text("");

            const el = document.getElementById("aModal");
            const modal = bootstrap.Modal.getOrCreateInstance(el);
            modal.show();
        });

        
        $(document).on("submit", "#reserveForm", function(e){
            e.preventDefault();
            const payload = {
            id: "R"+Math.random().toString(36).slice(2,8),
            pkgId: $("#aId").val(),
            name: $("#resName").val().trim(),
            email: $("#resEmail").val().trim(),
            date: $("#resDate").val()
            };
            const list = getRes(); list.push(payload); setRes(list);
            $("#resMsg").text("Rezervacija sačuvana.").css("color","#3e4ad0");  
        });

        render();
    }

    $(function(){
        if ($("#a-grid-sr").length) initArrangementsPage_sr();
    });


    function initArrangementsPage_en(){
        const file = location.pathname.split("/").pop();
        const fileToGroup = {
            "arrangements_europe.html": "EUROPE",
            "arrangements_summer2025.html": "SUMMER 2025",
            "arrangements_winter2025.html": "WINTER 2025"
        };
        const group = fileToGroup[file] || null;

        function render(){
            const q = ($("#a-search").val()||"").toLowerCase();
            const sort = $("#a-sort").val();

            let list = arrangements_en.filter(a => !group || a.group===group);
            list = list.filter(a => a.name.toLowerCase().includes(q) || String(a.price).includes(q));

            list.sort((a,b)=>{
                if (sort==="nameAsc") return a.name.localeCompare(b.name);
                if (sort==="nameDesc") return b.name.localeCompare(a.name);
                if (sort==="priceAsc") return a.price-b.price;
                if (sort==="priceDesc") return b.price-a.price;
                return 0;
            });

            const $grid = $("#a-grid-en").empty();
            list.forEach(a=>{
                const card = $(`
                    <div class="col-12 col-sm-6 col-lg-4">
                    <div class="card h-100">
                        <img class="card-img-top" src="${a.img}" alt="${a.name}" style="height:160px;object-fit:cover">
                        <div class="card-body d-flex flex-column">
                        <h3 class="h6 mb-1">${a.name}</h3>
                        <div class="small mb-2">${a.group}</div>
                        <div class="mb-2"><strong>${a.price} €</strong></div>
                        <div class="small mb-3">Average rating: ${avgRating(a.id)}</div>
                        <div class="mt-auto">
                            <button class="btn btn-prim btn-sm" data-open="${a.id}">Check out & make a reservations</button>
                        </div>
                        </div>
                    </div>
                    </div>
                `);
                $grid.append(card);
            });
        }

        $(document).on("input", "#a-search", render);
        $(document).on("change", "#a-sort", render);
        $(document).on("click", "[data-open]", function(){
            const id = $(this).data("open");
            const a = arrangements_en.find(x=>x.id===id);
            if(!a) return;

            $("#aId").val(a.id);
            $("#aTitle").text(a.name);
            $("#aImg").attr({src:a.img, alt:a.name});
            $("#aShort").text(a.short);
            $("#aPrice").text(a.price + " €");
            $("#resDate").val(a.start);
            $("#resMsg").text("");

            const el = document.getElementById("aModal");
            const modal = bootstrap.Modal.getOrCreateInstance(el);
            modal.show();
        });

        
        $(document).on("submit", "#reserveForm", function(e){
            e.preventDefault();
            const payload = {
            id: "R"+Math.random().toString(36).slice(2,8),
            pkgId: $("#aId").val(),
            name: $("#resName").val().trim(),
            email: $("#resEmail").val().trim(),
            date: $("#resDate").val()
            };
            const list = getRes(); list.push(payload); setRes(list);
            $("#resMsg").text("Reservation saved.").css("color","#3e4ad0");  
        });

        render();
    }

    $(function(){
        if ($("#a-grid-en").length) initArrangementsPage_en();
    });


    function daysUntil(d){ return Math.ceil((new Date(d) - new Date()) / (1000*60*60*24)); }

    function initAccountPage_sr(){
        if(!$("#acc-res-sr").length) return;

        function render(){
            const res = getRes();
            const nowISO = new Date().toISOString().slice(0,10);
            const upcoming = res.filter(r => r.date >= nowISO);
            const past = res.filter(r => r.date < nowISO);
            const ratings = getUserRatings();

            // Rezervisano
            const $R = $("#acc-res-sr").empty();
            upcoming.forEach(r=>{
                const a = arrangements_sr.find(x=>x.id===r.pkgId);
                const canCancel = daysUntil(r.date) >= 5;
                const card = $(`
                    <div class="col-12 col-md-6 col-lg-4">
                    <div class="card h-100">
                        <div class="card-body">
                        <h3 class="h6 mb-1">${a?.name || r.pkgId}</h3>
                        <div class="small mb-2">${r.date}</div>
                        <div class="mb-2">${a.price} €</div>
                        <button class="btn btn-outline-danger btn-sm" ${canCancel?"":"disabled"}
                                data-cancel="${r.id}">
                            Otkaži
                        </button>
                        ${canCancel ? "" : "<div class='small mt-1'>Otkazivanje je moguće do 5 dana pre polaska.</div>"}
                        </div>
                    </div>
                    </div>
                `);
                $R.append(card);
            });

            const $D = $("#acc-done-sr").empty();
            past.forEach(r=>{
                const a = arrangements_sr.find(x=>x.id===r.pkgId);
                const current = ratings[r.id] || 0;
                const select = `
                    <select class="form-select form-select-sm w-auto d-inline" data-rate="${r.id}">
                        <option value="0"${current==0?" selected":""}>—</option>
                        <option value="1"${current==1?" selected":""}>1</option>
                        <option value="2"${current==2?" selected":""}>2</option>
                        <option value="3"${current==3?" selected":""}>3</option>
                        <option value="4"${current==4?" selected":""}>4</option>
                        <option value="5"${current==5?" selected":""}>5</option>
                    </select>`;
                const card = $(`
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card h-100">
                        <div class="card-body">
                            <h3 class="h6 mb-1">${a?.name || r.pkgId}</h3>
                            <div class="small mb-2">${r.date}</div>
                            <div>Oceni: ${select}</div>
                        </div>
                        </div>
                    </div>
                `);
                $D.append(card);
            });
        }

        $(document).on("click", "[data-cancel]", function(){
            const id = $(this).data("cancel");
            const left = getRes().filter(x=>x.id!==id);
            setRes(left);
            render();
        });

        $(document).on("change", "select[data-rate]", function(){
            const resId = $(this).data("rate");
            const v = +$(this).val();
            const ratings = getUserRatings(); 
            ratings[resId] = v; 
            setUserRatings(ratings);
            render();
        });

        render();
    }

    $(function(){
        if ($("#acc-res-sr").length) initAccountPage_sr();
    });

    function initAccountPage_en(){
        if(!$("#acc-res-en").length) return;

        function render(){
            const res = getRes();
            const nowISO = new Date().toISOString().slice(0,10);
            const upcoming = res.filter(r => r.date >= nowISO);
            const past = res.filter(r => r.date < nowISO);
            const ratings = getUserRatings();

            // Rezervisano
            const $R = $("#acc-res-en").empty();
            upcoming.forEach(r=>{
                const a = arrangements_en.find(x=>x.id===r.pkgId);
                const canCancel = daysUntil(r.date) >= 5;
                const card = $(`
                    <div class="col-12 col-md-6 col-lg-4">
                    <div class="card h-100">
                        <div class="card-body">
                        <h3 class="h6 mb-1">${a?.name || r.pkgId}</h3>
                        <div class="small mb-2">${r.date}</div>
                        <div class="mb-2">${a.price} €</div>
                        <button class="btn btn-outline-danger btn-sm" ${canCancel?"":"disabled"}
                                data-cancel="${r.id}">
                            Otkaži
                        </button>
                        ${canCancel ? "" : "<div class='small mt-1'>Reservations are possible until 5 days before the trip.</div>"}
                        </div>
                    </div>
                    </div>
                `);
                $R.append(card);
            });

            const $D = $("#acc-done-en").empty();
            past.forEach(r=>{
                const a = arrangements_en.find(x=>x.id===r.pkgId);
                const current = ratings[r.id] || 0;
                const select = `
                    <select class="form-select form-select-sm w-auto d-inline" data-rate="${r.id}">
                        <option value="0"${current==0?" selected":""}>—</option>
                        <option value="1"${current==1?" selected":""}>1</option>
                        <option value="2"${current==2?" selected":""}>2</option>
                        <option value="3"${current==3?" selected":""}>3</option>
                        <option value="4"${current==4?" selected":""}>4</option>
                        <option value="5"${current==5?" selected":""}>5</option>
                    </select>`;
                const card = $(`
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card h-100">
                        <div class="card-body">
                            <h3 class="h6 mb-1">${a?.name || r.pkgId}</h3>
                            <div class="small mb-2">${r.date}</div>
                            <div>Rate: ${select}</div>
                        </div>
                        </div>
                    </div>
                `);
                $D.append(card);
            });
        }

        $(document).on("click", "[data-cancel]", function(){
            const id = $(this).data("cancel");
            const left = getRes().filter(x=>x.id!==id);
            setRes(left);
            render();
        });

        $(document).on("change", "select[data-rate]", function(){
            const resId = $(this).data("rate");
            const v = +$(this).val();
            const ratings = getUserRatings(); ratings[resId] = v; setUserRatings(ratings);
            render();
        });

        render();
    }

    $(function(){
        if ($("#acc-res-en").length) initAccountPage_en();
    });


});
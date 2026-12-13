// Base de datos local de entrenadores con sus respectivas fotos
const entrenadoresData = {
    hillman: { nombre: "Seymour Hillman", foto: "hillman.webp" },
    lina: { nombre: "Aquilina 'Lina' Schiller", foto: "lina.webp" },
    travis: { nombre: "Percival Travis", foto: "travis.webp" }
};

function mostrarModo(modo) {
    document.getElementById("pantalla-menu").style.display = "none";

    if (modo === 'adivinar-jugador') {
        document.getElementById("pantalla-juego").style.display = "block";
    } else if (modo === 'crear-equipo') {
        document.getElementById("pantalla-creador-equipo").style.display = "block";
        actualizarFotoEntrenador();
        cambiarFormacionCampo();
    } else if (modo === 'adivinar-tecnica') {
        document.getElementById("pantalla-tecnicas").style.display = "block";
    } else if (modo === 'duelos') {
        document.getElementById("pantalla-duelos").style.display = "block";
        iniciarDuelos();
    }
}

function mostrarMenu() {
    document.getElementById("pantalla-juego").style.display = "none";
    document.getElementById("pantalla-creador-equipo").style.display = "none";
    document.getElementById("pantalla-tecnicas").style.display = "none";
    document.getElementById("pantalla-duelos").style.display = "none";
    document.getElementById("pantalla-menu").style.display = "grid";
}

function actualizarFotoEntrenador() {
    const selector = document.getElementById("select-entrenador");
    const previewDiv = document.getElementById("preview-foto-entrenador");
    const textoNombre = document.getElementById("nombre-entrenador-texto");
    if (!selector || !previewDiv || !textoNombre) return;

    const info = entrenadoresData[selector.value];
    if (info) {
        textoNombre.innerText = info.nombre;
        previewDiv.innerHTML = `<img src="${info.foto}" style="width:100%; height:100%; object-fit:cover;">`;
    }
}

// CREADOR DE EQUIPOS TÁCTICO SOBRE EL CÉSPED (LIBRE PARA CUALQUIER JUGADOR)
function cambiarFormacionCampo() {
    const formacion = document.getElementById("select-alineacion").value;

    const esquemas = {
        "442": { df: 4, md: 4, dl: 2 },
        "433": { df: 4, md: 3, dl: 3 },
        "343": { df: 3, md: 4, dl: 3 },
        "352": { df: 3, md: 5, dl: 2 },
        "451": { df: 4, md: 5, dl: 1 },
        "532": { df: 5, md: 3, dl: 2 },
        "541": { df: 5, md: 4, dl: 1 },
        "424": { df: 4, md: 2, dl: 4 },
        "334": { df: 3, md: 3, dl: 4 }
    };

    const esquema = esquemas[formacion] || { df: 4, md: 4, dl: 2 };

    dibujarLineaPosicion("contenedor-delanteros", "DL", esquema.dl);
    dibujarLineaPosicion("contenedor-mediocampistas", "MD", esquema.md);
    dibujarLineaPosicion("contenedor-defensas", "DF", esquema.df);
    dibujarLineaPosicion("contenedor-portero", "PR", 1);

    activarBuscadoresCampo();
}


function dibujarLineaPosicion(idContenedor, prefijoLabel, cantidad) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor) return;
    contenedor.innerHTML = "";

    for (let i = 1; i <= cantidad; i++) {
        const slot = document.createElement("div");
        slot.className = "slot-jugador";
        slot.style.cssText = "position: relative; display: flex; flex-direction: column; align-items: center; width: 108px;";

        slot.innerHTML = `
            <div class="vista-foto-slot" id="foto-${prefijoLabel.toLowerCase()}${i}" style="width: 72px; height: 72px; border-radius: 50%; background: rgba(11,19,43,0.9); border: 3px solid #ffb703; box-shadow: 0 5px 14px rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; overflow: hidden; color: #ffb703; font-size: 26px; font-weight: bold; margin-bottom: 6px;">+</div>
            <div style="position: relative; width: 100%; display: flex; align-items: center;">
                <input type="text" class="busc-campo" id="input-${prefijoLabel.toLowerCase()}${i}" placeholder="Jugador..." autocomplete="off" style="width: 100%; padding: 5px 18px 5px 6px; font-size: 11px; font-weight: bold; text-align: center; border-radius: 8px; border: 1px solid #ffb703; background: rgba(11,19,43,0.95); color: #ffffff; outline: none;">
                <button type="button" class="btn-limpiar-slot" title="Quitar jugador" style="display: none; position: absolute; right: 4px; background: #e63946; color: #fff; border: none; border-radius: 50%; width: 15px; height: 15px; font-size: 9px; line-height: 15px; padding: 0; cursor: pointer;">✖</button>
            </div>
            <div class="sugerencias-campo" style="display: none; position: absolute; top: 106px; left: 50%; transform: translateX(-50%); width: 185px; max-height: 190px; overflow-y: auto; background: #0b132b; border: 2px solid #ffb703; border-radius: 8px; z-index: 9999; box-shadow: 0 8px 20px rgba(0,0,0,0.95); text-align: left; font-size: 12px; color: #fff;"></div>
        `;
        contenedor.appendChild(slot);
    }
}

function activarBuscadoresCampo() {
    const slots = document.querySelectorAll(".slot-jugador");

    slots.forEach(slot => {
        const input = slot.querySelector(".busc-campo");
        const sugerenciasDiv = slot.querySelector(".sugerencias-campo");
        const fotoDiv = slot.querySelector(".vista-foto-slot");
        const btnLimpiar = slot.querySelector(".btn-limpiar-slot");

        btnLimpiar.addEventListener("click", () => {
            input.value = "";
            fotoDiv.innerHTML = "+";
            btnLimpiar.style.display = "none";
        });

        input.addEventListener("input", () => {
            const texto = input.value.toLowerCase().trim();
            sugerenciasDiv.innerHTML = "";
            if (!texto) {
                sugerenciasDiv.style.display = "none";
                return;
            }

            const filtrados = jugadores.filter(j =>
                typeof coincideConAlias === "function" ? coincideConAlias(j.nombre, texto) : j.nombre.toLowerCase().includes(texto)
            );

            if (filtrados.length === 0) {
                sugerenciasDiv.style.display = "none";
                return;
            }

            sugerenciasDiv.style.display = "block";

            filtrados.forEach(j => {
                const item = document.createElement("div");
                item.style.cssText = "padding: 6px 8px; cursor: pointer; display: flex; align-items: center; border-bottom: 1px solid #3a506b; background: #1c2541;";

                const imgHtml = j.foto ? `<img src="${j.foto}" style="width:24px; height:24px; border-radius:50%; margin-right:6px; object-fit:cover; background:#0b132b;">` : "";
                item.innerHTML = `${imgHtml}<span>${j.nombre}</span>`;

                item.addEventListener("click", () => {
                    input.value = j.nombre;
                    sugerenciasDiv.innerHTML = "";
                    sugerenciasDiv.style.display = "none";
                    btnLimpiar.style.display = "block";
                    if (j.foto) {
                        fotoDiv.innerHTML = `<img src="${j.foto}" style="width:100%; height:100%; object-fit:cover;">`;
                    }
                });

                sugerenciasDiv.appendChild(item);
            });
        });

        document.addEventListener("click", (e) => {
            if (!slot.contains(e.target)) {
                sugerenciasDiv.innerHTML = "";
                sugerenciasDiv.style.display = "none";
            }
        });
    });
}

async function exportarAlineacion() {
    const nombreEquipo = (document.getElementById("input-nombre-equipo").value || "MI EQUIPO IDEAL").toUpperCase();
    const entrenadorSelect = document.getElementById("select-entrenador").value;
    const entrenadorInfo = entrenadoresData[entrenadorSelect] || entrenadoresData.hillman;
    const formacionTexto = document.getElementById("select-alineacion").options[document.getElementById("select-alineacion").selectedIndex].text;

    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 1050;
    const ctx = canvas.getContext("2d");

    // 1. Fondo y cabecera
    ctx.fillStyle = "#0b132b";
    ctx.fillRect(0, 0, 800, 1050);

    ctx.fillStyle = "#1c2541";
    ctx.fillRect(25, 20, 750, 95);
    ctx.strokeStyle = "#ffb703";
    ctx.lineWidth = 3;
    ctx.strokeRect(25, 20, 750, 95);

    ctx.fillStyle = "#ffb703";
    ctx.font = "bold 26px Arial";
    ctx.textAlign = "left";
    ctx.fillText(`🏆 ${nombreEquipo}`, 45, 62);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "16px Arial";
    ctx.fillText(`📐 ${formacionTexto}   |   👔 ${entrenadorInfo.nombre}`, 45, 94);

    // 2. Césped y líneas del campo
    const campoX = 40, campoY = 135, campoW = 720, campoH = 885;
    for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#1b7a3d" : "#166534";
        ctx.fillRect(campoX, campoY + i * (campoH / 10), campoW, campoH / 10);
    }

    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 4;
    ctx.strokeRect(campoX, campoY, campoW, campoH);

    // Línea de medio campo y círculo central
    ctx.beginPath();
    ctx.moveTo(campoX, campoY + campoH / 2);
    ctx.lineTo(campoX + campoW, campoY + campoH / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(campoX + campoW / 2, campoY + campoH / 2, 75, 0, Math.PI * 2);
    ctx.stroke();

    // Áreas superior e inferior
    ctx.strokeRect(campoX + campoW / 2 - 140, campoY, 280, 95);
    ctx.strokeRect(campoX + campoW / 2 - 140, campoY + campoH - 95, 280, 95);

    // 3. Cargar y dibujar los 11 jugadores por filas
    const cargarImagen = (src) => new Promise((resolve) => {
        if (!src) return resolve(null);
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });

    const filas = [
        { id: "contenedor-delanteros", y: 245 },
        { id: "contenedor-mediocampistas", y: 455 },
        { id: "contenedor-defensas", y: 675 },
        { id: "contenedor-portero", y: 895 }
    ];

    for (const fila of filas) {
        const cont = document.getElementById(fila.id);
        if (!cont) continue;
        const slots = cont.querySelectorAll(".slot-jugador");
        const total = slots.length;

        for (let idx = 0; idx < total; idx++) {
            const slot = slots[idx];
            const nombre = slot.querySelector(".busc-campo").value.trim();
            const imgTag = slot.querySelector(".vista-foto-slot img");
            const src = imgTag ? imgTag.getAttribute("src") : "";

            const x = campoX + ((idx + 1) * campoW) / (total + 1);
            const y = fila.y;

            // Círculo de carta
            ctx.save();
            ctx.beginPath();
            ctx.arc(x, y, 44, 0, Math.PI * 2);
            ctx.fillStyle = "#0b132b";
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = "#ffb703";
            ctx.stroke();
            ctx.clip();

            const img = await cargarImagen(src);
            if (img) {
                ctx.drawImage(img, x - 44, y - 44, 88, 88);
            } else {
                ctx.fillStyle = "#ffb703";
                ctx.font = "bold 30px Arial";
                ctx.textAlign = "center";
                ctx.fillText("?", x, y + 10);
            }
            ctx.restore();

            // Etiqueta con el nombre debajo
            if (nombre) {
                ctx.fillStyle = "rgba(11,19,43,0.92)";
                ctx.fillRect(x - 68, y + 50, 136, 24);
                ctx.strokeStyle = "#ffb703";
                ctx.lineWidth = 1.5;
                ctx.strokeRect(x - 68, y + 50, 136, 24);

                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 12px Arial";
                ctx.textAlign = "center";
                ctx.fillText(nombre.slice(0, 18), x, y + 66);
            }
        }
    }

    // 4. Descargar PNG automáticamente
    const enlace = document.createElement("a");
    enlace.download = `${nombreEquipo.toLowerCase().replace(/\s+/g, "-")}.png`;
    enlace.href = canvas.toDataURL("image/png");
    enlace.click();
}

// ------------------------------------------------------------------
// MODO 4: ¿QUIÉN ES MEJOR? (DUELOS IE 1 Y 2 - SIN REPETICIONES)
// ------------------------------------------------------------------
const duelosPersonalizados = [
    { jugador1: "Axel Blaze", p1: 53, jugador2: "Shawn Froste", p2: 47 },
    { jugador1: "Mark Evans", p1: 58, jugador2: "Hector Helio", p2: 42 },
    { jugador1: "Jude Sharp", p1: 54, jugador2: "Byron Love", p2: 46 },
    { jugador1: "Nathan Swift", p1: 53, jugador2: "Hurley Kane", p2: 47 },
    { jugador1: "Xavier Foster", p1: 56, jugador2: "Paolo Bianchi", p2: 44 },
    { jugador1: "Joseph King", p1: 41, jugador2: "Dave Quagmire", p2: 59 },
    { jugador1: "Teres Tolue", p1: 79, jugador2: "Tod Ironside", p2: 21 },
    { jugador1: "Caleb Stonewall", p1: 48, jugador2: "Erik Eagle", p2: 52 },
    { jugador1: "Claude Beacons", p1: 51, jugador2: "Bryce Whitingale", p2: 49 },
    { jugador1: "Gigi Blasi", p1: 68, jugador2: "Sam Idol", p2: 32 },
    { jugador1: "Jack Wallside", p1: 62, jugador2: "Scott Banyan", p2: 38 },
    { jugador1: "Jordan Greenway", p1: 45, jugador2: "Mark Krueger", p2: 55 },
    { jugador1: "William Glass", p1: 15, jugador2: "Xavier Foster", p2: 85 },
    { jugador1: "Thomas Feldt", p1: 23, jugador2: "Darren LaChance", p2: 77 },
    { jugador1: "Archer Hawkins", p1: 56, jugador2: "Victoria Vanguard", p2: 44 },
    { jugador1: "Steve Grim", p1: 19, jugador2: "Jude Sharp", p2: 81 },
    { jugador1: "Edgar Valtinas", p1: 48, jugador2: "Dylan Keats", p2: 52 },
    { jugador1: "Astaroth", p1: 53, jugador2: "Anorel", p2: 47 },
    { jugador1: "Thor Stoutberg", p1: 65, jugador2: "Jack Wallside", p2: 35 },
    { jugador1: "Changsu Choi", p1: 51, jugador2: "Jordan Greenway", p2: 49 },
    { jugador1: "Mac Robingo", p1: 61, jugador2: "Kevin Dragonfly", p2: 39 },
    { jugador1: "Nelson Rockwell", p1: 72, jugador2: "Paul Siddon", p2: 28 },
    { jugador1: "Bobby Shearer", p1: 52, jugador2: "Malcolm Night", p2: 48 },
    { jugador1: "Isabelle Trick", p1: 63, jugador2: "Carrie McCuring", p2: 37 },
    { jugador1: "Austin Hobbes", p1: 55, jugador2: "David Samford", p2: 45 },
    { jugador1: "Nasir Mustafa", p1: 31, jugador2: "Joseph King", p2: 69 },
    { jugador1: "Jim Wraith", p1: 18, jugador2: "Teres Tolue", p2: 82 },
    { jugador1: "Maxwell Carson", p1: 27, jugador2: "Erik Eagle", p2: 73 },
    { jugador1: "Destra", p1: 52, jugador2: "Edgar Valtinas", p2: 48 },
    { jugador1: "Mark Evans", p1: 83, jugador2: "Thomas Feldt", p2: 17 },
    { jugador1: "Ben North", p1: 54, jugador2: "Grant Cook", p2: 46 },
    { jugador1: "Timmy Saunders", p1: 22, jugador2: "Byron Love", p2: 78 },
    { jugador1: "Suzette Hartland", p1: 21, jugador2: "Axel Blaze", p2: 79 },
    { jugador1: "Darren LaChance", p1: 46, jugador2: "Gigi Blasi", p2: 54 },
    { jugador1: "Nathan Swift", p1: 76, jugador2: "Bobby Shearer", p2: 24 },
    { jugador1: "Maxwell Carson", p1: 52, jugador2: "Sam Kincaid", p2: 48 },
    { jugador1: "Shawn Froste", p1: 67, jugador2: "Shadow Cimmerian", p2: 33 },
    { jugador1: "Dave Quagmire", p1: 64, jugador2: "Nelson Rockwell", p2: 36 },
    { jugador1: "Hurley Kane", p1: 54, jugador2: "Archer Hawkins", p2: 46 },
    { jugador1: "Caleb Stonewall", p1: 53, jugador2: "Changsu Choi", p2: 47 }
];





let votosDuelosGuardados = JSON.parse(localStorage.getItem("caravana_votos_duelos")) || [];
let dueloRespondido = false;

function iniciarDuelos() {
    votosDuelosGuardados = JSON.parse(localStorage.getItem("caravana_votos_duelos")) || [];
    cargarDueloActual();
    renderizarHistorialDuelos();
}

const cacheJugadoresDuelo = {};

function obtenerDatosJugadorDuelo(nombre) {
    if (cacheJugadoresDuelo[nombre]) return cacheJugadoresDuelo[nombre];

    if (typeof jugadores !== "undefined" && Array.isArray(jugadores)) {
        const nomLower = nombre.toLowerCase().trim();
        // 1. Búsqueda directa instantánea por nombre exacto
        let enLista = jugadores.find(j => j.nombre.toLowerCase().trim() === nomLower);
        // 2. Si no está exacto, busca por alias una sola vez y lo guarda en caché
        if (!enLista && typeof coincideConAlias === "function") {
            enLista = jugadores.find(j => coincideConAlias(j.nombre, nombre));
        }
        if (enLista) {
            cacheJugadoresDuelo[nombre] = enLista;
            return enLista;
        }
    }
    const fallback = { nombre: nombre, posicion: "Jugador", equipo: "Inazuma Eleven", foto: "logo.png" };
    cacheJugadoresDuelo[nombre] = fallback;
    return fallback;
}

async function cargarDueloActual() {
    dueloRespondido = false;
    const indiceActual = votosDuelosGuardados.length;
    const zonaActiva = document.getElementById("zona-duelo-activo");
    const subtitulo = document.getElementById("subtitulo-duelos");
    if (!zonaActiva || !subtitulo) return;

    if (indiceActual >= duelosPersonalizados.length) {
        zonaActiva.style.display = "none";
        subtitulo.innerText = "🏆 Ya has completado todos los duelos. Este es tu historial bloqueado:";
        return;
    }

    zonaActiva.style.display = "flex";
    subtitulo.innerText = `Duelo ${indiceActual + 1} de ${duelosPersonalizados.length} • Elige a tu favorito`;

    document.getElementById("duelo-porcentaje-1").style.display = "none";
    document.getElementById("duelo-porcentaje-2").style.display = "none";
    document.getElementById("duelo-card-1").style.borderColor = "#4cc9f0";
    document.getElementById("duelo-card-2").style.borderColor = "#4cc9f0";

    const duelo = duelosPersonalizados[indiceActual];
    const j1 = obtenerDatosJugadorDuelo(duelo.jugador1);
    const j2 = obtenerDatosJugadorDuelo(duelo.jugador2);

    document.getElementById("duelo-img-1").src = j1.foto;
    document.getElementById("duelo-nombre-1").innerText = j1.nombre;
    document.getElementById("duelo-posicion-1").innerText = j1.posicion || "";
    document.getElementById("duelo-equipo-1").innerText = j1.equipo || "";
    document.getElementById("duelo-porcentaje-1").innerText = "50%";

    document.getElementById("duelo-img-2").src = j2.foto;
    document.getElementById("duelo-nombre-2").innerText = j2.nombre;
    document.getElementById("duelo-posicion-2").innerText = j2.posicion || "";
    document.getElementById("duelo-equipo-2").innerText = j2.equipo || "";
    document.getElementById("duelo-porcentaje-2").innerText = "50%";
}

async function elegirEnDuelo(opcion) {
    const indiceActual = votosDuelosGuardados.length;
    if (dueloRespondido || indiceActual >= duelosPersonalizados.length) return;
    dueloRespondido = true;

    const duelo = duelosPersonalizados[indiceActual];
    const elegido = opcion === 1 ? duelo.jugador1 : duelo.jugador2;
    const descartado = opcion === 1 ? duelo.jugador2 : duelo.jugador1;

    document.getElementById("duelo-card-1").style.opacity = opcion === 1 ? "1" : "0.6";
    document.getElementById("duelo-card-2").style.opacity = opcion === 2 ? "1" : "0.6";
    document.getElementById(opcion === 1 ? "duelo-card-1" : "duelo-card-2").style.borderColor = "#2a9d8f";

    const p1El = document.getElementById("duelo-porcentaje-1");
    const p2El = document.getElementById("duelo-porcentaje-2");
    p1El.innerText = "...";
    p2El.innerText = "...";
    p1El.style.display = "block";
    p2El.style.display = "block";

    let porc1 = opcion === 1 ? 100 : 0;
    let porc2 = opcion === 2 ? 100 : 0;

    try {
        if (typeof db !== "undefined") {
            const docId = `duelo_${indiceActual + 1}`;
            const docRef = db.collection("duelos_stats").doc(docId);

            await db.runTransaction(async (t) => {
                const snap = await t.get(docRef);
                let v1 = snap.exists ? (snap.data().votos1 || 0) : 0;
                let v2 = snap.exists ? (snap.data().votos2 || 0) : 0;
                if (opcion === 1) v1 += 1;
                else v2 += 1;
                t.set(docRef, {
                    jugador1: duelo.jugador1,
                    jugador2: duelo.jugador2,
                    votos1: v1,
                    votos2: v2
                });
                const total = v1 + v2;
                porc1 = Math.round((v1 / total) * 100);
                porc2 = 100 - porc1;
            });
        }
    } catch (e) {
        console.warn("Error guardando voto en Firebase:", e);
    }

    p1El.innerText = `${porc1}%`;
    p2El.innerText = `${porc2}%`;

    votosDuelosGuardados.push({
        dueloNum: indiceActual + 1,
        elegido: elegido,
        descartado: descartado
    });
    localStorage.setItem("caravana_votos_duelos", JSON.stringify(votosDuelosGuardados));
    if (typeof guardarProgresoNube === "function") guardarProgresoNube();

    setTimeout(() => {
        document.getElementById("duelo-card-1").style.opacity = "1";
        document.getElementById("duelo-card-2").style.opacity = "1";
        cargarDueloActual();
        renderizarHistorialDuelos();
    }, 1300);
}


function renderizarHistorialDuelos() {
    const contenedor = document.getElementById("historial-duelos");
    if (!contenedor) return;

    if (votosDuelosGuardados.length === 0) {
        contenedor.innerHTML = "";
        return;
    }

    let html = `<h3 style="color:#4cc9f0; border-bottom:1px solid #3a506b; padding-bottom:8px; margin-bottom:12px;">📋 Tu historial de elecciones (${votosDuelosGuardados.length}/${duelosPersonalizados.length})</h3>`;

    votosDuelosGuardados.forEach(v => {
        const jElegido = obtenerDatosJugadorDuelo(v.elegido);
        const jDescartado = obtenerDatosJugadorDuelo(v.descartado);

        html += `
            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(11,19,43,0.9); border:1px solid #3a506b; border-radius:8px; padding:10px 14px; margin-bottom:8px;">
                <div style="display:flex; align-items:center; gap:10px; color:#52b788; font-weight:bold;">
                    <img src="${jElegido.foto}" style="width:36px; height:36px; border-radius:6px; object-fit:cover; border:2px solid #52b788;">
                    <span>✅ ${v.elegido}</span>
                </div>
                <span style="color:#6c757d; font-size:12px; font-weight:bold;">VS</span>
                <div style="display:flex; align-items:center; gap:10px; color:#adb5bd; opacity:0.65;">
                    <span>❌ ${v.descartado}</span>
                    <img src="${jDescartado.foto}" style="width:36px; height:36px; border-radius:6px; object-fit:cover; filter:grayscale(100%);">
                </div>
            </div>
        `;
    });
        contenedor.innerHTML = html;
} 
// ------------------------------------------------------------------
// ENCICLOPEDIA / BUSCADOR RÁPIDO DE JUGADORES
// ------------------------------------------------------------------
function abrirBuscadorEnciclopedia() {
    document.getElementById("modal-enciclopedia").style.display = "flex";
    document.getElementById("input-enciclopedia").value = "";
    document.getElementById("sugerencias-enciclopedia").style.display = "none";
    document.getElementById("ficha-enciclopedia").style.display = "none";
    setTimeout(() => document.getElementById("input-enciclopedia").focus(), 100);
}

function cerrarBuscadorEnciclopedia() {
    document.getElementById("modal-enciclopedia").style.display = "none";
}

function filtrarEnciclopedia() {
    const texto = document.getElementById("input-enciclopedia").value.toLowerCase().trim();
    const lista = document.getElementById("sugerencias-enciclopedia");
    lista.innerHTML = "";

    if (!texto || typeof jugadores === "undefined") {
        lista.style.display = "none";
        return;
    }

  const coincidencias = jugadores.filter(j => coincideConAlias(j.nombre, texto)).slice(0, 10);

    if (coincidencias.length === 0) {
        lista.style.display = "none";
        return;
    }

    lista.style.display = "block";
    coincidencias.forEach(j => {
        const item = document.createElement("div");
        item.className = "sugerencia-item";
   item.innerHTML = '<img src="' + j.foto + '" alt=""><span>' + j.nombre + '</span>';
        item.onclick = () => mostrarFichaJugador(j);
        lista.appendChild(item);
    });
}

function mostrarFichaJugador(j) {
    document.getElementById("sugerencias-enciclopedia").style.display = "none";
    document.getElementById("input-enciclopedia").value = j.nombre;

    document.getElementById("ficha-foto").src = j.foto || "";
    document.getElementById("ficha-nombre").innerText = j.nombre;
    document.getElementById("ficha-equipo").innerText = j.equipo || "Desconocido";
    document.getElementById("ficha-posicion").innerText = j.posicion || "Desconocida";
    document.getElementById("ficha-elemento").innerText = j.elemento || "Desconocido";
        let nombreSaga = j.saga || "Inazuma Eleven";
    if (nombreSaga === "IE1") nombreSaga = "Inazuma Eleven";
    if (nombreSaga === "IE2") nombreSaga = "Inazuma Eleven 2";
    if (nombreSaga === "IE3") nombreSaga = "Inazuma Eleven 3";
    document.getElementById("ficha-saga").innerText = nombreSaga;


    document.getElementById("ficha-enciclopedia").style.display = "block";
}
// ------------------------------------------------------------------
// ÁLBUM DE COLECCIÓN POR EQUIPOS (CON SILUETAS NEGRAS)
// ------------------------------------------------------------------
let listaEquiposColeccion = [];
let paginaActualColeccion = 0;

function obtenerAdivinadosGuardados() {
    return JSON.parse(localStorage.getItem("caravana_coleccion_adivinados")) || [];
}

function registrarJugadorAdivinado(nombreJugador) {
    if (!nombreJugador) return;
    let adivinados = obtenerAdivinadosGuardados();
    if (!adivinados.includes(nombreJugador)) {
        adivinados.push(nombreJugador);
        localStorage.setItem("caravana_coleccion_adivinados", JSON.stringify(adivinados));
             if (typeof guardarProgresoNube === "function") guardarProgresoNube();
    }
}

function abrirColeccion() {
    if (typeof jugadores === "undefined" || !Array.isArray(jugadores)) return;

    const equiposUnicos = [];
    jugadores.forEach(j => {
        if (j.equipo && !equiposUnicos.some(e => e.nombre === j.equipo)) {
            equiposUnicos.push({ nombre: j.equipo, logo: j.logoEquipo || "" });
        }
    });

    listaEquiposColeccion = equiposUnicos;
    paginaActualColeccion = 0;
    document.getElementById("modal-coleccion").style.display = "flex";
    renderizarPaginaColeccion();
}

function cerrarColeccion() {
    document.getElementById("modal-coleccion").style.display = "none";
}

function cambiarPaginaColeccion(direccion) {
    if (listaEquiposColeccion.length === 0) return;
    paginaActualColeccion += direccion;
    if (paginaActualColeccion < 0) paginaActualColeccion = listaEquiposColeccion.length - 1;
    if (paginaActualColeccion >= listaEquiposColeccion.length) paginaActualColeccion = 0;
    renderizarPaginaColeccion();
}

function renderizarPaginaColeccion() {
    const adivinados = obtenerAdivinadosGuardados();
    document.getElementById("progreso-coleccion-global").innerText = "Jugadores desbloqueados: " + adivinados.length + " / " + jugadores.length;

    const equipoActual = listaEquiposColeccion[paginaActualColeccion];
    document.getElementById("coleccion-nombre-equipo").innerText = equipoActual.nombre;
    document.getElementById("coleccion-logo-equipo").src = equipoActual.logo;
    document.getElementById("coleccion-paginacion").innerText = "Página " + (paginaActualColeccion + 1) + " de " + listaEquiposColeccion.length;

    const jugadoresDelEquipo = jugadores.filter(j => j.equipo === equipoActual.nombre);
    const grid = document.getElementById("grid-cromos-equipo");
    grid.innerHTML = "";

    jugadoresDelEquipo.forEach(j => {
        const desbloqueado = adivinados.includes(j.nombre);
        const cromo = document.createElement("div");
        cromo.style.background = desbloqueado ? "rgba(28, 37, 65, 0.95)" : "rgba(11, 19, 43, 0.75)";
        cromo.style.border = desbloqueado ? "2px solid #ffb703" : "2px dashed #3a506b";
        cromo.style.borderRadius = "10px";
        cromo.style.padding = "8px";
        cromo.style.textAlign = "center";

        const estiloImg = desbloqueado
            ? "width: 72px; height: 72px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;"
            : "width: 72px; height: 72px; object-fit: cover; border-radius: 8px; margin-bottom: 6px; filter: brightness(0) drop-shadow(0 0 3px rgba(76, 201, 240, 0.6));";

        const nombreMostrar = desbloqueado ? j.nombre : "???";
        const colorTexto = desbloqueado ? "#ffffff" : "#6c757d";

        cromo.innerHTML = '<img src="' + (j.foto || "") + '" style="' + estiloImg + '">' +
            '<div style="font-size: 12px; font-weight: bold; color: ' + colorTexto + '; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">' + nombreMostrar + '</div>';

        grid.appendChild(cromo);
    });
}
// ------------------------------------------------------------------
// DICCIONARIO COMPLETO DE ALIAS (ZEUS Y ACADEMIA ALIUS)
// ------------------------------------------------------------------
const aliasJugadores = {
    // --- INSTITUTO ZEUS ---
    "byron love": ["aphrodite"], "aphrodite": ["byron love"],
    "henry house": ["poseidon"], "poseidon": ["henry house"],
    "artie mishman": ["artemis"], "artemis": ["artie mishman"],
    "lane war": ["ares"], "ares": ["lane war"],
    "danny wood": ["dionysus"], "dionysus": ["danny wood"],
    "jeff iron": ["hephaestus", "hephestus"], "hephaestus": ["jeff iron"], "hephestus": ["jeff iron"],
    "andy chronic": ["chronos"], "chronos": ["andy chronic"],
    "paul siddon": ["apollo"], "apollo": ["paul siddon"],
    "phil wingate": ["hermes"], "hermes": ["phil wingate"],
    "jonas demetrius": ["demeter"], "demeter": ["jonas demetrius"],
    "wesley knox": ["hera"], "hera": ["wesley knox"],
    "arion matlock": ["athena"], "athena": ["arion matlock"],
    "gus heeley": ["heracles"], "heracles": ["gus heeley"],
    "apollo light": ["icarus"], "icarus": ["apollo light"],
    "harry closs": ["achilles"], "achilles": ["harry closs"],
    "ned yousef": ["medusa"], "medusa": ["ned yousef"],

    // --- TORMENTA DE GÉMINIS ---
    "jordan greenway": ["janus"], "janus": ["jordan greenway"],
    "gordon star": ["galileo"], "galileo": ["gordon star"],
    "connor shuttle": ["coral"], "coral": ["connor shuttle"],
    "jim landing": ["gigs", "gig"], "gigs": ["jim landing"], "gig": ["jim landing"],
    "grant icewater": ["ganymede"], "ganymede": ["grant icewater"],
    "charles riverboat": ["charon"], "charon": ["charles riverboat"],
    "pat box": ["pandora"], "pandora": ["pat box"],
    "gregory saturn": ["grengo", "gringo"], "grengo": ["gregory saturn"], "gringo": ["gregory saturn"],
    "izzy jupiter": ["io"], "io": ["izzy jupiter"],
    "rhona countdown": ["rihm"], "rihm": ["rhona countdown"],
    "dylan bluemoon": ["diam"], "diam": ["dylan bluemoon"],

    // --- ÉPSILON ---
    "dave quagmire": ["dvalin"], "dvalin": ["dave quagmire"],
    "craven kenville": ["kenville"], "kenville": ["craven kenville"],
    "anna mole": ["mole"], "mole": ["anna mole"],
    "kayson wattever": ["kayson"], "kayson": ["kayson wattever"],
    "chris tytan": ["tytan"], "tytan": ["chris tytan"],
    "mads hatter": ["fedora"], "fedora": ["mads hatter"],
    "karen ripton": ["krypto"], "krypto": ["karen ripton"],
    "yakker plantsworm": ["sworm"], "sworm": ["yakker plantsworm"],
    "carrie mccuring": ["mercury"], "mercury": ["carrie mccuring"],
    "ronny metcalf": ["metron"], "metron": ["ronny metcalf"],
    "zeke valanche": ["zell", "zel"], "zell": ["zeke valanche"], "zel": ["zeke valanche"],

    // --- POLVO DE DIAMANTES (DIAMOND DUST) ---
    "bryce whitingale": ["gazelle"], "gazelle": ["bryce whitingale"],
    "ben north": ["beluga"], "beluga": ["ben north"],
    "alan downhill": ["arkew"], "arkew": ["alan downhill"],
    "claire lesnow": ["clear"], "clear": ["claire lesnow"],
    "albert denver": ["gocker"], "gocker": ["albert denver"],
    "lucy hailstone": ["icer"], "icer": ["lucy hailstone"],
    "brad coldwater": ["balen"], "balen": ["brad coldwater"],
    "dawson foxx": ["droll"], "droll": ["dawson foxx"],
    "ving rice": ["rhine"], "rhine": ["ving rice"],
    "bernie white": ["blown"], "blown": ["bernie white"],
    "denzel freezer": ["frost"], "frost": ["denzel freezer"],

    // --- PROMINENCE ---
    "claude beacons": ["torch"], "torch": ["claude beacons"],
    "grant cook": ["grent"], "grent": ["grant cook"],
    "bonnie sparks": ["baller"], "baller": ["bonnie sparks"],
    "val flamewood": ["balcke"], "balcke": ["val flamewood"],
    "sean ashford": ["seats"], "seats": ["sean ashford"],
    "ben blowton": ["bomber"], "bomber": ["ben blowton"],
    "ethan whitering": ["heat"], "heat": ["ethan whitering"],
    "brenda firequest": ["lean", "rean"], "lean": ["brenda firequest"], "rean": ["brenda firequest"],
    "sam bournes": ["bountine"], "bountine": ["sam bournes"],
    "jim flareson": ["sidern"], "sidern": ["jim flareson"],
    "nigel august": ["neppten"], "neppten": ["nigel august"],

    // --- GÉNESIS ---
    "xavier foster": ["xene"], "xene": ["xavier foster"],
    "isabelle trick": ["bellatrix"], "bellatrix": ["isabelle trick"],
    "nelson rockwell": ["nero"], "nero": ["nelson rockwell"],
    "wilbur watkins": ["wittz"], "wittz": ["wilbur watkins"],
    "gail baker": ["gele"], "gele": ["gail baker"],
    "kim powell": ["kiburn"], "kiburn": ["kim powell"],
    "zack cummings": ["zohen"], "zohen": ["zack cummings"],
    "hunt mercer": ["hauser"], "hauser": ["hunt mercer"],
    "connor murray": ["kormer"], "kormer": ["connor murray"],
    "katie brown": ["kiwill"], "kiwill": ["katie brown"],
    "ashton malone": ["ark"], "ark": ["ashton malone"],
        // --- BIG WAVES (IE3) ---
    "gene whalon": ["whale"], "whale": ["gene whalon"],
    "david waterman": ["water"], "water": ["david waterman"],
    "sonny shore": ["beaches"], "beaches": ["sonny shore"],
    "kjell snapper": ["turtle"], "turtle": ["kjell snapper"],
    "ken crackham": ["kraken"], "kraken": ["ken crackham"],
    "shawn princeton": ["prawn"], "prawn": ["shawn princeton"],
    "matt fischer": ["fisher"], "fisher": ["matt fischer"],
    "hank tennyson": ["hang-ten", "hang ten"], "hang-ten": ["hank tennyson"], "hang ten": ["hank tennyson"],
    "dolph hensen": ["dolphin"], "dolphin": ["dolph hensen"],
    "hamilton reith": ["reef"], "reef": ["hamilton reith"],
    "joe dawes": ["jaws"], "jaws": ["joe dawes"],
    "quincy horace": ["c-horse", "c horse"], "c-horse": ["quincy horace"], "c horse": ["quincy horace"],
    "holly summers": ["summers"], "summers": ["holly summers"],
    "derek rabson": ["k-rab", "k rab"], "k-rab": ["derek rabson"], "k rab": ["derek rabson"],
    "barack daniels": ["barracuda"], "barracuda": ["barack daniels"],
    "bruce marlin": ["marlin"], "marlin": ["bruce marlin"],
    "jonny gascoigne": ["gazzer"], "gazzer": ["jonny gascoigne"],
        // --- OS REIS & LITTLE GIANTS (IE3) ---
    "monstro ximenes": ["monstro"], "monstro": ["monstro ximenes"],
    "formiga clemens": ["formiga"], "formiga": ["formiga clemens"],
    "presa passos": ["presa"], "presa": ["presa passos"],
    "bolboreta barboza": ["bolboreta"], "bolboreta": ["bolboreta barboza"],
    "coruja cerezo": ["coruja"], "coruja": ["coruja cerezo"],
    "gato carvalho": ["gato"], "gato": ["gato carvalho"],
    "tigre mendes": ["tigre"], "tigre": ["tigre mendes"],
    "grillo santos": ["grillo"], "grillo": ["grillo santos"],
    "maximino cruz": ["maxi"], "maxi": ["maximino cruz"],
    "drago hill": ["drago"], "drago": ["drago hill"],
    // --- UNICORN & EQUIPO DE GARSHIELD (IE3) ---
    "norbert poindexter": ["dexter"], "dexter": ["norbert poindexter"],
    "cyril fox": ["zorro"], "zorro": ["cyril fox"],
    "jacques allemand": ["chacal"], "chacal": ["jacques allemand"],
    "buddy plains": ["bufalo", "búfalo"], "bufalo": ["buddy plains"], "búfalo": ["buddy plains"],
    "dean goddard": ["dingo"], "dingo": ["dean goddard"],
    "cecil crowley": ["buho", "búho"], "buho": ["cecil crowley"], "búho": ["cecil crowley"],
    "seth hedges": ["erizo"], "erizo": ["seth hedges"],
    "niccolò mantegna": ["mantis"], "niccolo mantegna": ["mantis"], "mantis": ["niccolò mantegna"],
    "damien crawford": ["cuervo"], "cuervo": ["damien crawford"],
    "avinash chowdhury": ["coyote"], "coyote": ["avinash chowdhury"],
    "sedgley scofield": ["escorpion", "escorpión"], "escorpion": ["sedgley scofield"], "escorpión": ["sedgley scofield"],
    "grizzler bruin": ["oso"], "oso": ["grizzler bruin"],
    "ian c. wincy": ["arana", "araña"], "arana": ["ian c. wincy"], "araña": ["ian c. wincy"],
    "bandy horsman": ["cebra"], "cebra": ["bandy horsman"],
    "ali caiman": ["caiman", "caimán"], "caiman": ["ali caiman"], "caimán": ["ali caiman"],
    "chris ellis": ["mariposa"], "mariposa": ["chris ellis"],
    // =========================================================
    // 1. RED MATADOR / LOS ROJOS (ESPAÑA) — CAMBIAN TODOS
    // =========================================================
    "fermin sanchez": ["alfonso inigo", "inigo"],
    "jose costa": ["costa"],
    "rafael lopez": ["jose lopez"],
    "antonio galius": ["antonio garrido", "garrido"],
    "querardo naval": ["queraldo naval", "victor garcia", "garcia"],
    "joan nadal": ["joan rodriguez", "rodriguez"],
    "igor freire": ["igor ferreira", "ferreira"],
    "mikel pereiro": ["miguel pereira", "pereira"],
    "pedro moreno": ["borja costa", "borja"],
    "samuel mayo": ["mateo bonachea", "bonachea"],
    "davi peroqui": ["davi peroque", "miguel jimenez", "jimenez"],
    "juan zubeldia": ["juan espindola", "espindola"],
    "isaac cesar": ["cesar"],
    "laudelino sastre": ["laudelino castor", "castor"],
    "carlos arroyo": ["arroyo"],
    "federico rubiera": ["rubiera"],

    // =========================================================
    // 2. THE EMPIRE / LOS EMPERADORES (ARGENTINA)
    // =========================================================
    "jorge ortega": ["nacho ortega", "ortega"],
    "teres tolue": ["teles torrue", "thiago torres", "thiago"],
    "julio acosto": ["julio acosta", "felipe palacios", "palacios"],
    "gordo diaz": ["miquel ros", "ros"],
    "esteban carlos": ["estaban carlos", "enrique caroso", "caroso"],
    "pablo castillo": ["roberto torinni", "torinni"],
    "roberto torres": ["pablo castiglione", "castiglione"],
    "leone batigo": ["leone balone", "balone"],
    "diego ore": ["diego oro", "oro"],
    "herman samuel": ["german samuel"],

    // =========================================================
    // 3. KNIGHTS OF QUEEN (INGLATERRA)
    // =========================================================
    "edgar valtinas": ["edgar partinus", "partinus"],
    "philip owen": ["philip arwen", "arwen"],
    "freddie mcqueen": ["freddy mcqueen", "mcqueen"],
    "johnny gascoigne": ["jonny gascoigne", "gazzer"],
    "lance rotten": ["lance ralton", "ralton"],
    "peter cole": ["peter coole", "coole"],
    "gary links": ["gary mane", "mane"],

    // =========================================================
    // 4. ORPHEUS / ORFEO (ITALIA)
    // =========================================================
    "ottorino nobili": ["otto nobili", "nobili"],
    "anton gattsuso": ["anton graziuso", "graziuso"],
    "giorgio giannini": ["giacomo yani", "yani"],
    "dante diavlo": ["dante diavolo", "diavolo"],
    "fidio aldena": ["paolo bianchi", "bianchi"],
    "daniele sanctis": ["daniele santini", "santini"],
    "enrico olivier": ["enrico oliviero", "enrico oconti", "oconti"],
    "giuseppe cannavaro": ["giuseppe carnivale", "carnivale"],
    "vento gagliano": ["vento galliano", "galliano"],

    // =========================================================
    // 5. UNICORN (EE. UU.), THE KINGDOM (BRASIL) Y LITTLE GIGANTS
    // =========================================================
    "norbert poindexter": ["dexter"],
    "mark krueger": ["mark kruger", "krueger"],
    "dylan keats": ["dylan keith", "keats"],
    "bolboreta barboza": ["borboleta barboza", "barboza"],
    "falcao da silva": ["falcao"],
    "maximino cruz": ["maxi cruz", "maxi"],
    "hector helio": ["rococo", "rococo ulpa"],

    // =========================================================
    // 6. BIG WAVES (AUSTRALIA), DESERT LION (CATAR) Y FIRE DRAGON (COREA)
    // =========================================================
    "gene whalon": ["whale"],
    "david waterman": ["water"],
    "sonny shore": ["beaches"],
    "kjell snapper": ["turtle"],
    "ken crackham": ["kraken"],
    "shawn princeton": ["prawn"],
    "matt fischer": ["fisher"],
    "hank tennyson": ["hang-ten", "hang ten"],
    "dolph hensen": ["dolphin"],
    "hamilton reith": ["reef"],
    "joe dawes": ["jaws"],
    "quincy horace": ["c-horse", "c horse"],
    "holly summers": ["summers"],
    "derek rabson": ["k-rab", "k rab"],
    "barack daniels": ["barracuda"],
    "bruce marlin": ["marlin"],
    "bilal kalil": ["kalil"],
    "nasir mustafa": ["mustafa"],
    "jamila wali": ["wali"],
    "sulayk sulaiman": ["sulaiman"],
    "zack abdulla": ["abdulla"],
    "changsu choi": ["choi"],
    "byron love": ["aphrodite"],
    "claude beacons": ["torch"],
    "bryce whitingale": ["gazelle"],

    // =========================================================
    // 7. DARK TEAM (DEVIL ARMY Z) Y SKY TEAM (APÓSTOLES DEL CIELO)
    // =========================================================
    "bael": ["rubu", "rubú"],
    "behemoth": ["hebimos"],
    "belial": ["belal"],
    "arachne": ["arakune", "arakuné"],
    "jezebeth": ["borba"],
    "thanatos": ["zanos"],
    "anorel": ["enolel"],
    "lephiel": ["elfel"],
    "wenel": ["uinel"],
    "nuel": ["enuel"],
    "ientel": ["aiel"],
    "gaiel": ["gyuel"],
    "sael": ["sanctus"]


};

function limpiarTextoBusqueda(str) {
    return (str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function coincideConAlias(nombreJugador, textoBuscado) {
    const nom = limpiarTextoBusqueda(nombreJugador);
    const txt = limpiarTextoBusqueda(textoBuscado);
    if (!txt) return false;
    if (nom.includes(txt)) return true;

    for (const [clave, listaAlias] of Object.entries(aliasJugadores)) {
        const grupoCompleto = [
            limpiarTextoBusqueda(clave),
            ...listaAlias.map(a => limpiarTextoBusqueda(a))
        ];

        const perteneceAlGrupo = grupoCompleto.some(item => nom === item || nom.includes(item));
        if (perteneceAlGrupo && grupoCompleto.some(item => item.includes(txt))) {
            return true;
        }
    }
    return false;
}
window.cambiarDificultad = function(nivel) {
    const btnFacil = document.getElementById("btn-facil");
    const btnMedio = document.getElementById("btn-medio");
    const btnImposible = document.getElementById("btn-imposible");
    const avisoBloqueado = document.getElementById("aviso-modo-bloqueado");

    if (btnFacil) btnFacil.classList.remove("activo");
    if (btnMedio) btnMedio.classList.remove("activo");
    if (btnImposible) btnImposible.classList.remove("activo");
    if (avisoBloqueado) avisoBloqueado.style.display = "none";

    if (nivel === "facil" || nivel === "medio") {
        dificultadActual = nivel;
        diaSeleccionado = null;
        paginaNiveles = 0;

        if (nivel === "medio") {
            JUGADORES_POR_NIVEL = NIVELES_MEDIO;
            diasCompletados = JSON.parse(localStorage.getItem("caravanaDiasCompletados_medio")) || [];
            historialPorDia = JSON.parse(localStorage.getItem("caravanaHistorialDias_medio")) || {};
        } else {
            JUGADORES_POR_NIVEL = NIVELES_FACIL;
            diasCompletados = JSON.parse(localStorage.getItem("caravanaDiasCompletados")) || [];
            historialPorDia = JSON.parse(localStorage.getItem("caravanaHistorialDias")) || {};
        }

        const btnActivo = document.getElementById(`btn-${nivel}`);
        if (btnActivo) btnActivo.classList.add("activo");
        document.getElementById("panel-secciones-dias").style.display = "block";
        document.getElementById("contenedor-buscador-juego").style.display = "none";
        document.getElementById("alerta-victoria").style.display = "none";
        document.getElementById("lista-intentos").innerHTML = "";
        const inst = document.getElementById("instrucciones-juego");
        if (inst) {
            inst.style.display = "block";
            inst.innerText = "Selecciona un nivel del panel superior para empezar a jugar.";
        }
        if (typeof inicializarCalendarioDias === "function") inicializarCalendarioDias();
    } else {
        const btnActivo = document.getElementById(`btn-${nivel}`);
        if (btnActivo) btnActivo.classList.add("activo");
        document.getElementById("panel-secciones-dias").style.display = "none";
        document.getElementById("contenedor-buscador-juego").style.display = "none";
        document.getElementById("alerta-victoria").style.display = "none";
        if (avisoBloqueado) avisoBloqueado.style.display = "block";
        const inst = document.getElementById("instrucciones-juego");
        if (inst) inst.innerText = "Modo seleccionado.";
    }
};



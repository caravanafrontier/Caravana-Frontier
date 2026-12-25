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
   } else if (modo === 'conexiones') {
    document.getElementById("pantalla-conexiones").style.display = "block";
    cargarNivelConexiones(nivelConexionesActual);
    }
}

function mostrarMenu() {
    document.getElementById("pantalla-juego").style.display = "none";
    document.getElementById("pantalla-creador-equipo").style.display = "none";
    document.getElementById("pantalla-tecnicas").style.display = "none";
    document.getElementById("pantalla-menu").style.display = "grid";
    const pCon = document.getElementById("pantalla-conexiones"); if (pCon) pCon.style.display = "none";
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
function obtenerAdivinadosGuardados() {
    const lista = JSON.parse(localStorage.getItem("caravana_coleccion_adivinados")) || [];
    if (!lista.includes("Mark Evans")) lista.push("Mark Evans");
    return lista;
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
function filtrarAlbumPorSaga(saga) {
    sagaSeleccionadaAlbum = saga;
    listaEquiposColeccion = saga === "TODAS"
        ? [...todosEquiposColeccion]
        : todosEquiposColeccion.filter(e => {
            const sEquipo = (!e.saga || e.saga === "TODAS" || e.saga === "Otros") ? "IE1" : e.saga;
            return sEquipo === saga;
        });

    paginaActualColeccion = 0;
    const inputBusq = document.getElementById("buscador-album-unificado");
    if (inputBusq) inputBusq.value = "";
    const btnLimpiar = document.getElementById("btn-limpiar-album");
    if (btnLimpiar) btnLimpiar.style.display = "none";

    renderizarBarraSagasAlbum();
    renderizarBarraLogosEquipos();
    renderizarPaginaColeccion();
}

function renderizarBarraSagasAlbum() {
    const barraEquipos = document.getElementById("barra-logos-equipos");
    if (!barraEquipos) return;

    let barraSagas = document.getElementById("barra-sagas-album");
    if (!barraSagas) {
        barraSagas = document.createElement("div");
        barraSagas.id = "barra-sagas-album";
        barraSagas.style.cssText = "display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-bottom: 10px; padding: 6px; background: rgba(15, 23, 42, 0.75); border-radius: 10px; border: 1px solid #334155;";
        barraEquipos.parentNode.insertBefore(barraSagas, barraEquipos);
    }

    barraSagas.innerHTML = "";

    const sagasUnicas = [{ id: "TODAS", nombre: "Todas las Series", logo: "" }];
    todosEquiposColeccion.forEach(eq => {
        const sagaId = (!eq.saga || eq.saga === "TODAS" || eq.saga === "Otros") ? "IE1" : eq.saga;
        if (!sagasUnicas.some(s => s.id === sagaId)) {
            let logoCorregido = eq.logoSaga || "";
            if (sagaId === "IE1") logoCorregido = "aaaa.webp";
            if (logoCorregido === "logo_ie2.webp") logoCorregido = "saga_ie2.webp";
            sagasUnicas.push({ id: sagaId, nombre: sagaId, logo: logoCorregido });
        }
    });

    sagasUnicas.forEach(s => {
        const activa = sagaSeleccionadaAlbum === s.id;
        const btn = document.createElement("button");
        btn.onclick = () => filtrarAlbumPorSaga(s.id);
        btn.style.cssText = `
            display: flex; align-items: center; gap: 6px;
            padding: 6px 12px; border-radius: 8px; cursor: pointer;
            font-weight: 800; font-size: 12px; color: #fff;
            border: ${activa ? "2px solid #ffb703" : "1px solid #475569"};
            background: ${activa ? "rgba(255, 183, 3, 0.25)" : "rgba(30, 41, 59, 0.9)"};
            transition: all 0.15s ease;
        `;
        btn.innerHTML = s.logo
            ? `<img src="${s.logo}" alt="${s.nombre}" onerror="this.style.display='none'" style="height: 22px; width: auto; object-fit: contain;"><span>${s.nombre}</span>`
            : `<span>🌟 ${s.nombre}</span>`;
        barraSagas.appendChild(btn);
    });
}



function abrirColeccion() {
    if (typeof jugadores === "undefined" || !Array.isArray(jugadores)) return;

    const equiposUnicos = [];
    jugadores.forEach(j => {
        if (j.equipo && !equiposUnicos.some(e => e.nombre === j.equipo)) {
            equiposUnicos.push({
                nombre: j.equipo,
                logo: j.logoEquipo || "",
                saga: j.saga || "Otros",
                logoSaga: j.logoSaga || ""
            });
        }
    });

    todosEquiposColeccion = equiposUnicos;
    sagaSeleccionadaAlbum = "TODAS";
    listaEquiposColeccion = [...todosEquiposColeccion];
    paginaActualColeccion = 0;

    const inputBusq = document.getElementById("buscador-album-unificado");
    if (inputBusq) inputBusq.value = "";
    const btnLimpiar = document.getElementById("btn-limpiar-album");
    if (btnLimpiar) btnLimpiar.style.display = "none";
    const ficha = document.getElementById("ficha-detalle-album");
    if (ficha) ficha.style.display = "none";

    document.getElementById("modal-coleccion").style.display = "flex";
    renderizarBarraSagasAlbum();
    renderizarBarraLogosEquipos();
    renderizarPaginaColeccion();
}

function cerrarColeccion() {
    document.getElementById("modal-coleccion").style.display = "none";
}

function renderizarBarraLogosEquipos() {
    const barra = document.getElementById("barra-logos-equipos");
    if (!barra) return;
    barra.innerHTML = "";

    listaEquiposColeccion.forEach((eq, idx) => {
        const activo = idx === paginaActualColeccion && !(document.getElementById("buscador-album-unificado")?.value.trim());
        const btn = document.createElement("button");
        btn.title = eq.nombre;
        btn.onclick = () => {
            const inputBusq = document.getElementById("buscador-album-unificado");
            if (inputBusq) inputBusq.value = "";
            const btnLimpiar = document.getElementById("btn-limpiar-album");
            if (btnLimpiar) btnLimpiar.style.display = "none";
            paginaActualColeccion = idx;
            renderizarBarraLogosEquipos();
            renderizarPaginaColeccion();
        };
        btn.style.cssText = `
            flex-shrink: 0;
            width: 44px;
            height: 44px;
            border-radius: 10px;
            border: ${activo ? "2px solid #ffb703" : "1px solid #3a506b"};
            background: ${activo ? "rgba(255, 183, 3, 0.2)" : "rgba(255, 255, 255, 0.05)"};
            padding: 4px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.12s ease;
        `;
        btn.innerHTML = eq.logo
            ? `<img src="${eq.logo}" alt="${eq.nombre}" style="width: 32px; height: 32px; object-fit: contain;">`
            : `<span style="font-size: 10px; color: #fff; font-weight: bold;">${eq.nombre.slice(0, 3)}</span>`;
        barra.appendChild(btn);
    });
}

function cambiarPaginaColeccion(direccion) {
    if (listaEquiposColeccion.length === 0) return;
    paginaActualColeccion += direccion;
    if (paginaActualColeccion < 0) paginaActualColeccion = listaEquiposColeccion.length - 1;
    if (paginaActualColeccion >= listaEquiposColeccion.length) paginaActualColeccion = 0;
    renderizarBarraLogosEquipos();
    renderizarPaginaColeccion();
}

function limpiarBusquedaAlbum() {
    const inputBusq = document.getElementById("buscador-album-unificado");
    if (inputBusq) inputBusq.value = "";
    const btnLimpiar = document.getElementById("btn-limpiar-album");
    if (btnLimpiar) btnLimpiar.style.display = "none";
    renderizarBarraLogosEquipos();
    renderizarPaginaColeccion();
}

function filtrarAlbumUnificado() {
    const texto = (document.getElementById("buscador-album-unificado")?.value || "").trim().toLowerCase();
    const btnLimpiar = document.getElementById("btn-limpiar-album");
    const cabeceraEquipo = document.getElementById("cabecera-equipo-album");

    if (!texto) {
        if (btnLimpiar) btnLimpiar.style.display = "none";
        if (cabeceraEquipo) cabeceraEquipo.style.display = "flex";
        renderizarBarraLogosEquipos();
        renderizarPaginaColeccion();
        return;
    }

    if (btnLimpiar) btnLimpiar.style.display = "block";
    if (cabeceraEquipo) cabeceraEquipo.style.display = "none";
    renderizarBarraLogosEquipos();

    const resultados = jugadores.filter(j => j.nombre.toLowerCase().includes(texto));
    dibujarCromosAlbum(resultados, true);
}

function renderizarPaginaColeccion() {
    const adivinados = obtenerAdivinadosGuardados();
    document.getElementById("progreso-coleccion-global").innerText = `Jugadores desbloqueados: ${adivinados.length} / ${jugadores.length}`;

    const cabeceraEquipo = document.getElementById("cabecera-equipo-album");
    if (cabeceraEquipo) cabeceraEquipo.style.display = "flex";

    const equipoActual = listaEquiposColeccion[paginaActualColeccion];
    document.getElementById("coleccion-nombre-equipo").innerText = equipoActual.nombre;
    document.getElementById("coleccion-logo-equipo").src = equipoActual.logo;
    document.getElementById("coleccion-paginacion").innerText = `Equipo ${paginaActualColeccion + 1} de ${listaEquiposColeccion.length}`;

    const jugadoresDelEquipo = jugadores.filter(j => j.equipo === equipoActual.nombre);
    dibujarCromosAlbum(jugadoresDelEquipo, false);
}

function dibujarCromosAlbum(listaJugadores, esBusqueda) {
    const adivinados = obtenerAdivinadosGuardados();
    const grid = document.getElementById("grid-cromos-equipo");
    grid.innerHTML = "";

    if (listaJugadores.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; color: #94a3b8; padding: 20px;">No se encontraron jugadores con ese nombre.</div>`;
        return;
    }

    listaJugadores.forEach(j => {
        const desbloqueado = adivinados.includes(j.nombre);
        const cromo = document.createElement("div");
        cromo.style.cssText = `
            background: ${desbloqueado ? "rgba(28, 37, 65, 0.95)" : "rgba(11, 19, 43, 0.75)"};
            border: ${desbloqueado ? "2px solid #ffb703" : "2px dashed #3a506b"};
            border-radius: 10px;
            padding: 8px;
            text-align: center;
            cursor: ${desbloqueado ? "pointer" : "default"};
            position: relative;
            transition: transform 0.12s ease;
        `;

        if (desbloqueado) {
            cromo.onmouseenter = () => cromo.style.transform = "scale(1.03)";
            cromo.onmouseleave = () => cromo.style.transform = "scale(1)";
            cromo.onclick = () => mostrarFichaJugadorAlbum(j);
        }

        const estiloImg = desbloqueado
            ? "width: 68px; height: 68px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;"
                : "width: 68px; height: 68px; object-fit: cover; border-radius: 8px; margin-bottom: 6px; filter: brightness(0.35) grayscale(85%) opacity(0.55);";

        const nombreMostrar = desbloqueado ? j.nombre : "???";
        const colorTexto = desbloqueado ? "#ffffff" : "#6c757d";
        const badgeEstado = desbloqueado
            ? `<span style="position: absolute; top: 5px; right: 5px; background: #16a34a; color: #fff; font-size: 9px; font-weight: bold; padding: 2px 5px; border-radius: 6px;">✔</span>`
            : `<span style="position: absolute; top: 5px; right: 5px; background: #1e293b; color: #94a3b8; font-size: 9px; padding: 2px 5px; border-radius: 6px;">🔒</span>`;

        const subEquipo = esBusqueda && desbloqueado
            ? `<div style="font-size: 10px; color: #90e0ef; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px;">${j.equipo || ""}</div>`
            : "";

        cromo.innerHTML = `
            ${badgeEstado}
            <img src="${j.foto || ""}" style="${estiloImg}">
            <div style="font-size: 12px; font-weight: bold; color: ${colorTexto}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${nombreMostrar}</div>
            ${subEquipo}
        `;
        grid.appendChild(cromo);
    });
}

function mostrarFichaJugadorAlbum(j) {
    const ficha = document.getElementById("ficha-detalle-album");
    if (!ficha) return;

    document.getElementById("album-ficha-foto").src = j.foto || "";
    document.getElementById("album-ficha-logo").src = j.logoEquipo || "";
    document.getElementById("album-ficha-nombre").innerText = j.nombre || "";
    document.getElementById("album-ficha-equipo").innerText = j.equipo || "Desconocido";
    document.getElementById("album-ficha-posicion").innerText = j.posicion || "Desconocida";
    document.getElementById("album-ficha-elemento").innerText = j.elemento || "Desconocido";
    document.getElementById("album-ficha-saga").innerText = j.saga || "Inazuma Eleven";

    ficha.style.display = "block";
    ficha.scrollIntoView({ behavior: "smooth", block: "nearest" });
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

// ==========================================
// MODO CONEXIONES 5x5 (10 NIVELES)
// ==========================================
const NIVELES_CONEXIONES = [
  {
    nivel: 1,
    recompensa: 60,
    grupos: [
      { categoria: "Jugadores del Instituto Raimon (IE1)", color: "#15803d", jugadores: ["Mark Evans", "Axel Blaze", "Jude Sharp", "Nathan Swift", "Jack Wallside"] },
      { categoria: "Jugadores de la Royal Academy", color: "#1d4ed8", jugadores: ["Joseph King", "David Samford", "Daniel Hatch", "Derek Swing", "Herman Waldon"] },
      { categoria: "Jugadores del Instituto Zeus", color: "#b45309", jugadores: ["Byron Love", "Paul Siddon", "Apollo Light", "Jeff Iron", "Lane War"] },
      { categoria: "Jugadores de la Academia Alius (Tormenta de Géminis / Épsilon)", color: "#7e22ce", jugadores: ["Janus", "Dvalin", "Zell", "Metron", "Kayson"] },
      { categoria: "Jugadores del Raimon (GO)", color: "#be123c", jugadores: ["Arion Sherwind", "Victor Blade", "Riccardo Di Rigo", "Jean-Pierre Lapin", "Gabriel García"] }
    ]
  },
  {
    nivel: 2,
    recompensa: 70,
    grupos: [
      { categoria: "Porteros de Elemento Montaña", color: "#b45309", jugadores: ["Mark Evans", "Thomas Feldt", "Albert Green", "Hector Helio", "Nero"] },
      { categoria: "Delanteros de Elemento Fuego", color: "#be123c", jugadores: ["Axel Blaze", "Torch", "Xavier Foster", "Austin Hobbes", "Sol Daystar"] },
      { categoria: "Defensas de Elemento Bosque", color: "#15803d", jugadores: ["Bobby Shearer", "Gabriel García", "Scott Banyan", "Wanli Changcheng", "Aitor Cazador"] },
      { categoria: "Mediocampistas de Elemento Aire", color: "#1d4ed8", jugadores: ["Jude Sharp", "Erik Eagle", "Nathan Swift", "Jordan Greenway", "Arion Sherwind"] },
      { categoria: "Jugadoras Chicas", color: "#7e22ce", jugadores: ["Victoria Vanguard", "Suzette Hartland", "Bellatrix", "Goldie Lemmon", "Beta"] }
    ]
  },
  {
    nivel: 3,
    recompensa: 80,
    grupos: [
      { categoria: "Jugadores de Inazuma Japón (IE3)", color: "#1d4ed8", jugadores: ["Shawn Froste", "Caleb Stonewall", "Archer Hawkins", "Thor Stoutberg", "Darren LaChance"] },
      { categoria: "Jugadores de Orfeo (Italia)", color: "#15803d", jugadores: ["Paolo Bianchi", "Gigi Blasi", "Gianluca Zanardi", "Angelo Gabrini", "Marco Maseratti"] },
      { categoria: "Jugadores de Los Emperadores (Argentina)", color: "#0369a1", jugadores: ["Thiago Torres", "Diego Oro", "Leone Batigo", "Roberto Tormenta", "Pablo Castillo"] },
      { categoria: "Jugadores de Unicorn (EE.UU.)", color: "#be123c", jugadores: ["Mark Krueger", "Dylan Keats", "Billy Rapid", "Shane Pierce", "Ted Bryan"] },
      { categoria: "Jugadores de Los Peques Gigantes", color: "#b45309", jugadores: ["Drago Hill", "Maximino Cruz", "Keenan DiFortune", "Walter Mountain", "Gocker"] }
    ]
  },
  {
    nivel: 4,
    recompensa: 90,
    grupos: [
      { categoria: "Pelo Blanco o Plateado", color: "#475569", jugadores: ["Shawn Froste", "Gazelle", "Bai Long", "Fei Rune", "Simeon Ayp"] },
      { categoria: "Pelo Rosa o Rojizo", color: "#be123c", jugadores: ["Xavier Foster", "Kevin Dragonfly", "Bellatrix", "Aitor Cazador", "Goldie Lemmon"] },
      { categoria: "Pelo Verde", color: "#15803d", jugadores: ["Jordan Greenway", "Janus", "Gabriel García", "Kayson", "Midori Seto"] },
      { categoria: "Pelo Rubio / Dorado", color: "#b45309", jugadores: ["Axel Blaze", "Byron Love", "Paul Peabody", "Edgar Partinus", "Beta"] },
      { categoria: "Pelo Azul", color: "#1d4ed8", jugadores: ["Nathan Swift", "Victor Blade", "Darren LaChance", "Lucian Dark", "Vladimir Blade"] }
    ]
  },
  {
    nivel: 5,
    recompensa: 100,
    grupos: [
      { categoria: "Saga Chrono Stones: Protocolo Omega (1.0 / 2.0 / 3.0)", color: "#7e22ce", jugadores: ["Alfa", "Beta", "Gamma", "Hotel", "Romeo"] },
      { categoria: "Saga Chrono Stones: Nu-Gen (Ragnah / Gir / Gar / Zan)", color: "#be123c", jugadores: ["Simeon Ayp", "Mehr", "Ghiris", "Yurkeh", "Feduhm"] },
      { categoria: "Saga Chrono Stones: Aullido Lunar y Nosfanáticos", color: "#1e3a8a", jugadores: ["Wolfram Vulpeen", "Leo Canthrup", "Desmodus Drakul", "Vince Sizor", "Nora Flexion"] },
      { categoria: "Saga Chrono Stones: Zanark Domain", color: "#b45309", jugadores: ["Zanark Avalonic", "Eka", "Dva", "Navan", "Dasan"] },
      { categoria: "Saga Chrono Stones: Desesperdidos", color: "#15803d", jugadores: ["Flora", "Aster", "Lotus", "Gentian", "Sterne"] }
    ]
  },
  {
    nivel: 6,
    recompensa: 110,
    grupos: [
      { categoria: "Jugadores del Instituto Kirkwood", color: "#b45309", jugadores: ["Marvin Murdock", "Thomas Murdock", "Tyler Murdock", "Malcolm Night", "John Neville"] },
      { categoria: "Jugadores del Instituto Occult", color: "#7e22ce", jugadores: ["Johan Tassman", "Nathan Jones", "Talisman", "Wolfy", "Franky"] },
      { categoria: "Jugadores del Instituto Wild", color: "#15803d", jugadores: ["Adrian Speed", "Hugo Tallgeese", "Steve Eagle", "Bruce Monkey", "Gary Links"] },
      { categoria: "Jugadores de la Secundaria Farm", color: "#0369a1", jugadores: ["Albert Green", "Herb Sherman", "Stuart Racoon", "Daniel Dawson", "Mark Hillvalley"] },
      { categoria: "Jugadores del Instituto Brain", color: "#1d4ed8", jugadores: ["Thomas Feldt", "Neil Turner", "Harry Snake", "Reg Underwood", "Patrick Stiller"] }
    ]
  },
  {
    nivel: 7,
    recompensa: 120,
    grupos: [
      { categoria: "Equipo Ogro (IE3)", color: "#be123c", jugadores: ["Bash Lancer", "Mystral Callous", "Escavan Malice", "Lump Trungus", "Bump Trungus"] },
      { categoria: "Ángeles y Demonios (Sky Team / Dark Team)", color: "#7e22ce", jugadores: ["Sael", "Guel", "Destra", "Astaroth", "Ines"] },
      { categoria: "Dragones de Fuego (Corea)", color: "#b45309", jugadores: ["Changsu Choi", "Claude Beacons", "Bryce Whittingale", "Park Baek-Yeol", "Cha Jung-Woo"] },
      { categoria: "Knights of Queen (Inglaterra)", color: "#1d4ed8", jugadores: ["Edgar Partinus", "Philip Owen", "Freddie McQueen", "Peter Cole", "Lance Rotten"] },
      { categoria: "Os Reis (Brasil)", color: "#15803d", jugadores: ["Mac Robingo", "Carlos Lagarto", "Leonardo Almeida", "Falcao Da Silva", "Gato"] }
    ]
  },
  {
    nivel: 8,
    recompensa: 130,
    grupos: [
      { categoria: "Jugadores del Equipo Cero / Luz Eterna / Oscuridad Ancestral", color: "#1e3a8a", jugadores: ["Bai Long", "Tezcat", "Infinity Beyond", "Aum Nirvana", "Cronus Fourseasons"] },
      { categoria: "Academia Militar Mar de Luna", color: "#0369a1", jugadores: ["Doug McArthur", "Alessandro Il Grande", "Jimmy Kyrk", "Flying Fish", "Submarine"] },
      { categoria: "Instituto Miragem", color: "#7e22ce", jugadores: ["Harrold Houdini", "Abram Cadabra", "Presto Turn", "Locus", "Mirage"] },
      { categoria: "Colegio Universal", color: "#b45309", jugadores: ["Sol Daystar", "Jimmy Mach", "Apollo", "Mercury", "Mars"] },
      { categoria: "Instituto Dragonlink", color: "#be123c", jugadores: ["Quentin Cinquedea", "Lancer", "Drake", "Knight", "Bishop"] }
    ]
  },
  {
    nivel: 9,
    recompensa: 140,
    grupos: [
      { categoria: "Jugadores del Instituto Alpino (IE2)", color: "#0369a1", jugadores: ["Shawn Froste", "Maddie Moonlight", "Joaquine Downtown", "Kerry Bootgaiter", "Adam Ropes"] },
      { categoria: "Jugadores del Claustro Sagrado", color: "#15803d", jugadores: ["Scott Banyan", "Wilbur Watkins", "Isabelle Trick", "Simon Calier", "Gareth Flare"] },
      { categoria: "Jugadores de Fauxshore", color: "#b45309", jugadores: ["Darren LaChance", "Toby Damian", "Chucky", "Gabe", "Albert"] },
      { categoria: "Jugadores de Mary Times Memorial", color: "#1d4ed8", jugadores: ["Hurley Kane", "Cadence Soundtown", "Grant Cook", "Bonnie Sparks", "Ben Blowton"] },
      { categoria: "Servicio Secreto", color: "#7e22ce", jugadores: ["Victoria Vanguard", "Gordon Star", "Rhona Countdown", "Dylan Bluemoon", "Agent M"] }
    ]
  },
  {
    nivel: 10,
    recompensa: 150,
    grupos: [
      { categoria: "Los Arions (Chrono Stones)", color: "#15803d", jugadores: ["Fei Rune", "Biggsy", "Smiley", "Skinny", "Smarty"] },
      { categoria: "Banda del Ciervo Blanco", color: "#b45309", jugadores: ["Norimaru Gazen", "Taian Inaba", "Sokichi Kitagami", "Ikkatsu Kano", "Korin Maebayashi"] },
      { categoria: "Equipo Excelente", color: "#1d4ed8", jugadores: ["Vee Wai", "Zed Kyu", "Em Tee", "Ough Cee", "Ar Ecks"] },
      { categoria: "Raimon (CS) + Nu-Gen", color: "#be123c", jugadores: ["Goldie Lemmon", "Sor", "Vladimir Blade", "Bhufa", "Chitoh"] },
      { categoria: "Protocolo Omega (Alfabético)", color: "#7e22ce", jugadores: ["Charlie", "Lima", "Bravo", "India", "Julieta"] }
    ]
  }
];
let nivelConexionesActual = 1;
let fichasConexiones = [];
let seleccionadasConexiones = [];
let gruposResueltosConexiones = [];
let vidasConexiones = 4;

function obtenerNivelesCompletadosConexiones() {
  return JSON.parse(localStorage.getItem("caravana_conexiones_completados") || "[]");
}

function abrirConexiones() {
  const menu = document.getElementById("pantalla-menu");
  if (menu) menu.style.display = "none";
  const cont = document.getElementById("pantalla-conexiones");
  if (cont) cont.style.display = "block";
  cargarNivelConexiones(nivelConexionesActual);
}

function renderizarSelectorNivelesConexiones() {
  const cont = document.getElementById("conexiones-selector-niveles");
  if (!cont) return;

  const completados = obtenerNivelesCompletadosConexiones();
  cont.innerHTML = "";

  NIVELES_CONEXIONES.forEach(n => {
    const activo = n.nivel === nivelConexionesActual;
    const hecho = completados.includes(n.nivel);
    const btn = document.createElement("button");
    btn.onclick = () => cargarNivelConexiones(n.nivel);
    btn.style.cssText = `padding: 6px 12px; border-radius: 8px; font-weight: 800; font-size: 12px; cursor: pointer; border: ${activo ? "2px solid #fbbf24" : "1px solid #475569"}; background: ${hecho ? "#15803d" : (activo ? "#1d4ed8" : "#1e293b")}; color: #fff;`;
    btn.textContent = hecho ? `Nivel ${n.nivel} ✓` : `Nivel ${n.nivel}`;
    cont.appendChild(btn);
  });
}

function buscarJugadorEnBD(nombre) {
  if (typeof jugadores === "undefined") return { nombre, foto: "mark.webp" };
  const exacto = jugadores.find(j => j.nombre.toLowerCase() === nombre.toLowerCase());
  if (exacto) return exacto;
  const parcial = jugadores.find(j => j.nombre.toLowerCase().includes(nombre.toLowerCase()));
  return parcial || { nombre, foto: "mark.webp" };
}

function cargarNivelConexiones(numNivel) {
  nivelConexionesActual = numNivel;
  const data = NIVELES_CONEXIONES.find(n => n.nivel === numNivel) || NIVELES_CONEXIONES[0];

  vidasConexiones = 4;
  seleccionadasConexiones = [];
  gruposResueltosConexiones = [];
  fichasConexiones = [];

  data.grupos.forEach((g, idxGrupo) => {
    g.jugadores.slice(0, 5).forEach(nom => {
      const info = buscarJugadorEnBD(nom);
      fichasConexiones.push({
        id: `${idxGrupo}_${info.nombre}`,
        nombre: info.nombre,
        foto: info.foto,
        grupoIdx: idxGrupo
      });
    });
  });

  fichasConexiones.sort(() => Math.random() - 0.5);

  const msg = document.getElementById("conexiones-mensaje");
  if (msg) {
    msg.style.color = "#cbd5e1";
    msg.textContent = "Encuentra los 5 grupos de 5 jugadores que comparten algo en común.";
  }

  renderizarSelectorNivelesConexiones();
  renderizarEstadoConexiones();
}

function renderizarEstadoConexiones() {
  const data = NIVELES_CONEXIONES.find(n => n.nivel === nivelConexionesActual);
  const elVidas = document.getElementById("conexiones-vidas");
  if (elVidas) {
    elVidas.textContent = `Intentos: ${"❤️".repeat(Math.max(0, vidasConexiones))}${"🖤".repeat(Math.max(0, 4 - vidasConexiones))}`;
  }

  const elRes = document.getElementById("conexiones-resueltos");
  if (elRes) {
    elRes.innerHTML = "";
    gruposResueltosConexiones.forEach(idx => {
      const g = data.grupos[idx];
      const div = document.createElement("div");
      div.style.cssText = `background: ${g.color}; border-radius: 10px; padding: 10px 14px; text-align: center; border: 1px solid rgba(255,255,255,0.25);`;
      div.innerHTML = `<div style="font-weight: 900; font-size: 13px; text-transform: uppercase;">${g.categoria}</div><div style="font-size: 12px; opacity: 0.92; margin-top: 2px;">${g.jugadores.join(" • ")}</div>`;
      elRes.appendChild(div);
    });
  }

  const tablero = document.getElementById("conexiones-tablero");
  if (tablero) {
    tablero.innerHTML = "";
    fichasConexiones.forEach(f => {
      const sel = seleccionadasConexiones.includes(f.id);
      const card = document.createElement("div");
      card.onclick = () => toggleFichaConexiones(f.id);
      card.style.cssText = `background: ${sel ? "#2563eb" : "#1e293b"}; border: 2px solid ${sel ? "#fbbf24" : "#334155"}; border-radius: 10px; padding: 6px 4px; text-align: center; cursor: pointer; user-select: none; transition: transform 0.1s; transform: ${sel ? "scale(0.96)" : "scale(1)"};`;
      card.innerHTML = `<img src="${f.foto}" onerror="this.src='mark.webp'" style="width: 48px; height: 48px; object-fit: cover; border-radius: 8px; background: #0f172a;"><div style="font-size: 11px; font-weight: 800; margin-top: 4px; line-height: 1.15; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${f.nombre}">${f.nombre}</div>`;
      tablero.appendChild(card);
    });
  }

  const btnComp = document.getElementById("btn-comprobar-conexiones");
  if (btnComp) {
    btnComp.textContent = `✔ Comprobar (${seleccionadasConexiones.length}/5)`;
  }
}

function toggleFichaConexiones(id) {
  if (vidasConexiones <= 0) return;
  const idx = seleccionadasConexiones.indexOf(id);
  if (idx !== -1) {
    seleccionadasConexiones.splice(idx, 1);
  } else if (seleccionadasConexiones.length < 5) {
    seleccionadasConexiones.push(id);
  }
  renderizarEstadoConexiones();
}

function limpiarSeleccionConexiones() {
  seleccionadasConexiones = [];
  renderizarEstadoConexiones();
}

function mezclarTableroConexiones() {
  fichasConexiones.sort(() => Math.random() - 0.5);
  renderizarEstadoConexiones();
}

async function comprobarGrupoConexiones() {
  if (seleccionadasConexiones.length !== 5 || vidasConexiones <= 0) return;

  const data = NIVELES_CONEXIONES.find(n => n.nivel === nivelConexionesActual);
  const elegidas = fichasConexiones.filter(f => seleccionadasConexiones.includes(f.id));
  const conteoGrupos = {};
  elegidas.forEach(f => { conteoGrupos[f.grupoIdx] = (conteoGrupos[f.grupoIdx] || 0) + 1; });

  const maxCoincidencias = Math.max(...Object.values(conteoGrupos));
  const msg = document.getElementById("conexiones-mensaje");

  if (maxCoincidencias === 5) {
    const grupoGanado = elegidas[0].grupoIdx;
    gruposResueltosConexiones.push(grupoGanado);
    fichasConexiones = fichasConexiones.filter(f => f.grupoIdx !== grupoGanado);
    seleccionadasConexiones = [];
    if (msg) {
      msg.style.color = "#4ade80";
      msg.textContent = `✅ ¡Correcto! Has descubierto: ${data.grupos[grupoGanado].categoria}`;
    }

    if (gruposResueltosConexiones.length === 5) {
      const completados = obtenerNivelesCompletadosConexiones();
      if (!completados.includes(nivelConexionesActual)) {
        completados.push(nivelConexionesActual);
        localStorage.setItem("caravana_conexiones_completados", JSON.stringify(completados));

        const saldo = parseInt(localStorage.getItem("caravana_monedas") || "0", 10) + data.recompensa;
        localStorage.setItem("caravana_monedas", String(saldo));
        const elBtn = document.getElementById("saldo-tienda-btn");
        if (elBtn) elBtn.innerText = saldo;
        if (typeof guardarProgresoNube === "function") await guardarProgresoNube();

        if (msg) msg.textContent = `🏆 ¡NIVEL ${nivelConexionesActual} COMPLETADO! Has ganado +${data.recompensa} ⚡`;
      } else if (msg) {
        msg.textContent = `🏆 ¡Nivel ${nivelConexionesActual} completado de nuevo!`;
      }
      renderizarSelectorNivelesConexiones();
    }
  } else {
    vidasConexiones--;
    if (msg) {
      msg.style.color = "#f87171";
      msg.textContent = maxCoincidencias === 4
        ? `🔥 ¡A 1 jugador de acertar! Te quedan ${vidasConexiones} intentos.`
        : `❌ Esos 5 no forman un grupo. Te quedan ${vidasConexiones} intentos.`;
    }

    if (vidasConexiones <= 0) {
    gruposResueltosConexiones = new Array(0, 1, 2, 3, 4);
      fichasConexiones = [];
      seleccionadasConexiones = [];
      if (msg) msg.textContent = "💀 Sin intentos. Pulsa en el número de nivel arriba para reintentar.";
    }
  }

  renderizarEstadoConexiones();
}


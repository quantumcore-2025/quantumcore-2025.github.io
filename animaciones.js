/* =========================================
   QUANTUM CORE 2.0
   ANIMACIONES E INTERACTIVIDAD
========================================= */

"use strict";

/* =========================================
   CARRUSEL PRINCIPAL
========================================= */

if ($("#slides")) {

    const slides = all("#slides article");

    let index = 0;

    let timer = null;

    let touchStart = 0;

    function play(active) {

        clearInterval(timer);

        timer = active

            ? setInterval(() => {

                if (!document.hidden) {

                    go(index + 1);

                }

            }, 10000)

            : null;

        $("#pause").textContent = active

            ? "Ⅱ"

            : "▶";

        $("#pause").setAttribute(

            "aria-label",

            active

                ? "Pausar carrusel"

                : "Reproducir carrusel"

        );

    }

    function go(position, manual = false) {

        if (manual) {

            play(false);

        }

        index =

            (position + slides.length)

            % slides.length;

        slides.forEach((slide, i) => {

            slide.hidden = i !== index;

        });

        all("#steps button").forEach((item, i) => {

            item.setAttribute(

                "aria-pressed",

                String(i === index)

            );

        });

    }

    /* INDICADORES */

    slides.forEach((slide, i) => {

        const indicator = button(

            $("#steps"),

            "",

            () => go(i, true)

        );

        indicator.setAttribute(

            "aria-label",

            "Mostrar portada " + (i + 1)

        );

    });

    /* BOTONES */

    $("#next").addEventListener("click", () => {

        go(index + 1, true);

    });

    $("#prev").addEventListener("click", () => {

        go(index - 1, true);

    });

    $("#pause").addEventListener("click", () => {

        play(!timer);

    });

    /* PAUSA AL NAVEGAR CON TECLADO */

    $("#slides").addEventListener("focusin", () => {

        play(false);

    });

    /* DESLIZAMIENTO EN CELULARES */

    $("#slides").addEventListener(

        "touchstart",

        (event) => {

            touchStart =
                event.touches[0].clientX;

        },

        {
            passive: true
        }

    );

    $("#slides").addEventListener(

        "touchend",

        (event) => {

            const distance =

                event.changedTouches[0].clientX -

                touchStart;

            if (Math.abs(distance) > 50) {

                go(

                    index - Math.sign(distance),

                    true

                );

            }

        },

        {
            passive: true
        }

    );

    go(0);

    play(!reduced.matches);

}

/* =========================================
   MOLÉCULA TRIDIMENSIONAL DE METANO
========================================= */

if ($("canvas")) {

    const canvas = $("canvas");

    const ctx = canvas.getContext("2d");

    const team = Boolean($("#groups"));

    const TAU = Math.PI * 2;

    /*
       Cuatro vértices de un tetraedro regular.
       El carbono permanece en el origen.
    */

    const vertices = [

        [1, 1, 1],

        [-1, -1, 1],

        [1, -1, -1],

        [-1, 1, -1]

    ];

    let yaw = 0.17;

    let pitch = -0.24;

    let drag = null;

    let points = [];

    let auto = !team && !reduced.matches;

    let visible = true;

    let dirty = true;

    let size = 0;

    let last = 0;

    let time = 0;

    /* DETECTAR VISIBILIDAD */

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            ([entry]) => {

                visible = entry.isIntersecting;

                dirty = true;

            }

        );

        observer.observe(canvas);

    }

    /* =====================================
       PROYECCIÓN 3D
    ==================================== */

    function project(vertex, index) {

        const [x, y, z] = vertex;

        const X =

            x * Math.cos(yaw) +

            z * Math.sin(yaw);

        const Z =

            z * Math.cos(yaw) -

            x * Math.sin(yaw);

        const Y =

            y * Math.cos(pitch) -

            Z * Math.sin(pitch);

        const depth =

            Z * Math.cos(pitch) +

            y * Math.sin(pitch);

        const scale =

            1 / (1 - depth * 0.09);

        return {

            x: X * 107 * scale,

            y: Y * 107 * scale,

            z: depth,

            r: 46 * scale,

            i: index

        };

    }

    /* =====================================
       CÍRCULOS
    ==================================== */

    function circle(x, y, radius, fill) {

        ctx.fillStyle = fill;

        ctx.beginPath();

        ctx.arc(

            x,

            y,

            radius,

            0,

            TAU

        );

        ctx.fill();

    }

    /* =====================================
       RESPLANDOR
    ==================================== */

    function glow(x, y, radius, color) {

        const gradient =

            ctx.createRadialGradient(

                x, y, 0,

                x, y, radius

            );

        gradient.addColorStop(0, color);

        gradient.addColorStop(
            1,
            "transparent"
        );

        circle(

            x,

            y,

            radius,

            gradient

        );

    }

    /* =====================================
       ÁTOMOS
    ==================================== */

    function atom(point, core = false) {

        const {

            x,

            y,

            r,

            i

        } = point;

        const gradient =

            ctx.createRadialGradient(

                x - r * 0.36,

                y - r * 0.43,

                0,

                x,

                y,

                r

            );

        const colors = core

            ? [

                "#EDFFFF",

                "#51F6FF",

                "#008BD8",

                "#002167",

                "#10AFF7"

            ]

            : [

                "#FFFFFF",

                "#F8FFFF",

                "#C9EAFF",

                "#5785C0",

                "#BDFAFF"

            ];

        const positions = [

            0,

            0.14,

            0.48,

            0.90,

            1

        ];

        colors.forEach((color, index) => {

            gradient.addColorStop(

                positions[index],

                color

            );

        });

        circle(x, y, r, gradient);

        /* HIDRÓGENOS INTERACTIVOS */

        if (team && !core) {

            const item =

                all("#groups button")[i];

            if (!item) return;

            const color =

                item.style.getPropertyValue("--tone");

            const selected =

                item.getAttribute("aria-pressed")

                === "true";

            ctx.strokeStyle = color || "#44EDE4";

            ctx.lineWidth = selected ? 8 : 3;

            ctx.stroke();

            ctx.fillStyle = "#051737";

            ctx.textAlign = "center";

            ctx.font = "bold 30px Arial";

            ctx.fillText(

                i + 1,

                x,

                y + 10

            );

        }

        /* IDENTIDAD QC EN EL ÁTOMO CENTRAL */

        if (team && core) {

            ctx.fillStyle = "#FFFFFF";

            ctx.textAlign = "center";

            ctx.font = "bold 32px Arial";

            ctx.fillText("QC", x, y + 10);

        }

    }

    /* =====================================
       ENLACES QUÍMICOS
    ==================================== */

    function hydrogen(point) {

        const { x, y } = point;

        const distance =

            Math.hypot(x, y) || 1;

        const a = 10 * y / distance;

        const b = -10 * x / distance;

        const gradient =

            ctx.createLinearGradient(

                -a,

                -b,

                a,

                b

            );

        gradient.addColorStop(

            0,

            "#326A9B"

        );

        gradient.addColorStop(

            0.65,

            "#EFFFFF"

        );

        gradient.addColorStop(

            1,

            "#68BCEE"

        );

        const start = point.z < 0

            ? 0

            : Math.min(

                70,

                distance * 0.65

            );

        ctx.strokeStyle = gradient;

        ctx.lineWidth = 20;

        ctx.beginPath();

        ctx.moveTo(

            x * start / distance,

            y * start / distance

        );

        ctx.lineTo(x, y);

        ctx.stroke();

        atom(point);

    }

    /* =====================================
       DIBUJO GENERAL
    ==================================== */

    function draw(t) {

        const width = Math.round(

            canvas.clientWidth *

            Math.min(

                window.devicePixelRatio || 1,

                2

            )

        );

        if (!width) return;

        if (width !== size) {

            canvas.width = width;

            canvas.height = width;

            size = width;

        }

        ctx.setTransform(

            width / 620,

            0,

            0,

            width / 620,

            width / 2,

            width / 2

        );

        ctx.clearRect(

            -310,

            -310,

            620,

            620

        );

        /* LUZ CENTRAL */

        glow(

            0,

            0,

            305,

            "#007BFF88"

        );

        /* PARTÍCULAS DECORATIVAS */

        for (let k = 1; k < 130; k++) {

            const radius =

                60 + 235 *

                ((k * 43) % 131) / 131;

            circle(

                radius * Math.sin(k * 47),

                radius * Math.cos(k * 47),

                k % 5 === 0 ? 1.6 : 0.8,

                "#99DCFF88"

            );

        }

        /* ÓRBITAS DECORATIVAS DEL LOGO */

        for (let k = 0; k < 3; k++) {

            ctx.save();

            ctx.rotate(

                [-0.48, 0.66, 1.91][k]

            );

            ctx.beginPath();

            ctx.ellipse(

                0,

                0,

                297,

                109,

                0,

                0,

                TAU

            );

            ctx.strokeStyle = k === 1

                ? "#FF985883"

                : "#5BE6FF70";

            ctx.lineWidth = 1.25;

            ctx.stroke();

            const angle =

                [0.1, 3.45, 2.12][k] +

                t * 0.00015;

            const x = 297 * Math.cos(angle);

            const y = 109 * Math.sin(angle);

            glow(

                x,

                y,

                34,

                k === 1

                    ? "#FF7900"

                    : "#00ECFF"

            );

            circle(x, y, 4, "#FFFFFF");

            ctx.restore();

        }

        /* POSICIONES MOLECULARES */

        points = vertices

            .map(project)

            .sort((a, b) => a.z - b.z);

        /* HIDRÓGENOS POSTERIORES */

        points

            .filter((point) => point.z < 0)

            .forEach(hydrogen);

        /* CARBONO CENTRAL */

        atom(

            {

                x: 0,

                y: 0,

                r: 79

            },

            true

        );

        /* HIDRÓGENOS DELANTEROS */

        points

            .filter((point) => point.z >= 0)

            .forEach(hydrogen);

    }

    /* =====================================
       ACTUALIZACIÓN DE LA MOLÉCULA
    ==================================== */

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(

            () => {

                dirty = true;

            }

        );

        resizeObserver.observe(canvas);

    }

    window.addEventListener("resize", () => {

        dirty = true;

    });

    const attributeObserver = new MutationObserver(

        () => {

            dirty = true;

        }

    );

    attributeObserver.observe(

        canvas,

        {

            attributes: true,

            attributeFilter: [

                "data-selected"

            ]

        }

    );

    /* SINCRONIZAR CON PAUSA */

    if ($("#pause")) {

        $("#pause").addEventListener(

            "click",

            () => {

                auto =

                    $("#pause").textContent.trim()

                    === "Ⅱ";

                dirty = true;

            }

        );

    }

    /* BUCLE DE ANIMACIÓN */

    function frame(now) {

        const playing =

            !$("#pause") ||

            $("#pause").textContent.trim() === "Ⅱ";

        if (

            visible &&

            !document.hidden &&

            now - last > 32 &&

            (

                (auto && playing) ||

                drag ||

                dirty

            )

        ) {

            dirty = false;

            if (auto && !drag && playing) {

                time += Math.min(

                    50,

                    now - last

                );

                yaw += 0.003;

            }

            last = now;

            draw(time);

        }

        requestAnimationFrame(frame);

    }

    requestAnimationFrame(frame);

    /* =====================================
       INTERACCIÓN CON MOUSE Y PANTALLA
    ==================================== */

    canvas.addEventListener(

        "pointerdown",

        (event) => {

            drag = {

                x: event.clientX,

                y: event.clientY,

                moved: false

            };

            canvas.setPointerCapture(

                event.pointerId

            );

            auto = false;

            if (

                $("#pause") &&

                $("#pause").textContent.trim() === "Ⅱ"

            ) {

                $("#pause").click();

            }

        }

    );

    canvas.addEventListener(

        "pointermove",

        (event) => {

            if (!drag) return;

            const dx = event.clientX - drag.x;

            const dy = event.clientY - drag.y;

            if (

                !drag.moved &&

                Math.hypot(dx, dy) < 4

            ) return;

            drag = {

                x: event.clientX,

                y: event.clientY,

                moved: true

            };

            yaw += dx * 0.012;

            pitch -= dy * 0.012;

            dirty = true;

        }

    );

    /* SELECCIONAR HIDRÓGENOS */

    canvas.addEventListener(

        "pointerup",

        (event) => {

            if (

                team &&

                drag &&

                !drag.moved

            ) {

                const rect =

                    canvas.getBoundingClientRect();

                const x =

                    (event.clientX - rect.left)

                    * 620 / rect.width - 310;

                const y =

                    (event.clientY - rect.top)

                    * 620 / rect.height - 310;

                const selected = points

                    .slice()

                    .reverse()

                    .find((point) =>

                        Math.hypot(

                            point.x - x,

                            point.y - y

                        ) < point.r &&

                        (

                            point.z >= 0 ||

                            Math.hypot(x, y) > 79

                        )

                    );

                if (selected) {

                    const item =

                        all("#groups button")[selected.i];

                    if (item) {

                        item.click();

                    }

                }

            }

            drag = null;

            dirty = true;

        }

    );

    canvas.addEventListener(

        "pointercancel",

        () => {

            drag = null;

        }

    );

    /* BOTONES DE ROTACIÓN */

    all("[data-turn]").forEach((item) => {

        item.addEventListener(

            "click",

            () => {

                auto = false;

                dirty = true;

                yaw +=

                    0.4 * Number(item.dataset.turn);

            }

        );

    });

}

/* =========================================
   ANIMACIONES AL DESPLAZARSE
========================================= */

if (

    !reduced.matches &&

    "IntersectionObserver" in window

) {

    const revealObserver =

        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    entry.target.animate(

                        [

                            {

                                opacity: 0.2,

                                transform:
                                    "translateY(24px)"

                            },

                            {

                                opacity: 1,

                                transform:
                                    "translateY(0)"

                            }

                        ],

                        {

                            duration: 550,

                            easing: "ease-out"

                        }

                    );

                    revealObserver.unobserve(

                        entry.target

                    );

                });

            },

            {

                threshold: 0.08

            }

        );

    all(

        ".card, .value, .identity-box"

    ).forEach((element) => {

        revealObserver.observe(element);

    });

}

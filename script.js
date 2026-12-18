
/* =========================================
   QUANTUM CORE 2.0
   FUNCIONALIDADES GENERALES
========================================= */

"use strict";

/* SELECTORES */

const $ = (selector) =>
    document.querySelector(selector);

const all = (selector) =>
    [...document.querySelectorAll(selector)];

const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

/* =========================================
   FUNCIONES AUXILIARES
========================================= */

function add(parent, tag, text = "", cls = "") {

    const element = document.createElement(tag);

    element.textContent = text;

    if (cls) {
        element.className = cls;
    }

    parent.appendChild(element);

    return element;

}

function button(parent, label, action) {

    const element = add(parent, "button", label);

    element.type = "button";

    element.addEventListener("click", action);

    return element;

}

function external(element, url) {

    if (
        typeof url !== "string" ||
        !url.startsWith("https://")
    ) return;

    element.href = url;

    element.target = "_blank";

    element.rel = "noopener noreferrer";

}

/* =========================================
   COMPATIBILIDAD CON ENLACES ANTERIORES
========================================= */

if ($("#slides")) {

    const section = location.hash.slice(1);

    const previousSections = [

        "equipo",
        "proyectos",
        "contenido",
        "contacto",
        "nosotros",
        "valores"

    ];

    if (previousSections.includes(section)) {

        location.replace(

            section === "valores"

                ? "nosotros.html#valores"

                : section + ".html"

        );

    }

}

/* =========================================
   AÑO AUTOMÁTICO
========================================= */

if ($("#year")) {

    $("#year").textContent =
        new Date().getFullYear();

}

/* =========================================
   MENÚ RESPONSIVE
========================================= */

function menu(open) {

    if (!$("#nav") || !$("#menu")) return;

    $("#nav").classList.toggle("open", open);

    $("#menu").setAttribute(
        "aria-expanded",
        String(open)
    );

    $("#menu").textContent = open ? "×" : "☰";

}

if ($("#menu")) {

    $("#menu").addEventListener("click", () => {

        menu(
            !$("#nav").classList.contains("open")
        );

    });

}

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        menu(false);
    }

});

document.addEventListener("click", (event) => {

    if (!event.target.closest("header")) {
        menu(false);
    }

});

all("#nav a").forEach((link) => {

    link.addEventListener("click", () => {
        menu(false);
    });

});

/* =========================================
   REDES SOCIALES
========================================= */

if (typeof REDES !== "undefined") {

    all("[data-red]").forEach((element) => {

        const key = element.dataset.red;

        if (key === "correo") {

            element.textContent = REDES.correo;

            element.href = "mailto:" + REDES.correo;

        } else {

            external(element, REDES[key]);

        }

    });

    const socialNetworks = [

        {
            key: "instagram",
            name: "Instagram",
            color: "#ff75ae"
        },

        {
            key: "facebook",
            name: "Facebook",
            color: "#67a6ff"
        },

        {
            key: "linkedin",
            name: "LinkedIn",
            color: "#63c6ff"
        },

        {
            key: "youtube",
            name: "YouTube",
            color: "#ff7777"
        }

    ];

    all(".social").forEach((container) => {

        container.replaceChildren();

        socialNetworks.forEach((network) => {

            if (!REDES[network.key]) return;

            if (
                network.key === "youtube" &&
                container.closest("section") &&
                $("#series")
            ) return;

            const link = add(
                container,
                "a",
                network.name + " ↗"
            );

            external(link, REDES[network.key]);

            link.setAttribute(
                "aria-label",
                "Quantum Core en " + network.name
            );

            link.style.color = network.color;

        });

    });

}

/* =========================================
   CONTADORES ANIMADOS
========================================= */

function animateCounter(element, total) {

    if (!element) return;

    if (
        reduced.matches ||
        !("IntersectionObserver" in window)
    ) {

        element.textContent = total;

        return;

    }

    element.textContent = "0";

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                observer.unobserve(element);

                const duration = 1200;

                const start = performance.now();

                function update(time) {

                    const progress = Math.min(
                        (time - start) / duration,
                        1
                    );

                    const easing =
                        1 - Math.pow(1 - progress, 3);

                    element.textContent = Math.round(
                        total * easing
                    );

                    if (progress < 1) {

                        requestAnimationFrame(update);

                    }

                }

                requestAnimationFrame(update);

            });

        },

        {
            threshold: 0.3
        }

    );

    observer.observe(element);

}

if (typeof EQUIPO !== "undefined") {

    animateCounter(
        $("#total-integrantes"),
        EQUIPO.length
    );

}

if (typeof AREAS_EQUIPO !== "undefined") {

    animateCounter(
        $("#total-areas"),
        AREAS_EQUIPO.length
    );

}

if (typeof EQUIPOS_YOUTUBE !== "undefined") {

    animateCounter(
        $("#total-especialidades"),
        EQUIPOS_YOUTUBE.length
    );

}

/* =========================================
   PROYECTOS INSTITUCIONALES
========================================= */

if (
    $("#projects") &&
    typeof PROYECTOS !== "undefined"
) {

    PROYECTOS.forEach((project) => {

        const box = add(
            $("#projects"),
            "article",
            "",
            "card split"
        );

        const info = add(box, "div");

        add(info, "small", project.tipo);

        add(info, "h2", project.nombre);

        add(info, "p", project.descripcion);

        if (project.enlace === REDES.qcc) {

            add(
                info,
                "p",
                "Primera edición · 2027"
            );

            add(
                info,
                "p",
                "Participación gratuita · Modalidad virtual"
            );

        }

        const link = add(
            info,
            "a",
            "Visitar página oficial ↗",
            "cta"
        );

        external(link, project.enlace);

        const logo = add(box, "img");

        logo.src = project.imagen;

        logo.alt = project.nombre;

        logo.loading = "lazy";

    });

}

/* =========================================
   CONTENIDO EDUCATIVO
========================================= */

if ($("#subjects")) {

    AREAS_YOUTUBE.forEach((subject) => {

        add(
            $("#subjects"),
            "span",
            subject
        );

    });

}

if ($("#series")) {

    SECCIONES_INSTAGRAM.forEach((item, index) => {

        const card = add(
            $("#series"),
            "article",
            "",
            "card"
        );

        add(
            card,
            "small",
            String(index + 1).padStart(2, "0")
        );

        add(card, "h3", item.nombre);

        add(card, "p", item.descripcion);

    });

}

/* =========================================
   VIDEOS DESTACADOS
========================================= */

if (
    $("#videos") &&
    typeof VIDEOS !== "undefined"
) {

    VIDEOS.filter((video) =>

        /^[A-Za-z0-9_-]{11}$/.test(video.id)

    ).forEach((video) => {

        const card = add(
            $("#videos"),
            "article",
            "",
            "card"
        );

        const frame = add(card, "iframe");

        frame.src =
            "https://www.youtube-nocookie.com/embed/" +
            video.id;

        frame.title = video.titulo;

        frame.loading = "lazy";

        frame.allowFullscreen = true;

        add(card, "h3", video.titulo);

        add(card, "p", video.descripcion);

        const link = add(
            card,
            "a",
            "Ver en YouTube ↗"
        );

        external(

            link,

            "https://www.youtube.com/watch?v=" +
            video.id

        );

    });

}

/* =========================================
   PUBLICACIONES DESTACADAS
========================================= */

if (
    $("#posts") &&
    typeof PUBLICACIONES !== "undefined"
) {

    PUBLICACIONES.forEach((post) => {

        if (
            !/^https:\/\/(www\.)?(instagram\.com|linkedin\.com|facebook\.com)\//.test(
                post.url
            )
        ) return;

        const card = add(
            $("#posts"),
            "a",
            "",
            "card"
        );

        external(card, post.url);

        add(
            card,
            "h3",
            post.titulo || "Ver publicación ↗"
        );

        if (post.descripcion) {

            add(
                card,
                "p",
                post.descripcion
            );

        }

    });

}

/* =========================================
   RETO QUÍMICO INTERACTIVO
========================================= */

if ($("#choices")) {

    const answers = [

        "90° corresponde a un ángulo recto. " +
        "Piensa en los vértices de un tetraedro regular.",

        "¡Correcto! Los cuatro enlaces C–H apuntan " +
        "hacia los vértices de un tetraedro regular. " +
        "El ángulo H–C–H es aproximadamente 109,5°.",

        "120° es característico de una geometría " +
        "trigonal plana. Los cuatro hidrógenos " +
        "del metano se distribuyen en tres dimensiones."

    ];

    all("#choices button").forEach((option, index) => {

        option.addEventListener("click", () => {

            all("#choices button").forEach((item) => {

                item.setAttribute(
                    "aria-pressed",
                    String(item === option)
                );

            });

            $("#answer").textContent = answers[index];

            $("#answer").style.color =

                index === 1

                    ? "#54edbf"

                    : "#ffac63";

        });

    });

}

/* =========================================
   EQUIPO INSTITUCIONAL
========================================= */

if (
    $("#members") &&
    typeof EQUIPO !== "undefined"
) {

    const people = EQUIPO;

    const founders = people.filter(
        (person) => person.fundador
    );

    /* COLORES POR ESPECIALIDAD */

    const specialtyColors = [

        "#54EDBF", // Inorgánica

        "#FFA859", // Orgánica

        "#FFD958", // Fisicoquímica

        "#F795DA"  // Analítica

    ];

    /* COLORES POR ÁREA */

    const areaColors = [

        "#54EDBF", // Académica

        "#C4A0FF", // Divulgación

        "#FF8778", // Marketing

        "#65BAFF"  // Tecnología

    ];

    /* ESTADÍSTICAS */

    if ($("#stats")) {

        $("#stats").textContent =

            people.length +

            " integrantes · " +

            founders.length +

            " fundadores · " +

            AREAS_EQUIPO.length +

            " áreas institucionales · " +

            EQUIPOS_YOUTUBE.length +

            " especialidades académicas";

    }

    /* ESPECIALIDAD DE CADA PERSONA */

    function specialtyOf(person) {

        return EQUIPOS_YOUTUBE.findIndex(

            (group) =>

                [
                    group.coordinador,
                    ...group.integrantes
                ].includes(person.nombre)

        );

    }

    /* FOTOGRAFÍAS */

    function portrait(parent, person) {

        const image = add(parent, "img");

        image.src = person.foto;

        image.alt =
            "Fotografía de " + person.nombre;

        image.loading = "lazy";

        image.width = 158;

        image.height = 158;

        return image;

    }

    /* CARGO PRINCIPAL */

    function mainRole(person) {

        const role =

            person.cargos.find((item) =>

                item.startsWith("Director")

            ) || person.cargos[0];

        return role

            .replace(
                "Director — Área Académica",
                "Director Académico"
            )

            .replace(
                "Director — Área de Divulgación",
                "Director de Divulgación Científica"
            )

            .replace(
                "Directora — Área de Tecnología",
                "Directora de Tecnología"
            )

            .replace(
                "Directora — Área de Marketing",
                "Directora de Marketing"
            )

            .replace(
                "Coordinador de Especialidad — ",
                "Coordinador de "
            );

    }

    /* =====================================
       PERFIL INDIVIDUAL
    ==================================== */

    function profile(person) {

        if (!person) return;

        const box = $("#profile");

        const dialog = $("#profile-dialog");

        if (!box || !dialog) return;

        box.replaceChildren();

        const specialtyIndex =
            specialtyOf(person);

        dialog.style.setProperty(

            "--tone",

            specialtyColors[specialtyIndex] ||
            "#65BAFF"

        );

        portrait(box, person);

        if (person.fundador) {

            add(box, "small", "Fundador");

        }

        add(
            box,
            "h2",
            person.nombre
        ).id = "name";

        add(
            box,
            "h3",
            mainRole(person)
        );

        if (specialtyIndex >= 0) {

            add(
                box,
                "div",
                "Especialidad académica",
                "role"
            );

            add(
                box,
                "p",
                EQUIPOS_YOUTUBE[specialtyIndex].nombre
            );

        }

        add(
            box,
            "div",
            "Responsabilidades",
            "role"
        );

        person.cargos.forEach((role) => {

            add(box, "p", role);

        });

        /* BIOGRAFÍA OPCIONAL */

        if (person.biografia) {

            add(
                box,
                "div",
                "Sobre mí",
                "role"
            );

            add(
                box,
                "p",
                person.biografia
            );

        }

        /* LOGROS OPCIONALES */

        if (
            Array.isArray(person.logros) &&
            person.logros.length > 0
        ) {

            add(
                box,
                "div",
                "Trayectoria académica",
                "role"
            );

            const list = add(box, "ul");

            person.logros.forEach((achievement) => {

                add(
                    list,
                    "li",
                    achievement
                );

            });

        }

        /* LINKEDIN OPCIONAL */

        if (person.linkedin) {

            const linkedin = add(
                box,
                "a",
                "LinkedIn ↗",
                "cta"
            );

            external(
                linkedin,
                person.linkedin
            );

        }

        dialog.showModal();

        dialog.scrollTop = 0;

    }

    /* CERRAR AL HACER CLIC FUERA */

    const profileDialog = $("#profile-dialog");

    if (profileDialog) {

        profileDialog.addEventListener(

            "click",

            (event) => {

                if (event.target !== profileDialog) return;

                const rect =
                    profileDialog.getBoundingClientRect();

                if (

                    event.clientX < rect.left ||

                    event.clientX > rect.right ||

                    event.clientY < rect.top ||

                    event.clientY > rect.bottom

                ) {

                    profileDialog.close();

                }

            }

        );

    }

    /* =====================================
       GENERAR TARJETAS
    ==================================== */

    function showMembers(list) {

        const container = $("#members");

        container.replaceChildren();

        list.forEach((person) => {

            const card = button(

                container,

                "",

                () => profile(person)

            );

            card.className = "card person";

            const specialtyIndex =
                specialtyOf(person);

            card.style.setProperty(

                "--tone",

                specialtyColors[specialtyIndex] ||
                "#65BAFF"

            );

            portrait(card, person);

            if (person.fundador) {

                add(
                    card,
                    "small",
                    "Fundador"
                );

            }

            add(
                card,
                "strong",
                person.nombre
            );

            add(
                card,
                "span",
                mainRole(person)
            );

            add(
                card,
                "b",
                "Ver perfil ↗"
            );

            if (!reduced.matches) {

                card.animate(

                    [

                        {
                            opacity: 0,
                            transform: "translateY(15px)"
                        },

                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }

                    ],

                    {
                        duration: 350,
                        easing: "ease-out"
                    }

                );

            }

        });

    }

    /* =====================================
       FILTROS INTERACTIVOS
    ==================================== */

    const filters = [

        {
            nombre: "Todos",
            personas: people
        },

        {
            nombre: "Fundadores",
            personas: founders
        },

        ...AREAS_EQUIPO.map((area) => ({

            nombre: area.nombre.replace(
                /^Área (de )?/,
                ""
            ),

            personas: people.filter((person) =>

                [
                    area.director,
                    ...area.integrantes
                ].includes(person.nombre)

            )

        }))

    ];

    filters.forEach((filter) => {

        const item = button(

            $("#filters"),

            filter.nombre,

            () => {

                all("#filters button").forEach((other) => {

                    other.setAttribute(

                        "aria-pressed",

                        String(other === item)

                    );

                });

                showMembers(filter.personas);

            }

        );

    });

    if ($("#filters button")) {

        $("#filters button").click();

    }

    /* =====================================
       ESTRUCTURA ORGANIZATIVA
    ==================================== */

    let activeGroups = EQUIPOS_YOUTUBE;

    const institutionalNames = [

        "Académica",

        "Divulgación Científica",

        "Marketing y Comunicaciones",

        "Tecnología"

    ];

    function selectGroup(index) {

        const group = activeGroups[index];

        const box = $("#detail");

        if (!group || !box) return;

        all("#groups button").forEach(

            (item, position) => {

                item.setAttribute(

                    "aria-pressed",

                    String(position === index)

                );

            }

        );

        box.replaceChildren();

        const isArea =
            activeGroups === AREAS_EQUIPO;

        add(

            box,

            "h3",

            isArea

                ? institutionalNames[index]

                : group.nombre

        );

        if (group.descripcion) {

            add(
                box,
                "p",
                group.descripcion
            );

        }

        const members = [

            group.director || group.coordinador,

            ...group.integrantes

        ];

        members.forEach((name, position) => {

            add(

                box,

                "div",

                position === 0

                    ? group.cargoDirector || "Coordinador"

                    : "Integrante",

                "role"

            );

            const person = people.find(

                (item) => item.nombre === name

            );

            if (person) {

                button(

                    box,

                    name + " ↗",

                    () => profile(person)

                );

            } else {

                add(box, "p", name);

            }

        });

        const canvas = $("canvas");

        if (canvas) {

            canvas.dataset.selected = index;

        }

    }

    /* CAMBIAR ENTRE ÁREAS Y ESPECIALIDADES */

    all("#modes button").forEach(

        (modeButton, modeIndex) => {

            modeButton.addEventListener(

                "click",

                () => {

                    const isArea = modeIndex === 1;

                    activeGroups = isArea

                        ? AREAS_EQUIPO

                        : EQUIPOS_YOUTUBE;

                    const colors = isArea

                        ? areaColors

                        : specialtyColors;

                    all("#modes button").forEach((item) => {

                        item.setAttribute(

                            "aria-pressed",

                            String(item === modeButton)

                        );

                    });

                    $("#groups").replaceChildren();

                    activeGroups.forEach((group, index) => {

                        const groupButton = button(

                            $("#groups"),

                            (index + 1) +

                            " · " +

                            (

                                isArea

                                    ? institutionalNames[index]

                                    : group.nombre

                            ),

                            () => selectGroup(index)

                        );

                        groupButton.style.setProperty(

                            "--tone",

                            colors[index]

                        );

                    });

                    selectGroup(0);

                }

            );

        }

    );

    if ($("#modes button")) {

        $("#modes button").click();

    }

}

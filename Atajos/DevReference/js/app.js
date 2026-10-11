
"use strict";

/* ========================================
   DEV REFERENCE
   Aplicación principal
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Elementos principales

    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menu-toggle");
    const searchInput = document.getElementById("global-search");

    const homeView = document.getElementById("inicio");
    const topicView = document.getElementById("topic-view");

    const currentSection = document.getElementById("current-section");
    const notification = document.getElementById("notification");

    const topicCategory = document.getElementById("topic-category");
    const topicTitle = document.getElementById("topic-title");
    const topicDescription = document.getElementById("topic-description");
    const topicIndex = document.getElementById("topic-index");
    const topicContent = document.getElementById("topic-content");

    const searchResultsSection =
        document.getElementById("search-results-section");

    const searchResults = document.getElementById("search-results");
    const searchResultsCount =
        document.getElementById("search-results-count");

    const favoritesList = document.getElementById("favorites-list");

    // Comprobamos que los elementos esenciales existen.

    if (
        !sidebar ||
        !menuToggle ||
        !searchInput ||
        !homeView ||
        !topicView
    ) {
        console.error(
            "Dev Reference: no se han encontrado los elementos principales."
        );
        return;
    }


    // 2. Estado de la aplicación

    const STORAGE_KEY = "dev-reference-favorites";

    let currentTopicId = null;
    let notificationTimeout = null;

    const topics = window.DEV_REFERENCE_TOPICS || {};

    const favoriteIds = loadFavorites();


    // 3. Funciones auxiliares

    function normalizeText(value) {
        return String(value ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }


    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined && text !== null) {
            element.textContent = text;
        }

        return element;
    }


    function loadFavorites() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return new Set(
                Array.isArray(saved)
                    ? saved.filter(item => typeof item === "string")
                    : []
            );
        } catch (error) {
            console.warn("No se pudieron cargar los favoritos.", error);
            return new Set();
        }
    }


    function saveFavorites() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify([...favoriteIds])
            );

            return true;
        } catch (error) {
            console.error("No se pudieron guardar los favoritos.", error);
            showNotification("No se han podido guardar los cambios.");
            return false;
        }
    }


    function showNotification(message) {
        if (!notification) return;

        notification.textContent = message;
        notification.hidden = false;

        clearTimeout(notificationTimeout);

        notificationTimeout = setTimeout(() => {
            notification.hidden = true;
        }, 2800);
    }


    function closeMenu() {
        sidebar.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }


    function openMenu() {
        sidebar.classList.add("is-open");
        menuToggle.setAttribute("aria-expanded", "true");
    }


    // 4. Menú lateral

    menuToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.contains("is-open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });


    // 5. Navegación entre páginas y temarios

    function getTopic(topicId) {
        return topics[topicId] || null;
    }


    function setActiveNavigation(target) {
        document.querySelectorAll(".nav-link").forEach(link => {
            const isActive = link.getAttribute("href") === `#${target}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }


    function navigateTo(target) {
        closeMenu();

        if (target === "inicio") {
            currentTopicId = null;

            homeView.hidden = false;
            topicView.hidden = true;

            currentSection.textContent = "Inicio";

            setActiveNavigation("inicio");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            return;
        }

        if (target === "favoritos") {
            currentTopicId = null;

            homeView.hidden = false;
            topicView.hidden = true;

            currentSection.textContent = "Favoritos";

            setActiveNavigation("favoritos");
            renderFavorites();

            document.getElementById("favoritos")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            return;
        }

        const topic = getTopic(target);

        if (!topic) {
            showNotification(
                "Este temario todavía no está incorporado. Lo añadiremos más adelante."
            );
            return;
        }

        currentTopicId = target;

        renderTopic(topic);

        homeView.hidden = true;
        topicView.hidden = false;

        currentSection.textContent = topic.title;

        setActiveNavigation(target);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = link.getAttribute("href").slice(1);

            if (!target) return;

            event.preventDefault();

            navigateTo(target);
        });
    });



    // 6. Mostrar un temario


    function appendFormattedText(element, text) {
        const parts = String(text ?? "").split(/(`[^`]+`)/g);

        for (const part of parts) {
            if (part.startsWith("`") && part.endsWith("`")) {
                const term = document.createElement("strong");
                term.className = "term-highlight";
                term.textContent = part.slice(1, -1);
                element.appendChild(term);
            } else {
                element.appendChild(document.createTextNode(part));
            }
        }
    }


    function renderTopic(topic) {
        topicCategory.textContent = topic.category || "TEMARIO";
        topicTitle.textContent = topic.title || "Sin título";
        topicDescription.textContent = topic.description || "";

        topicIndex.replaceChildren();
        topicContent.replaceChildren();

        (topic.sections || []).forEach((section, index) => {
            const sectionId = section.id || `apartado-${index + 1}`;

            const indexLink = createElement(
                "a",
                "",
                section.title || `Apartado ${index + 1}`
            );

            indexLink.href = `#${sectionId}`;

            indexLink.addEventListener("click", event => {
                event.preventDefault();

                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });

            topicIndex.append(indexLink);

            const sectionElement = createElement(
                "section",
                "topic-section"
            );

            sectionElement.id = sectionId;

            const heading = createElement(
                "h2",
                "",
                section.title || `Apartado ${index + 1}`
            );

            sectionElement.append(heading);

            (section.paragraphs || []).forEach(paragraph => {
                sectionElement.append(
                    createElement("p", "", paragraph)
                );
            });

            (section.items || []).forEach(item => {
                if (!sectionElement.querySelector("ul")) {
                    sectionElement.append(
                        createElement("ul", "")
                    );
                }

                sectionElement.querySelector("ul").append(
                    createElement("li", "", item)
                );
            });

            (section.subsections || []).forEach(subsection => {
                const subheading = createElement(
                    "h3",
                    "",
                    subsection.title || ""
                );

                sectionElement.append(subheading);

                (subsection.paragraphs || []).forEach(paragraph => {
                    sectionElement.append(
                        createElement("p", "", paragraph)
                    );
                });

                if (subsection.code !== undefined) {
                    sectionElement.append(
                        createCodeBlock(
                            subsection.code,
                            subsection.language || topic.id || "text"
                        )
                    );
                }

                if (subsection.note) {
                    sectionElement.append(
                        createElement(
                            "aside",
                            "topic-note",
                            subsection.note
                        )
                    );
                }
            });

            const favoriteButton = createElement(
                "button",
                "text-button",
                favoriteIds.has(`${topic.id}:${sectionId}`)
                    ? "★ Guardado"
                    : "☆ Favorito"
            );

            favoriteButton.type = "button";

            favoriteButton.classList.toggle(
                "is-favorite",
                favoriteIds.has(`${topic.id}:${sectionId}`)
            );

            favoriteButton.addEventListener("click", () => {
                toggleFavorite(
                    `${topic.id}:${sectionId}`,
                    favoriteButton
                );
            });

            const actions = createElement("div", "result-actions");
            actions.append(favoriteButton);

            sectionElement.append(actions);
            topicContent.append(sectionElement);
        });
    }


    // 7. Bloques de código y botón para copiar

    function createCodeBlock(code, language) {
        const container = createElement("div", "code-block");

        const toolbar = createElement("div", "code-toolbar");

        toolbar.append(
            createElement("span", "", language.toUpperCase())
        );

        const copyButton = createElement("button", "", "Copiar código");

        copyButton.type = "button";

        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(String(code));

                copyButton.textContent = "¡Copiado!";
                showNotification("Código copiado al portapapeles.");

                setTimeout(() => {
                    copyButton.textContent = "Copiar código";
                }, 1600);
            } catch (error) {
                showNotification(
                    "No se pudo copiar. Comprueba los permisos del navegador."
                );
            }
        });

        toolbar.append(copyButton);

        const pre = createElement("pre", "");
        const codeElement = createElement("code", "", String(code));

        pre.append(codeElement);
        container.append(toolbar, pre);

        return container;
    }


    // 8. Favoritos

    function toggleFavorite(id, button) {
        if (favoriteIds.has(id)) {
            favoriteIds.delete(id);
        } else {
            favoriteIds.add(id);
        }

        if (!saveFavorites()) {
            return;
        }

        if (button) {
            const isFavorite = favoriteIds.has(id);

            button.textContent = isFavorite
                ? "★ Guardado"
                : "☆ Favorito";

            button.classList.toggle("is-favorite", isFavorite);
        }

        renderFavorites();
    }


    function renderFavorites() {
        if (!favoritesList) return;

        favoritesList.replaceChildren();

        if (favoriteIds.size === 0) {
            favoritesList.append(
                createElement(
                    "p",
                    "empty-state",
                    "Todavía no has guardado ningún favorito."
                )
            );

            return;
        }

        let renderedCount = 0;

        favoriteIds.forEach(favoriteId => {
            const separator = favoriteId.indexOf(":");

            if (separator === -1) return;

            const topicId = favoriteId.slice(0, separator);
            const sectionId = favoriteId.slice(separator + 1);

            const topic = getTopic(topicId);

            if (!topic) return;

            const section = (topic.sections || []).find(
                item => item.id === sectionId
            );

            if (!section) return;

            const card = createElement("article", "result-card");

            const information = createElement("div", "");

            information.append(
                createElement("h3", "", section.title),
                createElement(
                    "span",
                    "result-meta",
                    topic.title
                )
            );

            const actions = createElement("div", "result-actions");

            const openButton = createElement(
                "button",
                "text-button",
                "Abrir"
            );

            openButton.type = "button";

            openButton.addEventListener("click", () => {
                navigateTo(topicId);

                requestAnimationFrame(() => {
                    document.getElementById(sectionId)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                });
            });

            const removeButton = createElement(
                "button",
                "text-button",
                "Quitar"
            );

            removeButton.type = "button";

            removeButton.addEventListener("click", () => {
                favoriteIds.delete(favoriteId);

                if (saveFavorites()) {
                    renderFavorites();

                    if (currentTopicId === topicId) {
                        renderTopic(topic);
                    }
                }
            });

            actions.append(openButton, removeButton);
            card.append(information, actions);
            favoritesList.append(card);

            renderedCount++;
        });

        if (renderedCount === 0) {
            favoritesList.append(
                createElement(
                    "p",
                    "empty-state",
                    "Tus favoritos aparecerán aquí cuando incorporemos los temarios."
                )
            );
        }
    }


    // 9. Buscador global

    function buildSearchIndex() {
        const index = [];

        Object.entries(topics).forEach(([topicKey, topic]) => {
            (topic.sections || []).forEach((section, sectionIndex) => {
                const sectionId = section.id || `apartado-${sectionIndex + 1}`;

                const commonText = [
                    topic.title,
                    topic.category,
                    topic.description,
                    section.title,
                    ...(section.paragraphs || []),
                    ...(section.items || [])
                ].join(" ");

                // Buscar también en el contenido general del apartado.
                index.push({
                    topicId: topic.id || topicKey,
                    topicTitle: topic.title || topicKey,
                    sectionId,
                    sectionTitle: section.title || "Apartado",
                    text: commonText,
                    normalized: normalizeText(commonText)
                });

                // Buscar individualmente en cada subsección.
                (section.subsections || []).forEach(subsection => {
                    const subText = [
                        subsection.title,
                        ...(subsection.paragraphs || []),
                        subsection.code || "",
                        subsection.note || ""
                    ].join(" ");

                    const searchableText = [
                        topic.title,
                        topic.category,
                        topic.description,
                        section.title,
                        subText
                    ].join(" ");

                    index.push({
                        topicId: topic.id || topicKey,
                        topicTitle: topic.title || topicKey,
                        sectionId,
                        sectionTitle: subsection.title || section.title || "Apartado",
                        text: subText,
                        normalized: normalizeText(searchableText)
                    });
                });
            });
        });

        return index;
    }

    function renderSearchResults(query) {
        searchResults.replaceChildren();

        const normalizedQuery = normalizeText(query);

        if (!normalizedQuery) {
            searchResultsSection.hidden = true;
            return;
        }

        const terms = normalizedQuery.split(/\s+/).filter(Boolean);
        const results = [];
        const seen = new Set();

        // Buscar en los temarios cargados.
        buildSearchIndex().forEach(item => {
            const matches = terms.every(term =>
                item.normalized.includes(term)
            );

            const uniqueKey = `${item.topicId}:${item.sectionId}:${item.sectionTitle}`;

            if (matches && !seen.has(uniqueKey)) {
                seen.add(uniqueKey);
                results.push({
                    ...item,
                    type: "topic"
                });
            }
        });

        // Buscar también en las tarjetas de acceso rápido.
        document.querySelectorAll(".language-card").forEach(card => {
            const text = normalizeText(card.textContent);

            if (terms.every(term => text.includes(term))) {
                results.push({
                    type: "card",
                    title: card.querySelector("h3")?.textContent || "",
                    description: card.querySelector("p")?.textContent || "",
                    href: card.getAttribute("href")
                });
            }
        });

        searchResultsSection.hidden = false;

        searchResultsCount.textContent =
            `${results.length} resultado${results.length === 1 ? "" : "s"}`;

        if (results.length === 0) {
            searchResults.append(
                createElement(
                    "p",
                    "empty-state",
                    "No se han encontrado resultados. Prueba con un comando, concepto o nombre de tecnología."
                )
            );
            return;
        }

        results.slice(0, 50).forEach(result => {
            const card = createElement("article", "result-card");
            const information = createElement("div", "");

            if (result.type === "topic") {
                information.append(
                    createElement("h3", "", result.sectionTitle),
                    createElement("p", "", result.text.slice(0, 220)),
                    createElement("span", "result-meta", result.topicTitle)
                );

                const openButton = createElement("button", "text-button", "Abrir");
                openButton.type = "button";

                openButton.addEventListener("click", () => {
                    navigateTo(result.topicId);

                    requestAnimationFrame(() => {
                        document.getElementById(result.sectionId)?.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    });
                });

                const actions = createElement("div", "result-actions");
                actions.append(openButton);
                card.append(information, actions);
            } else {
                information.append(
                    createElement("h3", "", result.title),
                    createElement("p", "", result.description)
                );

                const openButton = createElement("button", "text-button", "Consultar");
                openButton.type = "button";

                openButton.addEventListener("click", () => {
                    const target = result.href?.slice(1);
                    if (target) navigateTo(target);
                });

                const actions = createElement("div", "result-actions");
                actions.append(openButton);
                card.append(information, actions);
            }

            searchResults.append(card);
        });
    }

    // Mostrar los resultados incluso si estás dentro de otro temario.
    searchInput.addEventListener("input", () => {
        if (searchInput.value.trim()) {
            homeView.hidden = false;
            topicView.hidden = true;
            currentTopicId = null;
            currentSection.textContent = "Búsqueda";
            setActiveNavigation("inicio");
        }

        renderSearchResults(searchInput.value);
    });

    // 10. Atajos de teclado

    document.addEventListener("keydown", event => {
        const isMac = navigator.platform
            .toLowerCase()
            .includes("mac");

        const modifierPressed = isMac
            ? event.metaKey
            : event.ctrlKey;

        if (modifierPressed && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInput.focus();
            searchInput.select();
        }

        if (event.key === "Escape") {
            closeMenu();

            if (document.activeElement === searchInput) {
                searchInput.value = "";
                renderSearchResults("");
                searchInput.blur();
            }
        }
    });


    // 11. Cerrar el menú al cambiar a escritorio

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });


    // 12. Estado inicial

    renderFavorites();

    console.info("Dev Reference se ha iniciado correctamente.");

});

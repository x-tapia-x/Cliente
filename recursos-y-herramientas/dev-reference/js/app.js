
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


    // Renderiza texto sin interpretar HTML. Los acentos graves del contenido
    // de los temarios se convierten en código en línea mediante nodos DOM.
    const highlightedTerms = [
        "undefined", "boolean", "BigInt", "String", "Number", "Object", "Array",
        "console", "document", "window", "localStorage", "sessionStorage",
        "addEventListener", "querySelector", "querySelectorAll", "innerHTML",
        "const", "let", "var", "function", "return", "class", "new", "this",
        "if", "else", "switch", "case", "default", "for", "while", "do",
        "try", "catch", "throw", "async", "await", "import", "export",
        "public", "private", "protected", "static", "void", "int", "long",
        "double", "float", "char", "bool", "string", "decimal", "null",
        "true", "false", "None", "True", "False", "self", "def", "lambda",
        "SELECT", "FROM", "WHERE", "JOIN", "INNER", "LEFT", "RIGHT", "GROUP BY",
        "ORDER BY", "INSERT INTO", "UPDATE", "DELETE", "CREATE TABLE", "PRIMARY KEY",
        "display", "flex", "grid", "position", "relative", "absolute", "fixed",
        "margin", "padding", "color", "background", "querySelector"
    ];
    const highlightedTermsPattern = new RegExp(
        `\\b(${highlightedTerms.sort((a, b) => b.length - a.length).map(term => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
        "g"
    );

    function appendFormattedText(element, text) {
        const parts = String(text ?? "").split(/(`[^`]+`)/g);
        for (const part of parts) {
            if (part.length >= 2 && part.startsWith("`") && part.endsWith("`")) {
                const code = document.createElement("code");
                code.className = "inline-code";
                code.textContent = part.slice(1, -1);
                element.appendChild(code);
                continue;
            }
            if (!part) continue;
            let cursor = 0;
            highlightedTermsPattern.lastIndex = 0;
            for (const match of part.matchAll(highlightedTermsPattern)) {
                const position = match.index ?? 0;
                if (position > cursor) element.appendChild(document.createTextNode(part.slice(cursor, position)));
                const term = document.createElement("span");
                term.className = "term-highlight";
                term.textContent = match[0];
                element.appendChild(term);
                cursor = position + match[0].length;
            }
            if (cursor < part.length) element.appendChild(document.createTextNode(part.slice(cursor)));
        }
    }

    function appendParagraphs(parent, paragraphs, className = "") {
        (Array.isArray(paragraphs) ? paragraphs : []).forEach(text => {
            const paragraph = createElement("p", className);
            appendFormattedText(paragraph, text);
            parent.append(paragraph);
        });
    }

    function appendList(parent, items, ordered = false) {
        if (!Array.isArray(items) || !items.length) return;
        const list = document.createElement(ordered ? "ol" : "ul");
        items.forEach(item => {
            const li = document.createElement("li");
            appendFormattedText(li, typeof item === "string" ? item : (item?.text ?? JSON.stringify(item)));
            list.append(li);
        });
        parent.append(list);
    }

    function renderTopic(topic) {
        topicCategory.textContent = topic.category || "TEMARIO";
        topicTitle.textContent = topic.title || "Sin título";
        topicDescription.textContent = topic.description || "";
        topicIndex.replaceChildren();
        topicContent.replaceChildren();

        const sections = Array.isArray(topic.sections) ? topic.sections : [];
        const totalSubsections = sections.reduce((total, section) => total + (section.subsections?.length || 0), 0);
        const summary = createElement("div", "topic-summary");
        const sectionCount = createElement("span", "topic-stat", `${sections.length} apartados`);
        const conceptCount = createElement("span", "topic-stat", `${totalSubsections} conceptos`);
        summary.append(sectionCount, conceptCount);
        topicDescription.parentElement.querySelectorAll(".topic-summary").forEach(node => node.remove());
        topicDescription.after(summary);

        sections.forEach((section, index) => {
            const sectionId = section.id || `apartado-${index + 1}`;
            const sectionTitle = section.title || `Apartado ${index + 1}`;
            const indexLink = createElement("a", "topic-index-link", sectionTitle);
            indexLink.href = `#${sectionId}`;
            indexLink.addEventListener("click", event => {
                event.preventDefault();
                document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
            });
            topicIndex.append(indexLink);

            const sectionElement = createElement("section", "topic-section");
            sectionElement.id = sectionId;
            const sectionTop = createElement("div", "topic-section-heading");
            const heading = createElement("h2", "", sectionTitle);
            const sectionNumber = createElement("span", "section-number", String(index + 1).padStart(2, "0"));
            sectionTop.append(sectionNumber, heading);
            sectionElement.append(sectionTop);
            appendParagraphs(sectionElement, section.paragraphs);
            appendList(sectionElement, section.items);

            (Array.isArray(section.subsections) ? section.subsections : []).forEach((subsection, subIndex) => {
                const article = createElement("article", "topic-subsection");
                const subheading = createElement("h3", "", subsection.title || `Concepto ${subIndex + 1}`);
                article.append(subheading);
                appendParagraphs(article, subsection.paragraphs);
                appendList(article, subsection.items);
                appendList(article, subsection.list);
                if (subsection.code !== undefined && subsection.code !== null && subsection.code !== "") {
                    article.append(createCodeBlock(subsection.code, subsection.language || topic.id || "text"));
                }
                if (subsection.output !== undefined && subsection.output !== null && subsection.output !== "") {
                    const output = createElement("div", "code-output");
                    output.append(createElement("span", "code-output-label", "RESULTADO"));
                    const outputText = createElement("pre", "", String(subsection.output));
                    output.append(outputText);
                    article.append(output);
                }
                if (subsection.note) {
                    const note = createElement("aside", "topic-note");
                    note.setAttribute("role", "note");
                    const noteLabel = createElement("strong", "topic-note-label", "A tener en cuenta");
                    const noteText = createElement("span", "", "");
                    appendFormattedText(noteText, subsection.note);
                    note.append(noteLabel, noteText);
                    article.append(note);
                }
                if (subsection.warning) {
                    const warning = createElement("aside", "topic-note topic-warning");
                    warning.setAttribute("role", "note");
                    warning.append(createElement("strong", "topic-note-label", "Importante"));
                    const warningText = createElement("span", "", "");
                    appendFormattedText(warningText, subsection.warning);
                    warning.append(warningText);
                    article.append(warning);
                }
                sectionElement.append(article);
            });

            const favoriteButton = createElement("button", "text-button favorite-toggle",
                favoriteIds.has(`${topic.id}:${sectionId}`) ? "★ Guardado en favoritos" : "☆ Añadir a favoritos");
            favoriteButton.type = "button";
            favoriteButton.setAttribute("aria-pressed", String(favoriteIds.has(`${topic.id}:${sectionId}`)));
            favoriteButton.classList.toggle("is-favorite", favoriteIds.has(`${topic.id}:${sectionId}`));
            favoriteButton.addEventListener("click", () => toggleFavorite(`${topic.id}:${sectionId}`, favoriteButton));
            const actions = createElement("div", "section-actions");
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
                const temporary = document.createElement("textarea");
                temporary.value = String(code);
                temporary.setAttribute("readonly", "");
                temporary.style.position = "fixed";
                temporary.style.opacity = "0";
                document.body.append(temporary);
                temporary.select();
                const copied = document.execCommand("copy");
                temporary.remove();
                if (copied) {
                    copyButton.textContent = "¡Copiado!";
                    showNotification("Código copiado al portapapeles.");
                    setTimeout(() => { copyButton.textContent = "Copiar código"; }, 1600);
                } else {
                    showNotification("No se pudo copiar el código en este navegador.");
                }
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
                ? "★ Guardado en favoritos"
                : "☆ Añadir a favoritos";

            button.setAttribute("aria-pressed", String(isFavorite));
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
                    "No se han encontrado apartados guardados disponibles."
                )
            );
        }
    }


    // 9. Buscador global

    function collectSearchableText(value) {
        if (value === null || value === undefined) return [];
        if (typeof value === "string" || typeof value === "number") {
            return [String(value)];
        }
        if (Array.isArray(value)) {
            return value.flatMap(collectSearchableText);
        }
        if (typeof value === "object") {
            return Object.values(value).flatMap(collectSearchableText);
        }
        return [];
    }

    function buildSearchIndex() {
        const index = [];

        Object.entries(topics).forEach(([topicKey, topic]) => {
            (topic.sections || []).forEach((section, sectionIndex) => {
                const sectionId = section.id || `apartado-${sectionIndex + 1}`;
                const sectionText = collectSearchableText({
                    title: topic.title,
                    category: topic.category,
                    description: topic.description,
                    section
                }).join(" ");

                index.push({
                    topicId: topic.id || topicKey,
                    topicTitle: topic.title || topicKey,
                    sectionId,
                    sectionTitle: section.title || "Apartado",
                    text: sectionText,
                    normalized: normalizeText(sectionText)
                });

                (section.subsections || []).forEach(subsection => {
                    const subText = collectSearchableText(subsection).join(" ");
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

    const searchIndex = buildSearchIndex();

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
        searchIndex.forEach(item => {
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
                    createElement("p", "", result.text.replace(/\s+/g, " ").slice(0, 220)),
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

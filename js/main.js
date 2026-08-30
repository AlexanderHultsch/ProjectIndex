/*
  ahultsch.com — shared page behavior
  ===================================
  This single script runs on every page. Each feature checks whether its
  markup is present before doing anything, so it is safe to include here
  unconditionally (e.g. the projects grid only renders on index.html).
*/

(function () {
  "use strict";

  var THEME_STORAGE_KEY = "ahultsch-theme";

  /* ---------------------------------------------------------------- */
  /* Footer copyright year                                             */
  /* ---------------------------------------------------------------- */
  function initCopyrightYear() {
    var el = document.getElementById("copyright-year");
    if (!el) return;
    el.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------------- */
  /* Theme toggle                                                      */
  /* ---------------------------------------------------------------- */
  function initThemeToggle() {
    var buttons = document.querySelectorAll(".theme-toggle");
    if (!buttons.length) return;

    function currentTheme() {
      return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    function setTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (e) {
        /* ignore — theme just won't persist across reloads */
      }
      buttons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", theme === "light");
      });
    }

    buttons.forEach(function (btn) {
      btn.setAttribute("aria-label", "Toggle dark / light theme");
      btn.setAttribute("aria-pressed", currentTheme() === "light");
      btn.addEventListener("click", function () {
        setTheme(currentTheme() === "dark" ? "light" : "dark");
      });
    });
  }

  /* ---------------------------------------------------------------- */
  /* Projects: grid + numbered list view (index.html)                  */
  /* ---------------------------------------------------------------- */
  function initProjects() {
    var grid = document.getElementById("projects-grid");
    var listBody = document.getElementById("projects-list-body");
    if (!grid || !listBody || typeof PROJECTS === "undefined") return;

    var activeCategory = "All";

    /* The primary destination for a part: its own link, or (if that's
       empty) its repo — so a part with only a repo still gets a real
       link instead of showing as disabled. */
    function primaryHref(part) {
      return part.link || part.repo_url || "";
    }

    /* True when there's a repo worth linking to *separately* from the
       primary destination — i.e. the part has its own site/listing AND
       a distinct source repo (e.g. Wine Cashing: live site + GitHub). */
    function hasSeparateRepo(part) {
      return Boolean(part.repo_url) && part.repo_url !== primaryHref(part);
    }

    /* A part with nothing to link to yet renders as a plain span rather
       than an anchor — an empty href would be a dead link that just
       reloads the page. It is styled the same either way; the status
       badge is what tells you the project isn't finished. */
    function chipMarkup(part) {
      var href = primaryHref(part);
      var html = href
        ? '<a class="part-chip" href="' + href + '" target="_blank" rel="noopener" data-category="' + part.category + '">' + part.category + "</a>"
        : '<span class="part-chip" data-category="' + part.category + '">' + part.category + "</span>";
      if (hasSeparateRepo(part)) {
        html += '<a class="part-chip" href="' + part.repo_url + '" target="_blank" rel="noopener" data-category="' +
          part.category + '">Code</a>';
      }
      return html;
    }

    function cellMarkup(part, text) {
      var href = primaryHref(part);
      if (href) {
        return '<a class="cell-link" href="' + href + '" target="_blank" rel="noopener">' + text + "</a>";
      }
      return '<span class="cell-link">' + text + "</span>";
    }

    /* Status badge ("Stable" / "In Progress" / "On Hold"). Projects without a
       recognised status simply get no badge, so the site keeps working
       if the field is missing or misspelled in projects-data.js. */
    function statusMarkup(project) {
      var status = project.status;
      if (!status) return "";
      if (typeof STATUSES !== "undefined" && STATUSES.indexOf(status) === -1) return "";
      /* "In Progress" -> "in-progress": a raw space would split this
         into two class names and the colour rule would never match. */
      var slug = status.toLowerCase().replace(/\s+/g, "-");
      return '<span class="project-status status-' + slug + '">' + status + "</span>";
    }

    function cardMarkup(project) {
      var card = document.createElement("li");
      card.className = "project-card";
      var partsHtml = project.parts.map(chipMarkup).join("");
      card.innerHTML =
        '<div class="project-media">' +
        '<img class="project-image" src="' + project.image + '" alt="' + project.title + ' preview" loading="lazy">' +
        statusMarkup(project) +
        "</div>" +
        '<div class="project-body">' +
        "<h3>" + project.title + "</h3>" +
        "<p>" + project.short_description + "</p>" +
        '<div class="project-parts">' + partsHtml + "</div>" +
        "</div>";
      return card;
    }

    /* One row per part. Single-part projects get a plain number ("03");
       multi-part projects get sub-numbers ("02.1", "02.2"). */
    function rowMarkup(project, part, mainNumber, subIndex) {
      var row = document.createElement("tr");
      var number = subIndex ? mainNumber + "." + subIndex : mainNumber;
      var categoryCell = cellMarkup(part, part.category);
      if (hasSeparateRepo(part)) {
        categoryCell += '<a class="cell-link" href="' + part.repo_url + '" target="_blank" rel="noopener">Code</a>';
      }
      categoryCell = '<div class="category-cell-inner">' + categoryCell + "</div>";
      /* Status badge only on a project's first row, so a multi-part
         project doesn't repeat it on every sub-numbered row. */
      var statusCell = !subIndex || subIndex === 1 ? statusMarkup(project) : "";
      row.innerHTML =
        '<td class="col-no">' + cellMarkup(part, number) + "</td>" +
        '<td class="col-category">' + categoryCell + "</td>" +
        '<td class="col-project">' + cellMarkup(part, project.title) + "</td>" +
        '<td class="col-status">' + cellMarkup(part, statusCell) + "</td>" +
        '<td class="col-description">' + cellMarkup(part, part.short_description) + "</td>";
      row.dataset.category = part.category;
      return row;
    }

    function render() {
      grid.innerHTML = "";
      listBody.innerHTML = "";
      PROJECTS.forEach(function (project, index) {
        grid.appendChild(cardMarkup(project));
        var mainNumber = String(index + 1).padStart(2, "0");
        project.parts.forEach(function (part, partIndex) {
          var subIndex = project.parts.length > 1 ? partIndex + 1 : 0;
          listBody.appendChild(rowMarkup(project, part, mainNumber, subIndex));
        });
      });
      applyFilter();
    }

    function applyFilter() {
      document.querySelectorAll(".part-chip").forEach(function (chip) {
        chip.hidden = !(activeCategory === "All" || chip.dataset.category === activeCategory);
      });
      listBody.querySelectorAll("tr").forEach(function (row) {
        row.hidden = !(activeCategory === "All" || row.dataset.category === activeCategory);
      });
      grid.querySelectorAll(".project-card").forEach(function (card) {
        var anyVisible = card.querySelectorAll(".part-chip:not([hidden])").length > 0;
        card.hidden = !anyVisible;
      });
    }

    function initFilters() {
      var tabs = document.querySelectorAll(".filter-tabs button");
      if (!tabs.length) return;
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          activeCategory = tab.dataset.filter;
          tabs.forEach(function (t) {
            t.setAttribute("aria-pressed", t === tab);
          });
          applyFilter();
        });
      });
    }

    function initViewToggle() {
      var buttons = document.querySelectorAll(".view-toggle button");
      var gridEl = document.getElementById("projects-grid");
      var listEl = document.getElementById("projects-list");
      if (!buttons.length || !gridEl || !listEl) return;

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var view = btn.dataset.view;
          buttons.forEach(function (b) {
            b.setAttribute("aria-pressed", b === btn);
          });
          gridEl.hidden = view !== "grid";
          listEl.hidden = view !== "list";
        });
      });
    }

    render();
    initFilters();
    initViewToggle();
  }

  /* ---------------------------------------------------------------- */
  /* Bug report distributor (bug-report.html)                          */
  /* ---------------------------------------------------------------- */
  function initBugReportList() {
    var list = document.getElementById("bug-report-list");
    if (!list || typeof PROJECTS === "undefined") return;

    /* Group a project's parts by distinct repo_url, so parts that share
       a repo (e.g. firmware + CAD files in one repo) only produce one
       "New Issue" link instead of duplicates. */
    function repoEntries(project) {
      var entries = [];
      var byUrl = {};
      project.parts.forEach(function (part) {
        if (!part.repo_url) return;
        if (byUrl[part.repo_url]) {
          byUrl[part.repo_url].categories.push(part.category);
        } else {
          var entry = { url: part.repo_url, categories: [part.category] };
          byUrl[part.repo_url] = entry;
          entries.push(entry);
        }
      });
      return entries;
    }

    PROJECTS.forEach(function (project) {
      var entries = repoEntries(project);
      var singleRepoForWholeProject = entries.length === 1;

      entries.forEach(function (entry) {
        var item = document.createElement("li");
        var link = document.createElement("a");
        link.href = entry.url.replace(/\/$/, "") + "/issues/new";
        link.target = "_blank";
        link.rel = "noopener";
        var name = singleRepoForWholeProject ? project.title : project.title + " — " + entry.categories.join(" & ");
        link.innerHTML =
          '<span class="bug-project-name">' + name + "</span>" +
          '<span class="bug-project-category">' + entry.categories.join(" & ") + "</span>";
        item.appendChild(link);
        list.appendChild(item);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCopyrightYear();
    initThemeToggle();
    initProjects();
    initBugReportList();
  });
})();

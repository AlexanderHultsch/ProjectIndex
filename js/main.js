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

    function cardMarkup(project) {
      var card = document.createElement("a");
      card.className = "project-card";
      card.href = project.primary_link;
      card.target = "_blank";
      card.rel = "noopener";
      card.dataset.category = project.category;
      card.innerHTML =
        '<img class="project-image" src="' + project.image + '" alt="' + project.title + ' preview" loading="lazy">' +
        '<div class="project-body">' +
        '<span class="project-category">' + project.category + "</span>" +
        "<h3>" + project.title + "</h3>" +
        "<p>" + project.short_description + "</p>" +
        "</div>";
      return card;
    }

    function rowMarkup(project, number) {
      var row = document.createElement("tr");
      row.dataset.category = project.category;
      row.innerHTML =
        '<td class="col-no"><a href="' + project.primary_link + '" target="_blank" rel="noopener">' + String(number).padStart(2, "0") + "</a></td>" +
        '<td class="col-category"><a href="' + project.primary_link + '" target="_blank" rel="noopener">' + project.category + "</a></td>" +
        '<td class="col-project"><a href="' + project.primary_link + '" target="_blank" rel="noopener">' + project.title + "</a></td>" +
        '<td class="col-description"><a href="' + project.primary_link + '" target="_blank" rel="noopener">' + project.short_description + "</a></td>";
      return row;
    }

    function render() {
      grid.innerHTML = "";
      listBody.innerHTML = "";
      PROJECTS.forEach(function (project, index) {
        grid.appendChild(cardMarkup(project));
        listBody.appendChild(rowMarkup(project, index + 1));
      });
      applyFilter();
    }

    function applyFilter() {
      var cards = grid.querySelectorAll(".project-card");
      var rows = listBody.querySelectorAll("tr");
      [].concat([].slice.call(cards), [].slice.call(rows)).forEach(function (el) {
        var match = activeCategory === "All" || el.dataset.category === activeCategory;
        el.hidden = !match;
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

    var reportable = PROJECTS.filter(function (project) {
      return Boolean(project.repo_url);
    });

    reportable.forEach(function (project) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = project.repo_url.replace(/\/$/, "") + "/issues/new";
      link.target = "_blank";
      link.rel = "noopener";
      link.innerHTML =
        '<span class="bug-project-name">' + project.title + "</span>" +
        '<span class="bug-project-category">' + project.category + "</span>";
      item.appendChild(link);
      list.appendChild(item);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initProjects();
    initBugReportList();
  });
})();

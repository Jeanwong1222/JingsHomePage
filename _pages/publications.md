---
layout: page
permalink: /publications/
title: Publications
nav: true
hide_title: true   # the nav tab already names the page
nav_order: 1
---
<!-- _pages/publications.md -->

<div class="pub-stats-legend">
  <span class="hand">my research so far ✿</span>
  <span id="pub-lg-f">first author</span><span id="pub-lg-h">co-first</span><span id="pub-lg-c">co-author</span><span>· one clover = 3 papers</span>
</div>
<div class="pub-stats" id="pub-stats"></div>

<p class="pub-intro">You can also <a href="{{ '/publications-by-topic/' | relative_url }}">browse publications by topic</a>.</p>

<div class="publications pub-byyear">

  <h2 class="pub-year">Manuscripts</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[manuscript=true] %}

  <h2 class="pub-year">2026</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[year=2026] %}
  {% bibliography -f {{ site.scholar.bibliography }} -q @incollection[year=2026] %}

  <h2 class="pub-year">2025</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[year=2025] %}
  {% bibliography -f {{ site.scholar.bibliography }} -q @incollection[year=2025] %}

  <h2 class="pub-year">2024</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[year=2024] %}

  <h2 class="pub-year">2022</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[year=2022] %}

  <h2 class="pub-year">2021</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[year=2021] %}

  <h2 class="pub-year">2020</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[year=2020] %}

  <h2 class="pub-year">Works in Progress</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @unpublished %}

</div>

<!-- Every entry, hidden: pub-summary.js counts these to draw the summary above, then removes them -->
<div id="pub-src" hidden>
  {% bibliography -f {{ site.scholar.bibliography }} -q @* %}
</div>
<script src="{{ '/assets/js/pub-summary.js' | relative_url }}"></script>

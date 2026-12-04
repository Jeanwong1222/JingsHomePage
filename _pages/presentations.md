---
layout: page
permalink: /presentations/
title: Presentations
nav: true
hide_title: true   # the nav tab already names the page
nav_order: 2
---
<!-- _pages/presentations.md -->

<p class="pub-intro">Conference presentations, organized by research line and listed in reverse-chronological order within each.</p>

<div class="publications presentations-list">

  <h2 id="detect" class="research-line line--detect">01. Real-Time Monitoring</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @inproceedings[line=detect] %}

  <h2 id="act" class="research-line line--act">02. Adaptive Decision-Making</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @inproceedings[line=act] %}

  <h2 id="validate" class="research-line line--validate">03. AI Evaluation and Validation</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @inproceedings[line=validate] %}

  <h2 id="other" class="research-line line--other">04. Other Research</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @inproceedings[line=other] %}

</div>

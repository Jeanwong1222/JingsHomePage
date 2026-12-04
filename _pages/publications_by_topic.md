---
layout: page
permalink: /publications-by-topic/
title: Publications by Topic
nav: false
---
<!-- _pages/publications_by_topic.md -->

<p class="pub-intro">My publications are organized around the three lines of my research: real-time monitoring, adaptive decision-making, and AI evaluation and validation. Projects that inform more than one line are listed under their primary contribution. You can also <a href="{{ '/publications/' | relative_url }}">browse publications by year</a>.</p>

<div class="publications">

  <h2 id="detect" class="research-line line--detect">01. Real-Time Monitoring</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[line=detect] %}

  <h2 id="act" class="research-line line--act">02. Adaptive Decision-Making</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[line=act] %}

  <h2 id="validate" class="research-line line--validate">03. AI Evaluation and Validation</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[line=validate] %}

  <h2 id="other" class="research-line line--other">04. Other Research</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @article[line=other] %}

  <h2 id="chapters" class="research-line line--chapter">Book Chapters</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @incollection %}

  <h2 id="wip" class="research-line line--wip">Works in Progress</h2>
  {% bibliography -f {{ site.scholar.bibliography }} -q @unpublished %}

</div>

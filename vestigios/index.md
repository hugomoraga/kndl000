---
layout: default
title: Vestigios
sigil: vestigios
body_class: interior-page vestigios-page section-index
back: false
description: "Lo que queda después. Objetos encontrados. Textos incompletos. Archivo de lo que persiste. — CENIZAS"
---

{% assign sorted_vestigios = site.vestigios | sort: "date" | reverse %}
{% assign hermes_count = sorted_vestigios | where: "hermes", true | size %}
{% assign registro = sorted_vestigios.size | prepend: "00" | slice: -3, 3 %}

<div class="vestigios-index">
  <p class="vestigios-lede">Lo que queda después. Objetos encontrados. Textos incompletos. Archivo de lo que persiste.</p>
  <p class="vestigios-registry">
    Registro {{ registro }} · {{ sorted_vestigios.size }} restos · {{ hermes_count }} firmados por Hermes
  </p>

  <div class="vestigios-list">
    {% for vestigio in sorted_vestigios %}
    <article class="vestigio">
      <a class="vestigio__link" href="{{ vestigio.url | relative_url }}" aria-label="Abrir vestigio: {{ vestigio.title | escape }}">
        <div class="vestigio__meta">
          <span class="vestigio__id">V.{{ forloop.index | prepend: "00" | slice: -2, 2 }}</span>
          {% if vestigio.date %}
          <time class="vestigio__date" datetime="{{ vestigio.date | date_to_xmlschema }}">{{ vestigio.date | date: "%Y-%m-%d" }}</time>
          {% endif %}
          {% if vestigio.hermes == true %}
          <span class="vestigio__hermes" title="Firmado por Hermes (∴)">∴</span>
          {% endif %}
        </div>

        <div class="vestigio__main">
          <p class="vestigio__tags">
            {% if vestigio.kind %}<span class="vestigio__kind">{{ vestigio.kind }}</span>{% endif %}
            {% if vestigio.support %}<span class="vestigio__support">{{ vestigio.support }}</span>{% endif %}
            {% if vestigio.state %}<span class="vestigio__state">{{ vestigio.state }}</span>{% endif %}
          </p>
          <h2 class="vestigio__title">{{ vestigio.title }}</h2>
          {% if vestigio.fragment and vestigio.fragment != "" %}
          <p class="vestigio__fragment">{{ vestigio.fragment }}</p>
          {% endif %}
          <span class="vestigio__open">Abrir <span aria-hidden="true">→</span></span>
        </div>

        {% if vestigio.image and vestigio.image != "" %}
        <figure class="vestigio__evidence">
          <img src="{{ vestigio.image | relative_url }}" alt="{{ vestigio.title | escape }}" loading="lazy">
        </figure>
        {% endif %}
      </a>
    </article>
    {% endfor %}
  </div>
</div>

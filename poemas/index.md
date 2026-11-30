---
layout: default
title: Poemas
symbol: "⁂"
sigil: poemas
body_class: reading-poemas
main_class: reading-main
back: false
description: "Archivo de poemas — KNDL 000. Versos breves, simbólicos, fragmentarios. Voz que se deshace."
---

{%- comment -%}
  El índice mide la voz: cada poema deja una línea. Una serie es una unidad
  de lectura y se colapsa; el resto se ordena por fecha. La fecha es marginal.
{%- endcomment -%}
{%- assign _series_poems = site.poems | where_exp: "item", "item.series and item.series != ''" -%}
{%- assign _series_names = _series_poems | map: "series" | uniq -%}
{%- assign _entries = "" -%}

{%- for series in _series_names -%}
  {%- assign _members = site.poems | where: "series", series | sort: "part" -%}
  {%- if _members.size > 1 -%}
    {%- assign _latest = "" -%}
    {%- for poem in _members -%}
      {%- assign _d = poem.date | date: "%Y-%m-%d" -%}
      {%- if _d > _latest -%}{%- assign _latest = _d -%}{%- endif -%}
    {%- endfor -%}
    {%- assign _entry = _latest | append: "|series|" | append: series -%}
  {%- else -%}
    {%- assign _poem = _members.first -%}
    {%- assign _d = _poem.date | date: "%Y-%m-%d" -%}
    {%- assign _entry = _d | append: "|single|" | append: _poem.url -%}
  {%- endif -%}
  {%- if _entries == "" -%}{%- assign _entries = _entry -%}{%- else -%}{%- assign _entries = _entries | append: "~~~" | append: _entry -%}{%- endif -%}
{%- endfor -%}

{%- assign _singles = site.poems | where_exp: "item", "item.series == nil or item.series == ''" -%}
{%- for poem in _singles -%}
  {%- assign _d = poem.date | date: "%Y-%m-%d" -%}
  {%- assign _entry = _d | append: "|single|" | append: poem.url -%}
  {%- if _entries == "" -%}{%- assign _entries = _entry -%}{%- else -%}{%- assign _entries = _entries | append: "~~~" | append: _entry -%}{%- endif -%}
{%- endfor -%}

{%- if _entries != "" -%}
  {%- assign _ordered_entries = _entries | split: "~~~" | sort | reverse -%}
{%- else -%}
  {%- assign _ordered_entries = "" | split: "" -%}
{%- endif -%}

<div class="poemas-index">
  <p class="poemas-index-lede">Cada poema deja una línea. Las series se leen completas; el resto, por fecha.</p>
  <p class="poemas-index__count">{{ site.poems | size }} poemas · {{ _series_names | size }} series</p>

  {% if _ordered_entries.size == 0 %}
  <p class="reading-empty">Todavía no hay poemas publicados.</p>
  {% else %}
  <div class="poemas-index__list">
    {%- for entry in _ordered_entries -%}
      {%- assign _pieces = entry | split: "|" -%}
      {%- assign _date = _pieces[0] -%}
      {%- assign _type = _pieces[1] -%}
      {%- assign _value = _pieces[2] -%}

      {%- if _type == "series" -%}
        {%- assign _members = site.poems | where: "series", _value | sort: "part" -%}
        {%- assign _series_slug = _value | slugify -%}
        {%- assign _series_url = '/poemas/series/' | append: _series_slug | append: '/' -%}
        <article class="poemas-index__entry poemas-index__entry--series">
          <header class="poemas-index__series-head">
            <a class="poemas-index__series-label" href="{{ _series_url | relative_url }}">Serie · {{ _value }} · {{ _members.size }} {% if _members.size == 1 %}parte{% else %}partes{% endif %}</a>
            <time class="poemas-index__date" datetime="{{ _date }}">{{ _date }}</time>
          </header>
          <ol class="poemas-index__series-list">
            {%- for poem in _members -%}
              {%- assign _part = poem.part -%}
              {%- if _part == nil or _part == "" -%}{%- assign _part = forloop.index -%}{%- endif -%}
              {%- capture _trace -%}{%- include poema-traza.html poem=poem -%}{%- endcapture -%}
              {%- assign _trace = _trace | strip -%}
              <li class="poemas-index__series-item">
                <span class="poemas-index__series-part">{{ _part }}</span>
                <a class="poemas-index__series-link" href="{{ poem.url | relative_url }}">
                  <span class="poemas-index__series-name">{{ poem.title }}</span>
                  {%- if _trace != "" -%}<span class="poemas-index__trace">{{ _trace }}</span>{%- endif -%}
                </a>
              </li>
            {%- endfor -%}
          </ol>
        </article>
      {%- else -%}
        {%- assign _poem = site.poems | where: "url", _value | first -%}
        {%- if _poem -%}
          {%- capture _trace -%}{%- include poema-traza.html poem=_poem -%}{%- endcapture -%}
          {%- assign _trace = _trace | strip -%}
          <article class="poemas-index__entry">
            <a class="poemas-index__link" href="{{ _poem.url | relative_url }}">
              <span class="poemas-index__title">{{ _poem.title }}</span>
              {%- if _trace != "" -%}<span class="poemas-index__trace">{{ _trace }}</span>{%- endif -%}
            </a>
            <time class="poemas-index__date" datetime="{{ _poem.date | date_to_xmlschema }}">{{ _poem.date | date: "%Y-%m-%d" }}</time>
          </article>
        {%- endif -%}
      {%- endif -%}
    {%- endfor -%}
  </div>
  {% endif %}
</div>

module KNDL
  # Deriva la primera línea de cada poema para el índice de voces.
  # El frontmatter `trace` tiene prioridad; si falta, se toma la primera línea
  # no vacía del cuerpo, salteando headings, citas, listas, imágenes, tablas y
  # definiciones completamente en itálica.
  class PoemTraceGenerator < Jekyll::Generator
    safe true
    priority :high

    def generate(site)
      collection = site.collections["poems"]
      return unless collection

      collection.docs.each do |doc|
        next if doc.data["published"] == false

        current = doc.data["trace"].to_s.strip
        next unless current.empty?

        trace = derive_trace(doc.content)
        doc.data["trace"] = trace unless trace.empty?
      end
    end

    private

    def derive_trace(content)
      content.each_line do |line|
        clean = line.strip
        next if clean.empty?
        next if clean.start_with?("#", ">", "-", "!", "<", "|")
        next if clean.start_with?("_") && clean.end_with?("_")
        next if clean.start_with?("**") && clean.end_with?("**")

        text = clean
          .gsub(/\[([^\]]+)\]\([^)]+\)/, "\\1")
          .gsub(/<[^>]+>/, "")
          .gsub(/[_*]/, "")
          .sub(/\\+\z/, "")
          .strip
        return text.split(/\s+/).first(24).join(" ")
      end
      ""
    end
  end
end

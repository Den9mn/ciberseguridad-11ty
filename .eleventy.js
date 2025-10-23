export default function(eleventyConfig) {
  // Copiar assets tal cual
  eleventyConfig.addPassthroughCopy({"assets": "assets"});

  // Filtro slug (simple)
  eleventyConfig.addFilter("slug", function(str) {
    if(!str) return "";
    return str
      .toString()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  });

  // Colecciones
  eleventyConfig.addCollection("cursos", (collectionApi) => {
    return collectionApi.getFilteredByGlob("content/cursos/*.md").sort((a,b) => {
      return (a.data.titulo || a.fileSlug).localeCompare(b.data.titulo || b.fileSlug, "es");
    });
  });
  eleventyConfig.addCollection("centros", (collectionApi) => {
    return collectionApi.getFilteredByGlob("content/centros/*.md").sort((a,b) => {
      return (a.data.nombre || a.fileSlug).localeCompare(b.data.nombre || b.fileSlug, "es");
    });
  });

  return {
    dir: {
      input: "content",
      includes: "../_includes",
      data: "../_data",
      output: "_site"
    },
    templateFormats: ["njk","md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}

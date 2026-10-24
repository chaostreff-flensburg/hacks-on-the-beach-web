import lume from "lume/mod.ts";
import lightningcss from "lume/plugins/lightningcss.ts";
//import minify_html from "lume/plugins/minify_html.ts";
import tailwindcss from "lume/plugins/tailwindcss.ts";
import multilanguage from "lume/plugins/multilanguage.ts";
import jsx from "lume/plugins/jsx.ts";
import anchor from "markdown-it-anchor";

const markdown = {
  plugins: [[anchor, { level: 2 }]],
  keepDefaultPlugins: true,
};

const site = lume(
  {
    src: "./content",
  },
  {
    markdown,
  }
);

site.use(
  multilanguage({
    languages: ["en", "de"],
    defaultLanguage: "en",
  })
);
//site.use(minify_html());
site.use(jsx());
// Theme and typography plugin are configured in styles.css (Tailwind v4)
site.use(tailwindcss());
site.use(lightningcss());
site.add("styles.css");
site.add("assets");
site.add("favicon.ico");

export default site;

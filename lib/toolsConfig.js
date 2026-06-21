// Central configuration for all SEO tools
// Used by Navbar, ToolsGrid (homepage), ToolDescription sidebar, and individual tool pages

const toolsConfig = [
  {
    name: 'Word Counter',
    slug: 'word-counter',
    href: '/tools/word-counter',
    desc: 'Instant word density and volume analysis for any document size.',
    icon: 'file-text',
  },
  {
    name: 'Keyword Density Checker',
    slug: 'keyword-density-checker',
    href: '/tools/keyword-density-checker',
    desc: 'Analyze keyword frequency and density percentage across your content.',
    icon: 'search',
  },
  {
    name: 'Meta Tag Generator',
    slug: 'meta-tag-generator',
    href: '/tools/meta-tag-generator',
    desc: 'Generate SEO-optimized meta tags for your website instantly.',
    icon: 'code',
  },
  {
    name: 'Slug Generator',
    slug: 'slug-generator',
    href: '/tools/slug-generator',
    desc: 'Create clean, SEO-friendly URL slugs from any title or text.',
    icon: 'link',
  },
  {
    name: 'JSON Formatter',
    slug: 'json-formatter',
    href: '/tools/json-formatter',
    desc: 'Beautify, minify and validate JSON data with instant feedback.',
    icon: 'braces',
  },
  {
    name: 'Case Converter',
    slug: 'case-converter',
    href: '/tools/case-converter',
    desc: 'Toggle between uppercase, lowercase and capitalize instantly.',
    icon: 'type',
  },
  {
    name: 'Robots.txt Generator',
    slug: 'robots-txt-generator',
    href: '/tools/robots-txt-generator',
    desc: 'Build valid robots.txt files for search engine crawlers.',
    icon: 'bot',
  },
  {
    name: 'Password Generator',
    slug: 'password-generator',
    href: '/tools/password-generator',
    desc: 'Create strong, secure passwords with customizable complexity.',
    icon: 'lock',
  },
  {
    name: 'Lorem Ipsum Generator',
    slug: 'lorem-ipsum-generator',
    href: '/tools/lorem-ipsum-generator',
    desc: 'Generate placeholder text with customizable word, sentence or paragraph counts.',
    icon: 'pen-tool',
  },
  {
    name: 'HTML Minifier',
    slug: 'html-minifier',
    href: '/tools/html-minifier',
    desc: 'Compress HTML code to reduce file size and improve load times.',
    icon: 'minimize',
  },
  {
    name: 'Sitemap Generator',
    slug: 'sitemap-generator',
    href: '/tools/sitemap-generator',
    desc: 'Generate valid XML sitemaps for better search engine indexing.',
    icon: 'map',
  },
];

export default toolsConfig;

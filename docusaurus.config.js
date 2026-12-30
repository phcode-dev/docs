// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import apiAnchors from "./plugins/api-anchors.js";
import parseFrontMatter from "./plugins/api-description.js";
import searchTabHeadings from "./plugins/search-tabs/rehype.js";
import {readWatchVideos} from "./plugins/tutorial-media/watch-videos.js";
import {PROJECTS} from "./scripts/package-tutorials.cjs";
import { appLinks } from "./app-links.js";

/** @type {import('@docusaurus/types').Config} */
const config = {
	title: "Phoenix Code Docs",
	tagline: "Build the web",
	customFields: {practiceArchives: PROJECTS.map(name => `${name}.zip`)},
	favicon: "img/favicon.ico",
	themes: ["@docusaurus/theme-live-codeblock", "@docusaurus/theme-mermaid"],
	clientModules: [
		"./src/clientModules/analytics.js",
		"./src/clientModules/docsearch-code-highlighting.js",
		"./src/clientModules/scroll-to-tab-heading.js",
	],
	// Set the production url of your site here
	url: "https://docs.phcode.dev",
	// Set the /<baseUrl>/ pathname under which your site is served
	// For GitHub pages deployment, it is often '/<projectName>/'
	baseUrl: "/",
	trailingSlash: false,
	headTags: [
		{
			tagName: 'script',
			attributes: { type: 'application/ld+json' },
			innerHTML: JSON.stringify({
				'@context': 'https://schema.org',
				'@type': 'Organization',
				name: 'Phoenix Code',
				url: 'https://phcode.dev',
				logo: 'https://docs.phcode.dev/img/logo.svg',
				sameAs: [
					'https://x.com/phcodedev',
					'https://github.com/phcode-dev/',
					'https://discord.gg/rBpTBPttca',
					'https://www.youtube.com/channel/UCNK2a8DKqPQQe3GlfTk-RHg',
				],
			}),
		},
		{
			tagName: 'script',
			attributes: { type: 'application/ld+json' },
			innerHTML: JSON.stringify({
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				name: 'Phoenix Code Documentation',
				url: 'https://docs.phcode.dev',
			}),
		},
	],

	// GitHub pages deployment config.
	// If you aren't using GitHub pages, you don't need these.
	organizationName: "phcode-dev", // Usually your GitHub org/user name.
	projectName: "docs", // Usually your repo name.
	deploymentBranch: "main",

	onBrokenLinks: "throw",

	// Even if you don't use internationalization, you can use this field to set
	// useful metadata like html lang. For example, if your site is Chinese, you
	// may want to replace "en" with "zh-Hans".
	i18n: {
		defaultLocale: "en",
		locales: ["en"]
	},
	// Enable mermaid diagrams
	markdown: {
		mermaid: true,
		parseFrontMatter,
		hooks: {onBrokenMarkdownLinks: "warn"}
	},
	// Style for math formulas
	// https://docusaurus.io/docs/markdown-features/math-equations
	stylesheets: [
		{
			href: "https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css",
			type: "text/css",
			integrity:
				"sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM",
			crossorigin: "anonymous"
		}
	],
	presets: [
		[
			"classic",
			/** @type {import('@docusaurus/preset-classic').Options} */
			({
				sitemap: {
					// The release comparison dates rendered pages, including generated routes.
					lastmod: null,
					changefreq: "weekly",
					priority: 0.5,
					ignorePatterns: ["/tags/**"],
					filename: "sitemap.xml",
					createSitemapItems: async ({defaultCreateSitemapItems, ...rest}) => {
						const items = await defaultCreateSitemapItems(rest);
						const siteBase = new URL(rest.siteConfig.baseUrl, rest.siteConfig.url);
						const absoluteUrl = sitePath => new URL(sitePath.replace(/^\//, ''), siteBase).href;
						const videosByUrl = new Map(readWatchVideos(__dirname).map(video => [absoluteUrl(video.watchPath), video]));
						return items.map((item) => {
							const video = videosByUrl.get(item.url);
							if (video) {
								return {...item, video: [{
									title: video.metadata.name,
									description: video.metadata.description,
									thumbnail_loc: absoluteUrl(video.poster),
									content_loc: absoluteUrl(video.source),
								}]};
							}
							if (item.url === 'https://docs.phcode.dev/') {
								return {...item, priority: 1.0, changefreq: 'weekly'};
							}
							if (item.url.includes('/blog/') && !item.url.includes('/blog/tags/')) {
								return {...item, priority: 0.7, changefreq: 'monthly'};
							}
							if (item.url.includes('/docs/')) {
								return {...item, priority: 0.6};
							}
							return item;
						});
					},
				},

				docs: {
					sidebarPath: "./sidebars.js",
					// below 3 lines are to enable math formula
					// https://docusaurus.io/docs/markdown-features/math-equations
					path: "docs",
					remarkPlugins: [remarkMath],
					rehypePlugins: [rehypeKatex, searchTabHeadings],
					// Please change this to your repo.
					// Remove this to remove the "edit this page" links.
					editUrl: "https://github.com/phcode-dev/docs/blob/main/"
				},
				blog: {
					blogTitle: "Phoenix Code Blog",
					blogDescription: "Read Phoenix Code release notes and follow practical guides to editing HTML, styling pages with CSS and working with images and PDFs.",
					// Keep posts with identical dates on stable archive pages across builds.
					processBlogPosts({blogPosts}) {
						return [...blogPosts].sort((a, b) =>
							b.metadata.date.getTime() - a.metadata.date.getTime() ||
							a.metadata.permalink.localeCompare(b.metadata.permalink, "en")
						);
					},
					rehypePlugins: [searchTabHeadings],
					showReadingTime: true,
					blogSidebarCount: 'ALL',
					// Please change this to your repo.
					// Remove this to remove the "edit this page" links.
					editUrl: "https://github.com/phcode-dev/docs/blob/main/"
				},
				theme: {
					customCss: "./src/css/custom.css"
				}
			})
		]
	],
	plugins: [
		"@docsearch/docusaurus-adapter",
		"./plugins/search-tabs",
		"./plugins/tutorial-icons",
		["./plugins/tutorial-media", {
			publish: process.env.PHCODE_PUBLISH_TUTORIAL_VIDEOS === "1",
			publicationsFile: process.env.PHCODE_VIDEO_PUBLICATIONS_FILE,
		}],
		"./plugins/llms-txt",
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "api",
				path: "api",
				routeBasePath: "api",
				rehypePlugins: [searchTabHeadings, apiAnchors],
				sidebarPath: "./sidebars.js"
				// ... other options
			}
		],
		[
			"@docusaurus/plugin-client-redirects",
			{
				redirects: [
					...appLinks,
					{ from: ['/api', '/api/intro'], to: '/api/getting-started' },
					{ from: '/api/writing-ext-themes', to: '/api/getting-started#documentation-structure' },
					{ from: '/api/creating-extensionss', to: '/api/creating-extensions' },
					{ from: '/docs', to: '/docs/what-is-phoenix-code' },
					{ from: '/docs/pro', to: '/docs/what-is-phoenix-code#free-vs-pro' },
					{ from: '/docs/install/windows', to: '/docs/intro#windows--macos' },
					{ from: '/docs/keyboard-shortcuts', to: '/docs/Features/keyboard-shortcuts' },
					{ from: '/docs/features/code', to: '/docs/Features/Code Intelligence' },
					{ from: '/docs/Features/themes', to: '/docs/customizing-editor#themes' },
					{
						from: ['/docs/features/live', '/docs/Features/live-preview', '/docs/Features/Live Preview/live-preview'],
						to: '/docs/Features/Live Preview',
					},
					{ from: '/docs/Features/recent-files', to: '/docs/file-management#recent-files' },
					{ from: '/docs/Features/editor-rulers', to: '/docs/customizing-editor#editor-rulers' },
					{
						from: ['/docs/live-preview-settings', '/docs/Features/live-preview-settings'],
						to: '/docs/Features/Live Preview/live-preview-settings',
					},
					{ from: '/docs/Linux', to: '/docs/intro#linux' },
					{ from: '/docs/Features/Live Preview/markdown-live-preview', to: '/docs/Pro Features/markdown-editor' },
				],
				createRedirects(existingPath) {
					if (existingPath !== '/') {
						return [existingPath + '/'];
					}
					return [];
				},
			}
		]
	],
	themeConfig:
		/** @type {import('@docusaurus/preset-classic').ThemeConfig} */
		({
			metadata: [
				{name: 'twitter:card', content: 'summary_large_image'},
				{name: 'twitter:site', content: '@phcodedev'},
				{property: 'og:site_name', content: 'Phoenix Code'},
			],
			docsearch: {
				// The application ID provided by Algolia
				appId: "8DZVLXVEPA",
				// Public API key: it is safe to commit it
				apiKey: "0c73a640624ba54f777a5491ee884aa3",
				indices: [{
					name: "phcode",
					searchParameters: {
						// Match the task in questions such as "How do I run Python?".
						removeStopWords: ["en"],
						// Share the same match markers in the popup and on the results page.
						highlightPreTag: "<mark>",
						highlightPostTag: "</mark>",
						// Keep "Find in Files" competitive with joined API names.
						minProximity: 2,
						// Rank all matched words, so an H1's partial match cannot dominate an exact section match.
						attributeCriteriaComputedBy: "sum",
					},
				}],
				// The crawler does not emit Docusaurus language/version facets.
				contextualSearch: false,
				// Measure which results readers select, in the modal and full search page.
				insights: true,
				askAi: {
					agentId: "d43f2205-8075-439d-822b-b3825b74cb49",
					// The agent's static search tool selects markdown-index.
				}
			},
			// Replace with your project's social card
			image: "img/socialcard.png",
			docs: {
				sidebar: {
					hideable: true
				}
			},
			navbar: {
				title: "Phoenix Code",
				logo: {
					alt: "Phoenix Code",
					src: "img/logo.svg"
				},
				items: [
					{
						type: "docSidebar",
						sidebarId: "tutorialSidebar",
						position: "left",
						label: "Docs"
					},

					{to: '/api/getting-started', label: 'API', position: 'left'},

					{ to: "/videos", label: "Videos", position: "left" },
					{ to: "/blog", label: "Blog", position: "left" },
					{
						href: "https://phcode.dev/",
						label: "Download",
						position: "left"
					},
					{
						href: "https://github.com/phcode-dev/",
						label: "GitHub",
						position: "right"
					}
				]
			},
			footer: {
				style: "dark",
				links: [
					{
						title: "Docs",
						items: [
							{
								label: "Docs",
								to: "/docs/what-is-phoenix-code"
							},

							{
							 label: 'API',
							 to: '/api/getting-started',
							},
						]
					},
					{
						title: "Community",
						items: [
							{
								label: "Discord",
								href: "https://discord.gg/rBpTBPttca"
							},
							{
								label: "reddit",
								href: "https://www.reddit.com/r/brackets/"
							},
							{
								label: "X",
								href: "https://x.com/phcodedev"
							},
							{
								label: "YouTube",
								href: "https://www.youtube.com/channel/UCNK2a8DKqPQQe3GlfTk-RHg"
							}
						]
					},
					{
						title: "More",
						items: [
							{
								label: "Blog",
								to: "/blog"
							},
							{
								label: "GitHub",
								href: "https://github.com/phcode-dev/"
							},
							{
								label: "Credits",
								href: "https://github.com/phcode-dev/docs/blob/main/CREDITS.md"
							}
						]
					}
				],
				copyright: `Copyright © ${new Date().getFullYear()} core.ai scientific technologies private limited`
			},
			prism: {
				additionalLanguages: ["scss", "bash"],
				theme: prismThemes.github,
				darkTheme: prismThemes.dracula
			}
		})
};

export default config;

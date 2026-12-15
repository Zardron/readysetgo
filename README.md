# Ready Set Go Dubai

![The illustrated jungle homepage and four play zones](docs/homepage-preview.webp)

[View the mobile homepage](docs/mobile-homepage-preview.webp)

Run `npm run dev` with Node.js 20 or newer and open http://localhost:5173. Run `npm run build` to generate the production site in `dist/`. No package installation is required.

The page content and local business data are in `src/build.mjs`. Styles and interactions are in `src/style.css` and `src/site.js`. Rebuild after editing.

## Publishing

Serve the generated pages at the root of readysetgo.ae with directory indexes enabled. Set the hosting platform’s missing-page response to serve `404.html` with HTTP status 404. Keep the existing WordPress privacy policy and park waiver routes, including the waiver form’s submission backend, available on the same domain. The static build links to those existing services. If using a staging domain, keep staging out of search indexes.

The birthday CTA uses the park’s existing birthday enquiry form. The general admission page lists prices and links to the park by phone. Saturday opening times differ between the original homepage and contact page, so the new site lists the Saturday closing time and links visitors to the park to confirm opening.

## Audit and media

See [the business and website audit](BUSINESS-AUDIT.md) for the local venue comparison, UAE search estimates, page inventory and verification results. Visitors can switch between three illustrated park experiences. The artwork and generation prompts are documented in [the artwork notes](ARTWORK.md). The park film and venue photo gallery open together from the homepage. Responsive park photos use locally hosted WebP files and the dimensions in `src/image-widths.json`.

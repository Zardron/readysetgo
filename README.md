# Ready Set Go Dubai

![The illustrated jungle homepage and four play zones](docs/homepage-preview.webp)

[View the mobile homepage](docs/mobile-homepage-preview.webp) · [Watch the mobile menu open](docs/mobile-menu-preview.webp) · [Desktop footer](docs/footer-preview.webp) · [Mobile footer](docs/mobile-footer-preview.webp)

Run `npm run dev` with Node.js 20 or newer and open http://localhost:5173. Run `npm run build` to generate the production site in `dist/`. No package installation is required.

The page generator and local business data are in `src/build.mjs`. Visitor planning sections for the main park pages are in `src/park-sections.mjs`, and the family guides are in `src/family-guides.mjs`. Admission comparisons and the ticket estimator use prices from `src/admission.mjs`. The Jungle Café dishes and prices are in `src/cafe-menu.mjs`. Styles and interactions are in `src/style.css` and `src/site.js`. Rebuild after editing.

## Publishing

Serve the generated pages at the root of readysetgo.ae with directory indexes enabled. Set the hosting platform’s missing-page response to serve `404.html` with HTTP status 404. Keep the existing WordPress privacy policy and park waiver routes, including the waiver form’s submission backend, available on the same domain. The static build links to those existing services. If using a staging domain, keep staging out of search indexes.

The birthday page links to the park’s enquiry form. Each setting in `src/party-rooms.mjs` has a detail page with venue photos and a WhatsApp link that fills in the setting name. The general admission page lists prices and links to the park by phone. The opening-hours card and local business structured data share the weekly schedule in `src/build.mjs`.

## Audit and media

See [the business and website audit](BUSINESS-AUDIT.md) for the local venue comparison, UAE search estimates, page inventory and verification results. Visitors can switch between three illustrated park experiences. The artwork and generation prompts are documented in [the artwork notes](ARTWORK.md). Responsive park photos use locally hosted WebP files and the dimensions in `src/image-widths.json`.

The homepage tour opens alongside the venue photo gallery. Its on-demand MP4 keeps the original portrait framing and 29.97 fps at 1080 × 1920. The video and poster both come from the park’s 2160 × 3840 master. [Original park film](https://readysetgo.ae/wp-content/uploads/2023/11/READY-SET-GO_f.mp4)

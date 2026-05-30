import { c as createComponent, r as renderTemplate, m as maybeRenderHead, d as addAttribute, b as createAstro, a as renderComponent } from '../chunks/astro/server_DRax_9NM.mjs';
import 'kleur/colors';
import { g as getCollection, $ as $$Layout } from '../chunks/Layout_67UTrsNQ.mjs';
import '@astrojs/internal-helpers/path';
import { $ as $$Image } from '../chunks/_astro_assets_B_UoL0T3.mjs';
import 'clsx';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro$2 = createAstro();
const $$Button = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Button;
  const { text, href } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a class="btn"${addAttribute(href, "href")}${addAttribute(text, "arial-label")}>${text}</a>`;
}, "D:/work/projects/portfolio-website/src/components/Button.astro", void 0);

const Person1 = new Proxy({"src":"/_astro/person-1.DHmgdEDE.jpg","width":1920,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "D:/work/projects/portfolio-website/src/assets/person-1.jpg";
							}
							
							return target[name];
						}
					});

const $$Astro$1 = createAstro();
const $$About = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$About;
  return renderTemplate`${maybeRenderHead()}<section id="about me" class="about pt-section" data-astro-cid-gqmbxsao> <div class="container" data-astro-cid-gqmbxsao> <div class="grid" data-astro-cid-gqmbxsao> <div class="about__content" data-astro-cid-gqmbxsao> <h2 data-astro-cid-gqmbxsao>About me</h2> <p data-astro-cid-gqmbxsao>
Hi, I'm Muskan, a Frontend Web Developer passionate about creating
          modern, responsive, and user-friendly web experiences. I specialize in
          React, Next.js, Astro, Tailwind CSS, JavaScript, HTML, CSS, and Shadcn
          UI, with experience building fast and visually appealing websites. I
          also use GSAP to create smooth animations and interactive user
          interfaces that enhance the overall user experience.
</p> ${renderComponent($$result, "Button", $$Button, { "text": "Discover more", "href": "/", "data-astro-cid-gqmbxsao": true })} </div> <div class="about__image" data-astro-cid-gqmbxsao> ${renderComponent($$result, "Image", $$Image, { "src": Person1, "alt": "Person 1", "data-astro-cid-gqmbxsao": true })} </div> </div> </div> </section> `;
}, "D:/work/projects/portfolio-website/src/sections/About.astro", void 0);

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="hero" id="home" data-astro-cid-shwxrd6l> <div class="container" data-astro-cid-shwxrd6l> <div class="hero__conten" data-astro-cid-shwxrd6l> <h1 data-astro-cid-shwxrd6l>Dynamic <span data-astro-cid-shwxrd6l>Logo Design</span> for your Brand</h1> ${renderComponent($$result, "Button", $$Button, { "text": "Explore works", "href": "#work", "data-astro-cid-shwxrd6l": true })} </div> </div> </section> `;
}, "D:/work/projects/portfolio-website/src/sections/Hero.astro", void 0);

const $$Astro = createAstro();
const $$ProjectListing = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ProjectListing;
  const { project } = Astro2.props;
  const { title, mainImage, client, work } = project.data;
  return renderTemplate`${maybeRenderHead()}<article class="project" data-astro-cid-zijaaq2m> <a class="image"${addAttribute(`/project/${project.id}`, "href")}${addAttribute(title, "aria-label")} data-astro-cid-zijaaq2m> ${renderComponent($$result, "Image", $$Image, { "width": 500, "height": 500, "src": mainImage, "alt": title, "data-astro-cid-zijaaq2m": true })} </a> <a${addAttribute(`/project/${project.id}`, "href")} class="title"${addAttribute(title, "aria-label")} data-astro-cid-zijaaq2m> <h3 data-astro-cid-zijaaq2m>${title}</h3> </a> <div class="details" data-astro-cid-zijaaq2m> <div class="flex" data-astro-cid-zijaaq2m> <p data-astro-cid-zijaaq2m>Client:</p> <span data-astro-cid-zijaaq2m>${client}</span> </div> <div class="flex" data-astro-cid-zijaaq2m> <p data-astro-cid-zijaaq2m>Work:</p> <span data-astro-cid-zijaaq2m>${work}</span> </div> </div> </article> `;
}, "D:/work/projects/portfolio-website/src/components/ProjectListing.astro", void 0);

const $$Projects = createComponent(async ($$result, $$props, $$slots) => {
  const projects = await getCollection("projects");
  return renderTemplate`${maybeRenderHead()}<section id="my work" class="pt-section" data-astro-cid-h4owfnww> <div class="container" data-astro-cid-h4owfnww> <h2 data-astro-cid-h4owfnww>My projects Highlight</h2> <div class="grid" data-astro-cid-h4owfnww> ${projects.map((project) => renderTemplate`${renderComponent($$result, "ProjectListing", $$ProjectListing, { "project": project, "data-astro-cid-h4owfnww": true })}`)} </div> </div> </section> `;
}, "D:/work/projects/portfolio-website/src/sections/Projects.astro", void 0);

const Person2 = new Proxy({"src":"/_astro/person-2.Ck-0ZC6P.jpg","width":1920,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "D:/work/projects/portfolio-website/src/assets/person-2.jpg";
							}
							
							return target[name];
						}
					});

const $$Testimonial = createComponent(($$result, $$props, $$slots) => {
  const testimonialData = [
    {
      name: "Jessica M",
      rating: 5,
      handle: "@jessicam",
      image: Person1,
      description: "Working with Aaronn was an absolute pleasure! He took my vague ideas and transformed them into a stunning logo that perfectly represents my brand."
    },
    {
      name: "Liam K",
      rating: 5,
      handle: "@iamliamk",
      image: Person2,
      description: "I had been struggling to find a designer who could capture my brand's essence until I met Aaronn. His design was exactly what I was looking for."
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section class="pt-section" data-astro-cid-3egaok7v> <div class="container" data-astro-cid-3egaok7v> <h2 data-astro-cid-3egaok7v>What People Are Saying</h2> <div class="content" data-astro-cid-3egaok7v> ${testimonialData.map((data) => renderTemplate`<div class="testimonial" data-astro-cid-3egaok7v> <div class="rating"${addAttribute(`${data.rating} stars`, "aria-label")} data-astro-cid-3egaok7v> ${Array(data.rating).fill(0).map((_) => renderTemplate`<i class="fas fa-star"${addAttribute({ color: "var(--primary-clr-400)" }, "style")} data-astro-cid-3egaok7v></i>`)} </div> <p class="description" data-astro-cid-3egaok7v>${data.description}</p> <div class="person" data-astro-cid-3egaok7v> ${renderComponent($$result, "Image", $$Image, { "width": 500, "height": 500, "src": data.image, "alt": data.name, "data-astro-cid-3egaok7v": true })} <div class="name" data-astro-cid-3egaok7v> <h4 data-astro-cid-3egaok7v>${data.name}</h4> <p data-astro-cid-3egaok7v>${data.handle}</p> </div> </div> </div>`)} </div> </div> </section> `;
}, "D:/work/projects/portfolio-website/src/sections/Testimonial.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {}, { "default": ($$result2) => renderTemplate`  ${renderComponent($$result2, "Hero", $$Hero, {})}  ${renderComponent($$result2, "About", $$About, {})}  ${renderComponent($$result2, "Projects", $$Projects, {})}  ${renderComponent($$result2, "Testimonial", $$Testimonial, {})} ` })}`;
}, "D:/work/projects/portfolio-website/src/pages/index.astro", void 0);

const $$file = "D:/work/projects/portfolio-website/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

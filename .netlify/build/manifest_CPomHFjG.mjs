import '@astrojs/internal-helpers/path';
import 'cookie';
import 'kleur/colors';
import 'es-module-lexer';
import { j as decodeKey } from './chunks/astro/server_DRax_9NM.mjs';
import 'clsx';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = (_, next) => next();

const codeToStatusMap = {
  // Implemented from tRPC error code table
  // https://trpc.io/docs/server/error-handling#error-codes
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TIMEOUT: 405,
  CONFLICT: 409,
  PRECONDITION_FAILED: 412,
  PAYLOAD_TOO_LARGE: 413,
  UNSUPPORTED_MEDIA_TYPE: 415,
  UNPROCESSABLE_CONTENT: 422,
  TOO_MANY_REQUESTS: 429,
  CLIENT_CLOSED_REQUEST: 499,
  INTERNAL_SERVER_ERROR: 500
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///D:/work/projects/portfolio-website/","adapterName":"@astrojs/netlify","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/hoisted.2daoxv0f.js"}],"styles":[{"type":"external","src":"/_astro/index.B0ea2EAt.css"},{"type":"inline","content":"h2[data-astro-cid-gqmbxsao]{margin-bottom:1rem}.about__content[data-astro-cid-gqmbxsao]{margin-bottom:2rem;text-align:center}.about__content[data-astro-cid-gqmbxsao] p[data-astro-cid-gqmbxsao]{margin-bottom:2rem}.about__image[data-astro-cid-gqmbxsao]{position:relative}.about__image[data-astro-cid-gqmbxsao]:before{content:\"\";position:absolute;top:50%;transform:translateY(-50%);left:-.5rem;width:25px;height:100px;border:1.5px solid var(--secondary-clr-100);border-radius:5rem}.about__image[data-astro-cid-gqmbxsao]:after{content:\"\";position:absolute;top:-2.5rem;right:2rem;width:20px;height:80px;border:1.5px solid var(--secondary-clr-100);border-radius:5rem;rotate:90deg}.about__image[data-astro-cid-gqmbxsao] img[data-astro-cid-gqmbxsao]{border-radius:.5rem}@media (min-width: 768px){h2[data-astro-cid-gqmbxsao],.about__content[data-astro-cid-gqmbxsao]{text-align:left}.about__content[data-astro-cid-gqmbxsao] p[data-astro-cid-gqmbxsao]{font-size:1.1rem}.grid[data-astro-cid-gqmbxsao]{display:grid;grid-template-columns:repeat(2,1fr);gap:4rem;place-items:center}}.hero[data-astro-cid-shwxrd6l]{height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;background:url(/_astro/hero-bg.M62GMqpQ.png);background-position:left;background-repeat:no-repeat;background-size:cover}.hero__content[data-astro-cid-shwxrd6l]{max-width:800px;margin-inline:auto}h1[data-astro-cid-shwxrd6l]{font-size:2.5rem;line-height:1.3;margin-bottom:1rem}span[data-astro-cid-shwxrd6l]{color:var(--primary-clr-400)}@media (min-width: 768px){h1[data-astro-cid-shwxrd6l]{font-size:3.5rem}}.project[data-astro-cid-zijaaq2m]:not(:last-child){margin-bottom:3rem}.image[data-astro-cid-zijaaq2m]{width:100%}img[data-astro-cid-zijaaq2m]{margin-bottom:1.5rem;border-radius:.5rem;width:100%}.title[data-astro-cid-zijaaq2m]{position:relative;color:var(--secondary-clr-100);margin-bottom:1rem;font-size:1.25rem;transition:color .3s ease-in-out}.title[data-astro-cid-zijaaq2m]:after{content:\"\";position:absolute;top:0;right:0;width:100px;height:4px;border-radius:.4rem;background-color:var(--primary-clr-400);transition:transform .3s ease-in-out}.title[data-astro-cid-zijaaq2m]:hover{color:var(--primary-clr-400)}.title[data-astro-cid-zijaaq2m]:hover:after{transform:translateY(-4px)}.flex[data-astro-cid-zijaaq2m]{display:flex;align-items:center;gap:1rem}.flex[data-astro-cid-zijaaq2m]:not(:last-child){margin-bottom:.5rem}.details[data-astro-cid-zijaaq2m] p[data-astro-cid-zijaaq2m]{color:var(--secondary-clr-300)}@media (min-width: 768px){.grid[data-astro-cid-h4owfnww]{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}}section[data-astro-cid-3egaok7v]{margin-bottom:7rem}.content[data-astro-cid-3egaok7v]{background-color:var(--secondary-clr-400);padding:2rem;border-radius:1rem;position:relative}.content[data-astro-cid-3egaok7v]:after{content:\"\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:95%;height:2px;background-color:var(--secondary-clr-300)}.rating[data-astro-cid-3egaok7v]{margin-bottom:1rem}.rating[data-astro-cid-3egaok7v] i[data-astro-cid-3egaok7v]{margin-right:.3rem}.testimonial[data-astro-cid-3egaok7v]:not(:last-child){margin-bottom:2.5rem}.description[data-astro-cid-3egaok7v]{margin-bottom:1rem;font-weight:500;font-size:1.1rem;line-height:1.6}img[data-astro-cid-3egaok7v]{--size: 40px;width:var(--size);height:var(--size);object-fit:cover;border-radius:50%}.person[data-astro-cid-3egaok7v]{display:flex;align-items:center;gap:.5rem}.name[data-astro-cid-3egaok7v] p[data-astro-cid-3egaok7v]{color:var(--secondary-clr-200)}@media (min-width: 768px){.content[data-astro-cid-3egaok7v]{display:grid;grid-template-columns:repeat(2,1fr);gap:3rem;padding:4rem 2.5rem}.content[data-astro-cid-3egaok7v]:after{height:85%;width:2px}.testimonial[data-astro-cid-3egaok7v]:not(:last-child){margin-bottom:0}}\n"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["\u0000astro:content",{"propagation":"in-tree","containsHead":false}],["D:/work/projects/portfolio-website/src/pages/project/[id].astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/project/[id]@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astrojs-ssr-virtual-entry",{"propagation":"in-tree","containsHead":false}],["D:/work/projects/portfolio-website/src/sections/Projects.astro",{"propagation":"in-tree","containsHead":false}],["D:/work/projects/portfolio-website/src/pages/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/index@_@astro",{"propagation":"in-tree","containsHead":false}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(o,t)=>{let i=async()=>{await(await o())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var s=(i,t)=>{let a=async()=>{await(await i())()};if(t.value){let e=matchMedia(t.value);e.matches?a():e.addEventListener(\"change\",a,{once:!0})}};(self.Astro||(self.Astro={})).media=s;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var l=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let a of e)if(a.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=l;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astro-page:src/pages/project/[id]@_@astro":"pages/project/_id_.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_CPomHFjG.mjs","D:/work/projects/portfolio-website/node_modules/@astrojs/react/vnode-children.js":"chunks/vnode-children_BkR_XoPb.mjs","D:/work/projects/portfolio-website/src/content/projects/project-1.json?astroDataCollectionEntry=true":"chunks/project-1_CYxZUG5k.mjs","D:/work/projects/portfolio-website/src/content/projects/project-2.json?astroDataCollectionEntry=true":"chunks/project-2_9ZlsJDhQ.mjs","D:/work/projects/portfolio-website/src/content/projects/project-3.json?astroDataCollectionEntry=true":"chunks/project-3_sab0iOuB.mjs","D:/work/projects/portfolio-website/src/content/projects/project-4.json?astroDataCollectionEntry=true":"chunks/project-4_CzZI7EgQ.mjs","\u0000astro:asset-imports":"chunks/_astro_asset-imports_D9aVaOQr.mjs","\u0000astro:data-layer-content":"chunks/_astro_data-layer-content_BcEe_9wP.mjs","D:/work/projects/portfolio-website/src/components/Header":"_astro/Header.D6Lf2ios.js","@astrojs/react/client.js":"_astro/client.BIGLHmRd.js","/astro/hoisted.js?q=0":"_astro/hoisted.2daoxv0f.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/poppins-latin-ext-400-normal.CIpeJEZw.woff2","/_astro/poppins-latin-400-normal.cpxAROuN.woff2","/_astro/poppins-latin-400-normal.BOb3E3N0.woff","/_astro/poppins-latin-ext-400-normal.Ce_uWq1Z.woff","/_astro/hero-bg.M62GMqpQ.png","/_astro/person-1.DHmgdEDE.jpg","/_astro/person-2.Ck-0ZC6P.jpg","/_astro/project-3.QM6zHsa8.jpg","/_astro/project-1.BP2cUBQn.jpg","/_astro/project-2.KgPDL17s.jpg","/_astro/project-4.BZTcOaC4.jpg","/_astro/index.B0ea2EAt.css","/favicon.svg","/logo.png","/_astro/client.BIGLHmRd.js","/_astro/Header.D6Lf2ios.js","/_astro/hoisted.2daoxv0f.js","/_astro/index.DhYZZe0J.js"],"buildFormat":"directory","checkOrigin":false,"serverIslandNameMap":[],"key":"keDFa+WbGZsXoj0yUgbGnoK7lsbPvxYgbohoRhiytp8=","experimentalEnvGetSecretEnabled":false});

export { manifest };

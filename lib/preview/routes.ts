/** The platform's request handlers, matched by path. */
// handlers type their own params; never lets every one of them fit
type Handler = (req: Request, ctx: { params: Promise<never> }) => Promise<Response>;
export interface RouteEntry { re: RegExp; keys: string[]; load: () => Promise<{ GET?: Handler; POST?: Handler }> }
export const ROUTES: RouteEntry[] = [
  { re: /^\/api\/admin\/deal-value\/([^\/]+)$/, keys: ["id"], load: () => import('./api/admin-deal-value-id') },
  { re: /^\/api\/admin\/lab$/, keys: [], load: () => import('./api/admin-lab') },
  { re: /^\/api\/admin\/match\/([^\/]+)$/, keys: ["opp"], load: () => import('./api/admin-match-opp') },
  { re: /^\/api\/admin\/publish\/([^\/]+)$/, keys: ["code"], load: () => import('./api/admin-publish-code') },
  { re: /^\/api\/admin\/team\/([^\/]+)\/([^\/]+)$/, keys: ["id","action"], load: () => import('./api/admin-team-id-action') },
  { re: /^\/api\/admin\/verify\/([^\/]+)$/, keys: ["code"], load: () => import('./api/admin-verify-code') },
  { re: /^\/api\/device$/, keys: [], load: () => import('./api/device') },
  { re: /^\/api\/faq$/, keys: [], load: () => import('./api/faq') },
  { re: /^\/api\/interests\/([^\/]+)\/([^\/]+)$/, keys: ["id","action"], load: () => import('./api/interests-id-action') },
  { re: /^\/api\/interests$/, keys: [], load: () => import('./api/interests') },
  { re: /^\/api\/lang$/, keys: [], load: () => import('./api/lang') },
  { re: /^\/api\/offers$/, keys: [], load: () => import('./api/offers') },
  { re: /^\/api\/opportunities\/([^\/]+)$/, keys: ["code"], load: () => import('./api/opportunities-code') },
  { re: /^\/api\/submissions\/([^\/]+)\/request$/, keys: ["code"], load: () => import('./api/submissions-code-request') },
  { re: /^\/api\/submissions$/, keys: [], load: () => import('./api/submissions') },
];

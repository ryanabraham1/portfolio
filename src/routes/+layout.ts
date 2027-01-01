// Every page is static, so build them ahead of time instead of rendering in the Cloudflare worker.
export const prerender = true;

export function load({ url }) {
	return {
		url: url.pathname
	};
}

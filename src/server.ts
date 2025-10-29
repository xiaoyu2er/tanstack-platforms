// src/server.ts
import handler from '@tanstack/react-start/server-entry'
import { getSubDomain } from './lib/domain';
import { rootDomain } from './lib/utils';

export default {
  fetch(request: Request) {
    const subdomain = getSubDomain(request);
    console.log('subdomain', subdomain)
    const url = new URL(request.url);
    console.log('url', url.pathname, 'subdomain', subdomain)
    if(subdomain && url.pathname === '/') {
        url.host = rootDomain;
        url.pathname = `/subdomain/${subdomain}`;
        const newRequest = new Request(url.toString(), request);
        console.log(request.url,'-> newRequest', newRequest)
        // TODO: as soon as hydration occurs, the it rerenders the index page. We need to find a way to redirect to the subdomain page without reloading the page.
        return handler.fetch(newRequest);
    }
    return handler.fetch(request)
  },
}
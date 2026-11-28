# Network notes

Status codes I found in the DevTools Network tab that weren't 200.

| Site | Request | Status | What I think it means |
| --- | --- | --- | --- |
| A news site | An image I'd loaded before | 304 Not Modified | The server says my saved copy is still current, so the browser reused it instead of downloading it again. |
| A shopping site | The address without "www" | 301 Moved Permanently | A redirect. The browser was sent to the "www" address instead. |
| A recipe site | A made-up page path | 404 Not Found | That page doesn't exist on the server. |

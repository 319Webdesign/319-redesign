const html = await fetch("http://127.0.0.1:3020/design-system").then((r) => r.text());
const robots = html.match(/name="robots" content="([^"]+)"/)?.[1] ?? null;
console.log(JSON.stringify({ robots, title: html.match(/<title>([^<]+)/)?.[1] ?? null }));

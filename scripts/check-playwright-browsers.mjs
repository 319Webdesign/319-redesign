import { chromium, firefox, webkit } from "playwright";

async function tryLaunch(name, launcher) {
  try {
    const browser = await launcher.launch({ headless: true });
    await browser.close();
    console.log(`${name}: OK`);
  } catch (error) {
    console.log(`${name}: FAIL ${error instanceof Error ? error.message.split("\n")[0] : error}`);
  }
}

await tryLaunch("chromium", chromium);
await tryLaunch("firefox", firefox);
await tryLaunch("webkit", webkit);

"""Exercise the Facility page's user-controlled video loading in the running app."""
import asyncio
import unittest
from playwright.async_api import async_playwright, expect

class FacilityVideoTests(unittest.TestCase):
    def test_players_load_only_after_click_and_only_one_remains(self):
        asyncio.run(self.check_players())

    async def check_players(self):
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            page = await browser.new_page(viewport={"width": 1280, "height": 1800})
            requests = []
            page.on("request", lambda r: requests.append(r.url))
            try:
                await page.goto("http://localhost:8080/facility", wait_until="domcontentloaded")
                await expect(page.get_by_role("button", name="Play Leather Cutting & Pattern Preparation", exact=True)).to_be_visible()
                await expect(page.locator("iframe")).to_have_count(0)
                self.assertFalse(any("player.vimeo.com" in url for url in requests))
                for title, video_id in [
                    ("Leather Cutting & Pattern Preparation", "1257051134"),
                    ("Motorcycle Glove Machine Processing & Assembly", "1257052055"),
                ]:
                    await page.get_by_role("button", name="Play " + title, exact=True).click()
                    await expect(page.locator("iframe")).to_have_count(1)
                    await expect(page.get_by_test_id("video-" + video_id)).to_have_attribute(
                        "src", f"https://player.vimeo.com/video/{video_id}?title=0&byline=0&portrait=0&autopause=1&dnt=1")
            except Exception:
                print(await page.locator("body").aria_snapshot())
                raise
            finally:
                await browser.close()

if __name__ == "__main__":
    unittest.main()

"""Run with Python Playwright and Chromium against a preview or deployed site."""
from playwright.sync_api import sync_playwright
import shutil, sys

base = (sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3000').rstrip('/')+'/'
sizes = [(320,568),(360,800),(375,667),(390,844),(430,932),(667,375),
         (768,1024),(844,390),(1024,768),(1440,900)]
errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(reduced_motion='reduce',is_mobile=True,has_touch=True)
    page.on('pageerror', lambda error: errors.append(str(error)))
    for lang in ['', 'en/', 'ar/', 'es/']:
        for path in ['', 'gallery/', 'faq/', 'contact/', 'treatments/', 'about/']:
            url = base+lang+path
            assert page.goto(url,wait_until='domcontentloaded').ok, url
            page.evaluate('document.fonts.ready')
            for w,h in sizes:
                page.set_viewport_size(dict(width=w,height=h))
                failure = page.evaluate("""() => {
                  const rect=s=>document.querySelector(s).getBoundingClientRect()
                  const clipped=s=>rect(s).left < -2 || rect(s).right > innerWidth+2
                  return document.body.scrollWidth>innerWidth || clipped('h1') ||
                    clipped('.utilities') || (document.querySelector('.hero') &&
                    rect('.center').bottom>rect('.controls').top)
                }""")
                if failure:
                    errors.append((url,w,h))
    browser.close()
assert not errors, errors
print('Passed',24*len(sizes),'responsive layouts')

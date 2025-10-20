
// TODO: try removing the "Element" from the imports
import type { Cheerio, Element } from 'cheerio' with { 'resolution-mode': 'require' };
import { createPlaywrightRouter } from 'crawlee';

export const router = createPlaywrightRouter();

function printLinks(links: Cheerio<Element>) {
    links.each((_, link) => {
        const {href} = link.attribs;
        if (href) {
            console.log(href);
        }
    })
}

router.addDefaultHandler(async ({ log, parseWithCheerio }) => {
    log.info(`enqueueing new URLs`);
    const $ = await parseWithCheerio();
    const links = $('body').find('a');
    printLinks(links);
});

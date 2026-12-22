When we tried this English form in Chrome, it answered in French. We had left **Full name** blank. Where did the French come from?

## Origins & context {#origins-context-1}

In May 2016 [Katherine Arcement reported on Web Brutalism](https://www.washingtonpost.com/news/the-intersect/wp/2016/05/09/the-hottest-trend-in-web-design-is-intentionally-ugly-unusable-sites/) for The Washington Post. Pascal Deville had started his collection, Brutalist Websites, in 2014. One question on the site asks which text editor the designer used.

[Nathaniel Smith’s answers about tilde.town](https://brutalistwebsites.com/tilde.town/) mention both vim and Emacs. He also explains why he arranged his columns in a table. He wanted the page to look right in [w3m](https://manpages.debian.org/trixie/w3m/w3m.1.en.html), a browser that can display tables in a terminal and ignores style sheets altogether.

## Philosophy {#philosophy-2}

Imagine reading a newspaper in a terminal. The biggest headline on the front page comes out the same size as the date. How would you know which story the editor wanted you to read first? Our editor has the modest advantage of two digits, **01**.

## Visual grammar {#visual-grammar-3}

On [Pulse](../showroom/pulse-web-brutalism.html), a strip of blue links between black rules gives you the whole contents in three words and three numbers. Follow **02 Energy**. The same number and word are waiting above the meter. Take away the blue, the underlines and the rules and you could still match the two by number.

## Interaction grammar {#interaction-grammar-4}

Try the empty field in **02 Form validation** in the [Design System](../showroom/system-web-brutalism.html). The name Ada Lovelace is already visible. It’s a suggestion. The first letter you type will wipe it out.

Submit the empty field and the browser supplies [a message in its own language](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/validationMessage). Type **Jo** and submit again. “Valid form submitted.” That sentence comes from the specimen.

## Digital translation {#digital-translation-5}

[The Daily](../showroom/daily-web-brutalism.html) prints each headline twice. On our desktop screen “The quiet return of the printed journal” ran to six lines in the narrow blue index. A few inches to the right, in much larger type, it fitted on one. Follow the small title to reach the big one. Follow the big one to read the story.

In [Archive](../showroom/archive-web-brutalism.html) the blue underlined titles open records. **03 Record**, also blue and underlined, takes you to the place where a record would appear, even if you haven’t picked one yet.

## Strengths & limitations {#strengths-limitations-6}

A localised prompt is a pleasant surprise on a form with one field. On a long form you might want a list of everything that needs attention. The [GOV.UK Design System](https://design-system.service.gov.uk/components/error-summary/) asks for just such a list at the top of the page, with a link to each field that needs correcting. A second table of contents, written for one reader.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Neo-Brutalism](brutal.html) — [compare the prominence of the search input](../laboratory.html?app=archive&left=web-brutalism&right=brutal).
- [Flat Design](flat.html) — [identify the controls for filtering stories](../laboratory.html?app=daily&left=web-brutalism&right=flat).

## References & further reading {#references-amp-further-reading-10}

- [Katherine Arcement, The Washington Post — The hottest trend in Web design is making intentionally ugly, difficult sites, 9 May 2016](https://www.washingtonpost.com/news/the-intersect/wp/2016/05/09/the-hottest-trend-in-web-design-is-intentionally-ugly-unusable-sites/)
- [Brutalist Websites — Nathaniel Smith on tilde.town](https://brutalistwebsites.com/tilde.town/)
- [Debian manual pages — w3m, text-based web browser](https://manpages.debian.org/trixie/w3m/w3m.1.en.html)
- [MDN — HTMLInputElement.validationMessage](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/validationMessage)
- [GOV.UK Design System — Error summary](https://design-system.service.gov.uk/components/error-summary/)

<p class="note">The form checks the entry locally. Its browser prompt varies with the browser and language settings.</p>

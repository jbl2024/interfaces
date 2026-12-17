Put a sheet of tracing paper over a newspaper. The headline survives longer than the small print. For an interface designer the interesting question is how much of yesterday’s page should still be legible through the one you have just opened.

## Origins & context {#origins-context-1}

The [account published with the original glassmorphism generator](https://hype4.academy/tools/glassmorphism-generator) dates the article introducing the name to November 2020. A useful way to investigate the effect is to look at a particular material with its own rules. Microsoft calls its version [Acrylic](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic).

Microsoft distinguishes a surface that reveals other parts of the same application from one that reveals what lies behind the window. The distinction matters if you are designing a reading pane. You can choose the colours of your own application. You have very little say over the photograph somebody keeps on their desktop.

## Philosophy {#philosophy-2}

Try the same pane over black type, a photograph and a blank sheet. A background blur will soften the strokes of the letters. A large dark area in the photograph can still come through as a large dark area. That is the reason to test a pale caption against several backdrops.

## Visual grammar {#visual-grammar-3}

The browser makes a useful distinction between the thing you are reading and the view through it. The CSS property [backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter) acts on the pixels behind an element. Part of the surface must let light through for the result to show. The lettering on the surface can stay sharp.

In [Pulse](../showroom/pulse-glass.html), follow the edge of the blue ribbon from the gap between the panels into the weather display. Its outline dissolves beneath the temperature. Select **Opaque surfaces** at the foot of the page and follow the same edge again. This time it stops at the panel. The numerals stay sharp in both views.

## Interaction grammar {#interaction-grammar-4}

Switch from **Today** to **Week**. The dark fill moves from one label to the other. Imagine trying to communicate that selection by increasing the blur behind the chosen label. Over an even background the two settings could look identical.

## Digital translation {#digital-translation-5}

[Archive](../showroom/archive-glass.html) gives you a particularly demanding piece of text to read, the small line of information attached to each title. Open a record and compare that line with the text in the inspector. In [The Daily](../showroom/daily-glass.html), make the same comparison between a byline and its headline.

Open the dialogue in the [Design System](../showroom/system-glass.html). Which edge tells you where the foreground ends? Could you still find the close control if you replaced the entire background with a flat colour?

## Strengths & limitations {#strengths-limitations-6}

That last question has a practical answer in Windows. [Microsoft documents an opaque substitute for Acrylic](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic) in High Contrast mode and disables the effect in Battery Saver. The [W3C’s minimum contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) calls for at least 4.5:1 for ordinary body text at WCAG level AA. The background that counts is the one behind the letters. A colour sampled from an empty corner of the window can give a misleading answer.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Neo-Brutalism](brutal.html) — [compare the separation between results and inspector](../laboratory.html?app=archive&left=glass&right=brutal).
- [Web Brutalism](web-brutalism.html) — [find the controls against the background](../laboratory.html?app=pulse&left=glass&right=web-brutalism).

## References & further reading {#references-amp-further-reading-10}

- [Michał Malewicz — 2020 · Glassmorphism video](https://www.youtube.com/watch?v=GLHut0BM9nc)
- [HYPE4 — Glassmorphism generator and account of the name](https://hype4.academy/tools/glassmorphism-generator)
- [Microsoft — Acrylic material](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic)
- [MDN — CSS backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter)
- [W3C — Understanding minimum text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

<p class="note">The four interactive specimens are original interpretations by Interfaces.</p>

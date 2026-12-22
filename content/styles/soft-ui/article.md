Cover the labels on the first two buttons in the [Design System](../showroom/system-soft-ui.html). One of them is disabled. Can you tell which?

## Origins & context {#origins-context-1}

Soft UI is a loose name for a family of pale, softly shaded surfaces. In [Adrian Bece’s 2020 account of neumorphism](https://css-tricks.com/neumorphism-and-css/), a designer casts two shadows from the same shape. One is dark. The other is lighter than the surface it falls on. Between them a button seems to rise out of the material of the page.

In our study you can see a single shadow beneath the edge of each button. The thin line round the button does most of the work.

## Philosophy {#philosophy-2}

The [GOV.UK Design System](https://design-system.service.gov.uk/components/button/#disabled-buttons) advises designers to avoid disabled buttons where possible. One reason is that people have trouble seeing them. Even a reader who spots the faint outline has a puzzle to solve. Will filling in the next field bring the button to life?

## Visual grammar {#visual-grammar-3}

Uncover the two buttons in **01 Actions**. Both have cream faces and grey-green outlines. We drew **Unavailable** at 55 per cent opacity. That fades the word, the outline and even the shadow underneath, as if someone had laid tracing paper over the whole thing.

## Interaction grammar {#interaction-grammar-4}

Put keyboard focus on **Continue**. Press Tab once. The outline jumps straight to **Full name** in the next study. A [disabled button](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled) drops out of the keyboard sequence.

Type your name. **Unavailable** stays grey. The field belongs to a separate form. Press Shift and Tab together and you’re back on **Continue**, ready to press it with the space bar.

## Digital translation {#digital-translation-5}

In [Pulse](../showroom/pulse-soft-ui.html), the paler of the two temperature keys is the very one you need to change the reading. Press **°F**. Now **°C** is pale and available.

[Archive](../showroom/archive-soft-ui.html) puts a tall **Save** button at the end of each row. [The Daily](../showroom/daily-soft-ui.html) sets **Save story** below the description, on a line of its own. Try saving a story. A tick joins the label.

## Strengths & limitations {#strengths-limitations-6}

The [W3C guidance on non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast#inactive-controls) makes an exception for inactive controls. It matters a great deal which of these pale rectangles is inactive. A reader who mistakes Fahrenheit for an unavailable option will never see the other temperature.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Neo-Brutalism](brutal.html) — [compare the edges of selected controls](../laboratory.html?app=pulse&left=soft-ui&right=brutal).
- [Web Brutalism](web-brutalism.html) — [locate the controls against the page surface](../laboratory.html?app=pulse&left=soft-ui&right=web-brutalism).

## References & further reading {#references-amp-further-reading-10}

- [Adrian Bece, CSS-Tricks — Neumorphism and CSS, 2020](https://css-tricks.com/neumorphism-and-css/)
- [GOV.UK Design System — Button, guidance on disabled buttons](https://design-system.service.gov.uk/components/button/)
- [MDN — The disabled attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled)
- [W3C Web Accessibility Initiative — Understanding Success Criterion 1.4.11, Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)

<p class="note">The opacity is a setting in this specimen. It gives no measure of contrast or accessibility compliance.</p>

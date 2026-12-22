Where would you look for the temperature? On this dashboard the answer depends on whether you’ve dismissed a warning about a late train.

## Origins & context {#origins-context-1}

The GOV.UK Design System warns that people can overlook [notification banners](https://design-system.service.gov.uk/components/notification-banner/) and recommends using them sparingly. That observation prompted an experiment at Interfaces. What if a travel warning could bring the whole service report to the top of the page?

In our Post-Dashboard study, showing or hiding a fictional delay switches between the two layouts.

## Philosophy {#philosophy-2}

For a passenger with a connection to make, fifteen minutes may be the most important figure on the page. A cyclist has to get past the railway to find out whether it’s raining.

## Visual grammar {#visual-grammar-3}

Look at the section numbers in [Pulse](../showroom/pulse-post-dashboard.html). With the notice showing, they read 03, 01, 02. Systems has kept its number on the way up. A rust-red line runs across the top of the first panel.

## Interaction grammar {#interaction-grammar-4}

Choose “Hide travel notice”. Weather moves up under the red line. The °C button is now in plain sight. Press Tab and see where you land.

The next button is Reset, at the foot of the page. Keyboard focus travelled down with the service report and stayed on “Show travel notice”. Bring the notice back and try Tab again. This time you reach °C.

## Digital translation {#digital-translation-5}

The [Design System](../showroom/system-post-dashboard.html) offers a smaller change. Dismiss the notice in section 07. Section 08 moves up to fill the gap, still between 07 and 09.

In [The Daily](../showroom/daily-post-dashboard.html) save the printed journal story and choose “Show saved”. It moves from second to first and takes the number 01. Clear the filter and it goes back to 02.

In [Archive](../showroom/archive-post-dashboard.html) the letter B stays with “The domestic machine” when you save it. Saving changes the button beside the title. The other five books stay put.

## Strengths & limitations {#strengths-limitations-6}

The [W3C’s explanation of focus order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) asks whether the sequence still makes sense to someone using a keyboard. Here the control you just used can move out of sight. You can see the thermometer, but the next press of Tab scrolls straight past it.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Institutional Modernism](institutional-modernism.html) — [hide the travel notice and check what moves](../laboratory.html?app=pulse&left=post-dashboard&right=institutional-modernism).
- [Scientific Rationalism](scientific-rationalism.html) — [compare what remains visible after dismissing the notice](../laboratory.html?app=pulse&left=post-dashboard&right=scientific-rationalism).

## References & further reading {#references-amp-further-reading-10}

- [GOV.UK Design System — Notification banner, when not to use this component](https://design-system.service.gov.uk/components/notification-banner/)
- [W3C — Understanding Success Criterion 2.4.3, Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)

<p class="note">The change of order is an experiment by Interfaces. The cited guidance does not prescribe it.</p>

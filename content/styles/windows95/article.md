You have opened a program twice. The first copy was underneath another window. Now there are two copies and a fresh question. Which one contains the work you were doing?

## Origins & context {#origins-context-1}

That distinction between starting a program and returning to it runs through [Microsoft’s usability study of Windows 95](https://chi1996.acm.org/proceedings/desbrief/Sullivan/kds_txt.html). The team tried a separate environment for beginners. They dropped it, but kept three features that had worked well in testing. Commands were easy to find, arranged in menus and available with a single click.

Those ideas went into the [Start menu](https://en.wikipedia.org/wiki/Start_menu). In [the prototypes shown at CHI in 1996](https://chi1996.acm.org/proceedings/desbrief/Sullivan/kds_txt.html), you can follow the path from an experiment aimed at novices to a button that experienced users would see every day.

## Philosophy {#philosophy-2}

Before the [taskbar](https://en.wikipedia.org/wiki/Taskbar), a minimised window became an icon on the desktop. To get at it you might have to minimise the window covering it. The [Windows 95 usability team](https://chi1996.acm.org/proceedings/desbrief/Sullivan/kds_txt.html) gave each open task a button on a strip that stayed in view.

That settled the question of where to put the button. Where were they going to put the window?

[Raymond Chen](https://devblogs.microsoft.com/oldnewthing/author/oldnewthing/) tells the story in [*The Old New Thing*](https://devblogs.microsoft.com/oldnewthing/20041028-00/?p=37453). Under the old arrangement, the icon **was** the window. It still had a position on the desktop and the program could still draw it. The Windows 95 team first tried hiding the window. Quite a few programs knew the difference between a hidden window and a minimised one.

So the team [moved the window off the screen](https://devblogs.microsoft.com/oldnewthing/20041028-00/?p=37453). At (−32000, −32000) some programs objected to the negative numbers. At (32000, 32000) others objected to the size of the numbers. The team settled on (3000, 3000). It was a perfectly ordinary address, well beyond the edge of a typical display in 1995.

For a sense of the scale of compatibility testing, read Chen’s account of [a trip to the local Egghead Software shop](https://devblogs.microsoft.com/oldnewthing/20050824-11/?p=34463). The development manager bought a copy of every PC program in stock, drove the haul back to Microsoft and laid it out on the cafeteria tables. Members of the Windows 95 team could each take responsibility for up to two programs.

## Visual grammar {#visual-grammar-3}

Our [Pulse](../showroom/pulse-windows95.html) takes a smaller slice of [Windows 95](https://en.wikipedia.org/wiki/Windows_95). Against a teal desktop, navy strips carry the names of the groups. Inside the grey work area, the pale and dark edges of the buttons are only a few pixels apart. Look at **Today** and **Week** side by side before pressing either.

## Interaction grammar {#interaction-grammar-4}

Choose **Week**. The previously selected button comes back up as its neighbour goes down. Now press **Hide travel notice**. This time the useful evidence comes after the click, when the wording changes and the message disappears.

## Digital translation {#digital-translation-5}

In [The Daily](../showroom/daily-windows95.html), open a story and locate the control that takes you back to the edition. In [Archive](../showroom/archive-windows95.html), save a title, open another and choose **Show saved**. Getting back to a document you marked earlier is a different operation from returning to the last document you read.

The [Design System](../showroom/system-windows95.html) lets you inspect the distinction between a button that is down and one that cannot be pressed. Compare the selected navigation choice with **Unavailable** in the actions example.

## Strengths & limitations {#strengths-limitations-6}

There is no Start menu or working desktop shell here. The specimens let you judge the legibility of a window full of controls. To understand why the taskbar mattered, you need to imagine a second window covering the first.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Terminal UI](terminal.html) — [find the search controls beside the record list](../laboratory.html?app=archive&left=windows95&right=terminal).
- [Xerox PARC / Star](xerox-star.html) — [compare how the active document is identified](../laboratory.html?app=archive&left=windows95&right=xerox-star).

## References & further reading {#references-amp-further-reading-10}

- [Microsoft — 1995 · Windows 95](https://news.microsoft.com/microsoft-50/)
- [Kent Sullivan — The Windows 95 User Interface, a case study in usability engineering, CHI 1996](https://chi1996.acm.org/proceedings/desbrief/Sullivan/kds_txt.html)
- [Wikipedia — Start menu](https://en.wikipedia.org/wiki/Start_menu)
- [Wikipedia — taskbar](https://en.wikipedia.org/wiki/Taskbar)
- [Raymond Chen — The Old New Thing, author archive](https://devblogs.microsoft.com/oldnewthing/author/oldnewthing/)
- [Raymond Chen — Buying an entire Egghead Software store](https://devblogs.microsoft.com/oldnewthing/20050824-11/?p=34463)
- [Raymond Chen — Where did windows minimize to before the taskbar was invented?](https://devblogs.microsoft.com/oldnewthing/20041028-00/?p=37453)
- [Wikipedia — Windows 95](https://en.wikipedia.org/wiki/Windows_95)

<p class="note">The four interactive specimens are original interpretations by Interfaces.</p>

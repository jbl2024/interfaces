A palette of sand, dusty rose and muted blue could make an expensive engineering workstation look surprisingly welcoming. On Hewlett-Packard’s Unix desktops, even a small button had a bevel deep enough to catch the light.

The model for these specimens is the Common Desktop Environment (CDE) as it appeared on HP-UX workstations in the 1990s.

## Origins & context {#origins-context-1}

### The fragmented Unix desktop

In the early 1990s, moving from a Sun workstation to a Hewlett-Packard machine meant learning a new desktop. Sun supplied OpenWindows. HP had its own Visual User Environment (VUE). Even opening a directory or minimising a window could involve unfamiliar menus and controls.

In March 1993, Hewlett-Packard, IBM, Sun Microsystems and Novell announced plans for a common Unix desktop. They completed the first release of CDE in 1995. The [Solaris documentation introducing CDE](https://docs.oracle.com/cd/E19504-01/802-5758/6i9gbq8v6/index.html) sets out what each group stood to gain. Users could take familiar tools from one machine to another. Developers could write graphical applications against a common set of interfaces.

### HP VUE and the origins of the Front Panel

In 1989, the HP VUE team began experimenting with multiple workspaces. Where could they put frequently used applications so that people could always find them, however many windows they had open?

They modelled the launcher on the front panel of a piece of electronic equipment. A strip of buttons, switches and indicator lights stayed in place as users moved between workspaces.

In their 1995 paper, [*Designing a "Front Panel" for Unix: The Evolution of a Metaphor*](https://www.chi1995.chistatic.hosting.acm.org/proceedings/dsgbrief/sra_bdy.htm), the designers recall what happened when people clicked a button to launch an application. They would glance at the disk drive to see if its light had come on. On a networked Unix system, the drive might be in another room. For the busy light on the Front Panel, the designers copied the appearance of HP’s disk indicator.

Later versions let users customise the panel and tuck more applications into expandable subpanels. CDE inherited both features.

### Motif and the X Window System

The X Window System handled display and input. The OSF/Motif toolkit supplied the buttons, menus and dialogue boxes that applications used. CDE combined a window manager with desktop services and applications such as the file manager.

The 1996 [CDE Style Guide and Certification Checklist](https://archive.org/details/DigitalUNIX40CommonDesktopEnvironmentStyleGuideandCertificationChecklistCDECKLS) specifies how those applications should behave, down to which commands belong in a window menu. [Aresluna’s collection of interface style guides](https://aresluna.org/ui-style-guides/#cde) includes several editions of both the Motif and CDE manuals.

### The professional workstation

An engineer could keep a terminal beside a modelling application. A developer might leave an editor and a running program together in one workspace and keep the manuals open in another.

## Philosophy {#philosophy-2}

Start a compilation in a terminal beside your editor. While it runs, switch to another workspace to look up a function in the manual. When you return, the compiler’s messages are waiting beside the source code.

The windows belong to individual workspaces. The Front Panel stays in the same place across all four.

## Visual grammar {#visual-grammar-3}

### The desktop and its windows

Where two windows meet, the double bevel makes it easy to trace the edge of each one. The title sits between the window menu on the left and the minimise and maximise buttons on the right.

CDE used frame colour to mark the window with keyboard focus. In these specimens, teal marks the main title bar, a prominent window such as Energy, and any window you maximise. An outline shows which control has keyboard focus.

### Motif relief

Look at the two temperature buttons in Pulse. The light catches the top and left edges of the raised button. On the selected button the light falls along the bottom and right edges, as if the button had sunk into the panel.

The search field in Archive has the same recessed edges. They stay that way when you type. The focus outline comes and goes.

### Desert, stone and rose

CDE’s Style Manager let users change the colours of window frames, text areas, application backgrounds and the Front Panel. The [CDE User's Guide](https://docs.oracle.com/cd/E19455-01/806-1360/6jalch32a/index.html) explains how the display configuration limited the number of colours available.

For these specimens we chose a blue-grey desktop and sand-coloured window frames. Dusty rose picks out section headings and pressed selectors. The pale stone background of the chart reappears behind the text in the document reader.

### Typography

A 13-pixel window title leaves room for the name of the application and the document or tool inside it. The Daily gives the article itself more space, setting the text at 15 pixels with extra leading.

We use Arimo for titles, labels and prose. Cousine gives each digit the same width in readings, dates and chart scales. Both are scalable substitutes for the bitmap lettering of the period.

### Iconography

The Front Panel has room for a clock face, a tear-off calendar and a row of small tools. In Pulse the clock and calendar show the time and date of the fictional sample. The rain cloud beside them doubles as a button. Press it to hide the contents of the Weather window, then press it again to bring them back.

## Interaction grammar {#interaction-grammar-4}

### Window management

The CDE guide’s [diagram of a primary window](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=99) labels the resize handle, window menu and title-bar buttons. The [certification checklist](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=225) ties each of these details to an operation the window supports.

In the browser, minimising a window leaves its title bar in place. Maximising it gives it the full width of the desktop. The specimens have no resize handles because the browser sets the available width.

### Workspaces

The [CDE desktop guide](https://docs.oracle.com/cd/E19455-01/806-1360/basicskills-17/index.html) calls the four workspaces One, Two, Three and Four. Their switches sit in the centre of the Front Panel. In Pulse, One shows the overview. Two, Three and Four isolate Weather, Energy and Systems respectively. All four views share the same readings.

### Persistent controls

Select Week in Energy, then switch to Weather. The Energy tile is still on the Front Panel. Use it to bring the chart back into view. Week is still selected. Reset returns the chart to Today and restores the original window arrangement.

### Keyboard interaction

The CDE guide describes how [keyboard focus](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=183) determines which component receives input and where menus should display [keyboard shortcuts](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=120).

In the specimens, press Tab to reach the menu button at the left of a title bar. Press Enter to open it. Escape closes the menu and returns focus to the button.

## Digital translation {#digital-translation-5}

### Pulse {#translation-pulse}

[Pulse](../showroom/pulse-unix-workstation.html) puts the Systems window above Weather and Energy. Hide the travel notice and watch the Transit lamp. It stays red because the train is still late. Only the explanation disappears.

### The Daily {#translation-the-daily}

[The Daily](../showroom/daily-unix-workstation.html) opens with a directory of stories beside a preview of the first match. Choose a headline to read the full article in the same window. The list stays in view, with a Save button beside each story. Show saved narrows the directory to your selection.

### Archive {#translation-archive}

In [Archive](../showroom/archive-unix-workstation.html), the inspector starts with a count of the matching records in each category. Select a title and the record takes the place of those counts. The query, sort order and results stay where they were. Close the record to see the breakdown again.

### Design System {#translation-design-system}

The [Design System](../showroom/system-unix-workstation.html) groups twelve examples into three windows. In the Navigation example, use Tab to move from Overview to Details. The outline moves to Details while Overview stays pressed. Press Space to change the selection.

## Strengths & limitations {#strengths-limitations-6}

On a wide screen you can read a document and scan the neighbouring titles for the next one. On a phone the directory sits above the inspector. Moving between the two takes more scrolling, and every window still needs room for its frame, title and controls.

The specimens run in a browser. They reproduce a few window operations, without running X11, Motif or HP-UX. You cannot drag windows between workspaces, run independent processes or save a desktop session.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Amiga Workbench](amiga.html) — [Compare the window frames and title bars in Archive](../laboratory.html?app=archive&left=unix-workstation&right=amiga).
- [Atari ST / GEM](atari-st.html) — [Compare GEM’s flat window controls with Motif’s bevels](../laboratory.html?app=pulse&left=unix-workstation&right=atari-st).
- [NeXTSTEP](nextstep.html) — [Open a record and compare the two inspectors](../laboratory.html?app=archive&left=unix-workstation&right=nextstep).
- [Terminal UI](terminal.html) — [Find the search field and follow the results](../laboratory.html?app=archive&left=unix-workstation&right=terminal).
- [Xerox PARC / Star](xerox-star.html) — [Compare the placement of the directory and the open record](../laboratory.html?app=archive&left=unix-workstation&right=xerox-star).
- [Skeuomorphism](skeuo.html) — [Switch from Today to Week and compare the pressed buttons](../laboratory.html?app=pulse&left=unix-workstation&right=skeuo).

## References & further reading {#references-amp-further-reading-10}

- [*Designing a "Front Panel" for Unix: The Evolution of a Metaphor*, CHI 1995](https://www.chi1995.chistatic.hosting.acm.org/proceedings/dsgbrief/sra_bdy.htm) — the original designers' account of the development of the HP VUE and CDE Front Panel.
- [Hewlett-Packard Journal, April 1996 — Common Desktop Environment issue](https://vtda.org/pubs/HP_Journal/hpjindex.html) — contemporary engineering accounts of CDE's development and architecture.
- [Solaris documentation — What Is the Common Desktop Environment?](https://docs.oracle.com/cd/E19504-01/802-5758/6i9gbq8v6/index.html) — historical context, objectives and underlying technologies.
- [Aresluna — UI Style Guides, CDE section](https://aresluna.org/ui-style-guides/#cde) — OSF/Motif and CDE manuals.
- [Common Desktop Environment — Style Guide and Certification Checklist, 1996](https://archive.org/details/DigitalUNIX40CommonDesktopEnvironmentStyleGuideandCertificationChecklistCDECKLS) — Internet Archive reader.
- [CDE Style Guide and Certification Checklist, 1996 (PDF)](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf) — primary window diagram (p. 71), keyboard accelerators (p. 92), keyboard focus (p. 155) and window decorations (p. 197).
- [Solaris Common Desktop Environment User's Guide — CDE Desktop](https://docs.oracle.com/cd/E19455-01/806-1360/basicskills-17/index.html) — Front Panel, workspace organisation and application windows.
- [Solaris Common Desktop Environment User's Guide — Customizing Screen Appearance](https://docs.oracle.com/cd/E19455-01/806-1360/6jalch32a/index.html) — colour palettes, fonts and desktop appearance.
- [GUIdebook — Common Desktop Environment](https://archive.hillow.org/websites/guidebookgallery.org/guis/cde.html) — archived screenshots of the historical computing environment.

<p class="note">Interfaces created the specimens, icons and palette for this study.</p>

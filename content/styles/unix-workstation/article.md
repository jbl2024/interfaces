The workstations of the 1990s had a rather particular idea of what a desktop should be. Windows had thick, bevelled borders, buttons looked as though they could be pressed, and a permanent control panel provided access to several workspaces. A palette of sand, dusty rose and muted blue could make an expensive engineering workstation look surprisingly welcoming.

This interpretation draws on the Common Desktop Environment, with particular reference to its appearance on HP-UX workstations.

## Origins & context {#origins-context-1}

### The fragmented Unix desktop

By the beginning of the 1990s, Unix workstations had become established tools in engineering, scientific research, industrial design and software development.

Their graphical environments, however, varied considerably between manufacturers. Sun Microsystems promoted OpenWindows, Hewlett-Packard developed its Visual User Environment (VUE), and other vendors offered their own combinations of window managers, graphical toolkits and desktop utilities.

A person moving from one workstation to another might encounter different menus, file managers and window controls, despite working on broadly comparable operating systems.

In March 1993, Hewlett-Packard, IBM, Sun Microsystems and Novell announced an initiative to establish a common graphical environment for Unix systems. The Common Desktop Environment, or CDE, emerged from this collaboration, with its first release completed in 1995.

The original objective was practical: provide users with a familiar working environment across different machines and give software developers a common set of interfaces for building graphical applications.

The [Solaris documentation introducing CDE](https://docs.oracle.com/cd/E19504-01/802-5758/6i9gbq8v6/index.html) describes both sides of this ambition.

### HP VUE and the origins of the Front Panel

Much of CDE's visual identity can be traced to Hewlett-Packard's earlier Visual User Environment.

The HP VUE development team began exploring a desktop with multiple workspaces in 1989. One of the questions they faced was how to provide access to frequently used applications without requiring users to search through their open windows.

The answer was the Front Panel.

Rather than treating it as another ordinary window, the designers borrowed a metaphor from physical equipment. The computer would have a permanent control surface, with buttons, indicators and switches providing access to its principal functions.

In their 1995 paper, [*Designing a "Front Panel" for Unix: The Evolution of a Metaphor*](https://www.chi1995.chistatic.hosting.acm.org/proceedings/dsgbrief/sra_bdy.htm), the designers describe several decisions that emerged through prototyping and user testing.

One observation is particularly revealing. After launching an application, users sometimes looked at the physical disk activity light to determine whether the computer was doing anything. This presented a problem on Unix systems, where the storage device might not even be located at the user's desk.

The designers introduced an activity indicator directly into the Front Panel.

A small piece of physical computer hardware had become part of the graphical interface.

The Front Panel subsequently evolved to accommodate more extensive customisation, additional applications and expandable subpanels. These ideas carried over into CDE.

### Motif and the X Window System

CDE was built upon the X Window System and the OSF/Motif graphical toolkit.

These are distinct layers of the environment. X provides the underlying windowing infrastructure. Motif supplies conventions and components for graphical applications. CDE brings together window management, desktop services, applications and integration facilities.

Motif's influence is immediately visible in the appearance of CDE: rectangular buttons, raised and recessed surfaces, compact menus, framed dialogue boxes and prominent window decorations.

The 1996 [CDE Style Guide and Certification Checklist](https://archive.org/details/DigitalUNIX40CommonDesktopEnvironmentStyleGuideandCertificationChecklistCDECKLS) documents these conventions in detail. [Aresluna’s collection of interface style guides](https://aresluna.org/ui-style-guides/#cde) brings together several editions of the CDE and OSF/Motif manuals.

The visual consistency of the environment was therefore not merely the result of applications sharing a colour palette. It came from applications following common rules about how windows, controls, menus and dialogues should behave.

### The professional workstation

CDE belonged to a period when a workstation was often a specialised and expensive piece of equipment.

An engineer might have a graphical modelling application open alongside a terminal. A developer might move between an editor, documentation and several running processes. A researcher could distribute different tasks across several virtual desktops.

The operating environment was expected to accommodate these activities simultaneously.

This explains some of its visual priorities: persistent controls, compact typography, clearly distinguished windows and mechanisms for moving between different working contexts.

## Philosophy {#philosophy-2}

A CDE desktop is a working environment rather than a single application occupying the entire screen.

Different windows can have different purposes. A terminal executes commands. A file manager exposes a directory. An inspector displays the properties of an object. Each can remain available while the user works elsewhere.

The Front Panel provides continuity between these activities. Its position and principal controls remain familiar even when the visible workspace changes.

This is an interesting alternative to contemporary applications that replace most of their visible content whenever the user moves from one section to another.

In CDE, changing the immediate task does not necessarily mean abandoning the previous one.

The interface also makes extensive use of physical metaphors. A raised button suggests an available action. A recessed field suggests an area into which something can be entered. A window frame distinguishes a movable working surface from its surroundings.

These metaphors are most useful when they consistently describe behaviour.

## Visual grammar {#visual-grammar-3}

### The desktop and its windows

The desktop backdrop is a relatively quiet surface against which individual windows remain clearly identifiable.

Window borders are substantial enough to distinguish adjacent applications. Title bars identify their contents and contain the controls associated with window management.

The conventional distinction between active and inactive windows is particularly important. The active window receives a different frame colour, helping the user identify the current working context.

In the Interfaces interpretation, teal highlights the main title bar, selected windows such as the energy display, and any maximised window. A separate outline marks keyboard focus.

### Motif relief

Motif uses directional highlights and shadows to create the impression of depth.

A raised control has lighter edges along its upper and left sides, with darker edges along its lower and right sides. Reversing this relationship produces a recessed appearance.

The effect is usually constructed from relatively simple lines and solid colours.

It can communicate several different states:

- A raised push button invites activation.
- A depressed selector indicates the current choice.
- A recessed text field identifies an editable surface.
- A framed viewport separates information from surrounding controls.

The same technique should not be applied indiscriminately to every rectangle. Its value depends on the distinction between objects with different functions.

### Desert, stone and rose

One of the pleasures of revisiting CDE is discovering how much warmer its colours could be than those of contemporary desktop environments.

The original Style Manager allowed users to select and modify colour palettes. Colours were assigned to particular parts of the desktop, including active and inactive window frames, text areas, application backgrounds, workspace selectors and the Front Panel.

The [CDE User's Guide](https://docs.oracle.com/cd/E19455-01/806-1360/6jalch32a/index.html) explains how these assignments worked and how the number of available colours could depend on display configuration.

Our interpretation uses a muted combination of blue-grey, desert sand, stone, dusty rose and teal.

It is inspired by the configurable palettes associated with HP-UX CDE rather than a reproduction of one particular historical palette.

The colours have distinct responsibilities. Teal establishes window hierarchy, sand provides working surfaces, rose identifies selected controls and secondary headings, and the blue-grey backdrop separates the desktop from its applications.

### Typography

CDE's typography belongs to an environment designed to accommodate several simultaneous tools.

Labels, menu entries and window titles are relatively compact. Large display lettering is unusual outside applications that have a particular reason to use it.

The Interfaces specimens use restrained Helvetica-like lettering for controls and labels, with monospaced figures where numerical alignment is useful.

The intention is to reproduce the economy and rhythm of workstation typography without claiming to reproduce its original X bitmap fonts exactly.

### Iconography

CDE icons often represent recognisable objects: a folder, a printer, a clock, a calendar or a wastebasket.

They are small illustrations with limited palettes and carefully controlled silhouettes. Shading helps distinguish their constituent parts.

The Front Panel gives these objects a permanent place on the desktop.

The icons should remain connected to their corresponding actions or information. A printer icon is not simply an ornament that makes a page look older.

## Interaction grammar {#interaction-grammar-4}

### Window management

CDE windows provide controls for operations such as minimising, maximising and restoring their working areas.

The [diagram of a primary window](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=99) shows the placement of the window menu, resize handle and title-bar buttons. The [certification checklist](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=225) requires windows to request the decorations that correspond to the operations they support.

This is worth preserving in a contemporary interpretation.

A minimise button should minimise something. A maximisation control should change the available working area. Window furniture should not become a collection of decorative symbols.

### Workspaces

The standard CDE desktop offered four workspaces, initially named One, Two, Three and Four.

The switches in the centre of the Front Panel allowed users to move between them. Applications in the other workspaces could continue running while their windows were out of sight.

A user could reserve one workspace for development, another for documentation and another for communication.

The [CDE desktop documentation](https://docs.oracle.com/cd/E19455-01/806-1360/basicskills-17/index.html) describes this organisation.

The Pulse interpretation borrows the idea of moving between working contexts. Its workspace selectors provide different views of the same application rather than managing independent operating-system processes.

### Persistent controls

The Front Panel remains available across workspaces.

This makes it a useful place for actions that should not depend on which information is currently visible.

In a browser-based application, the same principle can provide access to the principal instruments, restore hidden windows or reset the application.

The Front Panel should not simply duplicate an ordinary website navigation bar. It belongs to the working environment.

### Keyboard interaction

CDE and Motif also placed considerable importance on keyboard navigation, focus and access to commands.

The CDE guide describes how [keyboard focus](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=183) determines which component receives input and how menus should display [keyboard shortcuts](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf#page=120).

A modern interpretation should preserve visible focus indicators and meaningful control order, while respecting the keyboard conventions of the browser in which it runs.

## Digital translation {#digital-translation-5}

### Pulse {#translation-pulse}

[Pulse](../showroom/pulse-unix-workstation.html) is conceived as a small environmental monitoring application running inside a CDE-inspired desktop.

Instead of presenting weather, electricity and household services as three contemporary dashboard cards, the revised design assigns them distinct working windows.

The systems window presents network, heating and transport conditions. The weather window contains the temperature reading and its unit selector. The energy window provides the consumption display, period selector and chart.

Each window has its own title, frame and working surface.

Minimising an instrument hides its contents and leaves the title bar visible. Restoring it brings back the same readings and settings. Maximising a window gives its contents more room.

The Front Panel provides access to the instruments and four workspace views: an overview, weather, energy and systems.

The arrangement makes the distinction between application data and desktop operations explicit. Changing the temperature unit is an operation inside an instrument. Changing the visible workspace is an operation on the surrounding environment.

### The Daily {#translation-the-daily}

[The Daily](../showroom/daily-unix-workstation.html) offers an opportunity to apply the conventions of a workstation document reader.

The edition directory, article reader and saved stories can occupy related working areas. A persistent command surface provides access to the main reading operations.

The article itself should remain relatively plain. Motif window decorations are useful for distinguishing the reader from its surrounding tools, but should not interfere with continuous reading.

The objective is closer to an electronic publishing application running on a professional Unix workstation than a newspaper website decorated with retro buttons.

### Archive {#translation-archive}

[Archive](../showroom/archive-unix-workstation.html) is particularly suited to the CDE approach.

Searching, browsing results and inspecting a selected document are distinct activities that benefit from remaining available together.

The file manager and document-oriented utilities of historical workstation environments provide useful references for this organisation.

A search field can occupy a recessed command area, the collection can appear in a scrollable directory, and the selected record can occupy an inspector with its own heading and controls.

Selecting another document should change the inspector without unnecessarily replacing the surrounding working context.

### Design System {#translation-design-system}

The [Design System](../showroom/system-unix-workstation.html) should expose the component vocabulary underlying the desktop.

Push buttons, toggle controls, menu entries, recessed input fields, list selections, scrollbars, progress indicators and dialogue boxes should share the same visual and behavioural principles.

Particular attention should be paid to the differences between raised, pressed, selected, focused and disabled states.

The component reference is an opportunity to explore Motif's visual semantics independently of the complete application.

## Strengths & limitations {#strengths-limitations-6}

CDE offers a particularly useful model for applications containing several related tools.

Persistent work areas reduce the need to reconstruct context after each operation. Explicit window titles help establish the purpose of individual surfaces. Consistent controls make behaviour more predictable across applications.

These characteristics remain relevant to administration tools, scientific applications, document management systems, development environments and other specialised software.

The substantial window furniture has a cost, however.

Borders, title bars, scrollbars and control relief consume space. When every minor element receives its own frame, the resulting composition can become difficult to scan.

The desktop metaphor also assumes a display large enough to accommodate several working areas. On a narrow screen, those areas may need to be stacked rather than displayed simultaneously.

The browser-based specimens therefore adapt their layout to smaller screens while retaining the distinction between desktop controls and application controls.

They do not run X11, Motif or HP-UX. Window movement, independent processes, session management and complete virtual desktops are outside the scope of this interpretation.

## Do & do not {#practice-guidance}

## Visual DNA {#visual-dna-8}

## Related languages {#related-languages-9}

- [Amiga Workbench](amiga.html) — another desktop environment with distinctive window furniture and a recognisable colour vocabulary. [Compare the two Archive implementations](../laboratory.html?app=archive&left=unix-workstation&right=amiga).
- [Atari ST / GEM](atari-st.html) — compare the relatively flat geometry of GEM with the raised and recessed controls of Motif. [Compare the window controls](../laboratory.html?app=pulse&left=unix-workstation&right=atari-st).
- [NeXTSTEP](nextstep.html) — another approach to the professional workstation, with a different relationship between application windows, persistent controls and inspectors. [Compare the record inspectors](../laboratory.html?app=archive&left=unix-workstation&right=nextstep).
- [Terminal UI](terminal.html) — a complementary way of working with Unix systems, relying on textual commands and character-based information rather than graphical objects. [Compare the search controls](../laboratory.html?app=archive&left=unix-workstation&right=terminal).
- [Xerox PARC / Star](xerox-star.html) — an earlier document-oriented approach to graphical computing. [Compare the organisation of Archive](../laboratory.html?app=archive&left=unix-workstation&right=xerox-star).
- [Skeuomorphism](skeuo.html) — compare Motif's abstract relief effects with a more literal simulation of physical controls and materials. [Compare the period selectors](../laboratory.html?app=pulse&left=unix-workstation&right=skeuo).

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

<p class="note">The historical sources document the original desktop environment and its interface conventions. The software specimens, icons and colour palette presented here are contemporary interpretations created for Interfaces. They are not emulations or exact historical reconstructions.</p>

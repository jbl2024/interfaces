---
title: "All I Wanted Was a Rectangle"
description: "Thirty years of trying to centre a rectangle on a web page, round its corners and avoid writing CSS."
category: "Reflection"
published: 2026-12-24
hero: "rectangle-hero.webp"
heroAlt: "Three miniature workmen use a file, a ruler and a spirit level to fit a blue rectangle onto a beige computer monitor."
heroCaption: "All I Wanted Was a Rectangle — original illustration generated with OpenAI ImageGen for Interfaces."
---

I have a certain admiration for whoever first thought of downloading a picture of absolutely nothing in order to move something else three pixels to the right.

If you developed websites in the 1990s, you probably know exactly which picture I am talking about.

It was called `spacer.gif`.

I wonder how many copies of that little transparent GIF are still lying around on old hard disks, carefully backed up over the years in case we should ever need them again.

Anyway, I would like to draw a blue rectangle in the middle of a web page.

<figure class="rect">
  <div class="stage"><div class="box blank" aria-hidden="true"></div></div>
  <figcaption>One blue rectangle. I am quite happy with it.</figcaption>
</figure>

On the [Amiga](../styles/amiga.html), I would have worked out the width of the screen, subtracted the width of the rectangle and divided the result by two. I could probably have managed the vertical coordinate on my own as well.

On the web, I would have used a table.

## The table was perfectly adequate

You made a table the size of the page, gave it a single cell, put what you wanted inside it and added `align="center"` and `valign="middle"`.

For anything more elaborate, you put [another table inside the first one](https://alistapart.com/article/the-wax-and-the-wane-of-the-web/). If you wanted to know where a particular table ended, it was sometimes quicker to start again.

The W3C published its [first recommendation for Cascading Style Sheets](https://www.w3.org/press-releases/1996/css1-rec/) in December 1996. In 2003, [CSS Zen Garden](https://csszengarden.com/) invited designers to take the same HTML document and see what they could do with it simply by changing the stylesheet.

Here on Interfaces, I’ve found 85 different ways of telling people it’s raining in Northbank. I have allowed myself the luxury of changing the HTML as well.

There was a more immediate attraction. If you wanted to change the typeface on three hundred pages, you could do it without opening three hundred files.

So, out went the table.

Centring my rectangle horizontally was easy enough. Give it a width and set the left and right margins to `auto`. For the [vertical centring](https://www.w3.org/Style/Examples/007/center.en.html), one possibility was to position the top of the rectangle halfway down the page and give it a negative top margin equal to half its height.

My rectangle was 60 pixels high. Minus 30 pixels. Excellent.

Then I made the mistake of putting something in it.

<figure class="rect">
  <div class="stage"><div class="box old">15 minutes late</div></div>
  <figcaption>The train is fictional. It belongs to the equally fictional town of Northbank, here on Interfaces.</figcaption>
</figure>

Which train?

## A word from the railway company

*The 08.15 from Northbank will leave at 08.30.*

That fits on one line. Unless the window is too narrow. Or the passenger has the audacity to enlarge the text in their own browser.

How tall is my rectangle?

For that matter, how wide is it? In 2001, Jeffrey Zeldman wrote [a wonderful account of his attempts to redesign A List Apart](https://alistapart.com/article/journey/). Give a box a width of 300 pixels and 20 pixels of padding on either side. Internet Explorer 5 for Windows gave you 300 pixels. A browser following the CSS specification gave you 340.

Internet Explorer 5 for the Macintosh agreed with the specification.

These days I can write [`box-sizing: border-box`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing) and deliberately obtain the answer that Internet Explorer for Windows was giving me by mistake.

## Could you round the corners a little?

Of course.

What colour is the background of the page?

If you were about to draw the four corners in Photoshop, you needed to know what colour to put in the bits left over.

One way of assembling the result involved a table with three rows and three columns. The corners went in the corners, the edges could stretch and the railway company was allowed to write whatever it liked in the middle.

<figure class="rect">
  <div class="stage"><div class="pieces" aria-hidden="true"><i></i><i></i><i></i><i></i><i>The 08.15 from Northbank<br>will leave at 08.30.</i><i></i><i></i><i></i><i></i></div></div>
  <figcaption>Four corners, four edges and a timetable.</figcaption>
</figure>

Douglas Bowman’s [Sliding Doors of CSS](https://alistapart.com/article/slidingdoors/) used overlapping background images to let a tab grow with its text. In 2005, Alessandro Fulciniti’s [Nifty Corners](https://www.html.it/articoli/more-nifty-corners/) used JavaScript and thin strips of colour to round the corners without images. He even managed a form of antialiasing.

One of the pleasures of the web was that somebody would spend an unreasonable amount of time solving an obscure technical problem and then spend the rest of the evening explaining to complete strangers how to do it.

<figure class="rect">
  <div class="stage"><div class="box rounded">The 08.15 from Northbank<br>will leave at 08.30.</div></div>
  <figcaption>The entire contents of the graphics department’s <code>corners</code> folder, now available as <code>border-radius: 12px</code>.</figcaption>
</figure>

## I wanted to change the blue

Suppose we have now done the entire railway website. Timetables, fares, season tickets, engineering works and a rather optimistic section devoted to refunds.

The company has changed its corporate colours.

A search and replace should take care of that. Unfortunately, the sea on the map of the railway network was exactly the same blue as the company logo.

The sea is now orange.

Perhaps I should have called that colour `$railway-blue`. On second thoughts, `$company-colour`. The sea could have a variable of its own. For years the two might have exactly the same value.

[Sass](https://sass-lang.com/ruby-sass/) and Less let you give names to values, do calculations and reuse bits of styling. You wrote your stylesheet in, for example, [SCSS](https://sass-lang.com/documentation/syntax/), one of the two syntaxes of Sass. A program converted it to CSS.

The original implementation of Sass was written in Ruby.

I wonder whether anybody ever had to raise a support ticket asking for permission to install Ruby so they could change the colour of a rectangle.

## A small matter of 20 pixels

Have a look at the [960 Grid System](https://960.gs/). Then open the documentation for [version 1.0 of Twitter Bootstrap](https://getbootstrap.com/1.0.0/).

Where have the other 20 pixels gone?

Bootstrap’s grid was 940 pixels wide. Its authors had taken the 960 grid and dispensed with the space on the outside. They had also supplied the typography, forms, buttons, tables and navigation, and written the whole thing in Less.

With some websites you could tell they’d been built with Bootstrap long before you could tell what the company did.

But imagine being the person responsible for writing the application used by railway employees to process refund requests. You have finally persuaded two elderly computer systems to agree that a particular passenger did, in fact, buy a ticket. It is six o’clock on Friday evening.

How much of your weekend would you like to devote to the appearance of a drop-down menu?

I’d have taken the lot, including the blue.

## And then came the iPhone

I’ve just spent several paragraphs worrying about the last 20 pixels of a page that, on the passenger’s phone, is several hundred pixels too wide.

Ethan Marcotte had already published [Responsive Web Design](https://alistapart.com/article/responsive-web-design/) in May 2010, over a year before [Bootstrap came out](https://getbootstrap.com/docs/4.0/about/history/). He combined a fluid grid, flexible images and media queries to adapt the layout to the available space.

Try resizing [his original demonstration](https://alistapart.github.io/code-samples/responsive-web-design/ex/ex-site-larger.html). Keep an eye on Dr Watson.

<figure class="rect">
  <div class="stage"><div class="sample"><input type="checkbox" id="large"><label for="large">Enlarge the type</label><div class="box rounded">The 08.15 from Northbank will leave at 08.30.</div></div></div>
  <figcaption>Our entire mobile strategy consists of letting the rectangle get taller.</figcaption>
</figure>

My calculation on the Amiga depended on knowing two things. The size of the rectangle and the size of the screen.

The passenger has just changed one of them with a finger. Turn the telephone sideways and there goes the other one.

## The train now arrives from the left

With [jQuery’s `slideDown()`](https://api.jquery.com/slidedown/), the railway company could announce a delay by pushing the rest of the page down a few centimetres.

And then there was [Codrops](https://tympanus.net/codrops/).

I loved Codrops.

For years, that website made me dream about all the things I could build with a web browser.

There was something of the [Amiga demoscene](../journal/2026-12-12-built-with-ai.html#when-computers-came-with-homework) about it. Part of the fascination of watching those demos was knowing that I had the same computer. How on earth had they got it to do that?

Try [Manoela Ilic’s collection of page transitions](https://tympanus.net/Development/PageTransitions/) from 2013. Click on *Show next page transition*.

I could happily spend ten minutes navigating between six pages containing exactly the same information.

A year later, she published [a collection of buttons](https://tympanus.net/codrops/2014/05/12/morphing-buttons-concept/). You clicked on a button to open a dialogue box and the button itself became the dialogue box.

Did anybody actually need one of those?

Probably not. I’d have wanted one.

There goes Sunday afternoon, making the blue rectangle expand into the entire Northbank railway timetable.

On Monday morning, running down the stairs to the platform, I would like to know what time the bloody train leaves.

For some people, the movement itself can make them feel ill. A browser can [tell a page you prefer less motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion), just as it can pass on your [preference for a light or dark colour scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-color-scheme). [I’ve already written about that one](../journal/2026-12-12-dark-mode.html).

<figure class="rect">
  <div class="stage night"><details open><summary>Travel notice</summary><div class="box rounded">The 08.15 from Northbank will leave at 08.30.</div></details></div>
  <figcaption>Try closing the notice and opening it again with the keyboard. The notice slides in unless you’ve asked for less motion.</figcaption>
</figure>

Use the Tab key to get to the travel notice and you’ll see another rectangle. It [tells you where you are](https://www.w3.org/WAI/WCAG20/Understanding/focus-visible.html).

It was easy enough to make it disappear with `outline: none`. Try working your way through a booking form with the keyboard after somebody has done that and neglected to provide a replacement.

The one rectangle the browser had been kind enough to draw for us was the one we went to some trouble to remove.

## Back where we started

Before we learnt to separate content from presentation, we might have written this.

    <td bgcolor="#0000ff" align="center">

After a couple of decades of explaining to younger developers why they shouldn’t do that sort of thing, we can now write this.

    <td class="bg-blue-500 text-center">

Yes, I know. The second version uses Tailwind. Both classes refer to CSS rules, the shade of blue can be changed centrally and I can specify a different alignment on a small screen.

I still think it’s funny.

[Adam Wathan explained his reasoning](https://adamwathan.me/css-utility-classes-and-separation-of-concerns/) in 2017. Suppose I want a bit more space around the text of the travel notice. I can make the change right there in the HTML without having to investigate what else on the railway website depends on a class called `.notice`.

## Where does the light come from?

Codrops could make you want to build an entire website. [Steve Schoger](https://www.steveschoger.com/) could persuade you to change a single line of CSS.

He used to publish design tips on Twitter. Two versions of the same interface, side by side, with a short explanation of what he’d changed. The infuriating thing was how little he’d had to do to improve it.

Take the shadow under my rectangle.

<figure class="rect">
  <div class="stage"><div class="sample shadow"><input type="checkbox" id="offset"><label for="offset">Move the shadow down six pixels</label><div class="box rounded">The 08.15 from Northbank will leave at 08.30.</div></div></div>
  <figcaption>A six-pixel vertical offset.</figcaption>
</figure>

On the [Ladybug Podcast](https://github.com/ladybug-podcast/ladybug-website/blob/master/transcripts/24-design-for-developers.md), Schoger recalled that Wathan had suggested a tip about the vertical offset of a shadow. Schoger had assumed everybody knew about it.

The tips went viral. The two of them turned the idea into [*Refactoring UI*](https://refactoringui.com/), a book for developers who wanted their software to look decent and would appreciate some specific instructions.

What a good way to sell a book. By the time you were invited to buy it, you’d already improved something on your own website.

[Wathan had released Tailwind in 2017](https://adamwathan.me/tailwindcss-from-side-project-byproduct-to-multi-mullion-dollar-business/). The success of the book in December 2018, together with the growing interest in the framework, helped persuade him to work on Tailwind full-time.

I could have spent the afternoon reading the documentation for `box-shadow` and still have had no idea where to put the shadow.

## About that vertical centring

Meanwhile, CSS acquired variables of its own, Flexbox, Grid and even [nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/). To centre my rectangle in the space available, I can now [write this](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/place-items) on its parent.

    display: grid;
    place-items: center;

I feel we should pause for a moment to appreciate those two lines.

<figure class="rect">
  <div class="stage"><div class="box rounded now">The 08.15 from Northbank will leave at 08.30.</div></div>
  <figcaption>There. Horizontally and vertically.</figcaption>
</figure>

## Could you make it look a little more professional?

When Vercel [announced v0 in 2023](https://vercel.com/blog/announcing-v0-generative-ui), it could already produce interfaces using React, Tailwind CSS and shadcn/ui. After all these ingenious attempts to avoid writing CSS, we could finally ask a machine to do it.

I use [AI to build Interfaces](../journal/2026-12-12-built-with-ai.html). The CSS is ordinary CSS. There’s an impressive quantity of it.

Now that we can make a website look like practically anything, why do so many of the ones produced with AI look alike?

I have no idea how many of the websites I visit were made with AI. I know which ones I *think* were made with AI.

In [one recent experiment](https://arxiv.org/abs/2610.11539), several models were given the same design brief. The results tended to resemble one another more closely than they resembled a human designer’s answer to the same brief.

[Anthropic has published instructions](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics) for persuading Claude to be more adventurous in its choice of typefaces. Apparently you have to keep an eye on Space Grotesk as well as Inter.

I wonder how many of us have copied and pasted the same instructions for being original.

Suppose I ask for a clean, modern, professional-looking website for a railway company. What have I told the machine about my taste? If it comes back with something reassuringly familiar, there’s a fair chance I’ll say that’s very nice and move on.

At least with Bootstrap, we knew why all our websites looked alike.

And what exactly is it that I object to about all these AI-generated websites?

The blue rectangles with rounded corners. The generous padding. The subtle shadows.

I’ve just spent most of this article explaining how desperately we wanted all these things.

Some of us were even prepared to open Photoshop.

I wonder where the machine got its ideas from.

## The 08.15

In [one version of Pulse](../showroom/pulse-post-dashboard.html), try hiding the travel notice. Watch what happens to the weather.

It moves. Giving a train delay priority over the temperature seems perfectly reasonable until you find yourself having to look for the temperature in two different places.

Imagine the railway company deciding to rearrange the departures board every time a train is delayed.

If I catch the 08.15 every morning, the first thing I look for on the departures board is 08.15. Even when I know perfectly well that it’s late. Replacing it with 08.30 is a particularly effective way of making me think I’ve missed it.

<figure class="rect">
  <div class="stage"><table class="departures"><caption>Northbank departures</caption><thead><tr><th scope="col">Due</th><th scope="col">Platform</th><th scope="col">Expected</th></tr></thead><tbody><tr><th scope="row">08.10</th><td>2</td><td>On time</td></tr><tr class="late"><th scope="row">08.15</th><td>1</td><td>08.30</td></tr><tr><th scope="row">08.21</th><td>3</td><td>On time</td></tr></tbody></table></div>
  <figcaption>The fictional Northbank timetable. I’ve taken the shadow off.</figcaption>
</figure>

I can explain why I’ve kept both times. I’d have a much harder job explaining how much pleasure I get from seeing all those dots line up underneath one another.

A strip of blue across a row of figures will do nicely.

I’ve also put the table back.

As for my next little experiment, I can quite easily imagine how it will go.

> Could you put a blue rectangle in the middle of a web page for me, please?

The agent has created a React application, installed Tailwind CSS, added an animation library and generated six components.

<figure class="rect">
  <div class="stage finish"><div class="box rounded" aria-hidden="true"></div></div>
  <figcaption class="sr">A blue rectangle sits just to the right of the page’s centre line.</figcaption>
</figure>

The rectangle is slightly off-centre.

*P.S. I think it’s time to rewrite the whole thing in Rust and use an HTML canvas. I can work out the coordinates myself.*

## References & further reading

- W3C, [Cascading Style Sheets, level 1](https://www.w3.org/press-releases/1996/css1-rec/) (1996) and [Centring things](https://www.w3.org/Style/Examples/007/center.en.html). The latter is a surprisingly good history of the problem.
- Jeffrey Zeldman, [From Table Hacks to CSS Layout](https://alistapart.com/article/journey/) (2001). An excellent way to spend half an hour in 2001.
- Dave Shea, [CSS Zen Garden](https://csszengarden.com/), and Douglas Bowman, [Sliding Doors of CSS](https://alistapart.com/article/slidingdoors/) (2003).
- Alessandro Fulciniti, [More Nifty Corners](https://www.html.it/articoli/more-nifty-corners/) (2005). I particularly recommend the section on Internet Explorer 5.5.
- Ethan Marcotte, [Responsive Web Design](https://alistapart.com/article/responsive-web-design/) (2010), and Twitter, [Bootstrap 1.0](https://getbootstrap.com/1.0.0/) (2011).
- Manoela Ilic, [A Collection of Page Transitions](https://tympanus.net/codrops/2013/05/07/a-collection-of-page-transitions/) (2013) and [Morphing Buttons Concept](https://tympanus.net/codrops/2014/05/12/morphing-buttons-concept/) (2014), Codrops.
- Adam Wathan, [CSS Utility Classes and “Separation of Concerns”](https://adamwathan.me/css-utility-classes-and-separation-of-concerns/) (2017).
- Adam Wathan and Steve Schoger, [*Refactoring UI*](https://refactoringui.com/) (2018). Schoger tells the story of the Twitter tips in [Design for Developers](https://github.com/ladybug-podcast/ladybug-website/blob/master/transcripts/24-design-for-developers.md) on the Ladybug Podcast.
- Adam Wathan, [Tailwind CSS: From Side-Project Byproduct to Multi-Million Dollar Business](https://adamwathan.me/tailwindcss-from-side-project-byproduct-to-multi-mullion-dollar-business/) (2020).
- Vercel, [Announcing v0](https://vercel.com/blog/announcing-v0-generative-ui) (2023).
- Anthropic, [Prompting for frontend aesthetics](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics).
- Aman Rusia, Abhijit Bhole, Prashank Gupta and Dipanjan Dey, [Design Creativity Bench](https://arxiv.org/abs/2610.11539) (2026). In this preprint, the models tested generally met the brief but produced less varied designs than the human designers in the study.

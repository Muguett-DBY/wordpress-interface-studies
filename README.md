# Interface studies

[Open both previews](https://muguett-dby.github.io/wordpress-interface-studies/)

These two independent WordPress and Elementor projects explore how to explain the price of a service. The sites use fictional names and sample rates. Both run entirely in your browser.

## [Relay Nine](https://muguett-dby.github.io/wordpress-interface-studies/relay/)

Choose London, compare monthly and annual pricing, then configure the Desk plan. The annual estimate shows $432 due for the year, which works out to $36 per month. The download is a plain text estimate. No order is placed.

## [Kiln](https://muguett-dby.github.io/wordpress-interface-studies/kiln/)

Watch a six-second camera orbit around a copper sculpture. The render calculator starts with the film’s 144 frames and an illustrative time per frame. Try five frames on four workers. One worker needs a second round, and changing the worker count does not change the total amount of GPU time.

## How the previews were made

I built the templates on two isolated local WordPress installations. Each layout went through the Elementor template library and was saved as a page. Native headings, text and buttons sit alongside custom shortcode components. These files contain the front-end exports. The editing environment and the WordPress database remain offline.

I modeled the servers and sculpture in Blender using Python. The orbit is a 144-frame Cycles render at 24 fps. I used OpenAI Codex to help produce and test the studies.

To look at both examples locally, serve this folder with `python -m http.server 8188 --bind 127.0.0.1` and visit [the index](http://127.0.0.1:8188/). Forms, estimates and downloads use local state. Neither project takes payments, accepts uploads or sends form data.

The individual font licenses are included next to the fonts. The artwork, animation and designs are portfolio pieces by Yiping Su.

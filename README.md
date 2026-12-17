# quoteboard

A portfolio theme for freelancers, with a built-in quote follow-up page.

Most portfolio themes stop at showing your work. quoteboard adds the page
you need after the work is quoted: enter the day you sent a quote, the
client name, and the amount, and it returns Day 2, Day 5, and Day 9
follow-up dates with a short message for each one, ready to copy.

## Install

```bash
cd themes
git clone https://github.com/faasss/zola-theme-quoteboard quoteboard
```

Then set `theme = "quoteboard"` in your `config.toml`.

## Configure

```toml
[extra]
author_name = "Your Name (example)"
author_title = "Freelance designer (example)"
contact_email = "you@example.com"
```

## The follow-up page

Copy `content/follow-up.md` into your site (or keep the demo one). The
calculator runs entirely in the browser: no network requests, no cookies,
no client data leaves the page. A wrong-format date returns a clear error
instead of three wrong dates. Day 2 checks the quote landed, Day 5 offers
a concrete next step, Day 9 closes the loop and asks for a better month.

## Shortcode

Embed the same tool on any page with `{{ quote_follow_up() }}` (once per page).

## License

MIT.

More free tools for freelancers: https://faasss.github.io/faasss/tools/

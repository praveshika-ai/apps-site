# apps-site

The public web pages for Praveshika's apps, published with GitHub Pages at apps.praveshika.ai.

- **The look** is the one Teaching Studio and Research Labs share: the same lotus, fonts, colors and header. Only the accent is ours: plum, `#8e2f7e`.
- **`_data/company.yml`** fills the footer and the company page. Lines left empty aren't shown.
- **`_data/apps.yml`** holds the Google Play address. Fill it in when the listing is live, and the pages change from "Coming to Google Play" to a button.
- **`_data/tips.yml`** opens the tip page. **Never link to `/tip/` from another page.** The Google Play version of the app opens the home page and the privacy policy, and Google doesn't allow those to lead to a payment page of our own.
- `gif-maker/privacy.md` is a copy of `PRIVACY.md` in the app's repository, and the questions in `gif-maker/index.html` are the ones in the app. Change both together.
- `demo/` is the loop on the home page. Its clip is the app's own sample.
- To add an app: a folder with `index.html` and `privacy.md`, its mark in `marks/`, and a row in `index.html`.

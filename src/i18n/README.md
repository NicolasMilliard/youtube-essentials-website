# Website and extension localization

Use English as the source language. Consult the French version when the meaning
is unclear. Use the website translations as a reference for the extension settings.
Before releasing a language, compare the demo labels with the extension popup
and apply any corrections to both projects.

## Additional languages

| Language   | Locale | Writing guidelines                                                                                        |
| ---------- | ------ | --------------------------------------------------------------------------------------------------------- |
| Nederlands | nl     | Use direct verbs and keep the tone consistent throughout the FAQ.                                         |
| Română     | ro     | Preserve diacritics, especially ș and ț.                                                                  |
| Português  | pt-PT  | Use European Portuguese. Prefer “ecrã”, “definições” and “utilizador”.                                    |
| Suomi      | fi     | Check how compound words wrap on small screens.                                                           |
| Polski     | pl     | Check grammatical case in context, especially after verbs.                                                |
| Русский    | ru     | Check grammatical agreement and read theme names in complete sentences.                                   |
| 日本語     | ja     | Use polite です・ます forms in explanations and short labels in menus.                                    |
| العربية    | ar     | Use Modern Standard Arabic. Check Latin-script names, addresses and parentheses in right-to-left layouts. |

## Settings glossary

| Key under `demo` | English                           | French                                      | Meaning to preserve                                                                    |
| ---------------- | --------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------- |
| shorts           | Hide Shorts                       | Masquer les Shorts                          | Hides Shorts from view without deleting them.                                          |
| allow            | Allow on channels                 | Autoriser sur les chaînes                   | Keeps the Shorts tab on channel pages when the Shorts filter is active.                |
| games            | Hide Playables                    | Masquer les jeux                            | Applies to games you can play on YouTube. Gaming videos remain visible.                |
| promo            | Hide YouTube featured content     | Masquer les mises en avant YouTube          | Hides featured content on the home page. Video ads still play.                         |
| shopping         | Hide Shopping cards in the player | Masquer les fiches Shopping dans le lecteur | Hides product cards that appear in the video player.                                   |
| quiet            | Quiet watch                       | Quiet watch                                 | Hides the entire sidebar, including any chat or playlists shown there. Audio stays on. |
| subscriptions    | Open Subscriptions by default     | Ouvrir les abonnements par défaut           | Redirects the YouTube home page to the Subscriptions feed.                             |

Keep YouTube Essentials, Chrome and Firefox unchanged. For now, keep the name
Quiet watch in all languages, as in English and French. If the name changes,
update the privacy policy too. It uses the name directly. Check YouTube terminology
against the localized interface, especially Shorts, Playables and Shopping.

## Pre-release review

1. Adapt the tagline to convey the idea of watching the videos you chose without
   distractions. Read the headline, description and benefit together. Avoid
   implying that the extension removes background noise or blocks ads.
2. Review the demo in each state. Check all three theme prompts using `{{next}}`,
   the Short label using `{{title}}` and the links in the FAQ.
3. Compare each paragraph of the privacy policy with the English source.
   Keep local processing, storage and transmission distinct. Preserve the source
   date. Both existing versions omit Shopping from the list of preferences.
   Confirm that the extension saves this setting before adding it to the list.
4. Run `bun test`. On mobile and desktop, check line breaks, the language menu,
   accessible labels, the privacy policy and the 404 page.
5. Ask a second fluent speaker to review the translation in context. Record
   ambiguities and corrections in the review. Clearly flag translations that
   still need review by a native speaker.

## Enabling a locale

1. Add `locales/<tag>.json` and `locales/<tag>.pages.json` using the exact tag
   from `languages` in `config.ts`. Use `pt-PT` for European Portuguese.
2. Add both import functions to `published` in a review branch. This enables
   the menu, language suggestions, prerendering, alternate links and sitemap.
   URLs use lowercase tags (for example, `/pt-pt/`).
3. Add `public/share-<tag>.png` (1200 × 630) before release. Run `bun run verify`
   and inspect the generated home, privacy and 404 pages. Keep the locale
   out of the production registry until review is complete.

## Japanese and Arabic review notes

Both locales have had an AI translation and a second pass against the English
source. Independent native-speaker review is pending for both.

- Japanese uses [ゲームルーム](https://support.google.com/youtube/answer/14328604?hl=ja)
  for the YouTube feature and ゲーム in introductory copy. The headline breaks
  after the Japanese comma on narrow screens.
- Arabic uses Modern Standard Arabic. The theme control introduces each option
  as a standalone label so the system setting and the light and dark options
  all read naturally. Check the wording of الألعاب against the localized
  YouTube interface during native review.
- Both policies preserve the original date and list of preferences. Confirm
  whether the extension saves the Shopping setting before revising that list.

## Dutch, Romanian and European Portuguese review notes

All three translations have had a second AI pass against the English source.
Independent native-speaker review is pending for all three.

- Dutch uses informal “je”. The demo uses [Playables](https://support.google.com/youtube/answer/14328604?hl=nl)
  for the feature and the introduction uses “games”.
- Romanian uses the informal singular and [Sală de jocuri](https://support.google.com/youtube/answer/14328604?hl=ro)
  for the YouTube section. Keep “în prim-plan” distinct from paid ads.
- European Portuguese uses “definições”, “subscrições”, “separador”, “ecrã”
  and “telemóvel”. Verify “Jogos” against the YouTube interface in Portugal
  during native review. Use the tag `pt-PT` and the lowercase route `/pt-pt/`.
- All three policies retain the source date, local storage API names and
  preference list. The Shopping setting still needs confirmation in the extension.

## Finnish, Polish and Russian review notes

All three translations have had a second AI pass against the English source.
Independent native-speaker review is pending for all three.

- Finnish uses [Pelattavat](https://support.google.com/youtube/answer/14328604?hl=fi)
  in the demo and “pelit” in introductory copy. Keep the hyphen in compounds
  such as “Shorts-videot” and “Tilaukset-sivu”.
- Polish uses “filmy Shorts” for the videos and “Shorts” for the tab. Inflect
  the noun before the brand in context. Confirm “Gry” in the Polish interface.
- Russian uses [Игротека](https://support.google.com/youtube/answer/14328604?hl=ru)
  for Playables and “Подписки” for the subscriptions tab. Theme labels agree
  with the feminine noun “тема”.
- The policy translations retain the source date, local storage API names
  and preference list. The Shopping setting still needs confirmation.

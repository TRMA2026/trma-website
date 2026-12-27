# TRMA public website

Public pages live here on GitHub Pages. MemberClicks (trma.memberclicks.net) stays the back end for login, directories, library and forms. Any page not on this site is forwarded to the same address on MemberClicks by `404.html`.

## Change the name
Open `_config.yml` and edit `short_name`, `full_name` and `tagline`. Every page title, header, footer and sentence that uses the name updates.

## Other common edits
| To change | Edit |
|---|---|
| Menu | `_data/nav.yml` |
| Rotating headlines on the home page | `_data/headlines.yml` |
| Industries on the home page | `_data/industries.yml` |
| Austin agenda | `_data/agenda_2027_spring.yml` |
| Slideshow, home page | `_data/home_photos.yml` |
| Leave a photo out of the slideshows | `_data/hidden_photos.yml` |
| Slideshow, Past Conferences | add images to a folder named City-Year in `assets/img/conferences/`, such as `Atlanta-2025` |
| "Since 1997" photos | add to `assets/img/early-years/`, named Year-City, such as `1999-Toronto.jpg` |
| Board of Directors | `_data/board.yml` |
| Member companies and logos | `_data/members.yml`. Logo files go in `assets/img/members/`. A company with no logo shows its name. |
| Committees | `_data/committees.yml` |
| Austin speakers | `_data/speakers.yml` |
| Sponsors | `_data/sponsors.yml` |
| Colors | the first lines of `assets/css/site.css` |

## Preview
1. Upload everything in this folder to the `trma-website` repo, folders included.
2. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
3. After a minute or two: https://trma2026.github.io/trma-website/

The repo and preview are public. While `draft: true`, the site shows a "Draft" bar and asks search engines not to list it, but anyone with the link can open it.

## Search engines
Each page's `seo_title` and `description` (top of its file) are what Google shows. `sitemap.xml` and `robots.txt` build themselves. When the next conference replaces Austin, update the `event:` lines at the top of its page.
## Microsoft Clarity
Paste the project ID into `clarity_id` in `_config.yml`. Leave it empty to turn Clarity off. Don't add Clarity to MemberClicks pages, which handle logins and payments.
## Launch day
1. `_config.yml`: set `draft: false`, `url: "https://www.trmanet.org"`, `baseurl: ""`. Set `dba_filed: true` only if the assumed name is filed.
2. MemberClicks must first switch its primary domain to trma.memberclicks.net, or forwarded pages will loop.
3. Settings > Pages > Custom domain: `www.trmanet.org`.
4. At Network Solutions, point the `www` CNAME to `trma2026.github.io`, and the root A records to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. Leave MX and TXT records alone, since they run email.
5. Turn on Enforce HTTPS once it is offered.
6. Add the site to Google Search Console and Bing Webmaster Tools, paste their codes into `_config.yml`, and submit `https://www.trmanet.org/sitemap.xml` to both.

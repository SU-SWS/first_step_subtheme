# [First Step Subtheme](https://github.com/SU-SWS/first_step_subtheme)
##### Version: 1.1.1


Description
---

The First Step Subtheme is a Stanford sub-theme that works with the Stanford Basic theme and was built by modifying the [Stanford Starter](https://github.com/SU-SWS/stanford_starter) Subtheme.

Documentation
---
See subtheming guides and best practices here:
https://devguide.sites.stanford.edu/front-end/drupal/sub-themes

Sites
---
This subtheme is installed on https://techsource.stanford.edu

Configuration
---

Nothing special needed. Install, enable, and set as the default active theme.

Developer
---

If you wish to develop on this theme you will most likely need to compile some new css. Please use the sass structure provided and compile with the sass compiler packaged in this theme. To install:

```
npm install
```
After you've made a change you want to see processed, you can run:
```
npm run build/yarn build
```
This will process scss, js, and asset files, preparing them from the src directory to the dist directory.

```
npm run watch/yarn watch
```
This will watch the scss files and compile them upon saving.

GitPod
---
1. Add your ssh key to [GitPod](https://gitpod.io/variables)
   1. It is recommended to have a password-less ssh key for simplicity.
      1. `ssh-keygen -b 4096`, press enter when asked for the password
      2. Add this ssh public key to the necessary services: Acquia, Github, etc.
   2. Get the base64 string of your ssh key files
      1. `cat id_rsa | base64` for the private key
      2. `cat id_rsa.pub | base64` for the public key.
   3. In GitPod, add the variable named `SSH_PRIVATE_KEY` with the private key
   4. In GitPod, add the variable named `SSH_PUBLIC_KEY` with the public key
   5. In Gitpod, add the variable named `GITCONFIG` with the base64 of your git config: `cat ~/.gitconfig | base64`
2. Recommended, but not required:
   1. install the GitPod browser plugin
   2. Configure your browser settings for an easier experience: https://www.gitpod.io/docs/configure/browser-settings
3. Open a gitpod workspace with [these instructions](https://www.gitpod.io/docs/getting-started#start-your-first-workspace)


Contribution / Collaboration
---

You are welcome to contribute functionality, bug fixes, or documentation to this theme. If you would like to suggest a fix or new functionality you may add a new issue to the GitHub issue queue or you may fork this repository and submit a pull request. For more help please see [GitHub's article on fork, branch, and pull requests](https://help.github.com/articles/using-pull-requests)

## Source Finder pilot

The **TechSource Source Finder** block uses the same Decoupled Blocks (PDB)
mechanism as the Resources Directory in this theme. The Stanford profile's
block plugin renders the host element and attaches the widget when the block is
placed. The search runs in the visitor's browser. The block disables Brandon's
search-event and feedback tracking.

### Try it on a TechSource test site

1. Deploy the pilot revision of this theme to the test or duplicate site and
   rebuild Drupal caches. The site needs the First Step subtheme, Decoupled
   Blocks, and Stanford Profile Helper.
2. In the test page's Layout Builder, choose **Add block** and search for
   **TechSource Source Finder**. Hide the Drupal block label, since the widget
   supplies its own heading, and save the layout. An administrator can also
   place the block in the subtheme's Content region under **Structure → Block
   layout** with page visibility restricted to the test page path.
3. Open the saved page as a signed-out visitor. Try “smart TV on wifi”,
   “register my laptop on wifi”, and “I need to print something”. The first
   links should be Residential Network Tool, Stanford Device Registration,
   and Cardinal Print respectively. Try the category filter and Show more.
4. On a narrow screen, tab through the controls and open a result. Check the
   browser console on the real site, including with normal asset aggregation.
   The widget inserts a style element inside a shadow root. If the site's
   content security policy blocks the styles, adapt the stylesheet delivery.
5. Visit a page without the block and confirm the widget library is absent.
   Remove the placement from the test page to roll back the pilot.

### Content ownership

The public pilot includes the 742 student-facing records from the attachment.
For a refresh, export the **All Kept** rows with their matching **Page Index**
metadata. The prototype spreadsheet updater also includes the separated rows,
so filter its output to records with `s === "kept"` before committing a new
snapshot. Updating the snapshot still needs a theme deployment. Guides and routing rules
are hand-authored in the widget.

For ongoing use, make Drupal the editorial source for resource URLs, titles,
summaries, audience, categories and review status. Import an initial reviewed
set keyed by source URL, then give TechSource editors ownership of revisions.
Start with the existing Resources Directory and its Algolia integration. Its
current result link renderer converts URLs to local paths, so external links
need an explicit destination field and renderer. Keep published resources
eligible for public search and keep review-only records outside that index.
Use representative searches from the pilot to check ranking, and model
promoted guides and device routes separately so editors can update those
answers without deploying JavaScript.

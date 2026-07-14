# Implementation Plan

- [x] 1. Create the base HTML file with global styles and navigation





  - Create `index.html` with `<!DOCTYPE html>`, meta viewport, Google Fonts links (`Playfair Display`, `Inter`), and a `<style>` block with CSS custom properties for the color palette, reset, and base typography
  - Implement the sticky `<nav>` with logo text, desktop nav links, and a hamburger button (`☰`) for mobile
  - Write the CSS for the nav: fixed positioning, dark green background, flex layout, and mobile dropdown toggle styles
  - Add JavaScript `<script>` block with the hamburger toggle handler and smooth-scroll behavior
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 9.1, 9.2, 9.3_

- [x] 2. Implement the Hero section





  - Add the `#home` `<section>` with a full-viewport-height hero div containing the tagline `<h1>`, sub-tagline `<p>`, and two CTA buttons ("Join Us", "Donate")
  - Write CSS for the hero: green gradient background, centered flex layout, white text, button styles with hover states
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 3. Implement the Mission Intro and Program Highlights cards





  - Below the hero (still inside `#home`), add a centered mission paragraph and a 4-card grid section
  - Each card includes an emoji icon, program name `<h3>`, and a one-line description
  - Write CSS for the card grid: 4 columns on desktop, 2 on tablet, 1 on mobile; card hover lift effect
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 4. Implement the About Us section





  - Add `#about` `<section>` with three subsections: Story/Mission/Vision text block, Core Values grid (4 items with icons), and Team grid (4 placeholder cards)
  - Team cards: circular avatar placeholder div, name `<h4>`, role `<p>`
  - Write CSS for two-column story layout on desktop, 4-column values grid, responsive team card flex-wrap
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 5. Implement the Programs / Services section




  - Add `#programs` `<section>` with 4 program cards: Tree Plantation Drives, Community Awareness Campaigns, School Environmental Education, Waste Management Initiatives
  - Each card: icon, `<h3>` title, `<p>` description
  - Write CSS: 2×2 grid on desktop, single column on mobile; card border-left accent in primary green
  - _Requirements: 5.1, 5.2, 5.3_
-

- [x] 6. Implement the Impact and Gallery section




  - Add `#impact` `<section>` with a stats bar (4 counters: trees, communities, volunteers, events) and a gallery grid (6 placeholder colored divs with caption text)
  - Write CSS: stats bar flex row with large number styling; gallery CSS grid 3-col desktop, 2-col tablet, 1-col mobile; placeholder divs with green-tone background colors
  - _Requirements: 6.1, 6.2, 6.3_
-

- [x] 7. Implement the Contact Us section




  - Add `#contact` `<section>` with a two-column layout: left side has the `<form>` (Name input, Email input, Message textarea, Submit button with `required` attributes); right side has address, phone, email text and three social media icon links (Facebook, Twitter, Instagram)
  - Write CSS: two-column flex layout on desktop, stacked on mobile; form input styles, focus states, submit button style matching CTA
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [x] 8. Implement the Footer





  - Add `<footer>` with dark green background, three columns: short about blurb, quick links list (anchors to all section IDs), and social icons
  - Add a bottom copyright bar
  - Write CSS for footer layout, link styles, responsive stacking on mobile
  - _Requirements: 8.1, 8.2, 8.3_

- [x] 9. Polish responsive layout and cross-section consistency




  - Add `@media` query blocks for `max-width: 768px` and `max-width: 1024px` covering all sections not yet handled
  - Verify section padding, container max-width centering, and font scale are consistent across all sections
  - Ensure the scroll-spy (IntersectionObserver) correctly highlights the active nav link as the user scrolls
  - _Requirements: 9.3, 9.4, 9.5, 1.2_

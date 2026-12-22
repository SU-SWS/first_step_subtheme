/**
 * Mount Brandon's widget on the element rendered by Stanford's PDB block.
 * Custom elements also initialize blocks inserted after the page has loaded.
 */
(() => {
  const tag = 'techsource-source-finder';
  if (customElements.get(tag)) {
    return;
  }

  class SourceFinderBlock extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) {
        return;
      }
      this.setAttribute('data-track', 'off');
      this.setAttribute('data-theme', 'light');
      window.SourceFinder.mount(this);
    }
  }

  customElements.define(tag, SourceFinderBlock);
})();

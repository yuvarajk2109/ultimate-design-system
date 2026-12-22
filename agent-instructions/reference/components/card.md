# Card

Kind: CSS: classes on native HTML, no framework component.

Container with optional header and footer around required content.

Variants and properties: Bordered; interactive.

## Usage

- For a summary figure use a Stat Tile, which is a card with a label, a value and a change.

## Header, Content and Footer

HTML

```html
<div class="yk21w-grid">
  <article class="yk21w-card">
    <div class="yk21w-card-header">
      <h3>Team Plan</h3>
    </div>
    <div class="yk21w-card-content">
      <p class="yk21w-muted">Unlimited projects and shared workspaces for up to twenty people.</p>
    </div>
    <div class="yk21w-card-footer">
      <button class="yk21w-button yk21w-button-secondary">Compare</button>
      <button class="yk21w-button">Choose plan</button>
    </div>
  </article>
  <article class="yk21w-card">
    <div class="yk21w-card-content">
      <p>Content only. Header and footer are optional.</p>
    </div>
  </article>
  <a class="yk21w-card yk21w-card-interactive" href="#">
    <div class="yk21w-card-header">
      <h3>Interactive</h3>
    </div>
    <div class="yk21w-card-content">
      <p class="yk21w-muted">The whole card is a link.</p>
    </div>
  </a>
</div>
```

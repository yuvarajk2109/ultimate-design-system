# Stat Tile

Kind: CSS: classes on native HTML, no framework component.

One figure with its label and change, on a card.

Variants and properties: Neutral or event-coloured change; group that wraps.

## Usage

- Say the direction of a change in words, such as Up or Down. The colour alone does not carry it.
- Green and red mean good and bad, not up and down: more overdue invoices is an error tone.
- Tiles in a stat group share the row and wrap on narrow screens.

## Group

HTML

```html
<div class="yk21w-stat-group">
  <div class="yk21w-card yk21w-stat">
    <p class="yk21w-stat-label">Revenue this month</p>
    <p class="yk21w-stat-value">48,200</p>
    <p class="yk21w-stat-change yk21w-success">Up 12% on November</p>
  </div>
  <div class="yk21w-card yk21w-stat">
    <p class="yk21w-stat-label">Overdue invoices</p>
    <p class="yk21w-stat-value">7</p>
    <p class="yk21w-stat-change yk21w-error">Up 3 on November</p>
  </div>
  <div class="yk21w-card yk21w-stat">
    <p class="yk21w-stat-label">Active customers</p>
    <p class="yk21w-stat-value">1,284</p>
    <p class="yk21w-stat-change">Same as November</p>
  </div>
</div>
```

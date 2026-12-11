# Chart

Kind: CSS: classes on native HTML, no framework component.

Container for a chart from any chart library.

Variants and properties: Title, legend and empty state; uses the data colour tokens.

## Container With Legend

HTML

```html
<div class="yk21w-grid yk21w-grid-lg">
  <figure class="yk21w-chart">
    <div class="yk21w-chart-header">
      <h3>Visits</h3>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Download data">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-download"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Download data</span>
      </span>
    </div>
    <ul class="yk21w-chart-legend">
      <li><span class="yk21w-chart-key yk21w-data-1"></span>New</li>
      <li><span class="yk21w-chart-key yk21w-data-2"></span>Returning</li>
    </ul>
    <div class="yk21w-chart-canvas">
      <svg viewBox="0 0 480 220" role="img" aria-label="Visits by month">
        <line class="yk21w-chart-grid" x1="32" x2="448" y1="188" y2="188"></line>
        <line class="yk21w-chart-grid" x1="32" x2="448" y1="140" y2="140"></line>
        <line class="yk21w-chart-grid" x1="32" x2="448" y1="92" y2="92"></line>
        <line class="yk21w-chart-grid" x1="32" x2="448" y1="44" y2="44"></line>
        <rect class="yk21w-data-1" x="48.599999999999994" y="92" width="24" height="96" rx="4"></rect>
        <rect class="yk21w-data-2" x="74.6" y="116" width="24" height="72" rx="4"></rect>
        <text class="yk21w-chart-label" x="73.6" y="208" text-anchor="middle">Jan</text>
        <rect class="yk21w-data-1" x="131.8" y="56" width="24" height="132" rx="4"></rect>
        <rect class="yk21w-data-2" x="157.8" y="98" width="24" height="90" rx="4"></rect>
        <text class="yk21w-chart-label" x="156.8" y="208" text-anchor="middle">Feb</text>
        <rect class="yk21w-data-1" x="215" y="74" width="24" height="114" rx="4"></rect>
        <rect class="yk21w-data-2" x="241" y="80" width="24" height="108" rx="4"></rect>
        <text class="yk21w-chart-label" x="240" y="208" text-anchor="middle">Mar</text>
        <rect class="yk21w-data-1" x="298.20000000000005" y="20" width="24" height="168" rx="4"></rect>
        <rect class="yk21w-data-2" x="324.20000000000005" y="68" width="24" height="120" rx="4"></rect>
        <text class="yk21w-chart-label" x="323.20000000000005" y="208" text-anchor="middle">Apr</text>
        <rect class="yk21w-data-1" x="381.40000000000003" y="44" width="24" height="144" rx="4"></rect>
        <rect class="yk21w-data-2" x="407.40000000000003" y="32" width="24" height="156" rx="4"></rect>
        <text class="yk21w-chart-label" x="406.40000000000003" y="208" text-anchor="middle">May</text>
      </svg>
    </div>
  </figure>
  <figure class="yk21w-chart">
    <div class="yk21w-chart-header">
      <h3>Revenue</h3>
    </div>
    <div class="yk21w-chart-empty">No data for this period</div>
  </figure>
</div>
```

## Data Colours in Order

HTML

```html
<ul class="yk21w-chart-legend">
  <li><span class="yk21w-chart-key yk21w-data-1"></span>Series 1</li>
  <li><span class="yk21w-chart-key yk21w-data-2"></span>Series 2</li>
  <li><span class="yk21w-chart-key yk21w-data-3"></span>Series 3</li>
  <li><span class="yk21w-chart-key yk21w-data-4"></span>Series 4</li>
  <li><span class="yk21w-chart-key yk21w-data-5"></span>Series 5</li>
  <li><span class="yk21w-chart-key yk21w-data-6"></span>Series 6</li>
  <li><span class="yk21w-chart-key yk21w-data-7"></span>Series 7</li>
  <li><span class="yk21w-chart-key yk21w-data-8"></span>Series 8</li>
</ul>
```

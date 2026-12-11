# Slider

Kind: CSS: classes on native HTML, no framework component.

Pick a value in a range, built on `<input type="range">`.

Variants and properties: Steps; disabled.

## Default

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="s1">Volume</label>
  <input class="yk21w-slider" type="range" id="s1" min="0" max="100" value="60">
</div>
<div class="yk21w-slider-field">
  <label class="yk21w-label" for="s2">Rating</label>
  <input class="yk21w-slider" type="range" id="s2" min="1" max="5" step="1" value="4">
  <div class="yk21w-slider-ticks"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
</div>
<div class="yk21w-field">
  <label class="yk21w-label" for="s3">Disabled</label>
  <input class="yk21w-slider" type="range" id="s3" value="30" disabled>
</div>
```

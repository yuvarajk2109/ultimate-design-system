# Carousel

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Horizontal slides with swipe and motion.

Variants and properties: Prev and next buttons; indicators; autoplay; loop.

## Swipe, Buttons and Autoplay

HTML

```html
<div class="yk21w-carousel" data-yk21w-carousel data-autoplay="5000" data-loop aria-label="Highlights">
  <div class="yk21w-carousel-track">
    <div class="yk21w-carousel-slide">
      <div>Plan</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Design</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Build</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Ship</div>
    </div>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wCarousel label="Highlights" [autoplay]="5000" loop>
  @for (s of slides; track s.title) {
    <div class="yk21w-carousel-slide">...</div>
  }
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCarousel label="Highlights" :autoplay="5000" loop>
  <div v-for="s in slides" :key="s.title" class="yk21w-carousel-slide">...</div>
</Yk21wCarousel>
```

## Several per View

HTML

```html
<div class="yk21w-carousel yk21w-carousel-multi" data-yk21w-carousel aria-label="Projects">
  <div class="yk21w-carousel-track">
    <div class="yk21w-carousel-slide">
      <div>Project 1</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Project 2</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Project 3</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Project 4</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Project 5</div>
    </div>
    <div class="yk21w-carousel-slide">
      <div>Project 6</div>
    </div>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wCarousel class="yk21w-carousel-multi" label="Projects">
  <div class="yk21w-carousel-slide">...</div>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCarousel class="yk21w-carousel-multi" label="Projects">
  <div class="yk21w-carousel-slide">...</div>
</Yk21wCarousel>
```

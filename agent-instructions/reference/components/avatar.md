# Avatar

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Profile image with initials fallback when the image fails.

Variants and properties: Sizes; circle; group with overflow count.

## Sizes and Fallback

HTML

```html
<span class="yk21w-avatar yk21w-avatar-sm" role="img" aria-label="Ada Lovelace">AL</span>
<span class="yk21w-avatar" role="img" aria-label="Ada Lovelace">AL</span>
<span class="yk21w-avatar yk21w-avatar-lg" role="img" aria-label="Ada Lovelace">AL</span>
<span class="yk21w-avatar yk21w-avatar-xl" role="img" aria-label="Ada Lovelace">AL</span>
<span class="yk21w-avatar" role="img" aria-label="Broken image falls back to initials">
  <img src="missing-photo.jpg" alt>
  GH
</span>
<span class="yk21w-avatar yk21w-avatar-lg" role="img" aria-label="Unknown user">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-user"></use></svg>
</span>
```

Angular (import from `yk21.web/angular`)

```html
<span yk21wAvatar name="Ada Lovelace" size="sm"></span>
<span yk21wAvatar name="Ada Lovelace" size="xl"></span>
<!-- A failed image falls back to the initials -->
<span yk21wAvatar name="Grace Hopper" src="/photos/grace.jpg"></span>
<span yk21wAvatar size="lg" label="Unknown user"><svg yk21wIcon="user"></svg></span>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wAvatar name="Ada Lovelace" size="sm" />
<Yk21wAvatar name="Ada Lovelace" size="xl" />
<!-- A failed image falls back to the initials -->
<Yk21wAvatar name="Grace Hopper" src="/photos/grace.jpg" />
<Yk21wAvatar size="lg" label="Unknown user"><Yk21wIcon name="user" /></Yk21wAvatar>
```

## Group

HTML

```html
<div class="yk21w-avatar-group">
  <span class="yk21w-avatar" role="img" aria-label="AL">AL</span>
  <span class="yk21w-avatar" role="img" aria-label="GH">GH</span>
  <span class="yk21w-avatar" role="img" aria-label="KJ">KJ</span>
  <span class="yk21w-avatar" role="img" aria-label="MH">MH</span>
  <span class="yk21w-tooltip">
    <span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span>
    <span class="yk21w-tooltip-content" role="tooltip">Three more people</span>
  </span>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div class="yk21w-avatar-group">
  @for (p of people; track p) {<span yk21wAvatar [name]="p"></span>}
  <span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<div class="yk21w-avatar-group">
  <Yk21wAvatar v-for="p in people" :key="p" :name="p" />
  <span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span>
</div>
```

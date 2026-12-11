# Accordion

Kind: CSS: classes on native HTML, no framework component.

Vertically stacked headings that each reveal a section, built on `<details>`.

Variants and properties: One open at a time by default, first item open; multiple; disabled item; border on the accordion, on items, or both.

## One Open at a Time

HTML

```html
<div class="yk21w-accordion">
  <details class="yk21w-accordion-item" name="acc-1" open>
    <summary>What is included in the plan?</summary>
    <div class="yk21w-accordion-content">Unlimited projects, shared workspaces and priority support.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-1">
    <summary>Can I change plans later?</summary>
    <div class="yk21w-accordion-content">Yes. Changes apply from the next billing period.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-1">
    <summary>Is there a free trial?</summary>
    <div class="yk21w-accordion-content">Every plan starts with fourteen days free.</div>
  </details>
</div>
```

## Multiple Open

HTML

```html
<div class="yk21w-accordion">
  <details class="yk21w-accordion-item" open>
    <summary>What is included in the plan?</summary>
    <div class="yk21w-accordion-content">Unlimited projects, shared workspaces and priority support.</div>
  </details>
  <details class="yk21w-accordion-item">
    <summary>Can I change plans later?</summary>
    <div class="yk21w-accordion-content">Yes. Changes apply from the next billing period.</div>
  </details>
  <details class="yk21w-accordion-item">
    <summary>Is there a free trial?</summary>
    <div class="yk21w-accordion-content">Every plan starts with fourteen days free.</div>
  </details>
</div>
```

## Disabled Item

HTML

```html
<div class="yk21w-accordion">
  <details class="yk21w-accordion-item" name="acc-3" open>
    <summary>Account</summary>
    <div class="yk21w-accordion-content">Name, email and password.</div>
  </details>
  <details class="yk21w-accordion-item yk21w-accordion-item-disabled" name="acc-3">
    <summary tabindex="-1" aria-disabled="true">Billing</summary>
    <div class="yk21w-accordion-content">Only owners can see billing.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-3">
    <summary>Notifications</summary>
    <div class="yk21w-accordion-content">Email and in-app alerts.</div>
  </details>
</div>
```

## Bordered Accordion

HTML

```html
<div class="yk21w-accordion yk21w-accordion-bordered">
  <details class="yk21w-accordion-item" name="acc-4" open>
    <summary>What is included in the plan?</summary>
    <div class="yk21w-accordion-content">Unlimited projects, shared workspaces and priority support.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-4">
    <summary>Can I change plans later?</summary>
    <div class="yk21w-accordion-content">Yes. Changes apply from the next billing period.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-4">
    <summary>Is there a free trial?</summary>
    <div class="yk21w-accordion-content">Every plan starts with fourteen days free.</div>
  </details>
</div>
```

## Bordered Items

HTML

```html
<div class="yk21w-accordion yk21w-accordion-separated">
  <details class="yk21w-accordion-item" name="acc-5" open>
    <summary>What is included in the plan?</summary>
    <div class="yk21w-accordion-content">Unlimited projects, shared workspaces and priority support.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-5">
    <summary>Can I change plans later?</summary>
    <div class="yk21w-accordion-content">Yes. Changes apply from the next billing period.</div>
  </details>
  <details class="yk21w-accordion-item" name="acc-5">
    <summary>Is there a free trial?</summary>
    <div class="yk21w-accordion-content">Every plan starts with fourteen days free.</div>
  </details>
</div>
```

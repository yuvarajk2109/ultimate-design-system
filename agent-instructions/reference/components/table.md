# Table

Kind: CSS: classes on native HTML, no framework component.

Plain data table.

Variants and properties: Bordered rows; striped; compact; scrolls horizontally on narrow screens.

## Default

HTML

```html
<div class="yk21w-table-wrap">
  <table class="yk21w-table">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Team</th>
        <th scope="col">Status</th>
        <th scope="col" class="yk21w-num">Commits</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>Engineering</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">1,240</td>
      </tr>
      <tr aria-selected="true">
        <td>Grace Hopper</td>
        <td>Engineering</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">980</td>
      </tr>
      <tr>
        <td>Katherine Johnson</td>
        <td>Research</td>
        <td>
          <span class="yk21w-marker-status yk21w-warning">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
            Away
          </span>
        </td>
        <td class="yk21w-num">1,530</td>
      </tr>
      <tr>
        <td>Margaret Hamilton</td>
        <td>Research</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">2,210</td>
      </tr>
      <tr>
        <td>Alan Turing</td>
        <td>Design</td>
        <td>
          <span class="yk21w-marker-status">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-clock"></use></svg>
            Offline
          </span>
        </td>
        <td class="yk21w-num">640</td>
      </tr>
    </tbody>
  </table>
</div>
```

## Striped

HTML

```html
<div class="yk21w-table-wrap">
  <table class="yk21w-table yk21w-table-striped">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Team</th>
        <th scope="col">Status</th>
        <th scope="col" class="yk21w-num">Commits</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>Engineering</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">1,240</td>
      </tr>
      <tr>
        <td>Grace Hopper</td>
        <td>Engineering</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">980</td>
      </tr>
      <tr>
        <td>Katherine Johnson</td>
        <td>Research</td>
        <td>
          <span class="yk21w-marker-status yk21w-warning">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
            Away
          </span>
        </td>
        <td class="yk21w-num">1,530</td>
      </tr>
      <tr>
        <td>Margaret Hamilton</td>
        <td>Research</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">2,210</td>
      </tr>
      <tr>
        <td>Alan Turing</td>
        <td>Design</td>
        <td>
          <span class="yk21w-marker-status">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-clock"></use></svg>
            Offline
          </span>
        </td>
        <td class="yk21w-num">640</td>
      </tr>
    </tbody>
  </table>
</div>
```

## Compact and Bordered

HTML

```html
<div class="yk21w-table-wrap">
  <table class="yk21w-table yk21w-table-compact yk21w-table-bordered">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Team</th>
        <th scope="col">Status</th>
        <th scope="col" class="yk21w-num">Commits</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>Engineering</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">1,240</td>
      </tr>
      <tr>
        <td>Grace Hopper</td>
        <td>Engineering</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">980</td>
      </tr>
      <tr>
        <td>Katherine Johnson</td>
        <td>Research</td>
        <td>
          <span class="yk21w-marker-status yk21w-warning">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
            Away
          </span>
        </td>
        <td class="yk21w-num">1,530</td>
      </tr>
      <tr>
        <td>Margaret Hamilton</td>
        <td>Research</td>
        <td>
          <span class="yk21w-marker-status yk21w-success">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
            Active
          </span>
        </td>
        <td class="yk21w-num">2,210</td>
      </tr>
      <tr>
        <td>Alan Turing</td>
        <td>Design</td>
        <td>
          <span class="yk21w-marker-status">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-clock"></use></svg>
            Offline
          </span>
        </td>
        <td class="yk21w-num">640</td>
      </tr>
    </tbody>
  </table>
</div>
```

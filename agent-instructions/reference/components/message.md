# Message

Kind: CSS: classes on native HTML, no framework component.

A message in a conversation.

Variants and properties: Optional avatar, header and footer; start or end alignment.

## Conversation

HTML

```html
<div class="yk21w-conversation">
  <div class="yk21w-marker-separator" role="separator">Today</div>
  <div class="yk21w-message">
    <span class="yk21w-avatar yk21w-avatar-sm" role="img" aria-label="Grace Hopper">GH</span>
    <div class="yk21w-message-body">
      <div class="yk21w-message-header">
        <span class="yk21w-message-author">Grace Hopper</span>
        <time>09:12</time>
      </div>
      <div class="yk21w-bubble-group">
        <div class="yk21w-bubble">Did the colour tokens land?</div>
        <div class="yk21w-bubble">I want to try the new seed.</div>
      </div>
    </div>
  </div>
  <div class="yk21w-message yk21w-message-end">
    <div class="yk21w-message-body">
      <div class="yk21w-bubble-group">
        <div class="yk21w-bubble yk21w-bubble-primary">Yes, this morning.</div>
        <div class="yk21w-bubble yk21w-bubble-primary">Change one value and everything follows.</div>
      </div>
      <div class="yk21w-message-footer">
        <span class="yk21w-marker-status yk21w-success">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
          Read
        </span>
      </div>
    </div>
  </div>
  <p class="yk21w-marker-note">Grace pinned a message</p>
  <div class="yk21w-message">
    <div class="yk21w-message-body">
      <div class="yk21w-message-header">
        <span class="yk21w-message-author">Build bot</span>
        <time>09:20</time>
      </div>
      <div class="yk21w-bubble yk21w-bubble-outline">No avatar, header only.</div>
    </div>
  </div>
</div>
```

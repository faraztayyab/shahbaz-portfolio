"use client";

export function ContextMenu() {
  return (
    <>
<div className="menu ctx" id="ctx" role="menu" hidden={true}>
  <button role="menuitem" data-cmd="spotlight">Spotlight… <kbd>⌘K</kbd></button>
  <button role="menuitem" data-cmd="wallpaper">Change Wallpaper</button>
  <button role="menuitem" data-cmd="theme">Toggle Appearance</button>
  <button role="menuitem" data-cmd="grid">Show Layout Grid</button>
  <hr />
  <button role="menuitem" data-cmd="copy">Copy Email Address</button>
  <button role="menuitem" data-cmd="aboutWin">Get Info</button>
  <hr />
  <div className="hint">Hold ⇧ for the browser's menu</div>
</div>
    </>
  );
}

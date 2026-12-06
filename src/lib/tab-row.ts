/**
 * Class overrides that let the shadcn Tabs pieces wear the site's own tab-row styles
 * (.seg, .stage-tabs, .shift-tabs in globals.css). That CSS is unlayered, so it already wins
 * wherever it sets a property; these undo the few Tabs utilities it leaves alone.
 */
/** Root: no box of its own, so the list and panel stay children of the section's layout. */
export const TAB_ROOT = "contents";
/** List: its height comes from the tabs inside it, not a fixed 36px. */
export const TAB_LIST = "group-data-[orientation=horizontal]/tabs:h-auto";
/** Tab: sized by its own padding, not stretched to fill the row, with the page's line height. */
export const TAB = "h-auto flex-none leading-[inherit]";
/** Panel: sized like any other block, not grown to fill a flex parent. */
export const TAB_PANEL = "flex-initial";

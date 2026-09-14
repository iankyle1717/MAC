import { useEffect } from "react";

// ════════════════════════════════════════════════════════════════════════
// This component used to toggle a "dark" class directly on <body> —
// completely independently of ThemeContext's data-theme attribute. Two
// separate, uncoordinated dark-mode switches (this one, and the one in
// ThemeContext) was the real source of the random "sometimes the colors
// are wrong" bugs: one of them wasn't even visible from the Sidebar menu,
// so there was no way to find and undo it once triggered.
//
// Dark mode has been retired app-wide (see ThemeContext.jsx). This
// component is now inert: on mount it cleans up any leftover "dark" class
// that may already be sitting on <body> from before this change, and it no
// longer renders a clickable toggle at all. It's safe to delete every
// <ThemeToggle /> usage in the codebase whenever convenient — this is just
// a safety net in the meantime.
// ════════════════════════════════════════════════════════════════════════
function ThemeToggle() {
    useEffect(() => {
        document.body.classList.remove("dark");
    }, []);

    return null;
}

export default ThemeToggle;
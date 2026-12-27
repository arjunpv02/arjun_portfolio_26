# Portfolio development instructions

The existing Dark Minimal React portfolio template is the approved visual design reference. Treat it as a Figma-approved design system and preserve it exactly unless the owner explicitly approves a change. Use the existing design as the source of truth when extending the portfolio.

## Design preservation

1. Preserve existing colors and color codes, font families, font sizes, font weights, line heights, spacing, padding, margins, widths, heights, proportions, border radii, shadows, icons, images, button styles, animations, transitions, responsive breakpoints, page layouts, component structures, CSS, Tailwind classes, and design tokens.
2. Do not automatically redesign, modernize, improve, simplify, or clean up the UI. Do not substitute your own styling preferences.
3. Match the existing design system exactly when adding sections or functionality. Reuse existing components, styles, and design tokens. Follow the current spacing, typography, and responsive behavior. Avoid introducing new colors, fonts, sizes, or visual patterns.
4. Keep changes scoped to the requested files and components. Preserve existing features, content, and design elements unless the owner explicitly requests their removal.

## Before making changes

- Inspect the complete project structure and identify its main pages, components, styling files, assets, fonts, theme variables, and design tokens.
- Create a visual and technical inventory of the current design and confirm the design constraints that apply to the request.
- Propose the smallest implementation. Explain which files you plan to modify and whether the requested change can be implemented while preserving the existing visual design.
- If any visual change is required, stop and ask for explicit approval before implementing it. This includes color, font family, font size, font weight, spacing, layout, component size, border radius, shadow, animation, responsive behavior, and existing visual hierarchy.
- In the approval request, state what needs to change, why it is needed, which files or styles it affects, and the exact visual impact. Wait for approval before proceeding. Do not make an alternative design decision on the owner's behalf.

## Implementation and verification

1. Implement only the requested changes and any visual changes the owner explicitly approved.
2. Test the functionality and verify responsiveness on desktop, tablet, and mobile.
3. Confirm that existing styles and sections were preserved outside the approved scope.
4. Provide a concise summary of the files modified and what changed.

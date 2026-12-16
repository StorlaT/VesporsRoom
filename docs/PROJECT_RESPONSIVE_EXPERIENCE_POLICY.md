# Vespor's Room — Portrait-First Mobile Experience Policy

**Status:** Product-owner approved

**Decision scope:** Project-wide experience design and responsive architecture

## Experience hierarchy

| Presentation | Classification |
|---|---|
| Desktop landscape | Primary optimized experience |
| Tablet landscape | Supported experience |
| Tablet portrait | Supported experience |
| Mobile portrait | Primary optimized mobile experience |
| Mobile landscape | Functional compatibility |

This policy distinguishes functional viewport compatibility from experience optimization. Supported orientations do not require equivalent information density or composition.

## Engineering principles

- Desktop and tablet landscape remain the primary immersive presentations.
- Mobile portrait is the primary optimized mobile presentation.
- Mobile landscape must provide accessible content access, navigation, scrolling and preserved application state.
- Mobile landscape does not require desktop-equivalent density or a dedicated fullscreen interface.
- Preserve hardware geometry, shared application shells, independent scrolling, reconstruction timing and accessibility.
- Use shared responsive CSS and state ownership rather than orientation-specific application implementations.
- Do not add mandatory rotate-device notifications or orientation restrictions.
- Do not add a software Home control.

## Mobile landscape acceptance boundary

Mobile landscape passes functional compatibility when users can access all available content, navigate, use controls, scroll independently, preserve character/section/navigation state, avoid unintended horizontal overflow and encounter no application errors. It is not required to preserve desktop-equivalent portrait dimensions or information visibility.

## Deferred enhancement

Adaptive fullscreen Datapad presentation remains deferred. It is not an unresolved defect and requires separate demonstrated user value and explicit product-owner authorization before implementation.

## Protected scope

No housing, production application, Scrapbook, optional-section renderer, fullscreen presentation, browser configuration or test assertion change is part of this policy decision.

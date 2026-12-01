# Ticker

Reusable component extracted from the Careers ecosystem strip on 30 November 2026. It is saved for future use and **not rendered on the current homepage**.

```jsx
import { Ticker } from './components/Ticker.jsx';

<Ticker />
<Ticker items={['Cars24', 'Loans24', 'CarInfo']} label="Our businesses" />
```

`Ticker.jsx` exports `Ticker` and `ecosystemTickerItems`; `Ticker.css` holds its scoped styles. It uses the existing Careers typography, spacing and colour tokens. Default content preserves all eight company names from the extracted strip. Text is escaped by React.

Behavior: continuous seamless scrolling, visible pause/resume control, hover/focus pause, offscreen/hidden-tab pause, duplicate list hidden from assistive technology, static wrapping under reduced motion. React effect cleanup releases observers and listeners. An empty item list renders nothing.

Refer to this saved component as **Ticker**. Restore it only when requested; do not re-add it to the homepage by default.

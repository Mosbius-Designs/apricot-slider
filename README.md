# Apricot Slider

![Ivory thumb on a recessed track with an apricot-to-coral fill](preview.png)

Open **index.html** in a modern browser. Drag the thumb or focus it with Tab and try the arrow keys, Home and End. No installation or build step is needed.

## How it works

The native range input handles touch, mouse and keyboard interaction. The rail draws the recess and warm fill with two CSS pseudo-elements. A small input listener aligns the fill with the center of the thumb, accounting for the space the thumb occupies at each end.

## Reuse

Copy the label into your page and include slider.css and slider.js. Replace “Slider” with a meaningful label such as “Volume”. Set min, max, step and value on the input. The component scales with its container. Change the thumb size through the --thumb property on .rail.

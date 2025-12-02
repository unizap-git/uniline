'use strict';

var React = require('react');

function HamburgerOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40,22v-1c0-8.8-7.2-16-16-16S8,12.2,8,21v1" fill="none"/>   <path d="M8,34s-2,5,2,7,24,2,28,0,2-7,2-7" fill="none"/>   <path d="M36,19H12c-5,0-9,4-9,9s4,9,9,9h24c5,0,9-4,9-9s-4-9-9-9ZM38.8,29.8c-0.4 0.8-1 1.2-1.8 1.2s-0.6,0-0.8-0.2l-1.8-1c-0.8-0.4-1.6-0.4-2.4,0-1.8 0.8-3.8 1-5.4 0.2l-1-0.4c-0.8-0.4-1.6-0.2-2.4,0-1.8 0.8-3.8 1-5.8 0.2h-0.4c-1-0.6-2.2-0.6-3.2,0l-1.6 0.8c-1 0.4-2.2,0-2.6-0.8-0.4-1,0-2.2 0.8-2.6l1.6-0.8c2-1,4.4-1.2,6.6-0.2h0.4c0.8 0.4 1.6 0.4,2.4,0,1.8-0.8,3.8-1,5.8-0.2l1 0.4c0.8 0.2 1.6 0.2,2.2,0,1.8-1,4.2-1,6,0l1.8 1c1 0.4 1.4 1.6 0.8,2.6Z" fill="__FILL_COLOR__"/>   <circle cx="17" cy="15" r="2.6" fill="__FILL_COLOR__"/>   <circle cx="23.8" cy="12.2" r="2.4" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M40 22V21C40 12.1634 32.8366 5 24 5C15.1634 5 8 12.1634 8 21V22"/><path d="M8 34C8 34 6 39 10 41C14 43 34 43 38 41C42 39 40 34 40 34"/><rect x="5" y="21" width="38" height="14" rx="7"/><path d="M11 29L12.5917 28.2042C14.1235 27.4382 15.9098 27.3639 17.5 28L17.9239 28.1695C19.2444 28.6978 20.7279 28.6361 22 28V28C23.2721 27.3639 24.7556 27.3022 26.0761 27.8305L27.0353 28.2141C28.285 28.714 29.6888 28.6556 30.8927 28.0537V28.0537C32.2193 27.3904 33.7807 27.3904 35.1073 28.0537L37 29"/><circle cx="17" cy="15.0498" r="2.5"/><circle cx="23.75" cy="12.2998" r="2.5"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: fill ? undefined : 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: fill ? undefined : 'round',
    strokeLinejoin: fill ? undefined : 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = HamburgerOne;

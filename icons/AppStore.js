'use strict';

var React = require('react');

function AppStore(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM17.6,34.6l-0.8 1.4c-0.4 0.6-1 1-1.8 1s-0.6,0-1-0.2c-1-0.6-1.2-1.8-0.8-2.8l0.8-1.4c0.6-1 1.8-1.2,2.8-0.8 1 0.6 1.2 1.8 0.8,2.8ZM23,31h-11c-1.2,0-2-0.8-2-2s0.8-2,2-2h5.4l4-6.6-4-6.2c-0.6-1-0.4-2.2 0.6-2.8 1-0.6,2.2-0.4,2.8 0.6l3,4.6,2.6-4.6c0.6-1 1.8-1.2,2.8-0.8 1 0.6 1.2 1.8 0.8,2.8l-7.6,13h1c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,31h-3.2l1.8,3c0.6 1 0.4,2.2-0.6,2.8-0.4 0.2-0.8 0.4-1 0.4-0.6,0-1.4-0.4-1.6-1l-6.2-9.6c-0.6-1-0.4-2.2 0.6-2.8 1-0.6,2.2-0.4,2.8 0.6l1.8,2.6h5.8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M28 13L21.5 24L19.875 26.75L19.0625 28.125"/><path d="M15 35L15.8125 33.625"/><path d="M12 29L23 29"/><path d="M30 29H36"/><path d="M19 13L22.5 18.5L23.375 19.875"/><path d="M33 35L29.5 29.5L27.75 26.75L26.875 25.375"/>';
    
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

module.exports = AppStore;

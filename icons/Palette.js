'use strict';

var React = require('react');

function Palette(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17.2,5.2c8.6-3,18.4,0,23.4,7.8,3.4,5,4.2,11.2,2.4,17h0s0,0,0,0c-0.8,2.4-3.2,4-5.6,4h-5.4c-0.8,0-1.6 0.6-1.8 1.4,0,0.2,0,0.6,0,0.8v1.8c0,3.4-2.8,6-6,6,0,0,0,0,0,0-3,0-5.8-0.8-8.4-2h0s0,0,0,0h0c-6.4-3-10.6-9-11.4-16h0c-1-9.2,4.6-17.8,13.2-20.8ZM24,12c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2h0ZM17,15c-1.2,0-2,0.8-2,2,0,1.2 0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2c0,0,0,0,0,0ZM31,15c-1.2,0-2,0.8-2,2,0,1.2 0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2c0,0,0,0,0,0ZM14,22c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32.1,32.1h5.5c1.6,0,3.2-1,3.8-2.6,3-9.5-2.4-19.8-11.9-22.8-9.5-3-19.8,2.4-22.8,11.9-.8,2.4-1,4.9-.8,7.3.8,6.3,4.6,11.9,10.5,14.6,2.4,1.2,5.1,1.8,7.7,1.8s4-1.8,4-4h0v-1.8c0-2.2,1.6-4.2,3.8-4.2h.2ZM14.5,26.2c0,.8-.6,1.4-1.4,1.4s-1.4-.6-1.4-1.4.6-1.4,1.4-1.4,1.4.6,1.4,1.4ZM17.1,17.3c0,.8-.6,1.4-1.4,1.4s-1.4-.6-1.4-1.4.6-1.4,1.4-1.4,1.4.6,1.4,1.4ZM24.8,12.5c0,.8-.6,1.4-1.4,1.4s-1.4-.6-1.4-1.4.6-1.4,1.4-1.4,1.4.6,1.4,1.4ZM32.7,14.5c0,.8-.6,1.4-1.4,1.4s-1.4-.6-1.4-1.4.6-1.4,1.4-1.4,1.4.6,1.4,1.4Z" stroke-miterlimit="10"/>';
    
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

module.exports = Palette;

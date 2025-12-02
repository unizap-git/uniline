'use strict';

var React = require('react');

function CurrencyBangladeshi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,43.6c10.8,0,19.6-8.8,19.6-19.6S34.8,4.4,24,4.4,4.4,13.2,4.4,24s8.8,19.6,19.6,19.6ZM21,16c0-1.6-1.4-3-3-3-0.4,0-1,0-1.4 0.4l-0.8 0.4c-0.8 0.4-1 1.2-0.6,2,0.4 0.8 1.2 1,2,0.6l0.8-0.4v3.6h-1.6c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h1.6v9.4c0,1.2 0.6,2.4 1.8,3,4.4,2.4,9.8 0.8,12.2-3.6 0.4-0.8 0.8-1.6 0.8-2.4 0.4-2-1.2-3.2-2.8-3.2h-1.4c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h1.4c-0.8,3.2-4.2,5.2-7.4,4.4-0.4,0-1-0.2-1.4-0.6,0,0,0,0,0,0,0,0,0-0.2,0-0.4v-9.4h10.4c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-10.4v-3.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.5,15l.8-.4c.7-.4,1.6,0,2,.7.1.2.2.4.2.7v5.1M19.5,21h12M19.5,21h-3M19.5,21v10.9c0,.7.3,1.4.9,1.7,3.6,2,8.2.6,10.2-3.1.3-.6.6-1.3.7-2.1.2-.8-.5-1.5-1.4-1.5h-1.5M42,24c0,9.9-8.1,18-18,18S6,33.9,6,24,14.1,6,24,6s18,8.1,18,18Z"/>';
    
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

module.exports = CurrencyBangladeshi;

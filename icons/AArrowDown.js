'use strict';

var React = require('react');

function AArrowDown(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="12.4 23.6 18 23.6 15.2 16.8 12.4 23.6" fill="__FILL_COLOR__"/>   <path d="M43.4,6H4.6c-1.4,0-2.6 1.2-2.6,2.6v30.8c0,1.4 1.2,2.6,2.6,2.6h38.8c1.4,0,2.6-1.2,2.6-2.6V8.6c0-1.4-1.2-2.6-2.6-2.6ZM23,31.4c-0.8 0.4-1.8,0-2-0.8l-1.6-3.8h-8.2l-1.6,3.8c0,0.6-0.8 1-1.4 1h-0.6c-0.8-0.4-1.2-1.2-0.8-2l6.4-15.4c0-0.6 0.8-1 1.2-1.2 0.6,0,1.2,0,1.8,0,0.6,0,1 0.8 1.2 1.2l6.4,15.4c0.4 0.8,0,1.8-0.8,2h0ZM41,24.8l-6.4,6.4s-0.4 0.2-0.6 0.4h-1.2s-0.4,0-0.6-0.4l-6.4-6.4c-0.6-0.6-0.6-1.6,0-2.2s1.6-0.6,2.2,0l3.6,3.6v-10.6c0-0.8 0.8-1.6 1.6-1.6s1.6 0.8 1.6 1.6v10.6l3.6-3.6c0.6-0.6 1.6-0.6,2.2,0s0.6 1.6,0,2.2h0.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M27.6,24.8l7.2,7.2,7.2-7.2"/>   <path d="M34.9,32.1V15.8"/>   <path d="M5.9,32.1l7.3-17.5c.2-.5.7-.7,1.2-.5.2,0,.4.3.5.5l7.3,17.5"/>   <path d="M8.3,26.6h11.6"/>';
    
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

module.exports = AArrowDown;

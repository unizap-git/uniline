'use strict';

var React = require('react');

function ShoppingCartDel(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,34H13c-1,0-1.8-0.6-2-1.6L5,8h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h3.6c1,0,1.8 0.6,2,1.6l1.2,4.4h34.4c0.6,0,1.2 0.2 1.6 0.8s0.6 1.2 0.4 1.8l-5,20c-0.2 0.8-1 1.6-2,1.6ZM14.6,30h22.8l4-16H10.6l4,16Z" fill="__FILL_COLOR__"/>   <circle cx="13" cy="39" r="3" fill="none"/>   <circle cx="39" cy="39" r="3" fill="none"/>   <path d="M8,12l5,20h26l5-20H8ZM30,24h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 32H13L8 12H44L39 32Z"/><path d="M3 6H6.5L8 12M8 12L13 32H39L44 12H8Z"/><circle cx="13" cy="39" r="3"/><circle cx="39" cy="39" r="3"/><path d="M22 22H30"/>';
    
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

module.exports = ShoppingCartDel;

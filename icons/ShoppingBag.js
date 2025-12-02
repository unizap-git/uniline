'use strict';

var React = require('react');

function ShoppingBag(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M35,17c0-6.6-5-12-11-12s-11,5.4-11,12" fill="none"/>   <path d="M44.6,15.8c-0.4-0.4-1-0.8-1.6-0.8H5c-0.6,0-1.2 0.2-1.6 0.8s-0.6 1-0.4 1.6l4.2,26c0,1 1 1.6,2,1.6h29.6c1,0,1.8-0.8,2-1.6l4.2-26c0-0.6,0-1.2-0.4-1.6ZM15,26c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2ZM31.6,34.2c0,0-2.6,3.8-7.6,3.8s-7.6-3.8-7.6-3.8c-0.6-1-0.4-2.2 0.6-2.8 1-0.6,2.2-0.4,2.8 0.6,0,0,1.6,2.2,4.4,2.2s4.2-2,4.4-2.2c0.6-0.8 1.8-1.2,2.8-0.6 1 0.6 1.2 1.8 0.6,2.8ZM31,28c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 17H43L38.8 43H9.2L5 17Z"/><path d="M35 17C35 10.3726 30.0751 5 24 5C17.9249 5 13 10.3726 13 17"/><circle cx="17" cy="26" r="2"/><path d="M18 33C18 33 20 36 24 36C28 36 30 33 30 33"/><circle cx="31" cy="26" r="2"/>';
    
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

module.exports = ShoppingBag;

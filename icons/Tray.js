'use strict';

var React = require('react');

function Tray(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38.2,16.6l4.2-4.2-7-7-4.2,4.2" fill="none"/>   <path d="M44.6,20.2L27.6,3.2c-1.6-1.6-4-1.6-5.6,0L3.6,21.6c-0.8 0.8-1.2 1.8-1.2,2.8s0.4,2,1.2,2.8l17,17c0.8 0.8 1.8 1.2,2.8 1.2s2-0.4,2.8-1.2l18.4-18.4c1.6-1.6 1.6-4,0-5.6ZM22,29h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM30,29h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM30,23h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-32cac1f8c94a8c2c)"><rect x="24.7617" y="3.24268" width="28" height="30" rx="2" transform="rotate(45 24.7617 3.24268)"/><path d="M38.1966 16.6775L42.4392 12.4348L35.3682 5.36377L31.1255 9.60641"/><path d="M18 21H30"/><path d="M18 27H22"/><path d="M28 27H30"/></g><defs><clipPath id="icon-32cac1f8c94a8c2c"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = Tray;

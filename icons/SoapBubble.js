'use strict';

var React = require('react');

function SoapBubble(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22,14c-10,0-18,7.2-18,16s8,16,18,16,18-7.2,18-16S32,14,22,14ZM31.4,31c0,0-0.4,0-0.4,0-0.8,0-1.8-0.6-2-1.6-0.6-2.6-2.2-3.4-3.4-3.6-1,0-1.8-1.2-1.8-2.2,0-1 1.2-1.8,2.2-1.8 1.6,0,5.4 1.2,6.6,6.4 0.2 1-0.4,2.2-1.4,2.4Z" fill="__FILL_COLOR__"/>   <circle cx="8" cy="8" r="4" fill="__FILL_COLOR__"/>   <circle cx="41" cy="13" r="3" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<ellipse cx="22" cy="30" rx="16" ry="14"/><path d="M26 24C27.3333 24.1667 30 25 31 29"/><circle cx="8" cy="8" r="4"/><circle cx="41" cy="13" r="3"/>';
    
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

module.exports = SoapBubble;

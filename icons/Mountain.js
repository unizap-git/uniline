'use strict';

var React = require('react');

function Mountain(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M28,29l5.6-7,10.4,16h-12" fill="none"/>   <path d="M33.8,37.2l-14-28c-0.6-1.4-3-1.4-3.6,0L2.2,37.2c-0.4 0.6-0.2 1.4,0,2s1 1 1.8 1h28c0.6,0,1.4-0.4 1.8-1s0.4-1.4,0-2ZM24,24h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M10,28c-0.2,0-0.6,0-0.8-0.2-1-0.4-1.4-1.6-0.8-2.6l4-8c0.4-1 1.6-1.4,2.6-0.8 1 0.4 1.4 1.6 0.8,2.6l-4,8c-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>   <path d="M22,18l4,8" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18 10L32 38H4L18 10Z"/><path d="M28 29L33.6471 22L44 38H32"/><path d="M12 22L24 22"/><path d="M14 18L10 26"/><path d="M22 18L26 26"/>';
    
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

module.exports = Mountain;

'use strict';

var React = require('react');

function Gamepad(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,7v6M24,7v6" fill="none"/>   <path d="M30,11h-12C9.2,11,2,18.2,2,27s7.2,16,16,16h12c8.8,0,16-7.2,16-16s-7.2-16-16-16ZM22,29h-3v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h3v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3h3c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM31,24c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM35,29c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="13" width="40" height="28" rx="14"/><circle cx="31" cy="22" r="2"/><circle cx="35" cy="27" r="2"/><path d="M12 27H22M12 27H22"/><path d="M24 7V13M24 7V13"/><path d="M17 22V32"/>';
    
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

module.exports = Gamepad;

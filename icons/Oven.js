'use strict';

var React = require('react');

function Oven(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M42,6H6c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM37,13c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM30,27c0,1.6-1.4,3-3,3h-14c-1.6,0-3-1.4-3-3v-10c0-1.6 1.4-3,3-3h14c1.6,0,3 1.4,3,3v10ZM38,31h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM38,24h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M12,36v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M36,36v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="28" rx="2"/><rect x="12" y="16" width="16" height="12" rx="1"/><circle cx="37" cy="15" r="2"/><path d="M36 22H38"/><path d="M36 29H38"/><path d="M12 36L12 42"/><path d="M36 36L36 42"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Oven;

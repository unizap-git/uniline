'use strict';

var React = require('react');

function FactoryBuilding(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45,10.2c-0.6-0.4-1.4-0.4-2,0l-13.2,6.6v-4.8c0-0.6-0.4-1.4-1-1.8-0.6-0.4-1.4-0.4-2,0l-13.2,6.6V4c0-1.2-0.8-2-2-2H4c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V12c0-0.6-0.4-1.4-1-1.8ZM22,36c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8ZM38,36c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 44V4H12V20L28 12V20L44 12V44H4Z"/><rect x="12" y="28" width="8" height="8"/><rect x="28" y="28" width="8" height="8"/>';
    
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

module.exports = FactoryBuilding;

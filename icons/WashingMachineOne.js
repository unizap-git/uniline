'use strict';

var React = require('react');

function WashingMachineOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,46H10c-2.2,0-4-1.8-4-4V6c0-2.2 1.8-4,4-4h28c2.2,0,4,1.8,4,4v36c0,2.2-1.8,4-4,4ZM10,6h0v36h28V6H10Z" fill="__FILL_COLOR__"/>   <path d="M38,2H10c-2.2,0-4,1.8-4,4v6c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4v-6c0-2.2-1.8-4-4-4ZM14,11c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM20,11c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <circle cx="24" cy="29" r="7" fill="__FILL_COLOR__" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="4" width="32" height="40" rx="2"/><path d="M8 12C8 13.1046 8.89543 14 10 14H38C39.1046 14 40 13.1046 40 12V6C40 4.89543 39.1046 4 38 4H10C8.89543 4 8 4.89543 8 6V12Z"/><circle cx="14" cy="9" r="2"/><circle cx="20" cy="9" r="2"/><circle cx="24" cy="29" r="7"/>';
    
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

module.exports = WashingMachineOne;

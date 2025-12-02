'use strict';

var React = require('react');

function SolidStateDisk(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,29L9,5h30l5,24" fill="none"/>   <path d="M44,27H4c-1.2,0-2,0.8-2,2v13c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-13c0-1.2-0.8-2-2-2ZM27,37.6H10c-1.2,0-2-0.8-2-2s0.8-2,2-2h17c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM35.6,38c-1.4,0-2.4-1.2-2.4-2.4s1.2-2.4,2.4-2.4,2.4 1.2,2.4,2.4-1.2,2.4-2.4,2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 29H4V42H44V29Z"/><path d="M35.5 38C36.8807 38 38 36.8807 38 35.5C38 34.1193 36.8807 33 35.5 33C34.1193 33 33 34.1193 33 35.5C33 36.8807 34.1193 38 35.5 38Z"/><path d="M4 28.9998L9.03837 4.99902H39.0205L44 28.9998"/><path d="M10 35.5H27"/>';
    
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

module.exports = SolidStateDisk;

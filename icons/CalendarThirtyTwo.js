'use strict';

var React = require('react');

function CalendarThirtyTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17,4v8" fill="none"/>   <path d="M31,4v8" fill="none"/>   <g>     <rect x="30" y="22" width="4" height="10" fill="__FILL_COLOR__"/>     <path d="M44,6H4c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V8c0-1.2-0.8-2-2-2ZM22,34c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h6v-3h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4v-3h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2v14ZM38,34c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-14c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v14Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="36"/><path fill-rule="evenodd" clip-rule="evenodd" d="M28 20V34H36V20H28Z"/><path d="M17 4V12"/><path d="M31 4V12"/><path d="M12 20H20V34H12"/><path d="M20 27H14"/>';
    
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

module.exports = CalendarThirtyTwo;

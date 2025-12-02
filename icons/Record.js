'use strict';

var React = require('react');

function Record(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8,12h32" fill="none"/>   <path d="M15,6h18" fill="none"/>   <g>     <path d="M20,32.8v0.4c0,0.4 0.4 0.8 0.8 0.8h2.2c0.4,0,0.8-0.4 0.8-0.8v-1.2h-3.2c-0.4,0-0.8 0.4-0.8 0.8Z" fill="__FILL_COLOR__"/>     <path d="M41,16H7c-2.2,0-4,1.8-4,4v20c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-20c0-2.2-1.8-4-4-4ZM31,27c0,0-0.2,0-0.4,0l-2.6-0.6v6.8c0,2.6-2.2,4.8-4.8,4.8h-2.2c-2.6,0-4.8-2.2-4.8-4.8v-0.4c0-2.6,2.2-4.8,4.8-4.8h3.2v-4s0,0,0,0c0,0,0,0,0,0,0,0,0,0,0,0,0,0,0-0.2,0-0.4,0,0,0-0.2 0.2-0.4,0,0,0,0,0.2-0.2,0,0,0.2,0,0.4-0.2,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0,0,0,0s0,0,0,0c0,0,0,0,0,0l5 1c1 0.2 1.8 1.2 1.6,2.4,0,1-1 1.6-2,1.6Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="18" width="38" height="24" rx="2"/><path d="M8 12H40"/><path d="M15 6L33 6"/><path d="M26 24V30"/><path d="M18 32.7491C18 31.2308 19.2894 30 20.88 30H26V33.2509C26 34.7692 24.7106 36 23.12 36H20.88C19.2894 36 18 34.7692 18 33.2509V32.7491Z"/><path d="M31 25L26 24"/>';
    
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

module.exports = Record;

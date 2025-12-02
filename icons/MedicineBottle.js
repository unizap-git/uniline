'use strict';

var React = require('react');

function MedicineBottle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,23c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M36,23c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M32,4h-16v6h16v-6Z" fill="__FILL_COLOR__"/>   <g>     <path d="M36,20H12c-1.2,0-2-0.8-2-2v24c0,2.2 1.8,4,4,4h20c2.2,0,4-1.8,4-4v-24c0,1.2-0.8,2-2,2ZM28,33h-2v2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M34,8H14c-2.2,0-4,1.8-4,4v6c0-1.2 0.8-2,2-2h24c1.2,0,2,0.8,2,2v-6c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M34 10H14C12.8954 10 12 10.8954 12 12L12 42C12 43.1046 12.8954 44 14 44H34C35.1046 44 36 43.1046 36 42V12C36 10.8954 35.1046 10 34 10Z"/><path d="M12 18H36"/><path d="M12 15V21"/><path d="M36 15V21"/><path d="M32 4H16L16 10H32V4Z"/><path d="M20 31H28"/><path d="M24 27V35"/>';
    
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

module.exports = MedicineBottle;

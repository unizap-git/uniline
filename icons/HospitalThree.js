'use strict';

var React = require('react');

function HospitalThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M3.6,21.6c-0.8 0.8-0.8,2,0,2.8 0.8 0.8,2,0.8,2.8,0l-2.8-2.8ZM24,4l1.4-1.4c-0.4-0.4-0.8-0.6-1.4-0.6s-1 0.2-1.4 0.6l1.4 1.4ZM41.6,24.4c0.8 0.8,2,0.8,2.8,0,0.8-0.8 0.8-2,0-2.8l-2.8,2.8ZM6.4,24.4L25.4,5.4l-2.8-2.8L3.6,21.6l2.8,2.8ZM22.6,5.4l19,19,2.8-2.8L25.4,2.6l-2.8,2.8Z" fill="__FILL_COLOR__"/>   <path d="M38.4,24.6l-13-13c-0.8-0.8-2-0.8-2.8,0l-13,13c-0.4 0.4-0.6 0.8-0.6 1.4v18c0,1.2 0.8,2,2,2h26c1.2,0,2-0.8,2-2v-18c0-0.6-0.2-1-0.6-1.4ZM29,33h-3v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h3v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3h3c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12.7,26.1v15.7h22.6v-15.7l-11.3-11.3-11.3,11.3Z"/>   <path d="M19.6,30.5h8.7"/>   <path d="M24,26.1v8.7"/>   <path d="M40.8,23.8L24,7,7.2,23.8"/>';
    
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

module.exports = HospitalThree;

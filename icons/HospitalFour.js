'use strict';

var React = require('react');

function HospitalFour(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,22h-14c-1.2,0-2,0.8-2,2v18c0,1.2 0.8,2,2,2h14c2.2,0,4-1.8,4-4v-14c0-2.2-1.8-4-4-4ZM38,38h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM38,32h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M26,4H6c-2.2,0-4,1.8-4,4v32c0,2.2 1.8,4,4,4h22c1.2,0,2-0.8,2-2V8c0-2.2-1.8-4-4-4ZM12,16h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2v2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM23,42h-4v-9c0-0.6-0.4-1-1-1h-4c-0.6,0-1 0.4-1 1v9h-4v-9c0-2.8,2.2-5,5-5h4c2.8,0,5,2.2,5,5v9Z" fill="__FILL_COLOR__"/>   <path d="M7,42h18" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 8C4 6.89543 4.89543 6 6 6H26C27.1046 6 28 6.89543 28 8V42H6C4.89543 42 4 41.1046 4 40V8Z"/><path d="M21 42V33C21 31.3431 19.6569 30 18 30H14C12.3431 30 11 31.3431 11 33V42"/><path d="M28 24H42C43.1046 24 44 24.8954 44 26V40C44 41.1046 43.1046 42 42 42H28V24Z"/><path d="M12 18H20"/><path d="M34 30H38"/><path d="M34 36H38"/><path d="M16 14V22"/><path d="M7 42H25"/>';
    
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

module.exports = HospitalFour;

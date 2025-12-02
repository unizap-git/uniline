'use strict';

var React = require('react');

function ReverseOperationOut(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,3H6c-1.2,0-2,0.8-2,2v32c0,1.2 0.8,2,2,2h18c1.2,0,2-0.8,2-2V5c0-1.2-0.8-2-2-2ZM18.2,23.6c0.8 0.8 0.6,2,0,2.8-0.4 0.4-0.8 0.4-1.4 0.4s-1.2-0.2-1.6-0.6l-3.6-4.2c-0.8-0.8-0.6-2,0-2.8l4-3.8c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8l-2.6,2.4,2.4,2.8Z" fill="__FILL_COLOR__"/>   <path d="M42,9h-18c-1.2,0-2,0.8-2,2v32c0,1.2 0.8,2,2,2h18c1.2,0,2-0.8,2-2V11c0-1.2-0.8-2-2-2ZM36.6,28.2l-3.6,4.2c-0.4 0.4-1 0.6-1.6 0.6s-1,0-1.4-0.4c-0.8-0.8-1-2,0-2.8l2.4-2.8-2.6-2.4c-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0l4,3.8c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="5" width="18" height="32"/><rect x="24" y="11" width="18" height="32"/><path d="M17 17L13 20.7895L16.6667 25"/><path d="M31 23L35 26.7895L31.3333 31"/>';
    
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

module.exports = ReverseOperationOut;

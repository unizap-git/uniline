'use strict';

var React = require('react');

function Radio(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,11H7c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4V15c0-2.2-1.8-4-4-4ZM18,36c-4.4,0-8-3.6-8-8s3.6-8,8-8,8,3.6,8,8-3.6,8-8,8ZM36,34h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,26h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M7,13L25,4" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="13" width="38" height="28" rx="2"/><circle cx="18" cy="28" r="6"/><path d="M30 24L36 24"/><path d="M30 32L36 32"/><path d="M7 13L25 4"/>';
    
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

module.exports = Radio;

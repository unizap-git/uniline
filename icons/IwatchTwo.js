'use strict';

var React = require('react');

function IwatchTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15.4,10.4c2.8-2.8,6.6-4.4,10.6-4.4,8.8,0,16,8,16,18s-7.2,18-16,18-7.8-1.6-10.6-4.4" fill="none" stroke-miterlimit="2"/>   <path d="M14,8h-6c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h6c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM11,29c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM11,22c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.4167 10.5C18.2373 7.69936 21.9423 6 26 6C34.8366 6 42 14.0589 42 24C42 33.9411 34.8366 42 26 42C21.9423 42 18.2373 40.3006 15.4167 37.5"/><rect x="6" y="10" width="10" height="28" rx="2"/><rect x="13" y="18" width="4" height="4" rx="2" transform="rotate(90 13 18)"/><rect x="13" y="25" width="4" height="4" rx="2" transform="rotate(90 13 25)"/>';
    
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

module.exports = IwatchTwo;

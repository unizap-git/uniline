'use strict';

var React = require('react');

function ShortSkirt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45,34.4l-7-26c0-0.4-0.2-0.6-0.6-0.8l-5-5c-0.4-0.4-0.8-0.6-1.4-0.6h-14c-0.6,0-1 0.2-1.4 0.6l-5,5c-0.2 0.2-0.4 0.6-0.6 0.8l-7,26c0,0.4,0,0.8,0,1.2,0,0.4,3.6,10.4,20.8,10.4s20.8-10,20.8-10.4c0-0.4,0-0.8,0-1.2ZM19,26.4l-4,16c-0.2 1-1 1.6-2,1.6s-0.4,0-0.4,0c-1-0.2-1.8-1.4-1.4-2.4l4-16c0.2-1 1.4-1.8,2.4-1.4 1 0.2 1.8 1.4 1.4,2.4Z" fill="__FILL_COLOR__"/>   <path d="M5,35s3,9,19,9" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 9L17 4H31L36 9L43 35C43 35 39.9997 44 24 44C8.00031 44 5 35 5 35L12 9Z"/><path d="M13 42L17 26"/><path d="M5 35C5 35 8.00031 44 24 44"/>';
    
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

module.exports = ShortSkirt;

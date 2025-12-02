'use strict';

var React = require('react');

function SchoolLockAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M13.4,23.2l10.6-13.2,6,7.4c-1.2 0.8-2.2,2-3,3.4-0.8-0.6-2-0.8-3-0.8-3.4,0-6,2.6-6,6s1.6,4.8,4,5.6c0,0,0,0.2,0,0.4v4c0,1.4 0.4,2.8 1,4h-15c-1.2,0-2-0.8-2-2v-14h5.8c0.6,0,1.2-0.2 1.6-0.8Z" fill="__FILL_COLOR__"/>   <path d="M32.2,20.8c-1.4 0.8-2.2,2.4-2.2,4.2v3c0,0-0.2,0-0.4,0-2,0-3.4 1.8-3.6,3.6h0c0,0,0,0.2,0,0.4v4c0,2.2 1.8,4,4,4h10c2.2,0,4-1.8,4-4v-4c0-1.4-0.8-2.8-2-3.4,0,0,0,0,0,0-0.6-0.4-1.2-0.4-2-0.4v-3c0-0.4,0-0.6,0-1-0.4-2.2-2.4-4-5-4s-1.8 0.2-2.4 0.6c0,0-0.2,0-0.4 0.2ZM35,24c-0.6,0-1 0.4-1 1v3h2v-3c0-0.6-0.4-1-1-1Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M42.4,20c-1.6-2.4-4.4-4-7.4-4s-0.6,0-1,0l-3.2-4h5.2c0.6,0,1.2 0.2 1.6 0.8l5.4,7.2h-0.6ZM25.8,25.2c-0.4-0.6-1-1.2-1.8-1.2s-2,0.8-2,2,0.4 1.6 1.2 1.8c0.6-1 1.6-2,2.6-2.6ZM10.4,12.8l-5.4,7.2h5.8l6.4-8h-5.2c-0.6,0-1.2 0.2-1.6 0.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.3,22l10-12,6.7,8M14.3,22h-6v16.1h14.1M14.3,22H6.3l6-8h8.7s-6.7,8-6.7,8ZM31,18l-3.4-4h8.7l3,4M22.7,29.8c-2.1-.8-3-3.2-2.2-5.2.8-2.1,3.2-3,5.2-2.2M32.4,30v-5c0-1.7,1.3-3,3-3s3,1.3,3,3v5M30.4,30h10c1.1,0,2,.9,2,2v4c0,1.1-.9,2-2,2h-10c-1.1,0-2-.9-2-2v-4c0-1.1.9-2,2-2Z"/>';
    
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

module.exports = SchoolLockAlt;

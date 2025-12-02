'use strict';

var React = require('react');

function Modify(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M20,9.6l-4.2-4.2c-0.8-0.8-2-0.8-2.8,0l-5.6,5.6c-0.8 0.8-0.8,2,0,2.8l4.2,4.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M29,37.4l4.2,4.2c0.8 0.8,2,0.8,2.8,0l5.6-5.6c0.8-0.8 0.8-2,0-2.8l-4.2-4.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M43,10.6l-5.6-5.6c-1.6-1.6-4.2-1.6-5.6,0L5,31.8c-0.8 0.8-1.2 1.8-1.2,2.8,0,1 0.4,2,1.2,2.8l5.6,5.6c0.8 0.8 1.8 1.2,2.8 1.2s2-0.4,2.8-1.2l26.8-26.8c1.6-1.6 1.6-4,0-5.6ZM20,30c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM24,26c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM28,22c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20.0708 9.58588L15.8282 5.34324C15.0472 4.56219 13.7808 4.56219 12.9998 5.34324L7.34292 11.0001C6.56188 11.7811 6.56188 13.0475 7.34292 13.8285L11.5856 18.0712"/><path d="M28.9287 37.4143L33.1714 41.6569C33.9524 42.438 35.2187 42.438 35.9998 41.6569L41.6566 36.0001C42.4377 35.219 42.4377 33.9527 41.6566 33.1717L37.414 28.929"/><rect x="34.6064" y="4.9082" width="12" height="42" rx="2" transform="rotate(45 34.6064 4.9082)"/><circle cx="24" cy="24" r="2"/><circle cx="20" cy="28" r="2"/><circle cx="28" cy="20" r="2"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Modify;

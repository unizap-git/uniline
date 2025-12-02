'use strict';

var React = require('react');

function SchoolExclamationAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,38c0-1.2 0.8-2,2-2h0c1.2,0,2,0.8,2,2s-0.8,2-2,2h0c-1.2,0-2-0.8-2-2ZM40,24c1.2,0,2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M22,26c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2Z" fill="__FILL_COLOR__"/>   <path d="M24,10l-10.6,13.2c-0.4 0.4-1 0.8-1.6 0.8h-5.8v14c0,1.2 0.8,2,2,2h26.4c-0.2-0.6-0.4-1.2-0.4-2,0-1 0.2-2.2 0.8-3-0.6-0.8-0.8-2-0.8-3v-6c0-1 0.2-2,0.6-2.8l-10.6-13.2ZM24,20c-3.4,0-6,2.6-6,6s2.6,6,6,6,6-2.6,6-6-2.6-6-6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M40,20h-2.8l-6.4-8h5.2c0.6,0,1.2 0.2 1.6 0.8l5.4,7.2h-3ZM40,24c-1,0-2,0.8-2,2v6c0,0,0,0.2,0,0.4,0,1 1 1.6,2,1.6h0c1,0,1.8-0.8,2-1.6,0,0,0-0.2,0-0.4v-6c0-1.2-0.8-2-2-2h0ZM42,37.8s0,0,0,0c0-1-1-1.6-2-1.6h0c-1,0-1.8 0.8-2,1.6,0,0,0,0.2,0,0.4,0,1.2 0.8,2,2,2h0c1,0,2-0.8,2-2h0ZM5,20l5.4-7.2c0.4-0.6 1-0.8 1.6-0.8h5.2l-6.4,8h-5.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M35.7,38.9H8.1v-17h6.4M14.4,21.9l10.6-12.8,10.6,12.8M14.4,21.9H5.9l6.4-8.5h9.2s-7.1,8.5-7.1,8.5ZM42.1,38.9h0M42.1,32.5v-6.4M28.6,13.4h9.2l4.2,5.3M29.3,26.1c0,2.3-1.9,4.2-4.2,4.2s-4.2-1.9-4.2-4.2,1.9-4.2,4.2-4.2,4.2,1.9,4.2,4.2Z"/>';
    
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

module.exports = SchoolExclamationAlt;

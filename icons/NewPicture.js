'use strict';

var React = require('react');

function NewPicture(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM43.6,25.2c-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-6.6-5-4,4,3.2,2.8c0.8 0.8 1,2,0.2,2.8-0.4 0.4-1 0.6-1.6 0.6s-1,0-1.4-0.4l-12.6-10.8-10.6,9.8c-0.8 0.8-2,0.6-2.8,0-0.8-0.8-0.6-2,0-2.8l10.6-9.8c1.4-1.4,3.8-1.4,5.4,0l6.4,5.4,4.4-4.4c1.4-1.4,3.6-1.6,5.2-0.4l6.6,5c0.8 0.6 1,2,0.4,2.8Z" fill="__FILL_COLOR__"/>   <path d="M6,20v10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,20v10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 28L16.6931 18.198C17.4389 17.5143 18.5779 17.4953 19.3461 18.1538L32 29"/><path d="M28 24L32.7735 19.2265C33.4772 18.5228 34.5914 18.4436 35.3877 19.0408L42 24"/><path d="M6 20L6 30"/><path d="M42 20V30"/>';
    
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

module.exports = NewPicture;

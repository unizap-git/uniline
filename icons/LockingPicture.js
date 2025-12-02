'use strict';

var React = require('react');

function LockingPicture(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,26c0-1.2-0.8-2-2-2s-2,0.8-2,2h4ZM24,8c1.2,0,2-0.8,2-2s-0.8-2-2-2v4ZM39,40H9v4h30v-4ZM8,39V9h-4v30h4ZM40,26v13h4v-13h-4ZM9,8h15v-4h-15v4ZM9,40c-0.6,0-1-0.4-1-1h-4c0,2.8,2.2,5,5,5v-4ZM39,44c2.8,0,5-2.2,5-5h-4c0,0.6-0.4 1-1 1v4ZM8,9c0-0.6 0.4-1 1-1v-4c-2.8,0-5,2.2-5,5h4Z" fill="__FILL_COLOR__"/>   <path d="M6,35l10.6-9.8c0.8-0.6 1.8-0.8,2.6,0l12.6,10.8" fill="none"/>   <path d="M28,31l4.8-4.8c0.8-0.8 1.8-0.8,2.6,0l6.6,5" fill="none"/>   <rect x="30" y="12" width="12" height="8" rx="3" ry="3" fill="__FILL_COLOR__"/>   <path d="M39,12v2c1.2,0,2-0.8,2-2h-2ZM33,12h-2c0,1.2 0.8,2,2,2v-2ZM37,9v3h4v-3h-4ZM39,10h-6v4h6v-4ZM35,12v-3h-4v3h4ZM35,9c0-0.6 0.4-1 1-1v-4c-2.8,0-5,2.2-5,5h4ZM41,9c0-2.8-2.2-5-5-5v4c0.6,0,1 0.4 1 1h4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6.7,34.4l10.6-9.7c.7-.7,1.9-.7,2.6,0l12.5,10.7"/>   <path d="M28.4,30.5l4.7-4.7c.7-.7,1.8-.8,2.6-.2l6.5,4.9"/>   <path d="M42.2,24v15.7c0,1.2-.9,2.1-2.1,2.1H8.8c-1.2,0-2.1-.9-2.1-2.1V8.3c0-1.2.9-2.1,2.1-2.1h15.7"/>   <rect x="31.7" y="11" width="9.6" height="6.4" rx="2.4" ry="2.4"/>   <path d="M36.5,6.2c1.3,0,2.4,1.1,2.4,2.4v2.4h-4.8v-2.4c0-1.3,1.1-2.4,2.4-2.4h0Z"/>';
    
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

module.exports = LockingPicture;

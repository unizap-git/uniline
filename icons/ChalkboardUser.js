'use strict';

var React = require('react');

function ChalkboardUser(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,4c-2.2,0-4,1.8-4,4v8c0,1.2 0.8,2,2,2s2-0.8,2-2v-8h24v14h-4c-1.2,0-2,0.8-2,2v4h-2c-1.2,0-2,0.8-2,2s0.8,2,2,2h10c1.2,0,2-0.8,2-2V7.8c0-1.8-1.2-3.8-3.4-3.8H12Z" fill="__FILL_COLOR__"/>   <path d="M12,23c0-3.8,3.2-7,7-7s7,3.2,7,7-3.2,7-7,7-7-3.2-7-7ZM8,40c0-4.4,3.6-8,8-8h6c4.4,0,8,3.6,8,8s-1.8,4-4,4h-14c-2.2,0-4-1.8-4-4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M28.8,30.1h8.7c.8,0,1.5-.8,1.5-1.7V7.5c0-1-.7-1.7-1.5-1.7H12.5c-1.1,0-2,.9-2,2v8.1M32.8,30.1v-6.1h6.1v6.1h-6.1ZM26.7,42.3h-14.2c-1.1,0-2-.9-2-2,0-3.4,2.7-6.1,6.1-6.1h6.1c3.4,0,6.1,2.7,6.1,6.1s-.9,2-2,2ZM24.7,23c0,2.8-2.3,5.1-5.1,5.1s-5.1-2.3-5.1-5.1,2.3-5.1,5.1-5.1,5.1,2.3,5.1,5.1Z"/>';
    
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

module.exports = ChalkboardUser;

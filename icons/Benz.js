'use strict';

var React = require('react');

function Benz(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M46,24c0-10-6.6-18.4-15.6-21-4.2-1.4-8.8-1.4-12.8,0C8.6,5.6,2,14,2,24c0,5.2 0.6,6.8 1.6,8.6 0.4 0.8 0.8 1.6 1.2,2.4 0.4 0.4 0.6 1 1 1.4,4,5.8,10.6,9.6,18.2,9.6s11.8-2.6,15.8-6.6h0c1.4-1.4,2.4-2.6,3.4-4.2 1-1.8 1.6-3.6,2-5.6h0c0.4-1.8 0.8-3.6 0.8-5.6ZM9.4,34.8c-0.4-0.6-0.8-1.2-1.2-2-0.4-0.6-0.6-1-0.8-1.6l14.6-8.4V6.2c1.4,0,2.6,0,4,0v16.6l14.6,8.4c-0.2 0.6-0.6 1.2-0.8 1.8-0.4 0.6-0.8 1.2-1.2 1.8l-14.6-8.4-14.6,8.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M6.67969 34L24.0002 24M24.0002 4V24V4ZM41.3207 34L24.0002 24L41.3207 34Z"/><path d="M17.9998 4.9156C19.8939 4.32071 21.9094 4 23.9998 4C26.0902 4 28.1057 4.32071 29.9998 4.9156M4.62988 29C5.08644 30.7739 5.78024 32.4525 6.67544 34C7.52003 35.46 8.54389 36.8034 9.71693 38M43.3697 29C42.9131 30.7739 42.2193 32.4525 41.3242 34C40.4796 35.46 39.4557 36.8034 38.2827 38"/>';
    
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

module.exports = Benz;

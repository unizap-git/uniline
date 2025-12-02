'use strict';

var React = require('react');

function FullSelection(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,13v29c0,1.2-0.8,2-2,2H13" fill="none"/>   <path d="M34,3H8c-2.8,0-5,2.2-5,5v26c0,2.8,2.2,5,5,5h26c2.8,0,5-2.2,5-5V8c0-2.8-2.2-5-5-5ZM30.4,17.2l-10,10.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-6-5.6c-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0l4.6,4.2,8.6-8.8c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M48 0H0V48H48V0Z" fill-opacity="0.01"/><path d="M34 5H8C6.34315 5 5 6.34315 5 8V34C5 35.6569 6.34315 37 8 37H34C35.6569 37 37 35.6569 37 34V8C37 6.34315 35.6569 5 34 5Z"/><path d="M43.9998 13.002V42.0001C43.9998 43.1046 43.1044 44.0001 41.9998 44.0001H13.0034"/><path d="M13 20.4858L18.9997 26.0109L29 15.7192"/>';
    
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

module.exports = FullSelection;

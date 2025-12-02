'use strict';

var React = require('react');

function WineGlass(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M17 4c-0.85588 0-1.6169 0.5446-1.89304 1.35472-0.06886 0.20202-0.1563 0.4536-0.25764 0.7452-0.3904 1.12344-0.9872 2.84078-1.52384 4.60566C12.67532 12.84384 12 15.39852 12 17.14144c0 0.20298 0.00518 0.40602 0.01544 0.60888C12.00524 17.83212 12 17.91544 12 18c0 0.20196 0.02994 0.39692 0.0856 0.58068C12.7083 23.8432 16.66844 28.8002 22 29.8124V40H18c-1.10456 0-2 0.8954-2 2s0.89544 2 2 2h12c1.1046 0 2-0.8954 2-2s-0.8954-2-2-2h-4v-10.1876c5.816-1.104 10-6.9026 10-12.67096 0-1.7255-0.6556-4.2539-1.2994-6.3904-0.6696-2.22248-1.4334-4.35348-1.815-5.41802l-0.003-0.0079C32.5978 4.53028 31.8444 4 31 4h-14Zm-0.88582 12h15.77322c-0.176-1.0841-0.5458-2.53198-1.0168-4.095-0.4298-1.42654-0.903-2.82138-1.2826-3.905H18.42416c-0.37106 1.07222-0.83878 2.44556-1.27168 3.86924C16.67326 13.44532 16.29416 14.907 16.11418 16Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,28c5.5,0,10-5.3,10-10.9s-2.2-9-3-11.1h-14c-.7,2-3,8.3-3,11.1,0,5.5,4.5,10.9,10,10.9ZM24,28v14M24,42h-6M24,42h6M14,18h18"/>';
    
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

module.exports = WineGlass;

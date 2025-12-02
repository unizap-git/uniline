'use strict';

var React = require('react');

function WineGlassEmpty(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M17 4c-0.85588 0-1.6169 0.5446-1.89304 1.35472-0.06886 0.20202-0.1563 0.4536-0.25764 0.7452-0.3904 1.12344-0.9872 2.84078-1.52384 4.60566C12.67532 12.84384 12 15.39852 12 17.14144c0 5.76836 4.18402 11.56696 10 12.67096V40H18c-1.10456 0-2 0.8954-2 2s0.89544 2 2 2h12c1.1046 0 2-0.8954 2-2s-0.8954-2-2-2h-4v-10.1876c5.816-1.104 10-6.9026 10-12.67096 0-1.7255-0.6556-4.2539-1.2994-6.3904-0.6696-2.22248-1.4334-4.35348-1.815-5.41802l-0.003-0.0079C32.5978 4.53028 31.8444 4 31 4h-14Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,28c5.5,0,10-5.3,10-10.9s-2.2-9-3-11.1h-14c-.7,2-3,8.3-3,11.1,0,5.5,4.5,10.9,10,10.9ZM24,28v14M18,42h12"/>';
    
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

module.exports = WineGlassEmpty;

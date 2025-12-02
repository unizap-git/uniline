'use strict';

var React = require('react');

function Mitsubishi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17 19L24 30L31 19L24 8L17 19Z" fill="__FILL_COLOR__"/><path d="M30.6667 40L24 30H37.3333L44 40H30.6667Z" fill="__FILL_COLOR__"/><path d="M17.3333 40L24 30H10.6667L4 40H17.3333Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17 19L24 30L31 19L24 8L17 19Z"/><path d="M30.6667 40L24 30H37.3333L44 40H30.6667Z"/><path d="M17.3333 40L24 30H10.6667L4 40H17.3333Z"/>';
    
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

module.exports = Mitsubishi;

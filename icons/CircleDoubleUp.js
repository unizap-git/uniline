'use strict';

var React = require('react');

function CircleDoubleUp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,1C5.9,1,1,5.9,1,12s4.9,11,11,11,11-4.9,11-11S18.1,1,12,1ZM16.2,16.2c-.2.2-.5.3-.7.3s-.5,0-.7-.3l-2.8-2.8-2.8,2.8c-.4.4-1,.4-1.4,0s-.4-1,0-1.4l3.5-3.5c.4-.4,1-.4,1.4,0l3.5,3.5c.4.4.4,1,0,1.4ZM16.2,11.7c-.2.2-.5.3-.7.3s-.5,0-.7-.3l-2.8-2.8-2.8,2.8c-.4.4-1,.4-1.4,0s-.4-1,0-1.4l3.5-3.5c.4-.4,1-.4,1.4,0l3.5,3.5c.4.4.4,1,0,1.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M31 22L24 15L17 22"/><path d="M31 31L24 24L17 31"/>';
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

module.exports = CircleDoubleUp;

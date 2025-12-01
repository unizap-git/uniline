'use strict';

var React = require('react');

function SmilingFaceWithSquintingEyes(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,1C5.9,1,1,5.9,1,12s4.9,11,11,11,11-4.9,11-11S18.1,1,12,1ZM6.3,11.5c-.5-.1-.9-.7-.7-1.2.3-1,1.2-2.8,3-2.8s2.7,1.7,3,2.8c.1.5-.2,1.1-.7,1.2h-.2c-.4,0-.9-.3-1-.8,0,0-.4-1.2-1-1.2s-1,1.2-1,1.2c0,.5-.7,1-1.2.8h-.2ZM16.4,15.9c0,.1-1.3,2.6-4.4,2.6s-4.3-2.4-4.4-2.6c-.2-.5,0-1.1.4-1.3.5-.2,1.1,0,1.3.4,0,0,.8,1.4,2.6,1.4s2.6-1.4,2.6-1.5c.3-.5.9-.7,1.3-.4s.9.9.6,1.4h0ZM17.7,11.5h-.2c-.4,0-.9-.3-1-.8,0,0-.4-1.2-1-1.2s-1,1.2-1,1.2c-.1.5-.7.9-1.2.7-.5-.1-.9-.7-.7-1.2.3-1,1.2-2.8,3-2.8s2.7,1.7,3,2.8c.1.5-.2,1.1-.7,1.2h-.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M31 31C31 31 29 35 24 35C19 35 17 31 17 31"/><path d="M21 21C21 21 20 17 17 17C14 17 13 21 13 21"/><path d="M35 21C35 21 34 17 31 17C28 17 27 21 27 21"/>';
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

module.exports = SmilingFaceWithSquintingEyes;

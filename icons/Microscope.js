'use strict';

var React = require('react');

function Microscope(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M18,5.5l.4.4c.4.4,1,.4,1.4,0,.4-.4.4-1,0-1.4l-2.2-2.2c-.4-.4-1-.4-1.4,0-.4.4-.4,1,0,1.4l.4.4-.7.7-.4-.4c-.4-.4-1-.4-1.4,0l-4.3,4.3c-.4.4-.4,1,0,1.4l.3.3-.8.8c-.4.4-.4,1,0,1.4.4.4,1,.4,1.4,0l.8-.8.4.4c.4.4,1,.4,1.4,0l2.1-2.1c.4.7.7,1.5.7,2.3,0,2.4-2,4.4-4.4,4.4s-2-.4-2.8-1h2.1c.6,0,1-.4,1-1s-.4-1-1-1h-6c-.6,0-1,.4-1,1s.4,1,1,1h1.3c.7,1,1.6,1.9,2.7,2.4v1.6h-4c-.6,0-1,.4-1,1s.4,1,1,1h14c.6,0,1-.4,1-1s-.4-1-1-1h-4v-2c1.8-1.1,3-3.2,3-5.4s-.4-2.7-1.2-3.8l.8-.8c.4-.4.4-1,0-1.4l-.4-.4s.7-.7.7-.7Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M10.4,42.3h28.4M32,17.9c1.7,1.9,2.7,4.5,2.7,7.3,0,6.1-4.9,11-10.9,11s-7.6-2.2-9.4-5.5M10.4,30.1h12.2M23.5,21.1l-2.9,2.9M32.4,12.3l4.4-4.4M34.5,5.7l4.4,4.4M20.6,36.2v6.1M28.7,36.2v6.1M30.2,10.1l-8.7,8.7,4.4,4.4,8.7-8.7-4.4-4.4Z"/>';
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

module.exports = Microscope;

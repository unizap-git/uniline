'use strict';

var React = require('react');

function ZoomIn(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10.5,1C5.3,1,1,5.3,1,10.5s4.3,9.5,9.5,9.5,9.5-4.3,9.5-9.5S15.7,1,10.5,1ZM13.5,11.5h-2v2c0,.6-.4,1-1,1s-1-.4-1-1v-2h-2s0,0,0,0c-.6,0-1-.4-1-1,0-.6.4-1,1-1h2v-2c0-.6.4-1,1-1s1,.4,1,1v2h2s0,0,0,0c.6,0,1,.4,1,1,0,.6-.4,1-1,1Z" fill="__FILL_COLOR__"/>   <path d="M16.6,16.6l4.2,4.2" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M21 38C30.3888 38 38 30.3888 38 21C38 11.6112 30.3888 4 21 4C11.6112 4 4 11.6112 4 21C4 30.3888 11.6112 38 21 38Z"/><path d="M21 15L21 27"/><path d="M15.0156 21.0156L27 21"/><path d="M33.2216 33.2217L41.7069 41.707"/>';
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

module.exports = ZoomIn;

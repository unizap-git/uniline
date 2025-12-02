'use strict';

var React = require('react');

function BellRing(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17.1,12.6v-1.8c0-2.5-1.7-4.7-4.2-5.3,0,0,0,0,0-.1v-2.4c0-.6-.4-1-1-1s-1,.4-1,1v2.4s0,0,0,.1c-2.4.6-4.2,2.8-4.2,5.3v1.8c0,2.4-1.9,3-1.9,4.2s0,1.2.5,1.2h12.9c.5,0,.5-.6.5-1.2,0-1.2-1.9-1.8-1.9-4.2ZM6,6c-.3,0-.5-.1-.7-.3l-1-1c-.4-.4-.4-1,0-1.4.4-.4,1-.4,1.4,0l1,1c.4.4.4,1,0,1.4-.2.2-.4.3-.7.3ZM4,10h-1c-.6,0-1-.4-1-1s.4-1,1-1h1c.6,0,1,.4,1,1s-.4,1-1,1ZM18,6c-.6,0-1-.4-1-1,0-.3.1-.5.3-.7l1-1c.4-.4,1-.4,1.4,0,.4.4.4,1,0,1.4,0,0,0,0,0,0l-1,1c-.2.2-.4.3-.7.3ZM21,10h-1c-.6,0-1-.4-1-1s.4-1,1-1h1c.6,0,1,.4,1,1s-.4,1-1,1ZM8.8,19c.7,1.8,2.8,2.6,4.5,1.8.8-.3,1.5-1,1.8-1.8h-6.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24,10.8v-4.7M24,10.8c5.8.2,10.3,5,10.3,10.7v3.6c0,4.8,3.7,6,3.7,8.3s0,2.4-1.1,2.4H11.1c-1.1,0-1.1-1.2-1.1-2.4,0-2.4,3.7-3.6,3.7-8.4v-3.6c0-5.8,4.5-10.5,10.3-10.7ZM12,9.9l-2-2M8,17.9h-2M36,9.9l2-2M40,17.9h2M17.1,35.9c.4,3.8,3.8,6.6,7.7,6.2,3.3-.4,5.8-2.9,6.2-6.2h-13.8Z"/>';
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

module.exports = BellRing;

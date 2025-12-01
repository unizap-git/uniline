'use strict';

var React = require('react');

function ArrowRightStartOnRectangle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M7.5,3.8c-.8,0-1.5.7-1.5,1.5v13.5c0,.8.7,1.5,1.5,1.5h6c.8,0,1.5-.7,1.5-1.5v-3.8c0-.4.3-.8.8-.8s.8.3.8.8v3.8c0,1.7-1.3,3-3,3h-6c-1.7,0-3-1.3-3-3V5.2c0-1.7,1.3-3,3-3h6c1.7,0,3,1.3,3,3v3.8c0,.4-.3.8-.8.8s-.8-.3-.8-.8v-3.8c0-.8-.7-1.5-1.5-1.5h-6ZM18.2,8.5c.3-.3.8-.3,1.1,0l3,3c.3.3.3.8,0,1.1l-3,3c-.3.3-.8.3-1.1,0s-.3-.8,0-1.1c0,0,0,0,0,0l1.7-1.7h-10.9c-.4,0-.8-.3-.8-.8s.3-.8.8-.8h10.9l-1.7-1.7c-.3-.3-.3-.8,0-1.1Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M30,18v-7.5c0-2.5-2-4.5-4.5-4.5h-12c-2.5,0-4.5,2-4.5,4.5v27c0,2.5,2,4.5,4.5,4.5h12c2.5,0,4.5-2,4.5-4.5v-7.5M36,30l6-6M42,24l-6-6M42,24h-25.5"/>';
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

module.exports = ArrowRightStartOnRectangle;

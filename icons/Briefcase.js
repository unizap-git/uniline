'use strict';

var React = require('react');

function Briefcase(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10,2c-1.7,0-3,1.3-3,3v1h-2c-1.7,0-3,1.3-3,3v2.4l1.4.7h0s0,0,0,0h.1c.1.1.3.2.5.3.4.2,1.1.4,1.8.7,1.6.5,3.7,1,6.1,1s4.5-.5,6.1-1c.8-.2,1.4-.5,1.8-.7.2,0,.4-.2.6-.3h0s0,0,0,0l1.4-.7v-2.4c0-1.7-1.3-3-3-3h-2v-1c0-1.7-1.3-3-3-3h-4ZM15,6v-1c0-.6-.4-1-1-1h-4c-.6,0-1,.4-1,1v1h6ZM21.4,13.9l.6-.3v5.4c0,1.7-1.3,3-3,3H5c-1.7,0-3-1.3-3-3v-5.4l.6.3h0s0,0,0,0h0s0,0,0,0h.2c.1.1.3.2.6.3.5.2,1.2.5,2,.7,1.7.5,4,1,6.7,1s5-.5,6.7-1c.7-.2,1.4-.4,2-.7.2,0,.5-.2.7-.3h0s0,0,0,0h0s0,0,0,0h0ZM12,10c-.6,0-1,.4-1,1s.4,1,1,1h0c.6,0,1-.4,1-1s-.4-1-1-1h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M16,13.9h-6c-2.2,0-4,1.8-4,4v8M16,13.9h16.1M16,13.9v-4c0-2.2,1.8-4,4-4h8c2.2,0,4,1.8,4,4v4M32,13.9h6c2.2,0,4,1.8,4,4v8M42.1,26v12.1c0,2.2-1.8,4-4,4H9.9c-2.2,0-4-1.8-4-4v-12.1M42.1,26s-8,4-18.1,4-18.1-4-18.1-4M24,22h0"/>';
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

module.exports = Briefcase;

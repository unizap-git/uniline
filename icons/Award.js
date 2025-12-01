'use strict';

var React = require('react');

function Award(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M11,9c0-.6.4-1,1-1s1,.4,1,1-.4,1-1,1-1-.4-1-1Z" fill="__FILL_COLOR__"/>   <path d="M9.9,3.1c.9-1.2,2.6-1.4,3.8-.4.2.1.3.3.4.4.1.2.4.3.6.3,1.5-.2,2.8.9,3,2.3,0,.2,0,.4,0,.6,0,.2,0,.5.3.6,1.2.9,1.4,2.6.4,3.8-.1.2-.3.3-.4.4-.2.1-.3.4-.3.6.2,1.5-.9,2.8-2.3,3-.2,0-.4,0-.6,0-.2,0-.5,0-.6.3-.9,1.2-2.6,1.4-3.8.4-.2-.1-.3-.3-.4-.4-.1-.2-.4-.3-.6-.3-1.5.2-2.8-.9-3-2.3,0-.2,0-.4,0-.6,0-.2,0-.5-.3-.6-1.2-.9-1.4-2.6-.4-3.8.1-.2.3-.3.4-.4.2-.1.3-.4.3-.6-.2-1.5.9-2.8,2.4-3,.2,0,.4,0,.6,0,.2,0,.5,0,.6-.3ZM12,6c-1.7,0-3,1.3-3,3s1.3,3,3,3,3-1.3,3-3-1.3-3-3-3Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M5.4,15.1l-1.3,3.9c-.2.5.1,1.1.6,1.3.2,0,.4,0,.6,0l2-.6,1.1,1.7c.3.5.9.6,1.4.3.2-.1.3-.3.4-.5l1.1-3.2c-.9-.1-1.8-.6-2.5-1.2-1.3,0-2.6-.6-3.4-1.7h0ZM12.7,17.9l1.1,3.2c.2.5.8.8,1.3.6.2,0,.4-.2.5-.4l1.1-1.7,2,.6c.5.2,1.1-.1,1.3-.6,0-.2,0-.4,0-.6l-1.3-3.9c-.9,1-2.1,1.6-3.4,1.6-.7.7-1.6,1.1-2.5,1.2h0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M14.1,26l-4.4,13.1,5.5-1.8,3.2,4.8,3.7-10.6M33.8,26l4.4,13.1-5.5-1.8-3.2,4.8-3.7-10.6M18.2,8.4c1.2.1,2.4-.3,3.1-1.3,1.2-1.5,3.3-1.7,4.8-.6.2.2.4.4.6.6.7.9,1.9,1.4,3.1,1.3,1.9-.2,3.6,1.1,3.8,3,0,.3,0,.5,0,.8-.1,1.2.3,2.4,1.3,3.1,1.5,1.2,1.7,3.3.6,4.8-.2.2-.4.4-.6.6-.9.7-1.4,1.9-1.3,3.1.2,1.9-1.1,3.6-3,3.8-.3,0-.5,0-.8,0-1.2-.1-2.4.3-3.1,1.3-1.2,1.5-3.3,1.7-4.8.6-.2-.2-.4-.4-.6-.6-.7-.9-1.9-1.4-3.1-1.3-1.9.2-3.6-1.1-3.8-3,0-.3,0-.5,0-.8.1-1.2-.3-2.4-1.3-3.1-1.5-1.2-1.7-3.3-.6-4.8.2-.2.4-.4.6-.6.9-.7,1.4-1.9,1.3-3.1-.2-1.9,1.1-3.6,3-3.8.3,0,.5,0,.8,0ZM28.1,18c0,2.3-1.8,4.1-4.1,4.1s-4.1-1.8-4.1-4.1,1.8-4.1,4.1-4.1,4.1,1.8,4.1,4.1Z"/>';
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

module.exports = Award;

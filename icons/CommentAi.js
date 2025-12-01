'use strict';

var React = require('react');

function CommentAi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M19.2,2.3c.1-.4.6-.4.8,0l.2.5c.4.9,1,1.6,1.9,2l.6.3c.3.2.3.7,0,.8l-.6.3c-.8.4-1.5,1-1.9,1.9l-.2.5c-.2.3-.6.3-.8,0l-.2-.5c-.4-.9-1-1.5-1.9-1.9l-.6-.3c-.3-.2-.3-.7,0-.8l.6-.3c.9-.4,1.5-1.1,1.9-2l.2-.5Z" fill="__FILL_COLOR__"/>   <path d="M19.6,11.5c-3.4,0-6.2-2.8-6.2-6.2s.4-2.4,1-3.4H2c-.6,0-1,.4-1,1v15c0,.6.4,1,1,1h3.5v1.5c0,.3.2.7.5.9.2,0,.3,0,.5,0s.3,0,.4,0l4.8-2.4h10.3c.6,0,1-.4,1-1v-7.5c-1,.6-2.1,1-3.4,1ZM8,11.2c0,.6-.4,1-1,1s-1-.4-1-1v-1.5c0-.6.4-1,1-1s1,.4,1,1v1.5ZM13,11.2c0,.6-.4,1-1,1s-1-.4-1-1v-1.5c0-.6.4-1,1-1s1,.4,1,1v1.5Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24,5.6H3.3v31.1h9.3v5.2l10.4-5.2h21.7v-10.1"/>   <path d="M13.6,19.6v3.1"/>   <path d="M24,19.6v3.1"/>   <path d="M36.7,6.2c.3-.7,1.3-.7,1.6,0l.4,1c.7,1.8,2.1,3.2,3.8,3.9l1.2.5c.7.3.7,1.3,0,1.6l-1.3.6c-1.7.7-3,2.1-3.7,3.8l-.4,1c-.3.7-1.3.7-1.6,0l-.4-1c-.7-1.7-2.1-3.1-3.7-3.8l-1.3-.6c-.7-.3-.7-1.3,0-1.6l1.2-.5c1.7-.8,3.1-2.2,3.8-3.9l.4-1Z"/>';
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

module.exports = CommentAi;

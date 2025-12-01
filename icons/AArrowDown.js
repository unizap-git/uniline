'use strict';

var React = require('react');

function AArrowDown(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="6.2 11.8 9 11.8 7.6 8.4 6.2 11.8" fill="__FILL_COLOR__"/>   <path d="M21.7,3H2.3c-.7,0-1.3.6-1.3,1.3v15.4c0,.7.6,1.3,1.3,1.3h19.4c.7,0,1.3-.6,1.3-1.3V4.3c0-.7-.6-1.3-1.3-1.3ZM11.5,15.7c-.4.2-.9,0-1-.4l-.8-1.9h-4.1l-.8,1.9c0,.3-.4.5-.7.5h-.3c-.4-.2-.6-.6-.4-1l3.2-7.7c0-.3.4-.5.6-.6.3,0,.6,0,.9,0,.3,0,.5.4.6.6l3.2,7.7c.2.4,0,.9-.4,1h0ZM20.5,12.4l-3.2,3.2s-.2.1-.3.2h-.6s-.2,0-.3-.2l-3.2-3.2c-.3-.3-.3-.8,0-1.1s.8-.3,1.1,0l1.8,1.8v-5.3c0-.4.4-.8.8-.8s.8.4.8.8v5.3l1.8-1.8c.3-.3.8-.3,1.1,0s.3.8,0,1.1h.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M27.6,24.8l7.2,7.2,7.2-7.2"/>   <path d="M34.9,32.1V15.8"/>   <path d="M5.9,32.1l7.3-17.5c.2-.5.7-.7,1.2-.5.2,0,.4.3.5.5l7.3,17.5"/>   <path d="M8.3,26.6h11.6"/>';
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

module.exports = AArrowDown;

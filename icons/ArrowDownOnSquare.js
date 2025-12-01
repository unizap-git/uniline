'use strict';

var React = require('react');

function ArrowDownOnSquare(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,1.5c.4,0,.8.3.8.8v5.2h-1.5V2.2c0-.4.3-.8.8-.8ZM11.2,7.5v5.7l-1.7-1.7c-.3-.3-.8-.3-1.1,0-.3.3-.3.7,0,1l3,3c.3.3.8.3,1.1,0l3-3c.3-.3.3-.8,0-1.1s-.8-.3-1.1,0c0,0,0,0,0,0l-1.7,1.7v-5.7h3.8c1.7,0,3,1.3,3,3v9c0,1.7-1.3,3-3,3H7.5c-1.7,0-3-1.3-3-3v-9c0-1.7,1.3-3,3-3h3.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M18.4,17h-2.8c-2.3,0-4.2,1.9-4.2,4.2v16.8c0,2.3,1.9,4.2,4.2,4.2h16.8c2.3,0,4.2-1.9,4.2-4.2v-16.8c0-2.3-1.9-4.2-4.2-4.2h-2.8M18.4,24l5.6,5.6M24,29.6l5.6-5.6M24,29.6V5.9"/>';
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

module.exports = ArrowDownOnSquare;

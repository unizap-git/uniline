'use strict';

var React = require('react');

function FlashPayment(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.8,15.2c-0.4-0.8-1-1.2-1.8-1.2h-9.4l2.4-9.6c0-0.6,0-1.2-0.4-1.8s-1-0.8-1.6-0.8h-15c-1,0-1.8 0.6-2,1.4l-6,23c0,0.6,0,1.2 0.4 1.8 0.4 0.4 1 0.8 1.6 0.8h5.4l-3.4,14.6c-0.2 0.8 0.2 1.8 1,2.2 0.2,0,0.6 0.2 1 0.2 0.6,0,1-0.2 1.4-0.6l26-28c0.6-0.6 0.6-1.4 0.4-2.2ZM23,11.4l-2,8c-0.2 1-1 1.6-2,1.6s-0.4,0-0.4,0c-1-0.2-1.8-1.4-1.4-2.4l2-8c0.2-1 1.4-1.8,2.4-1.4 1 0.2 1.8 1.4 1.4,2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M31 4H16L10 27H18L14 44L40 16H28L31 4Z"/><path d="M21 11L19 19"/>';
    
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

module.exports = FlashPayment;

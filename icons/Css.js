'use strict';

var React = require('react');

function Css(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40.8,4.4c-0.8-0.8-1.8-1.4-3-1.4H10.2c-1.2,0-2.2 0.4-3 1.4-0.8 0.8-1.2,2-1,3l2.6,28.6c0,1.4 1,2.6,2.4,3.2l11.2,5.2c0.6,0,1.2 0.4 1.6 0.4s1.2,0,1.6-0.4l11.2-5.2c1.2-0.6,2.2-1.8,2.4-3.2l2.6-28.6c0-1.2-0.2-2.2-1-3ZM32.6,33.4l-8.6,2.4h0l-8.6-2.4-0.6-6.4h4.2l0.4,3,4.6 1.2,4.6-1.2 0.4-6h-14.6l-0.4-4h15.2l0.4-4H13.8l-0.4-4h21l-2,21.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.7,13.9h16.7l-15.7,8.3h14.7l-1,9.3-6.4,1.9-6.4-1.9-.4-3.7"/>   <path d="M37.4,5.7H10.6c-1.1,0-2,1-1.9,2.1l2.6,27.8c0,.7.5,1.3,1.1,1.6l10.8,5c.5.2,1.1.2,1.6,0l10.8-5c.6-.3,1.1-.9,1.1-1.6l2.6-27.8c.1-1.1-.8-2.1-1.9-2.1Z" stroke-miterlimit="2"/>';
    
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

module.exports = Css;

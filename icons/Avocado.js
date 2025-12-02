'use strict';

var React = require('react');

function Avocado(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37.2,22.6c-0.8-1.2-1.6-2.6-2.2-4.4-0.4-1.2-0.6-2.8-1-4.4-0.6-4.6-1.6-11.8-10-11.8s-9.2,6.8-10,11.2c0,1.6-0.4,3-0.8,3.8-0.4 1-1 1.8-1.6,2.8-1.8,2.8-3.6,6.2-3.6,11.2,0,9.8,8,15,16,15s16-5.2,16-15c-0.8-6.4-1.4-6.2-2.8-8.4ZM24,38c-4.4,0-8-3.6-8-8s3.4-9.6,8-9.6,8,5.2,8,9.6-3.6,8-8,8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 19C31 14 33 4 24 4C15 4 17 14 15 18C13 22 10 25 10 31C10 40 17.5 44 24 44C30.5 44 38 40 38 31C38 26 35 24 33 19Z"/><path d="M30 30C30 33.3137 27.3137 36 24 36C20.6863 36 18 33.3137 18 30C18 26.6863 20.6863 22.5 24 22.5C27.3137 22.5 30 26.6863 30 30Z"/>';
    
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

module.exports = Avocado;

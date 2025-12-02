'use strict';

var React = require('react');

function NextJs(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,1.4C11.4 1.4 1.4,11.4 1.4,24s10.2,22.6,22.6,22.6,22.6-10.2,22.6-22.6S36.6 1.4,24,1.4ZM30.2,15h3v12h-3v-12ZM36.4,42.8l-18.4-24v14.2h-3V15h3.8l20.2,26c-0.8 0.6-1.6 1.2-2.4 1.8h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<polyline points="17.8 31.2 17.8 15.8 35 38.4"/>   <line x1="30.3" y1="26.1" x2="30.3" y2="15.8" stroke-miterlimit="10"/>   <circle cx="24" cy="24" r="18.1" stroke-miterlimit="10"/>';
    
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

module.exports = NextJs;

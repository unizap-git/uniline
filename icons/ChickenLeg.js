'use strict';

var React = require('react');

function ChickenLeg(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,41l-7-7" fill="none" stroke-miterlimit="2"/>   <circle cx="42.2" cy="40" r="2.4" fill="__FILL_COLOR__"/>   <circle cx="40" cy="42.2" r="2.4" fill="__FILL_COLOR__"/>   <path d="M29.8,7.8C24.4,2.2,15.6-0.6,7.2,7.8-1.2,16,1.8,24.8,7.2,30.4c3.2,3.2,8.6,5.8,14.2,7 1.8 0.4,3.6 0.6,5.2 0.6,3.6,0,6.4-0.8,8.2-2.6,5.4-5.4 1.8-20.8-5-27.6ZM12,23c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM17,26c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM17,20c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-34b63c71818cc704)"><path d="M33.3748 33.8744C37.6175 29.6318 34.7891 15.4897 28.4251 9.12572C25.5966 6.29723 17.465 0.286877 8.62606 9.12565C-0.212837 17.9644 5.7977 26.0963 8.62606 28.9246C14.9901 35.2887 29.1322 38.1171 33.3748 33.8744Z"/><path d="M41 41C40.2533 40.2533 36.0222 36.0222 33.9999 33.9999"/><circle cx="42.193" cy="40.0713" r="2.5" transform="rotate(135 42.193 40.0713)"/><circle cx="40.0719" cy="42.1924" r="2.5" transform="rotate(135 40.0719 42.1924)"/><circle cx="17" cy="18" r="2"/><circle cx="12" cy="21" r="2"/><circle cx="17" cy="24" r="2"/></g><defs><clipPath id="icon-34b63c71818cc704"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = ChickenLeg;

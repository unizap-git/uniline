'use strict';

var React = require('react');

function SettingOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.8,23l-10-17c-0.4-0.6-1-1-1.8-1H14c-0.8,0-1.4 0.4-1.8 1L2.2,23c-0.4 0.6-0.4 1.4,0,2l10,17c0.4 0.6 1 1 1.8 1h20c0.8,0,1.4-0.4 1.8-1l10-17c0.4-0.6 0.4-1.4,0-2ZM24,31c-3.8,0-7-3.2-7-7s3.2-7,7-7,7,3.2,7,7-3.2,7-7,7Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M34.0003 41L44 24L34.0003 7H14.0002L4 24L14.0002 41H34.0003Z"/><path d="M24 29C26.7614 29 29 26.7614 29 24C29 21.2386 26.7614 19 24 19C21.2386 19 19 21.2386 19 24C19 26.7614 21.2386 29 24 29Z"/>';
    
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

module.exports = SettingOne;

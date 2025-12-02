'use strict';

var React = require('react');

function Gopro(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="5" y="7" width="13" height="34" fill="none"/>   <path d="M40,11h-13c-2.8,0-5,2.2-5,5v16c0,2.8,2.2,5,5,5h13c2.8,0,5-2.2,5-5v-16c0-2.8-2.2-5-5-5ZM33.6,30c-3,0-5.6-2.4-5.6-5.6s2.4-5.6,5.6-5.6,5.6,2.4,5.6,5.6-2.4,5.6-5.6,5.6Z" fill="__FILL_COLOR__"/>   <path d="M18,24h6" fill="none"/>   <path d="M11.6,15h0c1.4,0,2.4 1.2,2.4,2.4h0c0,1.4-1.2,2.4-2.4,2.4h0c-1.4,0-2.4-1.2-2.4-2.4h0c0-1.4 1.2-2.4,2.4-2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="7" width="13" height="34"/><rect x="24" y="13" width="19" height="22" rx="3"/><circle cx="33.5" cy="24.5" r="3.5"/><path d="M18 24H24"/><rect x="9" y="15" width="5" height="5" rx="2.5"/>';
    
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

module.exports = Gopro;

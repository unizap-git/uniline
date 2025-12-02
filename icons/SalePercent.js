'use strict';

var React = require('react');

function SalePercent(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40.6,17.2c0.2 0.6 0.6 1.2 1.2 1.8h0c2.8,2.6,3,7.2 0.4,10,0,0-0.2 0.2-0.4 0.4-1 1-1.6,2.4-1.6,3.8,0,4-3,7.2-6.8,7.4,0,0-0.4,0-0.4,0-1.4,0-2.8 0.6-3.8 1.6-2.6,2.8-7.2,3-10,0.4,0,0-0.2-0.2-0.4-0.4-1-1-2.4-1.6-3.8-1.6-4,0-7.2-3-7.4-6.8,0,0,0-0.4,0-0.4,0-1.4-0.6-2.8-1.6-3.8-2.8-2.6-3-7.2-0.4-10,0,0,0.2-0.2 0.4-0.4 1-1 1.6-2.4 1.6-3.8,0-2,0.6-3.8,2-5.2 1.4-1.4,3.2-2.2,5.2-2,1.4,0,2.8-0.6,3.8-1.6,2.6-2.8,7.2-3,10-0.4,0,0,0.2 0.2 0.4 0.4 1 1,2.4 1.6,3.8 1.6,3.8,0,7.2,3,7.4,6.8,0,0,0,0.4,0,0.4,0,0.6,0,1.4 0.4,2h0ZM19.8,14.8c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2c0,0,0,0,0,0ZM31.6,19.2c0.8-0.8 0.8-2,0-2.8-0.8-0.8-2-0.8-2.8,0l-12.4,12.4c-0.8 0.8-0.8,2,0,2.8 0.8 0.8,2,0.8,2.8,0,0,0,12.4-12.4,12.4-12.4ZM26,29.2c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17.8,30.2l12.4-12.4M19.9,16.7h0M26.1,31.2h0M28.2,7.8c1.1,1.2,2.7,1.9,4.4,1.8,3.1-.1,5.8,2.4,5.9,5.5,0,.1,0,.3,0,.4,0,1.6.6,3.2,1.8,4.4,2.3,2.1,2.4,5.8.3,8,0,0-.2.2-.3.3-1.2,1.1-1.9,2.7-1.8,4.3.1,3.1-2.3,5.8-5.5,5.9-.1,0-.3,0-.4,0-1.6,0-3.2.6-4.4,1.8-2.1,2.3-5.8,2.4-8,.3,0,0-.2-.2-.3-.3-1.1-1.2-2.7-1.9-4.4-1.8-3.1.1-5.8-2.4-5.9-5.5,0-.1,0-.3,0-.4,0-1.6-.6-3.2-1.8-4.4-2.3-2.1-2.4-5.8-.3-8.1,0,0,.2-.2.3-.3,1.2-1.1,1.9-2.7,1.8-4.4-.1-3.1,2.4-5.8,5.5-5.9.1,0,.3,0,.4,0,1.6,0,3.2-.6,4.4-1.8,2.1-2.3,5.8-2.4,8-.3,0,0,.2.2.3.3Z"/>';
    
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

module.exports = SalePercent;

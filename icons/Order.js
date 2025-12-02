'use strict';

var React = require('react');

function Order(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="17" y="4" width="14" height="6" fill="none"/>   <path d="M38,5h-7c-1.2,0-2,0.8-2,2v1h-10v-1c0-1.2-0.8-2-2-2h-7c-2.2,0-4,1.8-4,4v33c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V9c0-2.2-1.8-4-4-4ZM30.4,28.4l-8,8c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l4.6-4.6h-5.2c-0.8,0-1.6-0.4-1.8-1.2s0-1.6 0.4-2.2l8-8c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8l-4.6,4.6h5.2c0.8,0,1.6 0.4 1.8 1.2 0.4 0.8,0,1.6-0.4,2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33.0499 7H38C39.1046 7 40 7.89543 40 9V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42L8 9C8 7.89543 8.89543 7 10 7H16H17V10H31V7H33.0499Z"/><rect x="17" y="4" width="14" height="6"/><path d="M26.9996 19L19 27.0012H29.004L21.0003 35.0018"/>';
    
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

module.exports = Order;

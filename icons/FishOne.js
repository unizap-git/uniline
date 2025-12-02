'use strict';

var React = require('react');

function FishOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34.4,12.2c-1.6-2.8-5.8-6.2-13.6-5.2-0.8,0-1.4 0.6-1.6 1.2s0,1.4 0.2,2l2.2,2.8c-2.8 1-6.4,2.6-8.6,4.4-2-1.6-5.8-4.4-9-4.4s-1.4 0.4-1.8 1c-0.4 0.6-0.4 1.4,0,2,1 1.6,3.2,7.8,0,15-0.4 0.8-0.2 1.6 0.4,2.2 0.6 0.6 1.4 0.8,2.2 0.4 1.8-0.8,5.4-2.6,8.2-5,2,1.6,5.2,4.2,8.8,5.6l-2.4,3.6c-0.4 0.6-0.4 1.2,0,1.8 0.2 0.6 0.8 1 1.4 1.2 0.6,0,1.4,0,2.2,0,3.8,0,8.8-1.4,11.4-6.4,3.8-1.2,10.2-5,11.6-10.2,0-0.2,0-0.6,0-0.8-0.4-3.4-4-9.4-11.6-11.4ZM36,26c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 24C42.7848 28.6903 36.038 32.4667 33 32.9997C30.5696 38.9691 24.038 39.5327 21 38.9997L25 32.9997C20.5443 32.5733 15.0253 27.9544 13 26.0001C10.3861 28.8504 6.19409 31.0805 4 31.9688C7.64557 24.2939 5.51899 17.3097 4 15.0001C6.83544 15.0001 11.1435 18.2235 13 20.0001C15.0253 17.8681 21.962 14.8879 25 13.9997L21 8.99979C28.6962 8.147 32.1561 11.868 33 14C40.6962 15.7056 43.6624 21.6904 44 24Z"/><circle cx="36" cy="24.0001" r="2"/>';
    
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

module.exports = FishOne;

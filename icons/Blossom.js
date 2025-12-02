'use strict';

var React = require('react');

function Blossom(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.8,20.8c-0.4-2-2-3.8-4-5-1.8-1-4.8-1.8-9.2-1,0-2.4-0.4-5-2-7.2-1.2-1.6-3.4-3.6-7.4-3.8-2.2,0-4.4 0.8-6,2.4-1.8,2-2.6,4.8-2.6,8.4-2.8-0.6-5.8-0.6-8.4 0.8-2.2 1.2-3.8,3.4-4.4,6.2-0.4 1.6,0,3.4 1,5 1 1.6,3.2,3.6,7.6,4.8-1,2.2-2,5.2-1,7.8 0.6 1.4 1.8,3.4,5,4.4 0.6,0,1.4 0.2,2.2 0.2,2.6,0,6-1,8.6-4.4,2.4,2.8,6.4,5.4,12.2,3.8,0,0,0,0,0.2,0,1.8-0.8,3.2-2.4,3.6-4.4 0.6-2.4,0-5.2-2-8.2 1.8-0.6,3.4-1.6,4.6-3 1.4-1.8 1.8-4,1.4-6.6ZM31.6,25.8l-2.6 0.8,2.2 1.8c0.8 0.6 1,2,0.4,2.8-0.4 0.4-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-3.4-2.8-2.8,3.4c-0.4 0.4-1 0.8-1.6 0.8s-0.8,0-1.2-0.4c-0.8-0.6-1-2-0.4-2.8l1.8-2.4-2.6-0.4c-1,0-1.8-1.2-1.6-2.4,0-1 1.2-1.8,2.4-1.6l3.4 0.6-0.6-4.2c0-1 0.6-2.2 1.6-2.2 1.2,0,2.2 0.6,2.2 1.6l0.6,4.6,3.8-1.2c1-0.4,2.2 0.2,2.6 1.2 0.4 1-0.2,2.2-1.2,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23.2663 6.00775C31 6.45947 31.2208 14.3708 30.285 17.623C39.6432 14.6492 43.2305 18.8621 43.8544 21.3403C44.9773 27.2874 39.3312 29.0839 36.3678 29.2387C42.357 36.6725 39.4872 40.3894 37.3036 41.3186C30.5657 43.1771 26.6977 38.3761 25.6059 35.7433C22.6112 42.062 17.4954 42.4027 15.3119 41.7832C8.94827 39.9248 11.7245 33.2654 13.9081 30.1679C4.92427 28.6812 3.61412 24.2829 4.08203 22.2696C5.57934 14.8358 13.4402 16.0745 17.1835 17.623C15.6862 7.95912 20.6148 5.85288 23.2663 6.00775Z"/><path d="M25 26L21 31"/><path d="M19 25L25 26"/><path d="M24 19L25 26"/><path d="M31 24L25 26"/><path d="M25 26L30 30"/>';
    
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

module.exports = Blossom;

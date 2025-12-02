'use strict';

var React = require('react');

function Ipo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.6,20.2c0.8-0.2 1.4-1 1.4-1.8V7c0-1.2-0.8-2-2-2H4c-1.2,0-2,0.8-2,2v11.4c0,0.8 0.6 1.6 1.4 1.8 1.4 0.4,2.4 1.8,2.4,3.4s-1,2.8-2.4,3.4c-0.8 0.2-1.4 1-1.4 1.8v11.4c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-11.4c0-0.8-0.6-1.6-1.4-1.8-1.4-0.4-2.4-1.8-2.4-3.4s1-2.8,2.4-3.4ZM15,29c0,1.2-0.8,2-2,2s-2-0.8-2-2v-11c0-1.2 0.8-2,2-2s2,0.8,2,2v11ZM21,26h-1v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-11c0-1.2 0.8-2,2-2h3c2.8,0,5,2.2,5,5s-2.2,5-5,5ZM32,31c-2.8,0-5-3-5-7s2.2-7,5-7,5,3,5,7-2.2,7-5,7Z" fill="__FILL_COLOR__"/>   <path d="M21,20h-1v2h1c0.6,0,1-0.4 1-1s-0.4-1-1-1Z" fill="__FILL_COLOR__"/>   <path d="M31,24c0,1.8 0.8,3 1,3 0.2,0,1-1.2 1-3s-0.6-2.8-1-3c-0.4,0-1 1.2-1,3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 18.313V7H44V18.313C41.8815 19.068 40.3636 21.1053 40.3636 23.5C40.3636 25.8947 41.8815 27.932 44 28.687V40H4V28.687C6.11853 27.932 7.63636 25.8947 7.63636 23.5C7.63636 21.1053 6.11853 19.068 4 18.313V18.313Z"/><path d="M13 18V29"/><path d="M18 18V29"/><path d="M18 18H21C22.6569 18 24 19.3431 24 21C24 22.6569 22.6569 24 21 24H18V18Z"/><ellipse cx="32" cy="24" rx="3" ry="5"/>';
    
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

module.exports = Ipo;

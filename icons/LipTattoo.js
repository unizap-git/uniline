'use strict';

var React = require('react');

function LipTattoo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M40,24.6s0,0,0,0c0,0,0-0.2,0-0.4,0,0,0,0.4,0,0.4Z" fill="__FILL_COLOR__"/>     <path d="M39.6,23.8c0,0-0.2-0.4-0.4-0.4,0,0,0.4 0.4 0.4 0.4Z" fill="__FILL_COLOR__"/>     <path d="M12.4,23c3.8 0.8,14,1.8,25.4,0,0.6,0,1,0,1.4 0.4,0,0-0.2-0.2-0.4-0.2-0.6-0.2-2.6-1.8-4.8-4.4-1.4-1.8-3.6-2.8-6-2.6-1.2,0-2.2 0.4-3 1-1-0.6-2.2-1-3.6-1-2.2,0-4.2 1-5.2,2.8-0.8 1.4-4.4,3.8-5,4.2,0,0,0,0-0.2 0.2 0.4-0.2 1-0.4 1.4-0.2Z" fill="__FILL_COLOR__"/>     <path d="M10.8,23.4c-0.2,0-0.4 0.4-0.6 0.6,0,0,0.4-0.4 0.6-0.6Z" fill="__FILL_COLOR__"/>     <path d="M38.4,27c-4.8 0.8-9.6 1-13.6 1-6,0-10.6-0.6-13-1-0.4,0-0.8-0.4-1-0.6,2,2.8,8.4,7.8,14.4,7.8s12.8-5.6,14.4-7.6c-0.2 0.4-0.6 0.6-1.2 0.6Z" fill="__FILL_COLOR__"/>     <path d="M40,25.4s0,0,0,0c0,0,0,0,0,0Z" fill="__FILL_COLOR__"/>     <path d="M10,25s0,0,0,0.2c0,0,0,0,0-0.2Z" fill="__FILL_COLOR__"/>     <path d="M10.2,24c0,0,0,0.2-0.2 0.4,0,0,0,0,0,0,0-0.2,0-0.4 0.2-0.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M44,24c0,11-9,20-20,20S4,35,4,24,13,4,24,4" fill="none"/>   <path d="M39,8.4l0.4 1h1.2l-0.8 0.6 0.4 1-0.8-0.6-0.8 0.6 0.4-1-0.8-0.6h1.2l0.4-1Z" fill="none" stroke-miterlimit="2"/>   <path d="M35,22.6c1.2 1.2,2.4,2,3,2.2-0.8 1-2.2,2.6-4.2,4" fill="none"/>   <path d="M16,22c-1.6 1.4-3.4,2.6-4,3 1 1.4,3.2,3.4,6,5" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M25 19.8902C23.5 17.37 19.5 17.3699 18 19.8902C16.8849 21.7639 13 24.5 12 24.9432C13.6667 27.2955 19.5 32 25 32C31.5 32 36.1667 27.2955 38 24.9432C37 24.5 34.8361 22.8196 32.5 19.8902C30.5 17.3823 26.5 17.3823 25 19.8902Z"/><path d="M12 25C15.7899 25.7546 26.2958 26.8111 38 25"/><path d="M44 24C44 35.0457 35.0457 44 24 44C12.9543 44 4 35.0457 4 24C4 12.9543 12.9543 4 24 4"/><path d="M39 8.47214L39.343 9.52786H40.4531L39.555 10.1803L39.8981 11.2361L39 10.5836L38.1019 11.2361L38.445 10.1803L37.5469 9.52786H38.657L39 8.47214Z"/><path d="M35.0001 22.6562C36.2936 23.9045 37.3745 24.6658 38.0001 24.943C37.1558 26.0262 35.7108 27.6081 33.7627 28.9998"/><path d="M16.0978 22C14.5549 23.374 12.6562 24.6523 12 24.9432C12.9413 26.2716 15.2114 28.3503 18 29.9081"/>';
    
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

module.exports = LipTattoo;

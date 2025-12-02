'use strict';

var React = require('react');

function PopcornOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M26,44v-28c0-1.2 0.8-2,2-2h-8c1.2,0,2,0.8,2,2v28c0,1.2-0.8,2-2,2h8c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M42.6,14.8c-0.4-0.4-1-0.8-1.6-0.8h-13c1.2,0,2,0.8,2,2v28c0,1.2-0.8,2-2,2h6c1,0,1.8-0.6,2-1.6l7-28c0-0.6,0-1.2-0.4-1.8Z" fill="__FILL_COLOR__"/>     <path d="M18,44v-28c0-1.2 0.8-2,2-2H7c-0.6,0-1.2 0.2-1.6 0.8s-0.6 1.2-0.4 1.8l7,28c0.2 0.8 1 1.6,2,1.6h6c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M33,9c-2.2,0-4,1.8-4,4s0.6,2.2 1.4,3h5.2c0.8-0.8 1.4-1.8 1.4-3,0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   <path d="M24,9c-2.2,0-4,1.8-4,4s0.6,2.2 1.4,3h5.2c0.8-0.8 1.4-1.8 1.4-3,0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   <path d="M15,9c-2.2,0-4,1.8-4,4s0.6,2.2 1.4,3h5.2c0.8-0.8 1.4-1.8 1.4-3,0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   <path d="M22.8,9c0-0.4,0-0.6,0-1,0-2.2-1.8-4-4-4s-4,1.8-4,4,0,0.6,0,1" fill="none"/>   <path d="M32.8,9c0-0.4,0-0.6,0-1,0-2.2-1.8-4-4-4s-4,1.8-4,4,0,0.6,0,1" fill="none"/>   <path d="M16,16h16" fill="none"/>   <path d="M32,46h-16c-1.2,0-2-0.8-2-2s0.8-2,2-2h16c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 16H41L34 44H14L7 16Z"/><path d="M20 16V44"/><path d="M28 16V44"/><path d="M33 9C30.7909 9 29 10.7909 29 13C29 14.1947 29.5238 15.2671 30.3542 16H35.6458C36.4762 15.2671 37 14.1947 37 13C37 10.7909 35.2091 9 33 9Z"/><path d="M24 9C21.7909 9 20 10.7909 20 13C20 14.1947 20.5238 15.2671 21.3542 16H26.6458C27.4762 15.2671 28 14.1947 28 13C28 10.7909 26.2091 9 24 9Z"/><path d="M15 9C12.7909 9 11 10.7909 11 13C11 14.1947 11.5238 15.2671 12.3542 16H17.6458C18.4762 15.2671 19 14.1947 19 13C19 10.7909 17.2091 9 15 9Z"/><path d="M22.874 9C22.9562 8.68038 23 8.3453 23 8C23 5.79086 21.2091 4 19 4C16.7909 4 15 5.79086 15 8C15 8.3453 15.0438 8.68038 15.126 9"/><path d="M32.874 9C32.9562 8.68038 33 8.3453 33 8C33 5.79086 31.2091 4 29 4C26.7909 4 25 5.79086 25 8C25 8.3453 25.0438 8.68038 25.126 9"/><path d="M16 16L32 16"/><path d="M16 44L32 44"/>';
    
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

module.exports = PopcornOne;

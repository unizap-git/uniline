'use strict';

var React = require('react');

function SandwichOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M17.8,40.2s4.2,4.2,8.6,3c4.4-1.2,15.8-12.4,17-17 1.2-4.4-3-8.6-3-8.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M7.8,30.2s-4.2-4.2-3-8.6c1.2-4.4,12.4-15.8,17-17,4.4-1.2,8.6,3,8.6,3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M39.8,8.4c-1.6-1.8-4-2.6-6.4-2.6s-4.6 1-6.4,2.6L8.6,26.8c-3.6,3.6-3.6,9.2,0,12.8s4,2.6,6.4,2.6,4.6-0.8,6.4-2.6l18.4-18.4c3.6-3.6,3.6-9.2,0-12.8ZM34.6,17.2l-2,0.6c-0.8 0.2-1.4 1-1.8 1.8-0.6 1.8-2,3.2-3.8,4l-1 0.4c-0.8 0.4-1.4 1-1.6 1.8-0.6 1.8-2,3.4-3.8,4.2h-0.4c-1 0.6-1.8 1.6-2.2,2.6l-0.6 1.6c-0.2 0.8-1 1.4-1.8 1.4s-0.4,0-0.6,0c-1-0.4-1.6-1.4-1.2-2.6l0.6-1.6c0.8-2.2,2.4-4,4.4-4.8h0.4c0.8-0.6 1.4-1.2 1.6-2,0.6-1.8,2-3.4,3.8-4.2l1-0.4c0.8-0.4 1.2-1 1.6-1.6 0.6-2,2.2-3.6,4.2-4.2l2-0.6c1-0.4,2.2 0.2,2.6 1.2 0.4 1-0.2,2.2-1.2,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-231c978a64bd3f7c)"><path d="M17.7988 40.1421C17.7988 40.1421 21.9583 44.3015 26.4505 43.1369C30.9427 41.9722 42.2564 30.6585 43.4211 26.1663C44.5857 21.6741 40.4262 17.5147 40.4262 17.5147"/><path d="M7.89941 30.2427C7.89941 30.2427 3.73996 26.0832 4.90461 21.591C6.06926 17.0988 17.383 5.7851 21.8752 4.62045C26.3674 3.4558 30.5268 7.61526 30.5268 7.61526"/><rect x="5.07129" y="33.0713" width="40" height="14" rx="7" transform="rotate(-45 5.07129 33.0713)"/><path d="M15.6779 33.7785L16.2406 32.0902C16.7822 30.4655 17.9928 29.1498 19.567 28.4752L19.9866 28.2953C21.2939 27.7351 22.2992 26.6425 22.749 25.2932V25.2932C23.1987 23.9439 24.204 22.8513 25.5113 22.291L26.4608 21.8841C27.698 21.3539 28.6493 20.32 29.075 19.0431V19.0431C29.544 17.636 30.6481 16.5319 32.0552 16.0629L34.0627 15.3937"/></g><defs><clipPath id="icon-231c978a64bd3f7c"><rect width="48" height="48"/></clipPath></defs>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = SandwichOne;

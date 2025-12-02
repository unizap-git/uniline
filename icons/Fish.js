'use strict';

var React = require('react');

function Fish(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M15.4,32.8c-5.6-1.4-14.8,2.2-5.6,5.6,3.6,9.2,7,0,5.6-5.6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M22.4,10.2c-5,0-11.2 1.6-12,3.8-0.6 1.6,2.4,3.8,6.2,4.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38,25.8c0,5-1.6,11.2-3.8,12-1.6 0.6-3.8-2.4-4.8-6.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,7.4c-0.2-0.6-0.8-1-1.2-1.2-0.6,0-13.2-3.8-19.6,2.6-6.2,6.2-7.6,23.2-7.6,23.8,0,0.6,0,1.2 0.6 1.6 0.4 0.4 0.8 0.6 1.4 0.6s0,0,0,0c0.6,0,16.6-1.2,23.8-7.4-0.4 0.2-0.8 0.4-1.2 0.4s-0.2,0-0.4,0c-0.4,0-7.4-1.2-11.8-5.6-4.2-4.2-5.4-11.4-5.6-11.8,0-1 0.6-2.2 1.6-2.2 1,0,2.2 0.6,2.2 1.6,0,0,1,6.2,4.4,9.6,2.8,2.8,7.8,4.2,9.6,4.4 1,0,1.8 1.2 1.6,2.2,0,0.4-0.4 0.8-0.6 1.2,7.6-7,2.8-19.4,2.6-19.8ZM35.2,15.8c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8,2-0.8,2.8,0c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M31.8,31.4c-0.8,0-1.6-0.4-1.8-1.2-0.4-1,0-2.2 1.2-2.6,2.4-1,4.4-2,5.6-3.2 1.2-1,2-2.4,2.4-4,0.4-1 1.4-1.6,2.4-1.4 1 0.4 1.6 1.4 1.4,2.4-0.6,2.2-1.8,4.2-3.6,5.8-1.6 1.6-4,2.8-6.8,4-0.2,0-0.4,0-0.8,0Z" fill="__FILL_COLOR__"/>   <path d="M27,7.6c-1.6 0.4-3.2 1.2-4.6,2.6-1.2 1.2-2.2,2.8-3,4.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-4c56e40155a411ae)"><path d="M15.3808 32.844C9.72351 31.4294 0.531437 34.9652 9.72365 38.5006C13.2595 47.6933 16.7947 38.5006 15.3808 32.844Z"/><path d="M22.4823 10.2475C17.5789 10.2344 11.2504 11.7843 10.4533 13.9754C9.87553 15.5637 12.878 17.6767 16.7036 18.7932"/><path d="M37.9776 25.7423C37.9907 30.6457 36.4407 36.9742 34.2497 37.7713C32.6614 38.3491 30.5484 35.3466 29.4319 31.521"/><path d="M37.9993 25.7646C44.6625 19.6999 40.1249 8.0912 40.1249 8.0912C40.1249 8.0912 28.1079 4.55954 22.4511 10.2164C16.7942 15.8732 15.38 32.8438 15.38 32.8438C15.38 32.8438 31.3362 31.8294 37.9993 25.7646Z"/><path d="M38.0075 25.7731C38.0075 25.7731 31.29 24.7125 27.4009 20.8234C23.5118 16.9343 22.4512 10.2168 22.4512 10.2168"/><circle cx="33.7656" cy="14.4593" r="2" transform="rotate(45 33.7656 14.4593)"/><path d="M40.9998 20.9447C40.4591 22.7043 39.5215 24.3792 37.9993 25.7647C36.3518 27.2642 34.1363 28.4549 31.7344 29.3979"/><path d="M27.0002 7.65642C25.3026 8.14453 23.7176 8.9504 22.4513 10.2167C21.2665 11.4015 20.2678 13.0826 19.4293 15"/></g><defs><clipPath id="icon-4c56e40155a411ae"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = Fish;

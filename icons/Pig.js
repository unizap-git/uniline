'use strict';

var React = require('react');

function Pig(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M46,11c0-1.8-0.6-3.2-1.6-4.4-3-3-8.6-1.6-11.8 1.6-0.2 0.2-0.4 0.4-0.6 0.6-5-2.4-11-2.4-15.8,0,0-0.2-0.4-0.4-0.6-0.6-3.2-3.2-8.8-4.6-11.8-1.6-1 1-1.6,2.6-1.6,4.4,0,2.6 1.2,5.4,3.2,7.4 0.4 0.4 1 0.8 1.6 1.2-0.6 1.8-0.8,3.6-0.8,5.4,0,10,8,18,18,18s18-8,18-18-0.2-3.6-0.8-5.2c0.6-0.4 1.2-0.8 1.6-1.4,2-2,3.2-4.8,3.2-7.4ZM40,15.6c-0.6 0.6-1.2 1-2,1.4-1 0.4-1.4 1.6-1,2.6 0.8 1.8 1,3.6 1,5.4,0,7.8-6.2,14-14,14s-14-6.2-14-14,0.4-3.8 1-5.4c0.4-1,0-2.2-1-2.6-0.8-0.4-1.4-0.8-2-1.4-1.2-1.2-2-3-2-4.6s0-1.2 0.4-1.6c0.4-0.4 0.8-0.4 1.6-0.4 1.4,0,3.2 0.8,4.6,2t0,0c0.4 0.4 0.8 0.8 1 1.4 0.2 0.4 0.8 0.8 1.2 1 0.6,0,1,0,1.6-0.2,4.4-2.8,10.4-2.8,15,0,0.4 0.2 1 0.4 1.6 0.2 0.6,0,1-0.4 1.2-1 0.4-0.6 0.8-1 1.2-1.4,2-2,5.2-2.6,6.2-1.6 0.4 0.4 0.4 1 0.4 1.6,0,1.6-0.8,3.4-2,4.6Z" fill="__FILL_COLOR__"/>     <path d="M24,20c-5.6,0-10,4-10,9s4.4,9,10,9,10-4,10-9-4.4-9-10-9ZM21,31c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM27,31c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <circle cx="17" cy="18" r="2" fill="__FILL_COLOR__"/>   <circle cx="31" cy="18" r="2" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.0538 9.64415C14.5962 10.1855 15.0733 10.8148 15.4678 11.4894C17.927 9.95189 20.8351 9.06302 23.9511 9.06302C27.0975 9.06302 30.0317 9.96926 32.5061 11.5345C32.9055 10.8428 33.3917 10.1975 33.9462 9.64418C36.4673 7.12825 40.8924 6.02041 42.937 8.06083C44.9816 10.1012 43.8715 14.5172 41.3504 17.0332C40.6016 17.7805 39.6848 18.4035 38.7122 18.8568C39.511 20.7563 39.9524 22.8424 39.9524 25.0315C39.9524 33.8507 32.7884 41 23.9511 41C15.1138 41 7.94978 33.8507 7.94978 25.0315C7.94978 22.8277 8.39715 20.7281 9.20621 18.8183C8.26404 18.3685 7.37746 17.7595 6.64959 17.0331C4.12849 14.5172 3.01837 10.1012 5.06298 8.06079C7.10758 6.02038 11.5327 7.12822 14.0538 9.64415Z"/><ellipse cx="24" cy="29" rx="8" ry="7"/><circle cx="17" cy="18" r="2"/><circle cx="21" cy="29" r="2"/><circle cx="31" cy="18" r="2"/><circle cx="27" cy="29" r="2"/>';
    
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

module.exports = Pig;

'use strict';

var React = require('react');

function Pigeon(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14,26c-1-1.8-2.2-5.6,2-10.2 1.2-1.2,2.8-2.6,5.8-3.4,3.2-1.4,4.6-3.8,2.6-7.4 1.6 1,4.6,4.6,4.6,11.8" fill="none"/>   <path d="M43.6,26c-1.2-0.6-2.4-0.4-3.6 0.4,0,0,0,0-0.2 0.2-4.2,5-6.4,6-7,6-0.2,0-0.4,0-0.6,0,6.2-6.2,6.4-17.8,5.4-23.8,0-0.8-0.8-1.6-1.8-1.6-1,0-1.8 0.4-2,1.2-2.2,5.2-5.8,7.2-6.8,7.6-8.2,2.2-11.6,6-12.4,9.2-3.2-1-5.6-0.4-7 0.4-3.4 1.8-5,5.4-5.4,8,0,0.6,0,1.2 0.4 1.6 0.4 0.4 1 0.6 1.6 0.6,3.4,0,7.4,2.6,9.2,5,4.4,5.6,11.2,4.4,14.2,3,4.2-2.2,6.6-2.8,7.6-3 0.8,3.6,2.8,4.2,3.6,4.2,0,0,0.4,0,0.6,0,1.4,0,2.6-0.4,3.6-1.4,2.6-2.2,3-6.2,3-6.8 0.6-6.4,0-9.8-2.2-11ZM12,33.4c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13.9995 26C12.9602 24.2074 11.8506 20.4489 16.008 15.7556C17.2206 14.6148 18.8143 13.1156 21.7244 12.3333C24.8424 10.8667 26.4014 8.52 24.3227 5C25.8817 5.97778 28.9997 9.69333 28.9997 16.7333"/><path d="M16.2527 27.9296C8 23.5714 4.51053 30.1954 4 33.7547C8 33.7547 12.679 36.6663 14.7211 39.5785C18.3969 44.238 24.0807 43.1379 26.4632 42.0053C33.8148 38.1223 36.3334 38.4459 36.6737 39.0931C37.0822 42.1995 38.2053 42.9761 38.7159 42.9761C42.3917 43.3644 43.651 38.9313 43.8211 36.6662C44.638 27.3471 42.4597 26.9588 41.2685 27.9296C36.3674 33.7541 33.4404 34.8866 32.5895 34.7247C28.9137 33.9481 29.3562 32.4597 30.0369 31.8125C36.5716 26.3763 36.5036 14.3391 35.6527 9C33.2022 14.8245 29.186 17.2513 27.4843 17.7367C17.2737 20.4548 15.7421 25.6645 16.2527 27.9296Z"/><circle cx="12" cy="31.4121" r="2"/>';
    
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

module.exports = Pigeon;

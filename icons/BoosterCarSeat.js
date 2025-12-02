'use strict';

var React = require('react');

function BoosterCarSeat(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M45.6,26c0,0-0.2-0.4-0.4-0.4,0,0,0.2 0.2 0.4 0.4Z" fill="__FILL_COLOR__"/>     <path d="M5.6,23.6c-1.4 1-2.6 1.6-2.6 1.6,0,0-0.2 0.2-0.4 0.4,0,0,0.4-0.4 0.6-0.4 1-0.4,2.2,0,2.6 0.8,0,0,1.6,3,6.2,3h24c3.8,0,6.4-3.2,6.4-3.2 0.6-0.8 1.8-1,2.6-0.4,0,0,0,0-0.2,0,0,0-1.2-0.6-2.8-1.6-5-3-8-6.2-8-8.4l1.6-7.2h6.4c1.2,0,2-0.8,2-2s-0.8-2-2-2h-8c-1,0-1.8 0.6-2,1.6l-1.6,7.4h-12.8l-1.6-7.4c-0.2-1-1-1.6-2-1.6H6c-1.2,0-2,0.8-2,2s0.8,2,2,2h6.4l1.6,7.2c0,1.4-2.4,4.4-8.4,8.6Z" fill="__FILL_COLOR__"/>     <path d="M46,26.8c0-0.2,0-0.4-0.2-0.6,0,0.2 0.2 0.4 0.2 0.6Z" fill="__FILL_COLOR__"/>     <path d="M2,26.6c0,0,0,0.4,0,0.4,0,0,0-0.4,0-0.4Z" fill="__FILL_COLOR__"/>     <path d="M45.6,28.2c0,0-3.6,4.8-9.6,4.8H12c-7.2,0-9.6-4.8-9.8-5.2s0-0.4,0-0.6c0,0,0,0.2,0,0.4,0,0,1,3.2,3.6,8.2s4.4,6.2,5.6,7.2c0.6 0.6 1.4 0.8,2.4 0.8h21.6c1,0,2-0.4,2.6-1 1-1,3-3.2,4.8-7,2.6-5.2,3.2-8.4,3.2-8.6,0,0,0-0.4,0-0.6,0,0.4,0,1-0.4 1.4Z" fill="__FILL_COLOR__"/>     <path d="M2.4,25.8c0,0-0.2 0.4-0.4 0.6,0-0.2,0-0.4 0.4-0.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M7.6,37c-0.8,0-1.4-0.4-1.8-1.2-2.6-5-3.6-8.2-3.6-8.2-0.2-0.8,0-1.8 0.8-2.4,0,0,1-0.6,2.6-1.6 1-0.6,2.2-0.4,2.8 0.6 0.6 1 0.4,2.2-0.6,2.8-0.6 0.4-1 0.6-1.4 0.8 0.6 1.4 1.4,3.4,2.8,6.2s0,2.2-0.8,2.6c-0.2,0-0.6 0.2-0.8 0.2Z" fill="__FILL_COLOR__"/>   <path d="M41,37c-0.4,0-0.6,0-0.8-0.2-1-0.4-1.4-1.6-0.8-2.6 1.4-2.8,2-4.8,2.4-6-0.4-0.2-1-0.6-1.8-1-1-0.6-1.2-1.8-0.6-2.8 0.6-1 1.8-1.2,2.8-0.6 1.6 1,2.8 1.6,2.8 1.6 0.8 0.4 1.2 1.2 1,2.2,0,0-0.6,3.4-3.2,8.6-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32 15H16C16 18.47 10.2205 22.9032 6.68333 25.2915C5.12368 26.3445 4 27 4 27C4 27 5 30 7.5 35C9.39377 38.7875 11.5745 40.8536 12.5207 41.6329C12.8255 41.8839 13.2107 42 13.6055 42H35.2984C35.7526 42 36.1923 41.8455 36.5149 41.5258C37.3745 40.6737 39.1873 38.6255 41 35C43.5 30 44 27 44 27C44 27 42.7219 26.361 41 25.2915C37.4456 23.0838 32 19.0419 32 15Z"/><path d="M32 15L34 6L42 6.00001"/><path d="M16 15L14 6L6 6.00001"/><path d="M4 27C4 27 6 31 12 31C18 31 31 31 36 31C41 31 44 27 44 27"/><path d="M7.5 35.0001C5 30.0001 4 27.0001 4 27.0001C4 27.0001 5.12368 26.3446 6.68333 25.2915"/><path d="M41 35.0001C43.5 30.0001 44 27.0001 44 27.0001C44 27.0001 42.7219 26.361 41 25.2915"/>';
    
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

module.exports = BoosterCarSeat;

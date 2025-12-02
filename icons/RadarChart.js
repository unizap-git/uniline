'use strict';

var React = require('react');

function RadarChart(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M8.4,43.6l6.2-7.2-4.4-13-9-2.8c-0.4,0-0.8-0.4-1-0.8l7.6,25.4s0,0,0,0c-0.2-0.6,0-1.4 0.4-2Z" fill="__FILL_COLOR__"/>     <path d="M26,3v9l5.2,4,5.2,3.8,9-2.8c0.6-0.2 1.4,0,1.8 0.4,0,0,0,0-0.2-0.2L25.2 1.4s0,0-0.2,0c0.6 0.4 1 1 1 1.8Z" fill="__FILL_COLOR__"/>     <path d="M8.8,46.6c0,0,0.2,0,0.4 0.2,0,0-0.2,0-0.4-0.2Z" fill="__FILL_COLOR__"/>     <path d="M8.2,46c0,0,0,0.2 0.4 0.4,0,0-0.2-0.2-0.4-0.4Z" fill="__FILL_COLOR__"/>     <path d="M2.6,17l9,2.8,5.2-3.8,5.2-4V3c0-0.8 0.4-1.4 1-1.8,0,0,0,0-0.2,0L1,17.2c0,0,0,0-0.2 0.2 0.6-0.4 1.2-0.6 1.8-0.4Z" fill="__FILL_COLOR__"/>     <path d="M24,1c0.2,0,0.4,0,0.8,0-0.4,0-1,0-1.4,0,0.2,0,0.4,0,0.8,0Z" fill="__FILL_COLOR__"/>     <path d="M10,47c-0.2,0-0.4,0-0.6,0,0.2,0,0.4,0,0.6,0Z" fill="__FILL_COLOR__"/>     <path d="M46.6,21l-9,2.8-4.4,13,6.2,7.2c0.6 0.6 0.6 1.4 0.4,2,0,0,0,0,0,0l7.6-25.4c-0.2 0.4-0.6 0.6-1 0.8Z" fill="__FILL_COLOR__"/>     <path d="M30,39h-12.2l-6.4,7.4c-0.4 0.4-1 0.6-1.6 0.6,0,0,0,0,0,0h28c-0.6,0-1.2-0.2-1.6-0.6l-6.4-7.4Z" fill="__FILL_COLOR__"/>     <path d="M39.8,46c0,0,0,0.2-0.4 0.4,0,0,0.2-0.2 0.4-0.4Z" fill="__FILL_COLOR__"/>     <path d="M38.8,46.8c0,0,0.2,0,0.4-0.2,0,0-0.2,0-0.4 0.2Z" fill="__FILL_COLOR__"/>     <path d="M38,47c0.2,0,0.4,0,0.6,0-0.2,0-0.4,0-0.6,0Z" fill="__FILL_COLOR__"/>   </g>   <path d="M2.2,26L0.2,19.4c-0.2-0.8,0-1.6 0.8-2.2l5.4-4,2.4,3.2-4.4,3.2 1.6,5.2-3.8 1.2Z" fill="__FILL_COLOR__"/>   <path d="M17,47h-7c-0.8,0-1.6-0.6-2-1.4l-2-6.6,3.8-1.2 1.6,5.2h5.6v4Z" fill="__FILL_COLOR__"/>   <path d="M38,47h-7v-4h5.6l1.6-5.2,3.8 1.2-2,6.6c-0.2 0.8-1 1.4-2,1.4Z" fill="__FILL_COLOR__"/>   <path d="M45.8,26l-3.8-1.2 1.6-5.2-4.4-3.2,2.4-3.2,5.4,4c0.6 0.4 1 1.4 0.8,2.2l-2,6.6Z" fill="__FILL_COLOR__"/>   <path d="M28.2,8.6l-4.2-3.2-4.2,3.2-2.4-3.2,5.4-4c0.8-0.6 1.6-0.6,2.4,0l5.4,4-2.4,3.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23.9998 3L45.8741 18.8926L38 45H10L2.12549 18.8926L23.9998 3Z"/><path d="M38 45L31 37"/><path d="M10 45L17 37"/><path d="M2 19L12 22"/><path d="M46 19L36 22"/><path d="M24 3V13"/><path d="M24 13L30.0073 17.5706L36 22L31 37H17L12 22L17.9927 17.5706L24 13Z"/><path d="M7.59406 14.9194L2.12549 18.8926L4.09412 25.4194"/><path d="M8.03125 38.4731L9.99988 45H16.9999"/><path d="M31 45H38L39.9685 38.4731"/><path d="M40.4053 14.9194L45.8738 18.8926L43.9053 25.4194"/><path d="M29.4684 6.97315L23.9998 3L18.5312 6.97315"/>';
    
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

module.exports = RadarChart;

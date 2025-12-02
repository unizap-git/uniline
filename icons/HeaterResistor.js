'use strict';

var React = require('react');

function HeaterResistor(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M7,41l7-7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,14.2l7-7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38.2,15.6l-5.6-5.6c-1.6-1.6-4.2-1.6-5.6,0l-3.6,3.6c0.8-0.8,2-0.8,2.8,0l8.4,8.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-8.4-8.4c-0.8-0.8-0.8-2,0-2.8l-5,5c0.8-0.8,2-0.8,2.8,0l8.4,8.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-8.4-8.4c-0.8-0.8-0.8-2,0-2.8l-5,5c0.8-0.8,2-0.8,2.8,0l8.4,8.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-8.4-8.4c-0.8-0.8-0.8-2,0-2.8l-3.6,3.6c-1.6 1.6-1.6,4,0,5.6l5.6,5.6c0.8 0.8 1.8 1.2,2.8 1.2s2-0.4,2.8-1.2l17-17c0.8-0.8 1.2-1.8 1.2-2.8s-0.4-2-1.2-2.8Z" fill="__FILL_COLOR__"/>   <path d="M12.6,26.8l14.2-14.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M21.2,37.4c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l14.2-14.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-14.2,14.2c-0.4 0.4-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="9.8584" y="29.6567" width="28" height="12" rx="2" transform="rotate(-45 9.8584 29.6567)"/><path d="M7.0293 40.9707L14.1004 33.8996"/><path d="M33.9014 14.1006L40.9724 7.02952"/><path d="M14.8076 24.707L23.2929 33.1923"/><path d="M19.7578 19.7573L28.2431 28.2426"/><path d="M24.707 14.8076L33.1923 23.2929"/><path d="M12.6865 26.8286L26.8287 12.6865"/><path d="M21.1719 35.314L35.314 21.1718"/>';
    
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

module.exports = HeaterResistor;

'use strict';

var React = require('react');

function BeachUmbrella(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<g>     <path d="M35.6,5.2c-1.8-1.2-3.8-2-5.8-2.6,0,0,0,0,0.2,0,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4 0.4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,3.2,6.4,3.8,12,0.6,5.8-1.2,10.8-1.2,11-0.4 0.8-1 1.2-1.8 1.2s-0.4,0-0.8,0c-1-0.4-1.6-1.6-1.2-2.6,0,0,1.6-4.4 1-9.2-0.4-3-1.6-6.4-2.6-8.6-1.8 1.4-4.6,3.6-6.4,6.2-2.8,3.8-3.6,8.4-3.6,8.4,0,1-1 1.6-2,1.6s-0.2,0-0.4,0c-1,0-1.8-1.2-1.6-2.2,0-0.2 1-5.4,4.4-10.2,3.4-4.6,9.2-8.2,9.4-8.4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,0,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0,0,0.2,0-2.4-0.6-4.8-0.8-7.2-0.6C13,2.8,5.2,9.2,2.8,18.4c-0.2 1 0.4,2.2 1.4,2.4l9.6,2.6,29,7.8c0,0,0.4,0,0.6,0,0.4,0,0.6,0,1-0.2 0.4-0.2 0.8-0.8 1-1.2,2.4-9.2-1.4-19.4-9.6-24.4Z" fill="__FILL_COLOR__"/>     <path d="M29.8,2.8s0,0,0,0c0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0Z" fill="__FILL_COLOR__"/>   </g>   <path d="M4.6,18.8l9.6,2.6,9.6,2.6,9.6,2.6,9.6,2.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,44h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,24l-5.6,20" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M22.4,4c2.2,0,4.4,0,6.6 0.6,2,0.6,3.8 1.4,5.4,2.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.3409 21.4119L24.0002 24.0001L33.6594 26.5883L43.3187 29.1765C45.6567 20.4506 41.8476 11.5259 34.5459 7.00012C32.9196 5.99211 31.12 5.20232 29.1765 4.68156C26.9383 4.08183 24.6869 3.88656 22.5001 4.05095C14.2628 4.67018 6.94074 10.3926 4.68164 18.8237L14.3409 21.4119Z"/><path d="M29.1762 4.6814C29.1762 4.6814 23.5355 8.34634 20.3095 12.6583C17.0836 16.9703 16.2725 21.9294 16.2725 21.9294"/><path d="M29.1768 4.6814C29.1768 4.6814 32.2293 10.6757 32.8671 16.023C33.5048 21.3702 31.7278 26.0705 31.7278 26.0705"/><path d="M4.68164 18.8237L14.3409 21.4119L24.0002 24.0001L33.6594 26.5883L43.3187 29.1765"/><path d="M4 44H44"/><path d="M24 24L18.5 43.9999"/><path d="M22.5 4.05095C24.6868 3.88656 26.9382 4.08183 29.1764 4.68156C31.1199 5.20232 32.9195 5.99211 34.5458 7.00012"/>';
    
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

module.exports = BeachUmbrella;

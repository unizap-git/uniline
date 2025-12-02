'use strict';

var React = require('react');

function TerminationFile(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M40,16.4V6c0-1.2-0.8-2-2-2H10c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M16,14h13" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M16,21h5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M34,22c-6.6,0-12,5.4-12,12s5.4,12,12,12,12-5.4,12-12-5.4-12-12-12ZM42.4,42.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-14-14c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l14,14c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M24,34c0-5.6,4.4-10,10-10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,46c-1.2,0-2-0.8-2-2s0.8-2,2-2c4.4,0,8-3.6,8-8s0.8-2,2-2,2,0.8,2,2c0,6.6-5.4,12-12,12Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M40 16.3977V6C40 4.89543 39.1046 4 38 4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44H20"/><path d="M16 14H29"/><path d="M16 21H21"/><path d="M34 44C28.4772 44 24 39.5228 24 34C24 28.4772 28.4772 24 34 24C39.5228 24 44 28.4772 44 34C44 39.5228 39.5228 44 34 44Z"/><path d="M27 27L41 41"/><path d="M24 34C24 28.4772 28.4772 24 34 24"/><path d="M34 44C39.5228 44 44 39.5228 44 34"/>';
    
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

module.exports = TerminationFile;

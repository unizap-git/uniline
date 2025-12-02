'use strict';

var React = require('react');

function MailReview(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,24v16.8c0,1.2-0.8,2.2-2,2.2H6c-1.2,0-2-1-2-2.2v-16.8l20,13,20-13Z" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,23.8l10-6.8M44,23.8l-10-6.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,3H14c-1.2,0-2,0.8-2,2v24.4c0,1.4 0.6,2.6 1.8,3.4l8,5.2c0.6 0.4 1.4 0.6,2.2 0.6s1.6-0.2,2.2-0.6l8-5.2c1.2-0.8 1.8-2,1.8-3.4V5c0-1.2-0.8-2-2-2ZM20,11h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM28,21h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 24V40.8182C44 42.0232 43.1046 43 42 43H6C4.89543 43 4 42.0232 4 40.8182V24L24 37L44 24Z"/><path d="M4 23.784L14 16.8921M44 23.784L34 16.8921"/><path d="M34 5H14V29.4146C14 30.0916 14.3424 30.7226 14.91 31.0915L22.91 36.2915C23.5728 36.7223 24.4272 36.7223 25.09 36.2915L33.09 31.0915C33.6576 30.7226 34 30.0916 34 29.4146V5Z"/><path d="M20 13H24"/><path d="M20 19H28"/>';
    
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

module.exports = MailReview;

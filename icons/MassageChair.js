'use strict';

var React = require('react');

function MassageChair(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="18" y="26" width="12" height="2" fill="__FILL_COLOR__"/>   <path d="M28,15.6c0-0.4-0.8-1.6-4-1.6s-4,1.4-4,1.6v6.4h8v-6.4Z" fill="__FILL_COLOR__"/>   <path d="M40,3H8c-2.8,0-5,2.2-5,5v32c0,2.8,2.2,5,5,5h32c2.8,0,5-2.2,5-5V8c0-2.8-2.2-5-5-5ZM38,24c0,1.2-0.8,2-2,2h-2v4c0,1.2-0.8,2-2,2h-6v2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h4v-2h-6c-1.2,0-2-0.8-2-2v-4h-2c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2v-6.4c0-2,1.6-5.6,8-5.6s8,3.6,8,5.6v6.4h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="5" width="38" height="38" rx="3"/><path d="M18 24V15.6522C18 14.4348 19.2 12 24 12C28.8 12 30 14.4348 30 15.6522V24"/><path d="M16 24V30H32V24"/><path d="M12 20V24H36V20"/><path d="M18 36L30 36"/><path d="M24 30V36"/>';
    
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

module.exports = MassageChair;

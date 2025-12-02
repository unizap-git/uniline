'use strict';

var React = require('react');

function City(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,42h40" fill="none"/>   <path d="M38,2h-20c-2.2,0-4,1.8-4,4v18h-4c-2.2,0-4,1.8-4,4v12c0,2.2 1.8,4,4,4h4c0.8,0,1.4-0.2,2-0.6 0.6 0.4 1.2 0.6,2,0.6h20c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM13,36h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM26,21h-4v-4h4v4ZM26,14h-4v-4h4v4ZM34,35h-4v-4h4v4ZM34,28h-4v-4h4v4ZM34,21h-4v-4h4v4ZM34,14h-4v-4h4v4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 42H44"/><rect x="8" y="26" width="8" height="16" rx="2"/><path d="M12 34H13"/><rect x="16" y="4" width="24" height="38" rx="2"/><rect x="22" y="10" width="4" height="4"/><rect x="30" y="10" width="4" height="4"/><rect x="22" y="17" width="4" height="4"/><rect x="30" y="17" width="4" height="4"/><rect x="30" y="24" width="4" height="4"/><rect x="30" y="31" width="4" height="4"/>';
    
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

module.exports = City;

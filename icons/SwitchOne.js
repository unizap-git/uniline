'use strict';

var React = require('react');

function SwitchOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,3C12.4,3,3,12.4,3,24s9.4,21,21,21,21-9.4,21-21S35.6,3,24,3ZM30.8,31.8h-13.4c-4,0-7.2-3.2-7.2-7.2s3.2-7.2,7.2-7.2h13.4c4,0,7.2,3.2,7.2,7.2s-3.2,7.2-7.2,7.2Z" fill="__FILL_COLOR__"/>   <path d="M17.2,21.4c-1.8,0-3.2 1.4-3.2,3.2s1.4,3.2,3.2,3.2h9.8c-0.6-0.8-1-1.8-1-3s0.6-2.6 1.4-3.6h-10.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="19"/><rect x="36.0063" y="19.3335" width="10.5189" height="24.0125" rx="5.25944" transform="rotate(90 36.0063 19.3335)"/><rect x="36.0063" y="29.8525" width="10" height="10" rx="5" transform="rotate(-180 36.0063 29.8525)"/>';
    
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

module.exports = SwitchOne;

'use strict';

var React = require('react');

function Conditioner(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37,24v-7H11v7" fill="none"/>   <path d="M17,17c2-2.2,3-6.4,3-13,3,0,10,5.4,10,12.8" fill="none"/>   <g>     <path d="M40,22H8c-1.2,0-2,0.8-2,2v20c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2v-20c0-1.2-0.8-2-2-2ZM34,37c0,1.2-0.8,2-2,2h-16c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2h16c1.2,0,2,0.8,2,2v6Z" fill="__FILL_COLOR__"/>     <rect x="18" y="33" width="12" height="2" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="24" width="32" height="20"/><path d="M37 24V17H11V24"/><path d="M17 17C19 14.8333 20 10.5 20 4C23 4 30 9.41667 30 16.7327"/><rect x="16" y="31" width="16" height="6"/>';
    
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

module.exports = Conditioner;

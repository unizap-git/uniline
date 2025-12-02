'use strict';

var React = require('react');

function SwitchNintendo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M19,2h-5c-5.6,0-10,4.4-10,10v22c0,5.6,4.4,10,10,10h5c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM13.6,35c-1.4,0-2.4-1.2-2.4-2.4s1.2-2.4,2.4-2.4,2.4 1.2,2.4,2.4-1.2,2.4-2.4,2.4ZM15,19h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h3c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M34,4h-6c-2.2,0-4,1.8-4,4v34c0,2.2 1.8,4,4,4h6c5.6,0,10-4.4,10-10V14c0-5.6-4.4-10-10-10ZM34,14c1.4,0,2.4 1.2,2.4,2.4s-1.2,2.4-2.4,2.4-2.4-1.2-2.4-2.4 1.2-2.4,2.4-2.4ZM37,33h-1v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h1c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 12C6 7.58172 9.58172 4 14 4H19C20.1046 4 21 4.89543 21 6V40C21 41.1046 20.1046 42 19 42H14C9.58172 42 6 38.4183 6 34V12Z"/><path d="M42 14C42 9.58172 38.4183 6 34 6H28C26.8954 6 26 6.89543 26 8V42C26 43.1046 26.8954 44 28 44H34C38.4183 44 42 40.4183 42 36V14Z"/><rect x="11" y="30" width="5" height="5" rx="2.5"/><rect x="31.5" y="14" width="5" height="5" rx="2.5"/><path d="M15 17H12"/><path d="M34 28V34"/><path d="M31 31L37 31"/>';
    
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

module.exports = SwitchNintendo;

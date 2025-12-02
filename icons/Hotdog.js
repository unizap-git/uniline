'use strict';

var React = require('react');

function Hotdog(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M20 5.07056c1.1766-0.68068 2.5428-1.07026 4-1.07026 1.4572 0 2.8234 0.38958 4 1.07026V42.93c-1.1766 0.6808-2.5428 1.0704-4 1.0704-1.4572 0-2.8234-0.3896-4-1.0704V5.07056Zm6.4142 10.34384c0.781-0.78106 0.781-2.04738 0-2.82844-0.781-0.78104-2.0474-0.78104-2.8284 0l-2 2c-0.781 0.78106-0.781 2.04738 0 2.82844 0.781 0.78104 2.0474 0.78104 2.8284 0l2-2Zm0 9c0.781-0.781 0.781-2.0474 0-2.8284-0.781-0.781-2.0474-0.781-2.8284 0l-2 2c-0.781 0.781-0.781 2.0474 0 2.8284 0.781 0.781 2.0474 0.781 2.8284 0l2-2Zm0 9c0.781-0.781 0.781-2.0474 0-2.8284-0.781-0.781-2.0474-0.781-2.8284 0l-2 2c-0.781 0.781-0.781 2.0474 0 2.8284 0.781 0.781 2.0474 0.781 2.8284 0l2-2Z" clip-rule="evenodd"/>   <path fill="__FILL_COLOR__" d="M16 6.05524c-4.49996 0.49744-8 4.31252-8 8.94506v18.0001c0 4.6324 3.50004 8.4476 8 8.945V6.05524Zm16 35.89016c4.5-0.4974 8-4.3126 8-8.945V15.0003c0-4.63254-3.5-8.44762-8-8.94506V41.9454Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23,15.9l2-2M23,25l2-2M23,34.1l2-2M17.9,40.2V7.8h-1c-3.9,0-7.1,3.2-7.1,7.1v18.2c0,3.9,3.2,7.1,7.1,7.1h1ZM30.1,40.2V7.8h1c3.9,0,7.1,3.2,7.1,7.1v18.2c0,3.9-3.2,7.1-7.1,7.1h-1ZM30.1,36.1V11.9c0-3.4-2.7-6.1-6.1-6.1s-6.1,2.7-6.1,6.1v24.3c0,3.4,2.7,6.1,6.1,6.1s6.1-2.7,6.1-6.1Z"/>';
    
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

module.exports = Hotdog;

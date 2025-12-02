'use strict';

var React = require('react');

function Ayurvedic(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,18H4c-1.2,0-2,0.8-2,2,0,8.8,5.2,16.6,13.4,20,0,0.2 0.4 1.2 0.8,3.2,0,1 1 1.8,2,1.8h11.8c1,0,2-0.8,2-2,0-1.8 0.2-2.6 0.4-2.8,8.2-3.4,13.8-11.4,13.8-20.2,0-2.4-0.8-2-2-2h-0.2ZM19.6,33.6c-0.4 0.6-0.8 0.8-1.4 0.8s-1-0.4-1.4-0.8c-1-0.8-1.8-1.6-2.6-2.4-0.8-1-1.4-2.2-1.8-3.6-0.4-1,0-2.2 1.4-2.4 1-0.4,2.2 0.2,2.4 1.4 0.2 1 0.6 1.8 1.2,2.4 0.4 0.6 1 1.2 1.8 1.8 0.8 0.6 1,2,0.4,2.8h0Z" fill="__FILL_COLOR__"/>   <path d="M25.2,22c-0.2,0-0.6,0-0.8-0.2-1-0.4-1.4-1.6-1-2.6,3.8-7.8,6-12.4,6.6-13.6 1.4-3,4.6-4.2,7.8-2.8 1.4 0.6,2.6 1.8,3.2,3.2 0.6 1.4 0.4,3,0,4.4-0.6 1-2.2,4.6-5.2,10.6-0.4 1-1.6 1.4-2.6 1s-1.4-1.6-1-2.6c3-6,4.6-9.6,5.2-10.6v-1.2s-0.4-0.8-1-1-1.8-0.6-2.6 1c-0.6 1.4-2.8,6-6.6,13.8-0.4 0.8-1 1.2-1.8 1.2v-0.6h-0.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 43C24.8653 43 26.8503 43 29.9551 43C30.0381 40.2631 30.4393 38.7582 31.1586 38.4852C38.6685 35.6357 44 28.434 44 20H4C4 28.2514 9.10319 35.3234 16.3568 38.2941C17.1151 38.6047 17.6815 40.1733 18.056 43C21.0857 43 23.067 43 24 43Z"/><path d="M14.4434 27.0225C14.803 28.2103 15.2786 29.191 15.8702 29.9646C16.4484 30.7209 17.1619 31.4223 18.0104 32.0688"/><path d="M25.2139 20.0264C28.9697 12.2748 31.177 7.70521 31.8358 6.31775C32.8851 4.10791 35.0156 3.57614 36.9808 4.41569C38.9459 5.25524 39.7411 7.65828 38.9162 9.33311C38.4068 10.3675 36.6766 13.9245 33.7258 20.004"/>';
    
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

module.exports = Ayurvedic;

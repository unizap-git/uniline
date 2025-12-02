'use strict';

var React = require('react');

function Cola(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36,37l-2.8,6.4c0,0.4-0.6 0.6-1 0.6H15.8c-0.4,0-0.8-0.2-1-0.6l-2.8-6.4" fill="none"/>   <path d="M12,11l2.8-6.4c0-0.4 0.6-0.6 1-0.6h16.6c0.4,0,0.8 0.2 1 0.6l2.8,6.4" fill="none"/>   <path d="M34,8H14c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h20c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM36,23.4l-3.4 1c-2,0.6-3.8,2-4.8,3.8-2,3.6-5.6,6-9.6,6.2h-5.6c0,0.2,0,0.2,0,0.2-1,0-2-0.8-2-2,0-1.2 0.8-2,2-2h5.6c2.6-0.4,5-2,6.4-4.2 1.4-2.8,4.2-5,7.2-5.8l3.4-1c1-0.2,2.2 0.4,2.4 1.4 0.2 1-0.4,2.2-1.4,2.4ZM35.4,18h-3.8c-2.2-0.4-4.2 0.4-5.6,2-1.6 1.8-4,3-6.4,3.4l-6.4 1c0,0-0.2,0-0.4,0-1,0-1.8-0.8-2-1.6,0-1 0.6-2.2 1.6-2.2l6.4-1c1.6-0.2,3-1,4-2.2,2.2-2.4,5.4-3.8,8.8-3.6h3.8c1.2 0.4,2,1.2 1.8,2.4s-1,2-2.2 1.8Z" fill="__FILL_COLOR__"/>   <path d="M36,34c-1.2,0-2-0.8-2-2V12c0-1.2 0.8-2,2-2s2,0.8,2,2v20c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M12,38c-1.2,0-2-0.8-2-2v-20c0-1.2 0.8-2,2-2s2,0.8,2,2v20c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36 37L33.2091 43.3997C33.0502 43.7643 32.6902 44 32.2925 44H15.7075C15.3098 44 14.9498 43.7643 14.7909 43.3997L12 37"/><path d="M12 11L14.7909 4.60027C14.9498 4.2357 15.3098 4 15.7075 4H32.2925C32.6902 4 33.0502 4.2357 33.2091 4.60027L36 11"/><path d="M12 12C12 10.8954 12.8954 10 14 10H34C35.1046 10 36 10.8954 36 12V36C36 37.1046 35.1046 38 34 38H14C12.8954 38 12 37.1046 12 36V12Z"/><path d="M13 22.5L19.3961 21.4901C21.4051 21.1729 23.2457 20.1798 24.6138 18.6748V18.6748C26.4382 16.668 29.0754 15.5985 31.7823 15.7676L35.5 16"/><path d="M12.5 32.5L18.053 32.2476C21.4281 32.0942 24.4704 30.167 26.0512 27.1811V27.1811C27.2938 24.834 29.4584 23.1111 32.0245 22.4268L35.5 21.5"/><path d="M36 12V32"/><path d="M12 16V36"/>';
    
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

module.exports = Cola;

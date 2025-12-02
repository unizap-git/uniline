'use strict';

var React = require('react');

function Airpods(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,2c-4.2,0-7.8,2.2-9.8,6,0,0.2-0.2 0.6-0.2 1v8.2c0,0.4,0,0.6 0.2 1,2,4,6.4,6.4,10.8,6v20c0,1.2 0.8,2,2,2h6c1.2,0,2-0.8,2-2V13c0-6-5-11-11-11ZM15,15h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M45.8,8c-1.8-3.6-5.6-6-9.8-6-6,0-11,5-11,11v31c0,1.2 0.8,2,2,2h6c1.2,0,2-0.8,2-2v-20c4.4 0.4,8.8-2,10.8-6,0-0.2 0.2-0.6 0.2-1v-8.2c0-0.4,0-0.6-0.2-1ZM34,15h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36 4C31.0294 4 27 8.02944 27 13V44H33V21.4879C33.9383 21.8195 34.9481 22 36 22C39.4829 22 42.5038 20.0216 44 17.1272V8.8728C42.5038 5.97844 39.4829 4 36 4Z"/><path d="M12 4C16.9706 4 21 8.02944 21 13V44H15V21.4879C14.0617 21.8195 13.0519 22 12 22C8.51707 22 5.49623 20.0216 4 17.1272V8.8728C5.49623 5.97844 8.51707 4 12 4Z"/><path d="M15 13H14"/><path d="M33 13H34"/>';
    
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

module.exports = Airpods;

'use strict';

var React = require('react');

function BeerMug(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M40,14h-24c-1.2,0-2,0.8-2,2v21.2c0,2.6 1.4,8.8,14,8.8s14-6.2,14-8.8v-21.2c0-1.2-0.8-2-2-2ZM27,37c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14c0-1.2 0.8-2,2-2s2,0.8,2,2v14ZM33,37c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14c0-1.2 0.8-2,2-2s2,0.8,2,2v14Z" fill="__FILL_COLOR__"/>   <path d="M16,16s-2-4.4 1-7c3-2.4,6-1,6-1,0,0,1-4,5-4s5,4,5,4c0,0,3.6-1.6,6,1s1,7 1,7" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M16,19H6s1,10,2,13c1,3,8,2,8,2" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16 37.2414C16 39.1724 16.8571 44 28 44C39.1429 44 40 39.1724 40 37.2414C40 35.3103 40 16 40 16H28H16C16 16 16 35.3103 16 37.2414Z"/><path d="M25 23V37"/><path d="M31 23V37"/><path d="M15.9983 16C15.9983 16 13.9992 11.5 16.9988 9C19.9983 6.5 22.9991 8 22.9991 8C22.9991 8 23.9983 4 27.9991 4C32 4 32.9985 8 32.9985 8C32.9985 8 36.5 6.5 39 9C41.5 11.5 39.9985 16 39.9985 16"/><path d="M16 19H6C6 19 7 29 7.9991 32C8.99821 35 16 34 16 34"/>';
    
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

module.exports = BeerMug;

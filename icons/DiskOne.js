'use strict';

var React = require('react');

function DiskOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  var viewBox;
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M12.6,17.2c0-0.6 0.4-1 1-1h21.6c0.6,0,1 0.4 1 1v14.6c0,6.4-5.2,11.8-11.8,11.8h0c-6.4,0-11.8-5.2-11.8-11.8v-14.6Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,2.4H15.4c-1,0-2,0.8-2,2v11.8c0,1 0.8,2,2,2h17.6c1,0,2-0.8,2-2V4.4c0-1-0.8-2-2-2ZM23.2,11.2c0,1-0.8,2-2,2s-2-0.8-2-2v-2c0-1 0.8-2,2-2s2,0.8,2,2v2ZM29.2,11.2c0,1-0.8,2-2,2s-2-0.8-2-2v-2c0-1 0.8-2,2-2s2,0.8,2,2v2Z" fill="__FILL_COLOR__"/>   <path d="M12.6,31.8h23.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    viewBox = '0 0 48 48';
  } else {
    svgContent = '<path d="M12.7778 17.012C12.7778 16.4531 13.2309 16 13.7899 16H35.7658C36.3247 16 36.7778 16.4531 36.7778 17.012V32C36.7778 38.6274 31.4052 44 24.7778 44V44C18.1504 44 12.7778 38.6274 12.7778 32V17.012Z"/><rect x="15.7778" y="4" width="18" height="12"/><path d="M21.7778 9V11"/><path d="M27.7778 9V11"/><path d="M12.7778 32H36.7778"/>';
    viewBox = '0 0 49 48';
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: viewBox,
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

module.exports = DiskOne;

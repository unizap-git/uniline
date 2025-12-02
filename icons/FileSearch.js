'use strict';

var React = require('react');

function FileSearch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M40 20.8421V6C40 4.89543 39.1046 4 38 4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44H26" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 17H20" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M28 17H34" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M14 28H20" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M14 34H20" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M17 20L17 14" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M37.728 37.728L41.9707 41.9707" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><circle cx="33.4854" cy="33.4853" r="6" transform="rotate(45 33.4854 33.4853)" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M40 20.8421V6C40 4.89543 39.1046 4 38 4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44H26"/><path d="M14 17H20"/><path d="M28 17H34"/><path d="M14 28H20"/><path d="M14 34H20"/><path d="M17 20L17 14"/><path d="M37.728 37.728L41.9707 41.9707"/><circle cx="33.4854" cy="33.4853" r="6" transform="rotate(45 33.4854 33.4853)"/>';
    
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

module.exports = FileSearch;

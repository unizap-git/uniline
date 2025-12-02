'use strict';

var React = require('react');

function PivotTable(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M12,44v-28h-8s0,0,0,0c-1.2,0-2-0.8-2-2v28c0,2.2 1.8,4,4,4h8c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M42,2H14c1.2,0,2,0.8,2,2v8h28s0,0,0,0c1.2,0,2,0.8,2,2v-8c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M44,16h-28v28c0,1.2-0.8,2-2,2h28c2.2,0,4-1.8,4-4V14c0,1.2-0.8,2-2,2ZM39.4,26c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-1-1v9.2c0,1.2-0.8,2-2,2h-8.6l1 1c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-4.4-4.4s0-0.2-0.2-0.4c0,0,0-0.2-0.2-0.4-0.4-0.8,0-1.6 0.4-2.2l4.4-4.4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1 1h6.6v-7.2l-1 1c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l4.4-4.4c0.8-0.8,2-0.8,2.8,0l4.4,4.4c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>     <path d="M2,6v8c0-1.2 0.8-2,2-2h8V4c0-1.2 0.8-2,2-2H6c-2.2,0-4,1.8-4,4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M28,6H8c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M28,46H8c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,20c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M4,20c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42.0004 4H6.00005C4.89546 4 4.00002 4.89546 4.00005 6.00005L4.00104 42.0001C4.00107 43.1046 4.8965 44 6.00104 44H42.0004C43.105 44 44.0004 43.1046 44.0004 42V6C44.0004 4.89543 43.105 4 42.0004 4Z"/><path d="M20.0088 34.0083H33.5005V20.0083"/><path d="M24.5 38.5L23 37L20 34L23 31L24.5 29.5"/><path d="M29 24.5L30.5 23L33.5 20L36.5 23L38 24.5"/><path d="M14 4L14 44"/><path d="M4 14.0378L44 14"/><path d="M8 4H28"/><path d="M8 44H28"/><path d="M44 8V18"/><path d="M4 8L4 18"/>';
    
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

module.exports = PivotTable;

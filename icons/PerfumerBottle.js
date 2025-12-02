'use strict';

var React = require('react');

function PerfumerBottle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <rect x="14" y="7" width="20" height="10" fill="__FILL_COLOR__"/>     <path d="M34,19H14c-1.2,0-2-0.8-2-2V7c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2v10c0,1.2-0.8,2-2,2ZM16,15h16v-6h-16v6Z" fill="__FILL_COLOR__"/>   </g>   <g>     <path d="M41,15H7c-2.2,0-4,1.8-4,4v10c0-1.2 0.8-2,2-2h11v-2c0-1.2 0.8-2,2-2h12c1.2,0,2,0.8,2,2v2h11c1.2,0,2,0.8,2,2v-10c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M43,31h-11v2c0,1.2-0.8,2-2,2h-12c-1.2,0-2-0.8-2-2v-2H5c-1.2,0-2-0.8-2-2v10c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M5,36c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M43,36c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="17" width="38" height="24" rx="2"/><rect x="14" y="7" width="20" height="10"/><rect x="18" y="25" width="12" height="8"/><path d="M30 29H43"/><path d="M5 29H18"/><path d="M5 24V34"/><path d="M43 24V34"/>';
    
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

module.exports = PerfumerBottle;

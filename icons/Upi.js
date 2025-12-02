'use strict';

var React = require('react');

function Upi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g id="g126">     <path id="path128" d="M35.2,29.6h-2.2l3.2-11.2h2.2s-3.2,11.2-3.2,11.2Z" fill="__FILL_COLOR__"/>   </g>   <g id="g130">     <path id="path132" d="M31.8,25c0.4,0,0.8-0.4 1-0.8l1.2-5.4c0-0.4,0-0.8-0.6-0.8h-12.6l-0.6,2.2h11.2l-0.6,2.4h-11.2l-1.8,6.8h2.2l1.2-4.6h10.6,0Z" fill="__FILL_COLOR__"/>   </g>   <g id="g134">     <path id="path136" d="M16.4,29c0,0.4-0.6 0.8-1 0.8H3.8c-0.4,0-0.6,0-0.8-0.4v-0.8l2.8-10.2h2.2l-2.6,9h9l2.6-9h2.2s-2.8,10.6-2.8,10.6Z" fill="__FILL_COLOR__"/>   </g>   <g id="g138">     <path id="path140" d="M42.2,18.4l2.8,5.6-6,5.6s3.2-11.2,3.2-11.2Z" fill="__FILL_COLOR__"/>   </g>   <g id="g142">     <path id="path144" d="M40.2,18.4l2.8,5.6-6,5.6s3.2-11.2,3.2-11.2Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g>     <g id="g138">       <path id="path140" d="M42.4,24l-4.3,3.9,2.1-8s2.1,4.1,2.1,4.1Z" stroke-miterlimit="10"/>     </g>     <g id="g142">       <path id="path144" d="M41,24l-4.3,3.9,2.1-8s2.1,4.1,2.1,4.1Z" stroke-miterlimit="10"/>     </g>   </g>   <path d="M8.6,19l-2.3,8.2c0,.4,0,.7.5.7h8.7c.4,0,.5-.2.5-.4l2.5-8.6" stroke-miterlimit="10"/>   <path d="M19.1,29l2.5-9.1h9.3c.4,0,.7.4.5.7l-.7,2.9c0,.4-.4.5-.5.5h-9.6" stroke-miterlimit="10"/>   <line x1="35.5" y1="19" x2="32.8" y2="29" stroke-miterlimit="10"/>';
    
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

module.exports = Upi;

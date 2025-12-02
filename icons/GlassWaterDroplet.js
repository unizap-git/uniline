'use strict';

var React = require('react');

function GlassWaterDroplet(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M24 12c-0.536 0-0.9204 0.21058-1.0508 0.28618-0.1716 0.0994-0.3012 0.2055-0.3786 0.27304-0.1578 0.13792-0.2916 0.287-0.3878 0.40044-0.2022 0.23846-0.4208 0.53732-0.6352 0.85128-0.4368 0.63924-0.9572 1.48846-1.4568 2.39706-0.49866 0.907-0.99904 1.9138-1.38076 2.86546C18.35664 19.95448 18 21.0366 18 22c0 3.3138 2.6862 6 6 6s6-2.6862 6-6c0-0.9634-0.3566-2.04552-0.71-2.92654-0.3818-0.95166-0.8822-1.95846-1.3808-2.86546-0.4996-0.9086-1.0198-1.75782-1.4568-2.39706-0.2144-0.31396-0.433-0.61282-0.6352-0.85128-0.0962-0.11344-0.2298-0.26252-0.3878-0.40044-0.0774-0.06754-0.207-0.17364-0.3784-0.27304C24.9204 12.21058 24.536 12 24 12Z"/>   <path fill="__FILL_COLOR__" fill-rule="evenodd" d="M12 4c-0.55354 0-1.08232 0.22942-1.46048 0.63364-0.37818 0.40422-0.5719 0.94708-0.53508 1.4994L12.1555 38.3992C12.36562 41.551 14.98344 44 18.14222 44h11.71558c3.1588 0 5.7766-2.4492 5.9868-5.6008l2.151-32.26616c0.0368-0.55232-0.157-1.09518-0.5352-1.4994C37.0824 4.22942 36.5536 4 36 4H12Zm3.73778 28-1.6-24h19.72442l-1.6 24H15.73778Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14,34h20M12,6l2.2,32.3c.1,2.1,1.9,3.7,4,3.7h11.7c2.1,0,3.9-1.6,4-3.7l2.2-32.3H12ZM28,22c0,2.2-1.8,4-4,4s-4-1.8-4-4,3.6-8,4-8,4,5.8,4,8Z"/>';
    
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

module.exports = GlassWaterDroplet;

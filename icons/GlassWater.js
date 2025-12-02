'use strict';

var React = require('react');

function GlassWater(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M12 4c-0.55354 0-1.08232 0.22942-1.46048 0.63364-0.37818 0.40422-0.5719 0.94708-0.53508 1.4994L12.1555 38.3992C12.36562 41.551 14.98344 44 18.14222 44h11.71558c3.1588 0 5.7766-2.4492 5.9868-5.6008l2.151-32.26616c0.0368-0.55232-0.157-1.09518-0.5352-1.4994C37.0824 4.22942 36.5536 4 36 4H12Zm2.4248 8.30528L14.13778 8h19.72442l-0.3302 4.95428-0.0358 0.0326c-0.266 0.24112-0.6452 0.56154-1.0948 0.87848-0.9706 0.68418-1.9646 1.13464-2.7486 1.13464-0.4946 0-0.6788-0.12866-1.3838-0.8742l-0.0544-0.05752C27.4932 13.30384 26.2628 12 23.9788 12c-2.2842 0-3.5146 1.30384-4.23588 2.06828l-0.05432 0.05752c-0.70504 0.74554-0.88936 0.8742-1.3839 0.8742-0.49456 0-0.67888-0.12866-1.38392-0.8742l-0.05432-0.05752c-0.50378-0.53386-1.25582-1.33082-2.44166-1.763Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12.6,14c2.8,0,2.8,3,5.7,3s2.8-3,5.7-3,2.8,3,5.7,3,5.7-3,5.7-3M12,5.9l2.2,32.4c.1,2.1,1.9,3.7,4,3.7h11.8c2.1,0,3.9-1.6,4-3.7l2.2-32.4H12Z"/>';
    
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

module.exports = GlassWater;

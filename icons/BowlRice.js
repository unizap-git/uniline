'use strict';

var React = require('react');

function BowlRice(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M24.521 7.58736c-0.562-0.44706-1.195-0.7796-1.8346-1.0124-1.4048-0.51134-2.99836-0.61136-4.4819-0.37322-2.31636 0.37184-5.03226 1.76386-5.94948 4.45528-0.80884 0.08214-1.55888 0.2884-2.2439 0.62034-1.19884 0.58092-2.05394 1.47682-2.64548 2.45998C6.22872 15.62698 6 17.94028 6 19.57136c0 1.78284 0.54248 3.30024 1.52106 4.42864H40.6436c0.0202-0.025 0.0402-0.0502 0.0602-0.0758 0.9838-1.2648 1.2822-2.837 1.2958-4.25018 0.2466-2.6543-0.6072-4.94-2.1942-6.55748-1.2036-1.2264-2.7658-2.00608-4.4386-2.30784-0.862-2.3887-2.888-4.20418-5.7946-4.52508-1.827-0.20174-3.638 0.38204-5.0512 1.30374ZM18 16c0-1.10456 0.89544-2 2-2h0.02c1.1046 0 2 0.89544 2 2s-0.8954 2-2 2H20c-1.10456 0-2-0.89544-2-2Zm8 0c0-1.10456 0.8954-2 2-2h0.02c1.1046 0 2 0.89544 2 2s-0.8954 2-2 2H28c-1.1046 0-2-0.89544-2-2Zm-14 4c0-1.10456 0.89544-2 2-2h0.02c1.10456 0 2 0.89544 2 2 0 1.1046-0.89544 2-2 2H14c-1.10456 0-2-0.8954-2-2Zm10 0c0-1.10456 0.8954-2 2-2h0.02c1.1046 0 2 0.89544 2 2 0 1.1046-0.8954 2-2 2H24c-1.1046 0-2-0.8954-2-2Zm10 0c0-1.10456 0.8954-2 2-2h0.02c1.1046 0 2 0.89544 2 2 0 1.1046-0.8954 2-2 2H34c-1.1046 0-2-0.8954-2-2Z" clip-rule="evenodd"/>   <path fill="__FILL_COLOR__" d="M41.2268 29.2444c0.229-0.6176-0.2498-1.2444-0.9084-1.2444H7.68172c-0.6587 0-1.1375 0.6268-0.90858 1.2444 1.53836 4.1506 4.924 7.4846 9.18008 9.3482V40c0 1.1046 0.89544 2 2 2h12.09358c1.1046 0 2-0.8954 2-2v-1.4074c4.256-1.8636 7.6418-5.1976 9.18-9.3482Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M35.2,19.5h0M24,19.5h0M12.7,19.5h0M28.5,15h0M19.5,15h0M11.6,26.2c-3.1,0-5.6-3.2-5.6-7.2s1-8.4,6.7-7.8c0-5.8,9.9-6.8,11.6-2.5,1.1-1.4,3.5-2.7,5.7-2.5,2.8.3,4.6,2.3,5,4.9,4,0,7.5,3,7,7.8,0,4-2.5,7.2-5.6,7.2M17.2,38.8v3.1h13.6v-3.1c6-2.1,10.4-6.9,11.2-12.6H6c.8,5.7,5.2,10.5,11.2,12.6Z"/>';
    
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

module.exports = BowlRice;

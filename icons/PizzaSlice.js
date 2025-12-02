'use strict';

var React = require('react');

function PizzaSlice(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M17.9768 6.43782c6.0152 0.49428 11.89 3.03746 16.4834 7.6308 4.538 4.53814 7.0752 10.32738 7.612 16.26698 0.2362 2.6126-1.634 4.7024-3.9496 5.1948-0.7562 0.161-1.4852 0.1532-2.1652 0.0106-0.1052-1.8898-0.2644-3.9726-0.4518-5.4486-0.5332-4.1988-2.1156-7.9648-5.61-11.45912-3.4856-3.48566-7.3728-5.20148-11.64012-5.8052-0.88734-0.12552-3.2324-0.37786-5.38416-0.53602-0.12466-0.69124-0.10658-1.4294 0.09032-2.1908 0.5598-2.1648 2.55704-3.86544 5.01516-3.66344Z"/>   <path fill="__FILL_COLOR__" fill-rule="evenodd" d="M31.5374 30.5962c0.1578 1.2426 0.2962 2.9848 0.3954 4.6362L9.3514 41.7482c-0.69818 0.2014-1.45068 0.0084-1.96562-0.5042-0.51494-0.5128-0.71128-1.2644-0.51284-1.9634L13.38352 16.34406c1.78086 0.14674 3.58054 0.34116 4.31166 0.4446 3.47562 0.4917 6.54602 1.84696 9.37202 4.67314 2.8108 2.8108 4.0384 5.733 4.4702 9.1344Zm-8.7096-9.1578c-0.0476-1.1036-0.9808-1.95954-2.0844-1.91194-1.10356 0.04762-1.95956 0.98074-1.91196 2.08434l0.00094 0.0216c0.0476 1.1036 0.9808 1.9596 2.08442 1.912 1.1034-0.0476 1.9594-0.9808 1.9118-2.0844l-0.0008-0.0216Zm6.1746 6.1746c-0.0476-1.1036-0.9808-1.9596-2.0844-1.912-1.1036 0.0476-1.9596 0.9808-1.912 2.0844l0.001 0.0216c0.0476 1.1036 0.9806 1.9596 2.0842 1.912 1.1036-0.0476 1.9596-0.9808 1.912-2.0842l-0.0008-0.0218Zm-9.17342 2.9988c-0.04754-1.1034-0.98068-1.9596-2.08422-1.912-1.10354 0.0476-1.9596 0.9806-1.91206 2.0842l0.00092 0.0216c0.04754 1.1036 0.98068 1.9596 2.08422 1.9122 1.10356-0.0476 1.95962-0.9808 1.91208-2.0842l-0.00094-0.0218Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<defs>     <clipPath id="clippath">       <rect x="6" y="6" width="36" height="36"/>     </clipPath>   </defs>   <g clip-path="url(#clippath)">     <path d="M21.6,22.1h0M26.3,26.8h0M19.4,29h0M18.1,16.4l-5.5,19.5,19.4-5.6M30.8,17.6c3.1,3.1,4.9,7.2,5.3,11.3.1,1.1-.7,2.1-1.8,2.3-1.5.3-2.9-.9-3.1-2.4-.4-2.8-1.4-5.4-3.8-7.7-2.4-2.4-5-3.5-7.9-3.9-1.5-.2-2.7-1.7-2.3-3.2.3-1,1.2-1.7,2.2-1.6,4.2.3,8.2,2.1,11.4,5.3Z"/>   </g>';
    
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

module.exports = PizzaSlice;

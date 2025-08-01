import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import style from './style';
import Images from '../../assets';
import Colors from '../../style/Colors';
import Font from '../../assets/fonts/Typography';

const ProductOrderConfirmComponent = ({ item, quantity, isMultiple, isSpecialOrder }) => {
  return (
    <View style={style.container}>
      <View style={style.imageContainer}>
        <Image
          source={{ uri: isSpecialOrder ? item?.item_id?.cover : item?.cover }}
          style={style.imageStyle}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={style.productNameLabel}>
          {isMultiple ? item?.name : item?.item_id?.name || item?.name}
        </Text>
        <Text style={style.productdescription}>{item?.description}</Text>
        <View style={style.rightSideContainer}>
          <View style={style.amountContainer}>
            <Text style={style.quantityText}>Quantity: {quantity}</Text>
            <Text style={style.priceText}>Price: {item.price} Birr</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

// const ProductOrderConfirmComponent = ({
//   item,
//   quantity,
//   setQuantity,
//   decreaseQuantity,
//   increaseQuantity,
//   isMultiple,
// }) => {
//   console.log('item', item);
//   return (
//     <View style={style.container}>
//       <View style={style.imageContainer}>
//         <Image source={{ uri: isMultiple ? item?.cover : item?.cover }} style={style.imageStyle} />
//       </View>
//       <View style={{ flex: 1 }}>
//         <Text style={style.productNameLabel}>{item?.item_id?.name || item?.name}</Text>
//         <Text style={style.productdescription}>{item?.description}</Text>
//         <View style={style.rightSideContainer}>
//           {/* <View style={style.amountContainer}>
//             <TouchableOpacity style={style.actionButtonView} onPress={() => decreaseQuantity()}>
//               <Text style={style.actionButtonIconStyle}> - </Text>
//             </TouchableOpacity>
//             <Text
//               style={{
//                 color: Colors.BLACK,
//                 fontFamily: Font.Bold,
//                 marginHorizontal: 5,
//                 fontSize: 16,
//               }}
//             >
//               {quantity}
//             </Text>
//             <TouchableOpacity style={style.actionButtonView} onPress={() => increaseQuantity()}>
//               <Text style={style.actionButtonIconStyle}> + </Text>
//             </TouchableOpacity>
//           </View> */}
//         </View>
//       </View>
//     </View>
//   );
// };
export default ProductOrderConfirmComponent;

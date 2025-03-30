import React, { useState, useEffect, useCallback } from 'react';
import { Modal, Animated, View, Dimensions, TouchableWithoutFeedback, Keyboard } from 'react-native';

export default function BottomSheetModal({ visible, onClose, children, height = 0.55 }: {
    visible: boolean;
    onClose: () => void;
    children: React.ReactNode;
    height?: number;
  }) {
  const [translateY, setTranslateY] = useState(new Animated.Value(Dimensions.get('window').height));
  const [modalVisible, setModalVisible] = useState(visible);

  const screenHeight = Dimensions.get('window').height;

  // Open Modal Animation
  const openModal = () => {
    setModalVisible(true);
    Animated.timing(translateY, {
      toValue: 0, // Modal will slide up to cover 55% of the screen height
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Close Modal Animation
  const closeModal = () => {
    onClose();
    Animated.timing(translateY, {
      toValue: screenHeight, // Move the modal off-screen
      duration: 300,
      useNativeDriver: true,
    }).start();
    setTimeout(() => {
      setModalVisible(false);
    }, 300);
  };

  useEffect(() => {
    if (visible) {
      openModal();
    } else {
      closeModal();
    }
  }, [visible]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <TouchableWithoutFeedback onPress={() => {
        // Close the modal only if the keyboard is not visible
        Keyboard.dismiss();
        if (!Keyboard.isVisible()) {
          closeModal();
        }
      }}>
        <View
          {...props}
          className="flex-1 absolute top-0 left-0 right-0 bottom-0 bg-black/30" // Slightly opaque black background
        />
      </TouchableWithoutFeedback>
    ),
    []
  );

  return (
    <Modal
      transparent
      visible={modalVisible}
      animationType="fade"
      onRequestClose={closeModal}
    >
      {renderBackdrop({})}

      <Animated.View
        className="w-full bg-white rounded-tl-2xl rounded-tr-2xl absolute bottom-0"
        style={{
          transform: [{ translateY }],
          height: screenHeight * height,
        }}
      >
        {children}
      </Animated.View>
    </Modal>
  );
}
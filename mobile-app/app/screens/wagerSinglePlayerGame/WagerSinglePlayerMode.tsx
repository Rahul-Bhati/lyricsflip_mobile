import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';
import BottomSheetModal from '@/components/BottomSheetModal';
import FrameSVG from "@/assets/images/Frame.svg"; // Replace with your Framer SVG file
import { LinearGradient } from 'expo-linear-gradient';

export default function WagerSinglePlayerMode() {
    const navigation = useNavigation();
    const [isVisible, setIsVisible] = useState(false);

    return (
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />
            <View className="flex-row items-center justify-between px-4 py-3 ">
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#08090A" />
                </TouchableOpacity>
                <Text className="text-lg font-semibold">Wager (Single Player)</Text>
                <View className="w-6" />
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 20 }} keyboardShouldPersistTaps="handled" className='p-4'>
                {/* Header */}

                {/* Count Down */}
                <View className='flex flex-row items-center justify-between p-4 bg-gray-100 rounded-lg mt-4'>
                    <View className="flex-1 px-4">
                        <Text className="text-gray-400 text-sm pb-2">Time Left:</Text>
                        <Text className="text-2xl font-semibold text-[#0AC660]">07:00</Text>
                    </View>
                    <View className="flex-1 px-4 items-center">
                        <Text className="text-gray-400 text-sm pb-2">Score Count</Text>
                        <Text className="text-2xl font-semibold">5/5</Text>
                    </View>
                    <View className="flex-1 px-4 items-center">
                        <Text className="text-gray-400 text-sm pb-2">Scores</Text>
                        <Text className="text-2xl font-semibold">450</Text>
                    </View>
                </View>



                {/* Que Card */}
                <View className="flex justify-center items-center mt-6 bg-slate-100 rounded-xl m-4">
                    {/* Card Container */}
                    <View className="bg-gray-150 rounded-xl w-[300px] min-h-[250px] relative">
                        {/* Header Icon */}
                        <View className="absolute z-20 top-10 right-7 rounded-full p-2 bg-white">
                            <Ionicons name="sync-outline" size={24} color="#70E3C7" />
                        </View>
                        {/* Gradient Background */}
                        <View className="p-6 bg-[#70E3C7] flex items-center justify-center h-full rounded-xl">
                            {/* Centered SVG */}
                            <FrameSVG width={100} height={100} />

                            {/* Centered Text */}
                            <Text className="text-center text-lg  mt-3 leading-10" style={{ fontFamily: 'Geist-SemiBold' }}>
                                All I know is that when I dey cock, I hit and go All I know is that
                                when I been shoot, I hit their own
                            </Text>
                        </View>

                        {/* Bottom Centered Text */}
                        <View className="absolute z-20 bottom-10 left-1/2 -translate-x-1/2">
                            <Text className='font-semibold'>Lyric<Text className='text-[#490878]'>Flip</Text>...join the fun🎶</Text>
                        </View>
                    </View>
                </View>


                {/* Description */}
                <View className='flexjustify-between p-4 bg-gray-100 rounded-lg mt-4'>
                        <Text className=" text-lg pb-2 font-semibold" style={{ fontFamily: 'Geist-Semibold', fontWeight:"800" }}>Pakurumo</Text>
                        <Text className="text-base" style={{ fontFamily: 'Geist-Semibold'}}>Wizkid & Samklef</Text>
                </View>

                <BottomSheetModal visible={isVisible} onClose={() => setIsVisible(false)} height={0.95}>
                    <View className="p-4">
                        {/* Close Button */}
                        <TouchableOpacity className="absolute right-4 top-4 rounded-full border border-gray-200 p-2" onPress={() => setIsVisible(false)}>
                            <Ionicons name="close" size={24} color="#08090A" />
                        </TouchableOpacity>

                        <View className="mt-16">
                            <Text className="text-2xl font-semibold mb-4">Wager Summary</Text>

                            {/* Wager Details */}
                            {[
                                { label: "Genre", value: "Hip Hop" },
                                { label: "Difficulty Level", value: "Expert" },
                                { label: "Duration", value: "10 Mins" },
                                { label: "Odds", value: "10 odds (get everything right)" },
                                { label: "Wager Amount", value: "10,000 STRK (100 USD)" },
                                { label: "Your Win", value: "80,000 STRK (800 USD)" },
                            ].map(({ label, value }, index) => (
                                <View key={index} className="flex-row justify-between mt-4 border-b border-gray-200 pb-6">
                                    <Text className="text-gray-400">{label}</Text>
                                    <Text className="font-medium">{value}</Text>
                                </View>
                            ))}

                            {/* Instructions */}
                            <View className="rounded-xl bg-purple-100 p-4 mt-4">
                                <View className="flex-row items-center">
                                    <Ionicons name="bulb-outline" size={20} color="#9747FF" />
                                    <Text className="text-purple-700 font-light text-lg uppercase ml-2">Instructions</Text>
                                </View>
                                <Text className="bg-white rounded-xl p-4 mt-2 leading-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
                            </View>

                            {/* Action Buttons */}
                            <View className="flex-row justify-between mt-6">
                                <TouchableOpacity className="border border-purple-700 rounded-full px-14 py-4 bg-white" onPress={() => setIsVisible(false)}>
                                    <Text className="text-purple-700">Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity className="rounded-full px-14 py-4 bg-purple-700" onPress={() => setIsVisible(false)}>
                                    <Text className="text-white font-semibold">Start Game</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </BottomSheetModal>
            </ScrollView>
        </SafeAreaView>
    );
}
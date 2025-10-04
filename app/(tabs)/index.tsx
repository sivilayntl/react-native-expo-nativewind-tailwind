import { HelloWave } from '@/components/hello-wave';
import { ThemedText } from '@/components/themed-text';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { Platform, Pressable, ScrollView, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950">
      {/* Hero Section with Gradient */}
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#d946ef']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="rounded-b-3xl overflow-hidden"
      >
        <View className="px-6 pt-16 pb-12">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-8">
            <View>
              <ThemedText className="text-white/80 text-sm font-medium mb-1">
                Welcome back! 👋
              </ThemedText>
              <View className="flex-row items-center gap-3">
                <ThemedText className="text-white text-4xl font-bold">
                  Lets Start
                </ThemedText>
                <HelloWave />
              </View>
            </View>
            <Image
              source={require('@/assets/images/partial-react-logo.png')}
              className="w-16 h-16 opacity-30"
              contentFit="contain"
            />
          </View>

          {/* Stats Cards */}
          <View className="flex-row gap-3">
            <View className="flex-1 bg-white/20 backdrop-blur-lg rounded-2xl p-4 border border-white/30">
              <ThemedText className="text-white/80 text-xs font-medium mb-1">
                Projects
              </ThemedText>
              <ThemedText className="text-white text-2xl font-bold">12</ThemedText>
            </View>
            <View className="flex-1 bg-white/20 backdrop-blur-lg rounded-2xl p-4 border border-white/30">
              <ThemedText className="text-white/80 text-xs font-medium mb-1">
                Completed
              </ThemedText>
              <ThemedText className="text-white text-2xl font-bold">8</ThemedText>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Main Content */}
      <View className="px-6 py-8">
        {/* Quick Actions */}
        <View className="mb-8">
          <ThemedText className="text-gray-900 dark:text-white text-xl font-bold mb-4">
            Quick Actions
          </ThemedText>
          
          <View className="flex-row gap-3 mb-4">
            <Pressable className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg shadow-indigo-500/10 active:scale-95 transition-transform">
              <View className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl items-center justify-center mb-3">
                <ThemedText className="text-2xl">🚀</ThemedText>
              </View>
              <ThemedText className="text-gray-900 dark:text-white font-semibold mb-1">
                New Project
              </ThemedText>
              <ThemedText className="text-gray-500 dark:text-gray-400 text-xs">
                Start building
              </ThemedText>
            </Pressable>

            <Pressable className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg shadow-purple-500/10 active:scale-95 transition-transform">
              <View className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl items-center justify-center mb-3">
                <ThemedText className="text-2xl">📊</ThemedText>
              </View>
              <ThemedText className="text-gray-900 dark:text-white font-semibold mb-1">
                Analytics
              </ThemedText>
              <ThemedText className="text-gray-500 dark:text-gray-400 text-xs">
                View stats
              </ThemedText>
            </Pressable>
          </View>
        </View>

        {/* Step 1: Try it */}
        <View className="bg-white dark:bg-gray-800 rounded-3xl p-6 mb-4 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700">
          <View className="flex-row items-center gap-3 mb-4">
            <View className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full items-center justify-center">
              <ThemedText className="text-white font-bold">1</ThemedText>
            </View>
            <ThemedText className="text-gray-900 dark:text-white text-lg font-bold">
              Try it
            </ThemedText>
          </View>
          
          <View className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 mb-3">
            <ThemedText className="text-gray-700 dark:text-gray-300 text-sm mb-2">
              Edit{' '}
              <ThemedText className="text-indigo-600 dark:text-indigo-400 font-mono text-xs">
                app/(tabs)/index.tsx
              </ThemedText>
              {' '}to see changes
            </ThemedText>
          </View>

          <View className="flex-row items-center gap-2 bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3">
            <ThemedText className="text-lg">⌨️</ThemedText>
            <ThemedText className="text-amber-800 dark:text-amber-300 text-xs font-medium">
              Press{' '}
              <ThemedText className="font-bold">
                {Platform.select({ ios: 'cmd + d', android: 'cmd + m', web: 'F12' })}
              </ThemedText>
              {' '}for dev tools
            </ThemedText>
          </View>
        </View>

        {/* Step 2: Explore */}
        <Link href="/modal" asChild>
          <Pressable className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-4 shadow-xl shadow-purple-500/30 active:scale-98 transition-transform">
            <View className="flex-row items-center gap-3 mb-3">
              <View className="w-10 h-10 bg-white/30 rounded-full items-center justify-center">
                <ThemedText className="text-white font-bold">2</ThemedText>
              </View>
              <ThemedText className="text-white text-lg font-bold">
                Explore
              </ThemedText>
              <ThemedText className="text-white/70 ml-auto">→</ThemedText>
            </View>
            
            <ThemedText className="text-white/90 text-sm leading-6">
              Tap to learn more about whats included in this starter app
            </ThemedText>
          </Pressable>
        </Link>

        {/* Step 3: Get a fresh start */}
        <View className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 mb-6 shadow-xl shadow-emerald-500/30">
          <View className="flex-row items-center gap-3 mb-4">
            <View className="w-10 h-10 bg-white/30 rounded-full items-center justify-center">
              <ThemedText className="text-white font-bold">3</ThemedText>
            </View>
            <ThemedText className="text-white text-lg font-bold">
              Get a fresh start
            </ThemedText>
          </View>
          
          <ThemedText className="text-white/90 text-sm leading-6 mb-3">
            When youre ready, run the reset command to get a fresh start
          </ThemedText>

          <View className="bg-black/20 rounded-xl p-4 border border-white/20">
            <ThemedText className="text-white font-mono text-xs">
              $ npm run reset-project
            </ThemedText>
          </View>
        </View>

        {/* Footer Info */}
        <View className="items-center py-8">
          <ThemedText className="text-gray-400 dark:text-gray-600 text-xs text-center">
            Made with ❤️ using React Native + Expo
          </ThemedText>
        </View>
      </View>
    </ScrollView>
  );
}
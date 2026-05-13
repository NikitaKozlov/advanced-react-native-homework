import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Pressable,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { Lottery, LotteryDetailsNavigationProp } from '../types';
import { colors } from '../colors';
import SearchInput from './SearchInput';
import { useNavigation } from '@react-navigation/native';
import { useLotteriesSortingContext } from '../hooks/useLotteriesSortingContext';
import { LotteryListSortingOptions } from '../contexts/LotteriesSortingContext';

type Props = {
  lotteries: Lottery[];
  loading: boolean;
  onPress: (id: string) => void;
  selectedLotteries: Array<string>;
  registeredLotteries: Array<string>;
  registered?: boolean;
};

const LotteryList = ({
  lotteries,
  loading,
  onPress,
  selectedLotteries,
  registeredLotteries,
}: Props) => {
  const [filter, setFilter] = useState('');
  const { width } = useWindowDimensions();
  const navigation = useNavigation<LotteryDetailsNavigationProp>();
  const scrollY = useRef(new Animated.Value(0)).current;
  const { selectedSorting } = useLotteriesSortingContext();

  const filteredLotteries = useMemo(
    () =>
      lotteries
        ?.filter((lottery) => lottery.name.includes(filter))
        .sort((a, b) =>
          selectedSorting === LotteryListSortingOptions.Ascending
            ? Number(a.prize) - Number(b.prize)
            : Number(b.prize) - Number(a.prize),
        ),
    [filter, lotteries, selectedSorting],
  );

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const headerScale = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [130, 0],
    extrapolate: 'clamp',
  });

  const renderItem = ({ item }: { item: Lottery }) => {
    const isDisabled = item.status === 'finished';
    const selected = selectedLotteries?.includes(item.id);
    const background = isDisabled ? colors.grey : colors.secondary;
    const registered = registeredLotteries?.includes(item.id);
    return (
      <Pressable
        accessibilityRole="button"
        style={[
          styles.container,
          {
            backgroundColor: registered ? colors.lightBlue : background,
            borderColor: selected ? colors.buttonSecondary : colors.borderColor,
          },
        ]}
        onPress={() => onPress(item.id)}
        disabled={isDisabled || registered}
      >
        <View style={styles.iconsContainer}>
          {item.status === 'running' && (
            <AntDesign name="sync" size={24} color="black" />
          )}
          {item.status === 'finished' && (
            <MaterialIcons name="done" size={24} color="black" />
          )}
        </View>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => navigation.navigate('LotteryDetails', { id: item.id })}
        >
          <Text style={styles.name}>{item.name}</Text>
        </TouchableOpacity>
        <Text style={styles.prize}>{item.prize}</Text>
        <Text style={styles.id}>{item.id}</Text>
      </Pressable>
    );
  };

  return (
    <>
      <Animated.View
        style={{
          opacity: headerOpacity,
          height: headerHeight,
          overflow: 'hidden',
          transform: [{ scale: headerScale }],
        }}
      >
        <View style={styles.title}>
          <Text style={styles.titleText}>Lotteries</Text>
          <MaterialIcons name="casino" size={36} color="black" />
        </View>
        <SearchInput value={filter} onSearch={(val) => setFilter(val)} />
      </Animated.View>
      {lotteries.length !== 0 && filteredLotteries?.length === 0 && (
        <Text style={styles.text}> No search results for `{filter}`</Text>
      )}
      {lotteries.length === 0 && !loading && (
        <View style={styles.wrapper}>
          <MaterialIcons
            name="sentiment-very-dissatisfied"
            size={24}
            color="black"
          />
          <Text style={styles.text}>There are no lotteries currently</Text>
        </View>
      )}
      <Animated.FlatList
        data={filteredLotteries}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={{ width: width - 24 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      />
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 36,
    marginRight: 16,
  },
  container: {
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 4,
    padding: 16,
    borderWidth: 1,
  },
  iconsContainer: {
    alignSelf: 'flex-end',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  prize: {
    fontSize: 16,
    marginBottom: 8,
  },
  id: {
    fontSize: 16,
  },
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
    marginTop: 16,
  },
});

export default LotteryList;

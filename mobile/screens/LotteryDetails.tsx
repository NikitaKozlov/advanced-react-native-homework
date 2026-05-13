import { ReactElement } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Loader from '../components/Loader';
import { useLotteryDetails } from '../hooks/useLotteryDetails';
import { Lottery, LotteryDetailsRouteProp } from '../types';
import { useRoute } from '@react-navigation/native';
import { colors } from '../colors';

/* ----- DATA PROVIDER ----- */

interface LotteryDetailsDataProviderProps {
  children: (lotteryDetails: Lottery) => ReactElement;
  lotteryId: string;
}

const LotteryDetailsDataProvider = ({
  children,
  lotteryId,
}: LotteryDetailsDataProviderProps) => {
  const { data, loading } = useLotteryDetails(lotteryId);

  if (loading) return <Loader />;
  return data ? children(data) : null;
};

/* ----- Component ----- */

const renderTextRow = (title: string, value: string): ReactElement => {
  const prefix = `${title}: `;
  return (
      <View style={styles.textRow}>
          <Text>
              {prefix}
              <Text style={styles.boldText}>{value}</Text>
          </Text>
      </View>
  );
};

interface LotteryDetailsViewProps {
  lottery: Lottery;
}

const LotteryDetailsView = ({ lottery }: LotteryDetailsViewProps) => {
  const { id, name, prize, status, type } = lottery;
  return (
      <View style={styles.container}>
          <Text style={styles.titleText}>{name}</Text>
          {renderTextRow('ID', id)}
          {renderTextRow('Price', prize)}
          {renderTextRow('Status', status)}
          {renderTextRow('Type', type)}
      </View>
  );
};

/* ----- SCREEN ----- */

export const LotteryDetails = () => {

  const route = useRoute<LotteryDetailsRouteProp>();

  return (
      <LotteryDetailsDataProvider lotteryId={route.params.id}>
          {(lotteryDetails) => <LotteryDetailsView lottery={lotteryDetails} />}
      </LotteryDetailsDataProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
    padding: 16,
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: colors.primary,
  },
  textRow: {
    fontSize: 16,
    color: colors.primary,
  },
  boldText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
});
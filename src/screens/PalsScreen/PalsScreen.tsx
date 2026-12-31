import React, {useState} from 'react';
import {View, FlatList, useWindowDimensions} from 'react-native';
import {Button, Text} from 'react-native-paper';
import {observer} from 'mobx-react-lite';
import {useTheme} from '../../hooks';
import {createStyles} from './styles';
import {isLocalPal} from '../../utils/pal-type-guards';
import {chunkIntoRows, computePalGridLayout} from './palGridLayout';
import {PalGridRow} from './components';
import {PalSheet} from '../../components/PalsSheets';
import {
  createNewAssistantPal,
  createNewRoleplayPal,
  preparePalForEditing,
} from '../../utils/pal-templates';
import {palStore, type Pal} from '../../store';

export const PalsScreen: React.FC = observer(() => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const {width} = useWindowDimensions();
  const {columns, cardWidth} = computePalGridLayout(width);
  const [currentPal, setCurrentPal] = useState<Partial<Pal> | null>(null);
  const rows = chunkIntoRows(palStore.getLocalPals(), columns);
  return (
    <View style={styles.container}>
      <View style={{padding: 16, gap: 12}}>
        <Text variant="titleLarge">Local assistants</Text>
        <View style={{flexDirection: 'row', gap: 8, flexWrap: 'wrap'}}>
          <Button
            mode="contained-tonal"
            onPress={() => setCurrentPal(createNewAssistantPal())}>
            New assistant
          </Button>
          <Button
            mode="outlined"
            onPress={() => setCurrentPal(createNewRoleplayPal())}>
            Roleplay
          </Button>
        </View>
      </View>
      <FlatList
        data={rows}
        keyExtractor={row => row.key}
        contentContainerStyle={styles.listContainer}
        renderItem={({item}) => (
          <PalGridRow
            row={item}
            cardWidth={cardWidth}
            onPalPress={pal => {
              if (isLocalPal(pal)) setCurrentPal(preparePalForEditing(pal));
            }}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyStateText}>
            Create an assistant with a name, personality and local model.
          </Text>
        }
      />
      {currentPal && (
        <PalSheet
          isVisible
          onClose={() => setCurrentPal(null)}
          pal={currentPal}
        />
      )}
    </View>
  );
});
export default PalsScreen;

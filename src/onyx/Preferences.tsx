import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import {Switch, Text, TextInput} from 'react-native-paper';
import {observer} from 'mobx-react-lite';
import {uiStore} from '../store';
import {useTheme} from '../hooks';
import {palettes, type Palette} from './palettes';
import {catalogAccess, setCatalogAccess} from './network';

export const Preferences = observer(() => {
  const {colors} = useTheme();
  const enabled = catalogAccess.get();
  return (
    <View style={[styles.panel, {backgroundColor: colors.surface}]}>
      <Text variant="headlineSmall">Onyx</Text>
      <Text style={{color: colors.textSecondary}}>Local chat / Appearance</Text>
      <View style={styles.row}>
        {(Object.keys(palettes) as Palette[]).map(key => {
          const choice = palettes[key];
          const active =
            uiStore.colorScheme === 'dark' && uiStore.palette === key;
          return (
            <Pressable
              accessibilityRole="radio"
              accessibilityState={{checked: active}}
              key={key}
              onPress={() => uiStore.setPalette(key)}
              style={[
                styles.option,
                {
                  backgroundColor: choice.background,
                  borderColor: active ? colors.primary : choice.line,
                },
              ]}>
              <View style={[styles.bubble, {backgroundColor: choice.raised}]} />
              <View style={styles.reply} />
              <View style={[styles.reply, {width: '43%'}]} />
              <Text style={styles.label}>{choice.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.row}>
        <Text variant="titleMedium" style={styles.grow}>
          Hugging Face access
        </Text>
        <Switch
          accessibilityLabel="Hugging Face access"
          value={enabled}
          onValueChange={setCatalogAccess}
        />
      </View>
      <Text variant="bodySmall" style={{color: colors.textSecondary}}>
        {enabled
          ? 'Search and downloads enabled until restart. Turning this off blocks new requests. Active transfers may finish.'
          : 'Off. Import files locally or enable access for model and voice downloads. Searches and your IP are visible to Hugging Face.'}
      </Text>
      <View style={styles.row}>
        <Text variant="titleMedium" style={styles.grow}>
          Skip system instructions
        </Text>
        <Switch
          accessibilityLabel="Skip system instructions"
          value={uiStore.rawChat}
          onValueChange={value => uiStore.setRawChat(value)}
        />
      </View>
      <Text variant="bodySmall" style={{color: colors.textSecondary}}>
        Skips assistant, model and tool prompt text in new chat requests. The
        model’s chat format still applies.
      </Text>
      <TextInput
        mode="outlined"
        label="Personal instructions"
        multiline
        maxLength={4000}
        disabled={uiStore.rawChat}
        value={uiStore.instructions}
        onChangeText={value => uiStore.setInstructions(value)}
        placeholder="What should Onyx remember about you?"
        style={{minHeight: 94, backgroundColor: colors.background}}
      />
      <Text variant="bodySmall" style={{color: colors.textSecondary}}>
        Saved locally and included in each chat unless skipped. Avoid entering
        secrets.
      </Text>
      <Text variant="bodySmall" style={{color: colors.textSecondary}}>
        Hands-free voice and local API included. Keep LAN off for device-only
        use.
      </Text>
    </View>
  );
});
const styles = StyleSheet.create({
  panel: {padding: 18, borderRadius: 22, gap: 10, marginBottom: 16},
  row: {flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 6},
  grow: {flex: 1},
  option: {flex: 1, borderRadius: 16, padding: 9, borderWidth: 2, gap: 5},
  bubble: {
    height: 14,
    width: '64%',
    borderRadius: 9,
    alignSelf: 'flex-end',
    marginBottom: 4,
  },
  reply: {height: 3, width: '75%', backgroundColor: '#ccc', borderRadius: 4},
  label: {
    fontSize: 12,
    color: 'white',
    textAlign: 'center',
    marginTop: 9,
    fontWeight: '600',
  },
});

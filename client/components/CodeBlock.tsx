import React from "react";
import { View, StyleSheet, Pressable, Platform } from "react-native";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Fonts } from "@/constants/theme";

interface CodeBlockProps {
  code: string;
  output?: string;
  showCopy?: boolean;
}

export function CodeBlock({ code, output, showCopy = true }: CodeBlockProps) {
  const { theme } = useTheme();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(code);
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.codeContainer, { backgroundColor: theme.codeBackground }]}>
        <View style={styles.codeHeader}>
          <View style={styles.promptContainer}>
            <ThemedText style={[styles.prompt, { color: theme.primary }]}>$</ThemedText>
          </View>
          {showCopy ? (
            <Pressable
              onPress={handleCopy}
              style={({ pressed }) => [
                styles.copyButton,
                { backgroundColor: pressed ? theme.backgroundTertiary : "transparent" },
              ]}
              hitSlop={8}
            >
              <Feather
                name={copied ? "check" : "copy"}
                size={16}
                color={copied ? theme.success : theme.codeText}
              />
            </Pressable>
          ) : null}
        </View>
        <ThemedText
          style={[
            styles.code,
            { color: theme.codeText, fontFamily: Fonts.mono },
          ]}
        >
          {code}
        </ThemedText>
      </View>
      {output ? (
        <View style={[styles.outputContainer, { backgroundColor: theme.backgroundTertiary }]}>
          <ThemedText style={[styles.outputLabel, { color: theme.textSecondary }]}>
            Output:
          </ThemedText>
          <ThemedText
            style={[
              styles.output,
              { color: theme.textSecondary, fontFamily: Fonts.mono },
            ]}
          >
            {output}
          </ThemedText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.sm,
  },
  codeContainer: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  codeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  promptContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  prompt: {
    fontWeight: "700",
    fontSize: 14,
  },
  copyButton: {
    padding: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  code: {
    fontSize: 14,
    lineHeight: 22,
  },
  outputContainer: {
    padding: Spacing.md,
    borderBottomLeftRadius: BorderRadius.sm,
    borderBottomRightRadius: BorderRadius.sm,
    marginTop: 1,
  },
  outputLabel: {
    fontSize: 12,
    marginBottom: Spacing.xs,
    fontWeight: "500",
  },
  output: {
    fontSize: 13,
    lineHeight: 20,
  },
});

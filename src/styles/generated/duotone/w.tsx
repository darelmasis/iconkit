import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WIconLight,
  WIconRegular,
  WIconThin,
  WaffleIconDefault,
  WaffleIconLight,
  WaffleIconRegular,
  WaffleIconThin,
  WagonCoveredIconDefault,
  WagonCoveredIconLight,
  WagonCoveredIconRegular,
  WagonCoveredIconThin,
  WalkerIconDefault,
  WalkerIconLight,
  WalkerIconRegular,
  WalkerIconThin,
  WalkieTalkieIconDefault,
  WalkieTalkieIconLight,
  WalkieTalkieIconRegular,
  WalkieTalkieIconThin,
  WalletIconDefault,
  WalletIconLight,
  WalletIconRegular,
  WalletIconThin,
  WandIconDefault,
  WandIconLight,
  WandIconRegular,
  WandIconThin,
  WandSparklesIconDefault,
  WandSparklesIconLight,
  WandSparklesIconRegular,
  WandSparklesIconThin,
  WardrobeIconDefault,
  WardrobeIconLight,
  WardrobeIconRegular,
  WardrobeIconThin,
  WarehouseIconDefault,
  WarehouseIconLight,
  WarehouseIconRegular,
  WarehouseIconThin,
  WarehouseAltIconDefault,
  WarehouseAltIconLight,
  WarehouseAltIconRegular,
  WarehouseAltIconThin,
  WasherIconDefault,
  WasherIconLight,
  WasherIconRegular,
  WasherIconThin,
  WatchIconDefault,
  WatchIconLight,
  WatchIconRegular,
  WatchIconThin,
  WatchAppleIconDefault,
  WatchAppleIconLight,
  WatchAppleIconRegular,
  WatchAppleIconThin,
  WatchCalculatorIconDefault,
  WatchCalculatorIconLight,
  WatchCalculatorIconRegular,
  WatchCalculatorIconThin,
  WatchFitnessIconDefault,
  WatchFitnessIconLight,
  WatchFitnessIconRegular,
  WatchFitnessIconThin,
  WatchSmartIconDefault,
  WatchSmartIconLight,
  WatchSmartIconRegular,
  WatchSmartIconThin,
  WaterIconDefault,
  WaterIconLight,
  WaterIconRegular,
  WaterIconThin,
  WaterArrowDownIconDefault,
  WaterArrowDownIconLight,
  WaterArrowDownIconRegular,
  WaterArrowDownIconThin,
  WaterArrowUpIconDefault,
  WaterArrowUpIconLight,
  WaterArrowUpIconRegular,
  WaterArrowUpIconThin,
  WaterTempIconDefault,
  WaterTempIconLight,
  WaterTempIconRegular,
  WaterTempIconThin,
  WatermelonSliceIconDefault,
  WatermelonSliceIconLight,
  WatermelonSliceIconRegular,
  WatermelonSliceIconThin,
  WaveIconDefault,
  WaveIconLight,
  WaveIconRegular,
  WaveIconThin,
  WaveSineIconLight,
  WaveSineIconRegular,
  WaveSineIconThin,
  WaveSquareIconLight,
  WaveSquareIconRegular,
  WaveSquareIconThin,
  WaveTriangleIconLight,
  WaveTriangleIconRegular,
  WaveTriangleIconThin,
  WaveformIconLight,
  WaveformIconRegular,
  WaveformIconThin,
  WaveformLinesIconDefault,
  WaveformLinesIconLight,
  WaveformLinesIconRegular,
  WaveformLinesIconThin,
  WavesSineIconDefault,
  WavesSineIconLight,
  WavesSineIconRegular,
  WavesSineIconThin,
  WebAwesomeIconDefault,
  WebAwesomeIconLight,
  WebAwesomeIconRegular,
  WebAwesomeIconThin,
  WebhookIconDefault,
  WebhookIconLight,
  WebhookIconRegular,
  WebhookIconThin,
  WeightIconDefault,
  WeightIconLight,
  WeightIconRegular,
  WeightIconThin,
  WeightHangingIconDefault,
  WeightHangingIconLight,
  WeightHangingIconRegular,
  WeightHangingIconThin,
  WhaleIconDefault,
  WhaleIconLight,
  WhaleIconRegular,
  WhaleIconThin,
  WheatIconDefault,
  WheatIconLight,
  WheatIconRegular,
  WheatIconThin,
  WheatAltIconDefault,
  WheatAltIconLight,
  WheatAltIconRegular,
  WheatAltIconThin,
  WheatAwnCircleExclamationIconDefault,
  WheatAwnCircleExclamationIconLight,
  WheatAwnCircleExclamationIconRegular,
  WheatAwnCircleExclamationIconThin,
  WheatAwnSlashIconDefault,
  WheatAwnSlashIconLight,
  WheatAwnSlashIconRegular,
  WheatAwnSlashIconThin,
  WheatSlashIconDefault,
  WheatSlashIconLight,
  WheatSlashIconRegular,
  WheatSlashIconThin,
  WheelchairIconDefault,
  WheelchairIconLight,
  WheelchairIconRegular,
  WheelchairIconThin,
  WheelchairAltIconDefault,
  WheelchairAltIconLight,
  WheelchairAltIconRegular,
  WheelchairAltIconThin,
  WhistleIconDefault,
  WhistleIconLight,
  WhistleIconRegular,
  WhistleIconThin,
  WifiIconDefault,
  WifiIconLight,
  WifiIconRegular,
  WifiIconThin,
  Wifi1IconDefault,
  Wifi1IconLight,
  Wifi1IconRegular,
  Wifi1IconThin,
  Wifi2IconDefault,
  Wifi2IconLight,
  Wifi2IconRegular,
  Wifi2IconThin,
  WifiExclamationIconDefault,
  WifiExclamationIconLight,
  WifiExclamationIconRegular,
  WifiExclamationIconThin,
  WifiSlashIconDefault,
  WifiSlashIconLight,
  WifiSlashIconRegular,
  WifiSlashIconThin,
  WindIconDefault,
  WindIconLight,
  WindIconRegular,
  WindIconThin,
  WindCircleExclamationIconDefault,
  WindCircleExclamationIconLight,
  WindCircleExclamationIconRegular,
  WindCircleExclamationIconThin,
  WindTurbineIconDefault,
  WindTurbineIconLight,
  WindTurbineIconRegular,
  WindTurbineIconThin,
  WindowIconDefault,
  WindowIconLight,
  WindowIconRegular,
  WindowIconThin,
  WindowAltIconDefault,
  WindowAltIconLight,
  WindowAltIconRegular,
  WindowAltIconThin,
  WindowFrameIconDefault,
  WindowFrameIconLight,
  WindowFrameIconRegular,
  WindowFrameIconThin,
  WindowFrameOpenIconDefault,
  WindowFrameOpenIconLight,
  WindowFrameOpenIconRegular,
  WindowFrameOpenIconThin,
  WindowMaximizeIconDefault,
  WindowMaximizeIconLight,
  WindowMaximizeIconRegular,
  WindowMaximizeIconThin,
  WindowMinimizeIconLight,
  WindowMinimizeIconRegular,
  WindowMinimizeIconThin,
  WindowRestoreIconDefault,
  WindowRestoreIconLight,
  WindowRestoreIconRegular,
  WindowRestoreIconThin,
  WindsockIconDefault,
  WindsockIconLight,
  WindsockIconRegular,
  WindsockIconThin,
  WineBottleIconDefault,
  WineBottleIconLight,
  WineBottleIconRegular,
  WineBottleIconThin,
  WineGlassIconDefault,
  WineGlassIconLight,
  WineGlassIconRegular,
  WineGlassIconThin,
  WineGlassAltIconLight,
  WineGlassAltIconRegular,
  WineGlassAltIconThin,
  WirelessIconDefault,
  WirelessIconLight,
  WirelessIconRegular,
  WirelessIconThin,
  WormIconDefault,
  WormIconLight,
  WormIconRegular,
  WormIconThin,
  WreathIconDefault,
  WreathIconLight,
  WreathIconRegular,
  WreathIconThin,
  WreathLaurelIconDefault,
  WreathLaurelIconLight,
  WreathLaurelIconRegular,
  WreathLaurelIconThin,
  WrenchIconDefault,
  WrenchIconLight,
  WrenchIconRegular,
  WrenchIconThin,
  WrenchSimpleIconDefault,
  WrenchSimpleIconLight,
  WrenchSimpleIconRegular,
  WrenchSimpleIconThin,
} from "../../../icons/static/duotone/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WVariants = {
  "light": WIconLight,
  "regular": WIconRegular,
  "thin": WIconThin,
};

export const WIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WVariants[variant as keyof typeof WVariants]
      ?? WVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WIcon instead. */
export { WIcon as W };

const WaffleVariants = {
  "default": WaffleIconDefault,
  "light": WaffleIconLight,
  "regular": WaffleIconRegular,
  "thin": WaffleIconThin,
};

export const WaffleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaffleVariants[variant as keyof typeof WaffleVariants]
      ?? WaffleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaffleIcon instead. */
export { WaffleIcon as Waffle };

const WagonCoveredVariants = {
  "default": WagonCoveredIconDefault,
  "light": WagonCoveredIconLight,
  "regular": WagonCoveredIconRegular,
  "thin": WagonCoveredIconThin,
};

export const WagonCoveredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WagonCoveredVariants[variant as keyof typeof WagonCoveredVariants]
      ?? WagonCoveredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WagonCoveredIcon instead. */
export { WagonCoveredIcon as WagonCovered };

const WalkerVariants = {
  "default": WalkerIconDefault,
  "light": WalkerIconLight,
  "regular": WalkerIconRegular,
  "thin": WalkerIconThin,
};

export const WalkerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WalkerVariants[variant as keyof typeof WalkerVariants]
      ?? WalkerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WalkerIcon instead. */
export { WalkerIcon as Walker };

const WalkieTalkieVariants = {
  "default": WalkieTalkieIconDefault,
  "light": WalkieTalkieIconLight,
  "regular": WalkieTalkieIconRegular,
  "thin": WalkieTalkieIconThin,
};

export const WalkieTalkieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WalkieTalkieVariants[variant as keyof typeof WalkieTalkieVariants]
      ?? WalkieTalkieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WalkieTalkieIcon instead. */
export { WalkieTalkieIcon as WalkieTalkie };

const WalletVariants = {
  "default": WalletIconDefault,
  "light": WalletIconLight,
  "regular": WalletIconRegular,
  "thin": WalletIconThin,
};

export const WalletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WalletVariants[variant as keyof typeof WalletVariants]
      ?? WalletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WalletIcon instead. */
export { WalletIcon as Wallet };

const WandVariants = {
  "default": WandIconDefault,
  "light": WandIconLight,
  "regular": WandIconRegular,
  "thin": WandIconThin,
};

export const WandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WandVariants[variant as keyof typeof WandVariants]
      ?? WandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WandIcon instead. */
export { WandIcon as Wand };

const WandSparklesVariants = {
  "default": WandSparklesIconDefault,
  "light": WandSparklesIconLight,
  "regular": WandSparklesIconRegular,
  "thin": WandSparklesIconThin,
};

export const WandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WandSparklesVariants[variant as keyof typeof WandSparklesVariants]
      ?? WandSparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WandSparklesIcon instead. */
export { WandSparklesIcon as WandSparkles };

const WardrobeVariants = {
  "default": WardrobeIconDefault,
  "light": WardrobeIconLight,
  "regular": WardrobeIconRegular,
  "thin": WardrobeIconThin,
};

export const WardrobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WardrobeVariants[variant as keyof typeof WardrobeVariants]
      ?? WardrobeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WardrobeIcon instead. */
export { WardrobeIcon as Wardrobe };

const WarehouseVariants = {
  "default": WarehouseIconDefault,
  "light": WarehouseIconLight,
  "regular": WarehouseIconRegular,
  "thin": WarehouseIconThin,
};

export const WarehouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WarehouseVariants[variant as keyof typeof WarehouseVariants]
      ?? WarehouseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WarehouseIcon instead. */
export { WarehouseIcon as Warehouse };

const WarehouseAltVariants = {
  "default": WarehouseAltIconDefault,
  "light": WarehouseAltIconLight,
  "regular": WarehouseAltIconRegular,
  "thin": WarehouseAltIconThin,
};

export const WarehouseAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WarehouseAltVariants[variant as keyof typeof WarehouseAltVariants]
      ?? WarehouseAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WarehouseAltIcon instead. */
export { WarehouseAltIcon as WarehouseAlt };

const WasherVariants = {
  "default": WasherIconDefault,
  "light": WasherIconLight,
  "regular": WasherIconRegular,
  "thin": WasherIconThin,
};

export const WasherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WasherVariants[variant as keyof typeof WasherVariants]
      ?? WasherVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WasherIcon instead. */
export { WasherIcon as Washer };

const WatchVariants = {
  "default": WatchIconDefault,
  "light": WatchIconLight,
  "regular": WatchIconRegular,
  "thin": WatchIconThin,
};

export const WatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WatchVariants[variant as keyof typeof WatchVariants]
      ?? WatchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WatchIcon instead. */
export { WatchIcon as Watch };

const WatchAppleVariants = {
  "default": WatchAppleIconDefault,
  "light": WatchAppleIconLight,
  "regular": WatchAppleIconRegular,
  "thin": WatchAppleIconThin,
};

export const WatchAppleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WatchAppleVariants[variant as keyof typeof WatchAppleVariants]
      ?? WatchAppleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WatchAppleIcon instead. */
export { WatchAppleIcon as WatchApple };

const WatchCalculatorVariants = {
  "default": WatchCalculatorIconDefault,
  "light": WatchCalculatorIconLight,
  "regular": WatchCalculatorIconRegular,
  "thin": WatchCalculatorIconThin,
};

export const WatchCalculatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WatchCalculatorVariants[variant as keyof typeof WatchCalculatorVariants]
      ?? WatchCalculatorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WatchCalculatorIcon instead. */
export { WatchCalculatorIcon as WatchCalculator };

const WatchFitnessVariants = {
  "default": WatchFitnessIconDefault,
  "light": WatchFitnessIconLight,
  "regular": WatchFitnessIconRegular,
  "thin": WatchFitnessIconThin,
};

export const WatchFitnessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WatchFitnessVariants[variant as keyof typeof WatchFitnessVariants]
      ?? WatchFitnessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WatchFitnessIcon instead. */
export { WatchFitnessIcon as WatchFitness };

const WatchSmartVariants = {
  "default": WatchSmartIconDefault,
  "light": WatchSmartIconLight,
  "regular": WatchSmartIconRegular,
  "thin": WatchSmartIconThin,
};

export const WatchSmartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WatchSmartVariants[variant as keyof typeof WatchSmartVariants]
      ?? WatchSmartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WatchSmartIcon instead. */
export { WatchSmartIcon as WatchSmart };

const WaterVariants = {
  "default": WaterIconDefault,
  "light": WaterIconLight,
  "regular": WaterIconRegular,
  "thin": WaterIconThin,
};

export const WaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaterVariants[variant as keyof typeof WaterVariants]
      ?? WaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaterIcon instead. */
export { WaterIcon as Water };

const WaterArrowDownVariants = {
  "default": WaterArrowDownIconDefault,
  "light": WaterArrowDownIconLight,
  "regular": WaterArrowDownIconRegular,
  "thin": WaterArrowDownIconThin,
};

export const WaterArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaterArrowDownVariants[variant as keyof typeof WaterArrowDownVariants]
      ?? WaterArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaterArrowDownIcon instead. */
export { WaterArrowDownIcon as WaterArrowDown };

const WaterArrowUpVariants = {
  "default": WaterArrowUpIconDefault,
  "light": WaterArrowUpIconLight,
  "regular": WaterArrowUpIconRegular,
  "thin": WaterArrowUpIconThin,
};

export const WaterArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaterArrowUpVariants[variant as keyof typeof WaterArrowUpVariants]
      ?? WaterArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaterArrowUpIcon instead. */
export { WaterArrowUpIcon as WaterArrowUp };

const WaterTempVariants = {
  "default": WaterTempIconDefault,
  "light": WaterTempIconLight,
  "regular": WaterTempIconRegular,
  "thin": WaterTempIconThin,
};

export const WaterTempIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaterTempVariants[variant as keyof typeof WaterTempVariants]
      ?? WaterTempVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaterTempIcon instead. */
export { WaterTempIcon as WaterTemp };

const WatermelonSliceVariants = {
  "default": WatermelonSliceIconDefault,
  "light": WatermelonSliceIconLight,
  "regular": WatermelonSliceIconRegular,
  "thin": WatermelonSliceIconThin,
};

export const WatermelonSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WatermelonSliceVariants[variant as keyof typeof WatermelonSliceVariants]
      ?? WatermelonSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WatermelonSliceIcon instead. */
export { WatermelonSliceIcon as WatermelonSlice };

const WaveVariants = {
  "default": WaveIconDefault,
  "light": WaveIconLight,
  "regular": WaveIconRegular,
  "thin": WaveIconThin,
};

export const WaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaveVariants[variant as keyof typeof WaveVariants]
      ?? WaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaveIcon instead. */
export { WaveIcon as Wave };

const WaveSineVariants = {
  "light": WaveSineIconLight,
  "regular": WaveSineIconRegular,
  "thin": WaveSineIconThin,
};

export const WaveSineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaveSineVariants[variant as keyof typeof WaveSineVariants]
      ?? WaveSineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaveSineIcon instead. */
export { WaveSineIcon as WaveSine };

const WaveSquareVariants = {
  "light": WaveSquareIconLight,
  "regular": WaveSquareIconRegular,
  "thin": WaveSquareIconThin,
};

export const WaveSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaveSquareVariants[variant as keyof typeof WaveSquareVariants]
      ?? WaveSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaveSquareIcon instead. */
export { WaveSquareIcon as WaveSquare };

const WaveTriangleVariants = {
  "light": WaveTriangleIconLight,
  "regular": WaveTriangleIconRegular,
  "thin": WaveTriangleIconThin,
};

export const WaveTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaveTriangleVariants[variant as keyof typeof WaveTriangleVariants]
      ?? WaveTriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaveTriangleIcon instead. */
export { WaveTriangleIcon as WaveTriangle };

const WaveformVariants = {
  "light": WaveformIconLight,
  "regular": WaveformIconRegular,
  "thin": WaveformIconThin,
};

export const WaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaveformVariants[variant as keyof typeof WaveformVariants]
      ?? WaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaveformIcon instead. */
export { WaveformIcon as Waveform };

const WaveformLinesVariants = {
  "default": WaveformLinesIconDefault,
  "light": WaveformLinesIconLight,
  "regular": WaveformLinesIconRegular,
  "thin": WaveformLinesIconThin,
};

export const WaveformLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaveformLinesVariants[variant as keyof typeof WaveformLinesVariants]
      ?? WaveformLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaveformLinesIcon instead. */
export { WaveformLinesIcon as WaveformLines };

const WavesSineVariants = {
  "default": WavesSineIconDefault,
  "light": WavesSineIconLight,
  "regular": WavesSineIconRegular,
  "thin": WavesSineIconThin,
};

export const WavesSineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WavesSineVariants[variant as keyof typeof WavesSineVariants]
      ?? WavesSineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WavesSineIcon instead. */
export { WavesSineIcon as WavesSine };

const WebAwesomeVariants = {
  "default": WebAwesomeIconDefault,
  "light": WebAwesomeIconLight,
  "regular": WebAwesomeIconRegular,
  "thin": WebAwesomeIconThin,
};

export const WebAwesomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WebAwesomeVariants[variant as keyof typeof WebAwesomeVariants]
      ?? WebAwesomeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WebAwesomeIcon instead. */
export { WebAwesomeIcon as WebAwesome };

const WebhookVariants = {
  "default": WebhookIconDefault,
  "light": WebhookIconLight,
  "regular": WebhookIconRegular,
  "thin": WebhookIconThin,
};

export const WebhookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WebhookVariants[variant as keyof typeof WebhookVariants]
      ?? WebhookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WebhookIcon instead. */
export { WebhookIcon as Webhook };

const WeightVariants = {
  "default": WeightIconDefault,
  "light": WeightIconLight,
  "regular": WeightIconRegular,
  "thin": WeightIconThin,
};

export const WeightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WeightVariants[variant as keyof typeof WeightVariants]
      ?? WeightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WeightIcon instead. */
export { WeightIcon as Weight };

const WeightHangingVariants = {
  "default": WeightHangingIconDefault,
  "light": WeightHangingIconLight,
  "regular": WeightHangingIconRegular,
  "thin": WeightHangingIconThin,
};

export const WeightHangingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WeightHangingVariants[variant as keyof typeof WeightHangingVariants]
      ?? WeightHangingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WeightHangingIcon instead. */
export { WeightHangingIcon as WeightHanging };

const WhaleVariants = {
  "default": WhaleIconDefault,
  "light": WhaleIconLight,
  "regular": WhaleIconRegular,
  "thin": WhaleIconThin,
};

export const WhaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WhaleVariants[variant as keyof typeof WhaleVariants]
      ?? WhaleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WhaleIcon instead. */
export { WhaleIcon as Whale };

const WheatVariants = {
  "default": WheatIconDefault,
  "light": WheatIconLight,
  "regular": WheatIconRegular,
  "thin": WheatIconThin,
};

export const WheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheatVariants[variant as keyof typeof WheatVariants]
      ?? WheatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheatIcon instead. */
export { WheatIcon as Wheat };

const WheatAltVariants = {
  "default": WheatAltIconDefault,
  "light": WheatAltIconLight,
  "regular": WheatAltIconRegular,
  "thin": WheatAltIconThin,
};

export const WheatAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheatAltVariants[variant as keyof typeof WheatAltVariants]
      ?? WheatAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheatAltIcon instead. */
export { WheatAltIcon as WheatAlt };

const WheatAwnCircleExclamationVariants = {
  "default": WheatAwnCircleExclamationIconDefault,
  "light": WheatAwnCircleExclamationIconLight,
  "regular": WheatAwnCircleExclamationIconRegular,
  "thin": WheatAwnCircleExclamationIconThin,
};

export const WheatAwnCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheatAwnCircleExclamationVariants[variant as keyof typeof WheatAwnCircleExclamationVariants]
      ?? WheatAwnCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheatAwnCircleExclamationIcon instead. */
export { WheatAwnCircleExclamationIcon as WheatAwnCircleExclamation };

const WheatAwnSlashVariants = {
  "default": WheatAwnSlashIconDefault,
  "light": WheatAwnSlashIconLight,
  "regular": WheatAwnSlashIconRegular,
  "thin": WheatAwnSlashIconThin,
};

export const WheatAwnSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheatAwnSlashVariants[variant as keyof typeof WheatAwnSlashVariants]
      ?? WheatAwnSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheatAwnSlashIcon instead. */
export { WheatAwnSlashIcon as WheatAwnSlash };

const WheatSlashVariants = {
  "default": WheatSlashIconDefault,
  "light": WheatSlashIconLight,
  "regular": WheatSlashIconRegular,
  "thin": WheatSlashIconThin,
};

export const WheatSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheatSlashVariants[variant as keyof typeof WheatSlashVariants]
      ?? WheatSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheatSlashIcon instead. */
export { WheatSlashIcon as WheatSlash };

const WheelchairVariants = {
  "default": WheelchairIconDefault,
  "light": WheelchairIconLight,
  "regular": WheelchairIconRegular,
  "thin": WheelchairIconThin,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WheelchairAltVariants = {
  "default": WheelchairAltIconDefault,
  "light": WheelchairAltIconLight,
  "regular": WheelchairAltIconRegular,
  "thin": WheelchairAltIconThin,
};

export const WheelchairAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairAltVariants[variant as keyof typeof WheelchairAltVariants]
      ?? WheelchairAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairAltIcon instead. */
export { WheelchairAltIcon as WheelchairAlt };

const WhistleVariants = {
  "default": WhistleIconDefault,
  "light": WhistleIconLight,
  "regular": WhistleIconRegular,
  "thin": WhistleIconThin,
};

export const WhistleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WhistleVariants[variant as keyof typeof WhistleVariants]
      ?? WhistleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WhistleIcon instead. */
export { WhistleIcon as Whistle };

const WifiVariants = {
  "default": WifiIconDefault,
  "light": WifiIconLight,
  "regular": WifiIconRegular,
  "thin": WifiIconThin,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const Wifi1Variants = {
  "default": Wifi1IconDefault,
  "light": Wifi1IconLight,
  "regular": Wifi1IconRegular,
  "thin": Wifi1IconThin,
};

export const Wifi1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Wifi1Variants[variant as keyof typeof Wifi1Variants]
      ?? Wifi1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Wifi1Icon instead. */
export { Wifi1Icon as Wifi1 };

const Wifi2Variants = {
  "default": Wifi2IconDefault,
  "light": Wifi2IconLight,
  "regular": Wifi2IconRegular,
  "thin": Wifi2IconThin,
};

export const Wifi2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Wifi2Variants[variant as keyof typeof Wifi2Variants]
      ?? Wifi2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Wifi2Icon instead. */
export { Wifi2Icon as Wifi2 };

const WifiExclamationVariants = {
  "default": WifiExclamationIconDefault,
  "light": WifiExclamationIconLight,
  "regular": WifiExclamationIconRegular,
  "thin": WifiExclamationIconThin,
};

export const WifiExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiExclamationVariants[variant as keyof typeof WifiExclamationVariants]
      ?? WifiExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiExclamationIcon instead. */
export { WifiExclamationIcon as WifiExclamation };

const WifiSlashVariants = {
  "default": WifiSlashIconDefault,
  "light": WifiSlashIconLight,
  "regular": WifiSlashIconRegular,
  "thin": WifiSlashIconThin,
};

export const WifiSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiSlashVariants[variant as keyof typeof WifiSlashVariants]
      ?? WifiSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiSlashIcon instead. */
export { WifiSlashIcon as WifiSlash };

const WindVariants = {
  "default": WindIconDefault,
  "light": WindIconLight,
  "regular": WindIconRegular,
  "thin": WindIconThin,
};

export const WindIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindVariants[variant as keyof typeof WindVariants]
      ?? WindVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindIcon instead. */
export { WindIcon as Wind };

const WindCircleExclamationVariants = {
  "default": WindCircleExclamationIconDefault,
  "light": WindCircleExclamationIconLight,
  "regular": WindCircleExclamationIconRegular,
  "thin": WindCircleExclamationIconThin,
};

export const WindCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindCircleExclamationVariants[variant as keyof typeof WindCircleExclamationVariants]
      ?? WindCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindCircleExclamationIcon instead. */
export { WindCircleExclamationIcon as WindCircleExclamation };

const WindTurbineVariants = {
  "default": WindTurbineIconDefault,
  "light": WindTurbineIconLight,
  "regular": WindTurbineIconRegular,
  "thin": WindTurbineIconThin,
};

export const WindTurbineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindTurbineVariants[variant as keyof typeof WindTurbineVariants]
      ?? WindTurbineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindTurbineIcon instead. */
export { WindTurbineIcon as WindTurbine };

const WindowVariants = {
  "default": WindowIconDefault,
  "light": WindowIconLight,
  "regular": WindowIconRegular,
  "thin": WindowIconThin,
};

export const WindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowVariants[variant as keyof typeof WindowVariants]
      ?? WindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowIcon instead. */
export { WindowIcon as Window };

const WindowAltVariants = {
  "default": WindowAltIconDefault,
  "light": WindowAltIconLight,
  "regular": WindowAltIconRegular,
  "thin": WindowAltIconThin,
};

export const WindowAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowAltVariants[variant as keyof typeof WindowAltVariants]
      ?? WindowAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowAltIcon instead. */
export { WindowAltIcon as WindowAlt };

const WindowFrameVariants = {
  "default": WindowFrameIconDefault,
  "light": WindowFrameIconLight,
  "regular": WindowFrameIconRegular,
  "thin": WindowFrameIconThin,
};

export const WindowFrameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowFrameVariants[variant as keyof typeof WindowFrameVariants]
      ?? WindowFrameVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowFrameIcon instead. */
export { WindowFrameIcon as WindowFrame };

const WindowFrameOpenVariants = {
  "default": WindowFrameOpenIconDefault,
  "light": WindowFrameOpenIconLight,
  "regular": WindowFrameOpenIconRegular,
  "thin": WindowFrameOpenIconThin,
};

export const WindowFrameOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowFrameOpenVariants[variant as keyof typeof WindowFrameOpenVariants]
      ?? WindowFrameOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowFrameOpenIcon instead. */
export { WindowFrameOpenIcon as WindowFrameOpen };

const WindowMaximizeVariants = {
  "default": WindowMaximizeIconDefault,
  "light": WindowMaximizeIconLight,
  "regular": WindowMaximizeIconRegular,
  "thin": WindowMaximizeIconThin,
};

export const WindowMaximizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowMaximizeVariants[variant as keyof typeof WindowMaximizeVariants]
      ?? WindowMaximizeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowMaximizeIcon instead. */
export { WindowMaximizeIcon as WindowMaximize };

const WindowMinimizeVariants = {
  "light": WindowMinimizeIconLight,
  "regular": WindowMinimizeIconRegular,
  "thin": WindowMinimizeIconThin,
};

export const WindowMinimizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowMinimizeVariants[variant as keyof typeof WindowMinimizeVariants]
      ?? WindowMinimizeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowMinimizeIcon instead. */
export { WindowMinimizeIcon as WindowMinimize };

const WindowRestoreVariants = {
  "default": WindowRestoreIconDefault,
  "light": WindowRestoreIconLight,
  "regular": WindowRestoreIconRegular,
  "thin": WindowRestoreIconThin,
};

export const WindowRestoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindowRestoreVariants[variant as keyof typeof WindowRestoreVariants]
      ?? WindowRestoreVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindowRestoreIcon instead. */
export { WindowRestoreIcon as WindowRestore };

const WindsockVariants = {
  "default": WindsockIconDefault,
  "light": WindsockIconLight,
  "regular": WindsockIconRegular,
  "thin": WindsockIconThin,
};

export const WindsockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindsockVariants[variant as keyof typeof WindsockVariants]
      ?? WindsockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindsockIcon instead. */
export { WindsockIcon as Windsock };

const WineBottleVariants = {
  "default": WineBottleIconDefault,
  "light": WineBottleIconLight,
  "regular": WineBottleIconRegular,
  "thin": WineBottleIconThin,
};

export const WineBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WineBottleVariants[variant as keyof typeof WineBottleVariants]
      ?? WineBottleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WineBottleIcon instead. */
export { WineBottleIcon as WineBottle };

const WineGlassVariants = {
  "default": WineGlassIconDefault,
  "light": WineGlassIconLight,
  "regular": WineGlassIconRegular,
  "thin": WineGlassIconThin,
};

export const WineGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WineGlassVariants[variant as keyof typeof WineGlassVariants]
      ?? WineGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WineGlassIcon instead. */
export { WineGlassIcon as WineGlass };

const WineGlassAltVariants = {
  "light": WineGlassAltIconLight,
  "regular": WineGlassAltIconRegular,
  "thin": WineGlassAltIconThin,
};

export const WineGlassAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WineGlassAltVariants[variant as keyof typeof WineGlassAltVariants]
      ?? WineGlassAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WineGlassAltIcon instead. */
export { WineGlassAltIcon as WineGlassAlt };

const WirelessVariants = {
  "default": WirelessIconDefault,
  "light": WirelessIconLight,
  "regular": WirelessIconRegular,
  "thin": WirelessIconThin,
};

export const WirelessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WirelessVariants[variant as keyof typeof WirelessVariants]
      ?? WirelessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WirelessIcon instead. */
export { WirelessIcon as Wireless };

const WormVariants = {
  "default": WormIconDefault,
  "light": WormIconLight,
  "regular": WormIconRegular,
  "thin": WormIconThin,
};

export const WormIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WormVariants[variant as keyof typeof WormVariants]
      ?? WormVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WormIcon instead. */
export { WormIcon as Worm };

const WreathVariants = {
  "default": WreathIconDefault,
  "light": WreathIconLight,
  "regular": WreathIconRegular,
  "thin": WreathIconThin,
};

export const WreathIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WreathVariants[variant as keyof typeof WreathVariants]
      ?? WreathVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WreathIcon instead. */
export { WreathIcon as Wreath };

const WreathLaurelVariants = {
  "default": WreathLaurelIconDefault,
  "light": WreathLaurelIconLight,
  "regular": WreathLaurelIconRegular,
  "thin": WreathLaurelIconThin,
};

export const WreathLaurelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WreathLaurelVariants[variant as keyof typeof WreathLaurelVariants]
      ?? WreathLaurelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WreathLaurelIcon instead. */
export { WreathLaurelIcon as WreathLaurel };

const WrenchVariants = {
  "default": WrenchIconDefault,
  "light": WrenchIconLight,
  "regular": WrenchIconRegular,
  "thin": WrenchIconThin,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };

const WrenchSimpleVariants = {
  "default": WrenchSimpleIconDefault,
  "light": WrenchSimpleIconLight,
  "regular": WrenchSimpleIconRegular,
  "thin": WrenchSimpleIconThin,
};

export const WrenchSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchSimpleVariants[variant as keyof typeof WrenchSimpleVariants]
      ?? WrenchSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchSimpleIcon instead. */
export { WrenchSimpleIcon as WrenchSimple };

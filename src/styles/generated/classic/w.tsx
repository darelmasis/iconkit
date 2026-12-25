import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WIconLight,
  WIconRegular,
  WIconSolid,
  WIconThin,
  WaffleIconLight,
  WaffleIconRegular,
  WaffleIconSolid,
  WaffleIconThin,
  WagonCoveredIconLight,
  WagonCoveredIconRegular,
  WagonCoveredIconSolid,
  WagonCoveredIconThin,
  WalkerIconLight,
  WalkerIconRegular,
  WalkerIconSolid,
  WalkerIconThin,
  WalkieTalkieIconLight,
  WalkieTalkieIconRegular,
  WalkieTalkieIconSolid,
  WalkieTalkieIconThin,
  WalletIconLight,
  WalletIconRegular,
  WalletIconSolid,
  WalletIconThin,
  WandIconLight,
  WandIconRegular,
  WandIconSolid,
  WandIconThin,
  WandSparklesIconLight,
  WandSparklesIconRegular,
  WandSparklesIconSolid,
  WandSparklesIconThin,
  WardrobeIconLight,
  WardrobeIconRegular,
  WardrobeIconSolid,
  WardrobeIconThin,
  WarehouseIconLight,
  WarehouseIconRegular,
  WarehouseIconSolid,
  WarehouseIconThin,
  WarehouseAltIconLight,
  WarehouseAltIconRegular,
  WarehouseAltIconSolid,
  WarehouseAltIconThin,
  WasherIconLight,
  WasherIconRegular,
  WasherIconSolid,
  WasherIconThin,
  WatchIconLight,
  WatchIconRegular,
  WatchIconSolid,
  WatchIconThin,
  WatchAppleIconLight,
  WatchAppleIconRegular,
  WatchAppleIconSolid,
  WatchAppleIconThin,
  WatchCalculatorIconLight,
  WatchCalculatorIconRegular,
  WatchCalculatorIconSolid,
  WatchCalculatorIconThin,
  WatchFitnessIconLight,
  WatchFitnessIconRegular,
  WatchFitnessIconSolid,
  WatchFitnessIconThin,
  WatchSmartIconLight,
  WatchSmartIconRegular,
  WatchSmartIconSolid,
  WatchSmartIconThin,
  WaterIconLight,
  WaterIconRegular,
  WaterIconSolid,
  WaterIconThin,
  WaterArrowDownIconLight,
  WaterArrowDownIconRegular,
  WaterArrowDownIconSolid,
  WaterArrowDownIconThin,
  WaterArrowUpIconLight,
  WaterArrowUpIconRegular,
  WaterArrowUpIconSolid,
  WaterArrowUpIconThin,
  WaterTempIconLight,
  WaterTempIconRegular,
  WaterTempIconSolid,
  WaterTempIconThin,
  WatermelonSliceIconLight,
  WatermelonSliceIconRegular,
  WatermelonSliceIconSolid,
  WatermelonSliceIconThin,
  WaveIconLight,
  WaveIconRegular,
  WaveIconSolid,
  WaveIconThin,
  WaveSineIconLight,
  WaveSineIconRegular,
  WaveSineIconSolid,
  WaveSineIconThin,
  WaveSquareIconLight,
  WaveSquareIconRegular,
  WaveSquareIconSolid,
  WaveSquareIconThin,
  WaveTriangleIconLight,
  WaveTriangleIconRegular,
  WaveTriangleIconSolid,
  WaveTriangleIconThin,
  WaveformIconLight,
  WaveformIconRegular,
  WaveformIconSolid,
  WaveformIconThin,
  WaveformLinesIconLight,
  WaveformLinesIconRegular,
  WaveformLinesIconSolid,
  WaveformLinesIconThin,
  WavesSineIconLight,
  WavesSineIconRegular,
  WavesSineIconSolid,
  WavesSineIconThin,
  WebAwesomeIconLight,
  WebAwesomeIconRegular,
  WebAwesomeIconSolid,
  WebAwesomeIconThin,
  WebhookIconLight,
  WebhookIconRegular,
  WebhookIconSolid,
  WebhookIconThin,
  WeightIconLight,
  WeightIconRegular,
  WeightIconSolid,
  WeightIconThin,
  WeightHangingIconLight,
  WeightHangingIconRegular,
  WeightHangingIconSolid,
  WeightHangingIconThin,
  WhaleIconLight,
  WhaleIconRegular,
  WhaleIconSolid,
  WhaleIconThin,
  WheatIconLight,
  WheatIconRegular,
  WheatIconSolid,
  WheatIconThin,
  WheatAltIconLight,
  WheatAltIconRegular,
  WheatAltIconSolid,
  WheatAltIconThin,
  WheatAwnCircleExclamationIconLight,
  WheatAwnCircleExclamationIconRegular,
  WheatAwnCircleExclamationIconSolid,
  WheatAwnCircleExclamationIconThin,
  WheatAwnSlashIconLight,
  WheatAwnSlashIconRegular,
  WheatAwnSlashIconSolid,
  WheatAwnSlashIconThin,
  WheatSlashIconLight,
  WheatSlashIconRegular,
  WheatSlashIconSolid,
  WheatSlashIconThin,
  WheelchairIconLight,
  WheelchairIconRegular,
  WheelchairIconSolid,
  WheelchairIconThin,
  WheelchairAltIconLight,
  WheelchairAltIconRegular,
  WheelchairAltIconSolid,
  WheelchairAltIconThin,
  WhistleIconLight,
  WhistleIconRegular,
  WhistleIconSolid,
  WhistleIconThin,
  WifiIconLight,
  WifiIconRegular,
  WifiIconSolid,
  WifiIconThin,
  Wifi1IconLight,
  Wifi1IconRegular,
  Wifi1IconSolid,
  Wifi1IconThin,
  Wifi2IconLight,
  Wifi2IconRegular,
  Wifi2IconSolid,
  Wifi2IconThin,
  WifiExclamationIconLight,
  WifiExclamationIconRegular,
  WifiExclamationIconSolid,
  WifiExclamationIconThin,
  WifiSlashIconLight,
  WifiSlashIconRegular,
  WifiSlashIconSolid,
  WifiSlashIconThin,
  WindIconLight,
  WindIconRegular,
  WindIconSolid,
  WindIconThin,
  WindCircleExclamationIconLight,
  WindCircleExclamationIconRegular,
  WindCircleExclamationIconSolid,
  WindCircleExclamationIconThin,
  WindTurbineIconLight,
  WindTurbineIconRegular,
  WindTurbineIconSolid,
  WindTurbineIconThin,
  WindowIconLight,
  WindowIconRegular,
  WindowIconSolid,
  WindowIconThin,
  WindowAltIconLight,
  WindowAltIconRegular,
  WindowAltIconSolid,
  WindowAltIconThin,
  WindowFrameIconLight,
  WindowFrameIconRegular,
  WindowFrameIconSolid,
  WindowFrameIconThin,
  WindowFrameOpenIconLight,
  WindowFrameOpenIconRegular,
  WindowFrameOpenIconSolid,
  WindowFrameOpenIconThin,
  WindowMaximizeIconLight,
  WindowMaximizeIconRegular,
  WindowMaximizeIconSolid,
  WindowMaximizeIconThin,
  WindowMinimizeIconLight,
  WindowMinimizeIconRegular,
  WindowMinimizeIconSolid,
  WindowMinimizeIconThin,
  WindowRestoreIconLight,
  WindowRestoreIconRegular,
  WindowRestoreIconSolid,
  WindowRestoreIconThin,
  WindsockIconLight,
  WindsockIconRegular,
  WindsockIconSolid,
  WindsockIconThin,
  WineBottleIconLight,
  WineBottleIconRegular,
  WineBottleIconSolid,
  WineBottleIconThin,
  WineGlassIconLight,
  WineGlassIconRegular,
  WineGlassIconSolid,
  WineGlassIconThin,
  WineGlassAltIconLight,
  WineGlassAltIconRegular,
  WineGlassAltIconSolid,
  WineGlassAltIconThin,
  WirelessIconLight,
  WirelessIconRegular,
  WirelessIconSolid,
  WirelessIconThin,
  WormIconLight,
  WormIconRegular,
  WormIconSolid,
  WormIconThin,
  WreathIconLight,
  WreathIconRegular,
  WreathIconSolid,
  WreathIconThin,
  WreathLaurelIconLight,
  WreathLaurelIconRegular,
  WreathLaurelIconSolid,
  WreathLaurelIconThin,
  WrenchIconLight,
  WrenchIconRegular,
  WrenchIconSolid,
  WrenchIconThin,
  WrenchSimpleIconLight,
  WrenchSimpleIconRegular,
  WrenchSimpleIconSolid,
  WrenchSimpleIconThin,
} from "../../../icons/static/classic/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WVariants = {
  "light": WIconLight,
  "regular": WIconRegular,
  "solid": WIconSolid,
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
  "light": WaffleIconLight,
  "regular": WaffleIconRegular,
  "solid": WaffleIconSolid,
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
  "light": WagonCoveredIconLight,
  "regular": WagonCoveredIconRegular,
  "solid": WagonCoveredIconSolid,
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
  "light": WalkerIconLight,
  "regular": WalkerIconRegular,
  "solid": WalkerIconSolid,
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
  "light": WalkieTalkieIconLight,
  "regular": WalkieTalkieIconRegular,
  "solid": WalkieTalkieIconSolid,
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
  "light": WalletIconLight,
  "regular": WalletIconRegular,
  "solid": WalletIconSolid,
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
  "light": WandIconLight,
  "regular": WandIconRegular,
  "solid": WandIconSolid,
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
  "light": WandSparklesIconLight,
  "regular": WandSparklesIconRegular,
  "solid": WandSparklesIconSolid,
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
  "light": WardrobeIconLight,
  "regular": WardrobeIconRegular,
  "solid": WardrobeIconSolid,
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
  "light": WarehouseIconLight,
  "regular": WarehouseIconRegular,
  "solid": WarehouseIconSolid,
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
  "light": WarehouseAltIconLight,
  "regular": WarehouseAltIconRegular,
  "solid": WarehouseAltIconSolid,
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
  "light": WasherIconLight,
  "regular": WasherIconRegular,
  "solid": WasherIconSolid,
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
  "light": WatchIconLight,
  "regular": WatchIconRegular,
  "solid": WatchIconSolid,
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
  "light": WatchAppleIconLight,
  "regular": WatchAppleIconRegular,
  "solid": WatchAppleIconSolid,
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
  "light": WatchCalculatorIconLight,
  "regular": WatchCalculatorIconRegular,
  "solid": WatchCalculatorIconSolid,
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
  "light": WatchFitnessIconLight,
  "regular": WatchFitnessIconRegular,
  "solid": WatchFitnessIconSolid,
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
  "light": WatchSmartIconLight,
  "regular": WatchSmartIconRegular,
  "solid": WatchSmartIconSolid,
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
  "light": WaterIconLight,
  "regular": WaterIconRegular,
  "solid": WaterIconSolid,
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
  "light": WaterArrowDownIconLight,
  "regular": WaterArrowDownIconRegular,
  "solid": WaterArrowDownIconSolid,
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
  "light": WaterArrowUpIconLight,
  "regular": WaterArrowUpIconRegular,
  "solid": WaterArrowUpIconSolid,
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
  "light": WaterTempIconLight,
  "regular": WaterTempIconRegular,
  "solid": WaterTempIconSolid,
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
  "light": WatermelonSliceIconLight,
  "regular": WatermelonSliceIconRegular,
  "solid": WatermelonSliceIconSolid,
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
  "light": WaveIconLight,
  "regular": WaveIconRegular,
  "solid": WaveIconSolid,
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
  "solid": WaveSineIconSolid,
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
  "solid": WaveSquareIconSolid,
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
  "solid": WaveTriangleIconSolid,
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
  "solid": WaveformIconSolid,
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
  "light": WaveformLinesIconLight,
  "regular": WaveformLinesIconRegular,
  "solid": WaveformLinesIconSolid,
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
  "light": WavesSineIconLight,
  "regular": WavesSineIconRegular,
  "solid": WavesSineIconSolid,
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
  "light": WebAwesomeIconLight,
  "regular": WebAwesomeIconRegular,
  "solid": WebAwesomeIconSolid,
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
  "light": WebhookIconLight,
  "regular": WebhookIconRegular,
  "solid": WebhookIconSolid,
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
  "light": WeightIconLight,
  "regular": WeightIconRegular,
  "solid": WeightIconSolid,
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
  "light": WeightHangingIconLight,
  "regular": WeightHangingIconRegular,
  "solid": WeightHangingIconSolid,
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
  "light": WhaleIconLight,
  "regular": WhaleIconRegular,
  "solid": WhaleIconSolid,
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
  "light": WheatIconLight,
  "regular": WheatIconRegular,
  "solid": WheatIconSolid,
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
  "light": WheatAltIconLight,
  "regular": WheatAltIconRegular,
  "solid": WheatAltIconSolid,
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
  "light": WheatAwnCircleExclamationIconLight,
  "regular": WheatAwnCircleExclamationIconRegular,
  "solid": WheatAwnCircleExclamationIconSolid,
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
  "light": WheatAwnSlashIconLight,
  "regular": WheatAwnSlashIconRegular,
  "solid": WheatAwnSlashIconSolid,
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
  "light": WheatSlashIconLight,
  "regular": WheatSlashIconRegular,
  "solid": WheatSlashIconSolid,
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
  "light": WheelchairIconLight,
  "regular": WheelchairIconRegular,
  "solid": WheelchairIconSolid,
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
  "light": WheelchairAltIconLight,
  "regular": WheelchairAltIconRegular,
  "solid": WheelchairAltIconSolid,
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
  "light": WhistleIconLight,
  "regular": WhistleIconRegular,
  "solid": WhistleIconSolid,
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
  "light": WifiIconLight,
  "regular": WifiIconRegular,
  "solid": WifiIconSolid,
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
  "light": Wifi1IconLight,
  "regular": Wifi1IconRegular,
  "solid": Wifi1IconSolid,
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
  "light": Wifi2IconLight,
  "regular": Wifi2IconRegular,
  "solid": Wifi2IconSolid,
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
  "light": WifiExclamationIconLight,
  "regular": WifiExclamationIconRegular,
  "solid": WifiExclamationIconSolid,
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
  "light": WifiSlashIconLight,
  "regular": WifiSlashIconRegular,
  "solid": WifiSlashIconSolid,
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
  "light": WindIconLight,
  "regular": WindIconRegular,
  "solid": WindIconSolid,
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
  "light": WindCircleExclamationIconLight,
  "regular": WindCircleExclamationIconRegular,
  "solid": WindCircleExclamationIconSolid,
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
  "light": WindTurbineIconLight,
  "regular": WindTurbineIconRegular,
  "solid": WindTurbineIconSolid,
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
  "light": WindowIconLight,
  "regular": WindowIconRegular,
  "solid": WindowIconSolid,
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
  "light": WindowAltIconLight,
  "regular": WindowAltIconRegular,
  "solid": WindowAltIconSolid,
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
  "light": WindowFrameIconLight,
  "regular": WindowFrameIconRegular,
  "solid": WindowFrameIconSolid,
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
  "light": WindowFrameOpenIconLight,
  "regular": WindowFrameOpenIconRegular,
  "solid": WindowFrameOpenIconSolid,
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
  "light": WindowMaximizeIconLight,
  "regular": WindowMaximizeIconRegular,
  "solid": WindowMaximizeIconSolid,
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
  "solid": WindowMinimizeIconSolid,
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
  "light": WindowRestoreIconLight,
  "regular": WindowRestoreIconRegular,
  "solid": WindowRestoreIconSolid,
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
  "light": WindsockIconLight,
  "regular": WindsockIconRegular,
  "solid": WindsockIconSolid,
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
  "light": WineBottleIconLight,
  "regular": WineBottleIconRegular,
  "solid": WineBottleIconSolid,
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
  "light": WineGlassIconLight,
  "regular": WineGlassIconRegular,
  "solid": WineGlassIconSolid,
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
  "solid": WineGlassAltIconSolid,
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
  "light": WirelessIconLight,
  "regular": WirelessIconRegular,
  "solid": WirelessIconSolid,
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
  "light": WormIconLight,
  "regular": WormIconRegular,
  "solid": WormIconSolid,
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
  "light": WreathIconLight,
  "regular": WreathIconRegular,
  "solid": WreathIconSolid,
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
  "light": WreathLaurelIconLight,
  "regular": WreathLaurelIconRegular,
  "solid": WreathLaurelIconSolid,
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
  "light": WrenchIconLight,
  "regular": WrenchIconRegular,
  "solid": WrenchIconSolid,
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
  "light": WrenchSimpleIconLight,
  "regular": WrenchSimpleIconRegular,
  "solid": WrenchSimpleIconSolid,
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

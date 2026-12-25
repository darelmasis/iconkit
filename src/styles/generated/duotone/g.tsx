import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GIconLight,
  GIconRegular,
  GIconThin,
  GalaxyIconDefault,
  GalaxyIconLight,
  GalaxyIconRegular,
  GalaxyIconThin,
  GalleryThumbnailsIconDefault,
  GalleryThumbnailsIconLight,
  GalleryThumbnailsIconRegular,
  GalleryThumbnailsIconThin,
  GameBoardIconDefault,
  GameBoardIconLight,
  GameBoardIconRegular,
  GameBoardIconThin,
  GameBoardAltIconDefault,
  GameBoardAltIconLight,
  GameBoardAltIconRegular,
  GameBoardAltIconThin,
  GameConsoleHandheldIconDefault,
  GameConsoleHandheldIconLight,
  GameConsoleHandheldIconRegular,
  GameConsoleHandheldIconThin,
  GameConsoleHandheldCrankIconDefault,
  GameConsoleHandheldCrankIconLight,
  GameConsoleHandheldCrankIconRegular,
  GameConsoleHandheldCrankIconThin,
  GamepadIconDefault,
  GamepadIconLight,
  GamepadIconRegular,
  GamepadIconThin,
  GamepadAltIconDefault,
  GamepadAltIconLight,
  GamepadAltIconRegular,
  GamepadAltIconThin,
  GarageIconDefault,
  GarageIconLight,
  GarageIconRegular,
  GarageIconThin,
  GarageCarIconDefault,
  GarageCarIconLight,
  GarageCarIconRegular,
  GarageCarIconThin,
  GarageEmptyIconDefault,
  GarageEmptyIconLight,
  GarageEmptyIconRegular,
  GarageEmptyIconThin,
  GarageOpenIconDefault,
  GarageOpenIconLight,
  GarageOpenIconRegular,
  GarageOpenIconThin,
  GarlicIconDefault,
  GarlicIconLight,
  GarlicIconRegular,
  GarlicIconThin,
  GasPumpIconDefault,
  GasPumpIconLight,
  GasPumpIconRegular,
  GasPumpIconThin,
  GasPumpLeftIconDefault,
  GasPumpLeftIconLight,
  GasPumpLeftIconRegular,
  GasPumpLeftIconThin,
  GasPumpRightIconDefault,
  GasPumpRightIconLight,
  GasPumpRightIconRegular,
  GasPumpRightIconThin,
  GasPumpSlashIconDefault,
  GasPumpSlashIconLight,
  GasPumpSlashIconRegular,
  GasPumpSlashIconThin,
  GaugeCircleBoltIconDefault,
  GaugeCircleBoltIconLight,
  GaugeCircleBoltIconRegular,
  GaugeCircleBoltIconThin,
  GaugeCircleMinusIconDefault,
  GaugeCircleMinusIconLight,
  GaugeCircleMinusIconRegular,
  GaugeCircleMinusIconThin,
  GaugeCirclePlusIconDefault,
  GaugeCirclePlusIconLight,
  GaugeCirclePlusIconRegular,
  GaugeCirclePlusIconThin,
  GaugeHighIconDefault,
  GaugeHighIconLight,
  GaugeHighIconRegular,
  GaugeHighIconThin,
  GaugeLowIconDefault,
  GaugeLowIconLight,
  GaugeLowIconRegular,
  GaugeLowIconThin,
  GaugeMaxIconDefault,
  GaugeMaxIconLight,
  GaugeMaxIconRegular,
  GaugeMaxIconThin,
  GaugeMinIconDefault,
  GaugeMinIconLight,
  GaugeMinIconRegular,
  GaugeMinIconThin,
  GaugeSimpleIconDefault,
  GaugeSimpleIconLight,
  GaugeSimpleIconRegular,
  GaugeSimpleIconThin,
  GaugeSimpleHighIconDefault,
  GaugeSimpleHighIconLight,
  GaugeSimpleHighIconRegular,
  GaugeSimpleHighIconThin,
  GaugeSimpleLowIconDefault,
  GaugeSimpleLowIconLight,
  GaugeSimpleLowIconRegular,
  GaugeSimpleLowIconThin,
  GaugeSimpleMaxIconDefault,
  GaugeSimpleMaxIconLight,
  GaugeSimpleMaxIconRegular,
  GaugeSimpleMaxIconThin,
  GaugeSimpleMinIconDefault,
  GaugeSimpleMinIconLight,
  GaugeSimpleMinIconRegular,
  GaugeSimpleMinIconThin,
  GavelIconDefault,
  GavelIconLight,
  GavelIconRegular,
  GavelIconThin,
  GbpIconDefault,
  GbpIconLight,
  GbpIconRegular,
  GbpIconThin,
  GearApiIconDefault,
  GearApiIconLight,
  GearApiIconRegular,
  GearApiIconThin,
  GearCodeIconDefault,
  GearCodeIconLight,
  GearCodeIconRegular,
  GearCodeIconThin,
  GearComplexIconDefault,
  GearComplexIconLight,
  GearComplexIconRegular,
  GearComplexIconThin,
  GearComplexApiIconDefault,
  GearComplexApiIconLight,
  GearComplexApiIconRegular,
  GearComplexApiIconThin,
  GearComplexCodeIconDefault,
  GearComplexCodeIconLight,
  GearComplexCodeIconRegular,
  GearComplexCodeIconThin,
  GemIconDefault,
  GemIconLight,
  GemIconRegular,
  GemIconThin,
  GeminiIconLight,
  GeminiIconRegular,
  GeminiIconThin,
  GenderlessIconDefault,
  GenderlessIconLight,
  GenderlessIconRegular,
  GenderlessIconThin,
  GhostIconDefault,
  GhostIconLight,
  GhostIconRegular,
  GhostIconThin,
  GifIconDefault,
  GifIconLight,
  GifIconRegular,
  GifIconThin,
  GiftIconDefault,
  GiftIconLight,
  GiftIconRegular,
  GiftIconThin,
  GiftCardIconDefault,
  GiftCardIconLight,
  GiftCardIconRegular,
  GiftCardIconThin,
  GiftsIconDefault,
  GiftsIconLight,
  GiftsIconRegular,
  GiftsIconThin,
  GingerbreadManIconDefault,
  GingerbreadManIconLight,
  GingerbreadManIconRegular,
  GingerbreadManIconThin,
  GlassIconDefault,
  GlassIconLight,
  GlassIconRegular,
  GlassIconThin,
  GlassCitrusIconDefault,
  GlassCitrusIconLight,
  GlassCitrusIconRegular,
  GlassCitrusIconThin,
  GlassEmptyIconLight,
  GlassEmptyIconRegular,
  GlassEmptyIconThin,
  GlassHalfIconDefault,
  GlassHalfIconLight,
  GlassHalfIconRegular,
  GlassHalfIconThin,
  GlassMartiniIconLight,
  GlassMartiniIconRegular,
  GlassMartiniIconThin,
  GlassMartiniAltIconDefault,
  GlassMartiniAltIconLight,
  GlassMartiniAltIconRegular,
  GlassMartiniAltIconThin,
  GlassWaterIconDefault,
  GlassWaterIconLight,
  GlassWaterIconRegular,
  GlassWaterIconThin,
  GlassWaterDropletIconDefault,
  GlassWaterDropletIconLight,
  GlassWaterDropletIconRegular,
  GlassWaterDropletIconThin,
  GlassWhiskeyIconDefault,
  GlassWhiskeyIconLight,
  GlassWhiskeyIconRegular,
  GlassWhiskeyIconThin,
  GlassWhiskeyRocksIconDefault,
  GlassWhiskeyRocksIconLight,
  GlassWhiskeyRocksIconRegular,
  GlassWhiskeyRocksIconThin,
  GlassesIconDefault,
  GlassesIconLight,
  GlassesIconRegular,
  GlassesIconThin,
  GlassesAltIconDefault,
  GlassesAltIconLight,
  GlassesAltIconRegular,
  GlassesAltIconThin,
  GlobeIconDefault,
  GlobeIconLight,
  GlobeIconRegular,
  GlobeIconThin,
  GlobePointerIconDefault,
  GlobePointerIconLight,
  GlobePointerIconRegular,
  GlobePointerIconThin,
  GlobeSnowIconDefault,
  GlobeSnowIconLight,
  GlobeSnowIconRegular,
  GlobeSnowIconThin,
  GlobeStandIconDefault,
  GlobeStandIconLight,
  GlobeStandIconRegular,
  GlobeStandIconThin,
  GlobeWifiIconDefault,
  GlobeWifiIconLight,
  GlobeWifiIconRegular,
  GlobeWifiIconThin,
  GlobeWwwIconDefault,
  GlobeWwwIconLight,
  GlobeWwwIconRegular,
  GlobeWwwIconThin,
  GoalNetIconDefault,
  GoalNetIconLight,
  GoalNetIconRegular,
  GoalNetIconThin,
  GolfBallIconDefault,
  GolfBallIconLight,
  GolfBallIconRegular,
  GolfBallIconThin,
  GolfClubIconDefault,
  GolfClubIconLight,
  GolfClubIconRegular,
  GolfClubIconThin,
  GolfFlagHoleIconDefault,
  GolfFlagHoleIconLight,
  GolfFlagHoleIconRegular,
  GolfFlagHoleIconThin,
  GopuramIconDefault,
  GopuramIconLight,
  GopuramIconRegular,
  GopuramIconThin,
  GpuIconDefault,
  GpuIconLight,
  GpuIconRegular,
  GpuIconThin,
  GraduationCapIconDefault,
  GraduationCapIconLight,
  GraduationCapIconRegular,
  GraduationCapIconThin,
  GramophoneIconDefault,
  GramophoneIconLight,
  GramophoneIconRegular,
  GramophoneIconThin,
  GrapesIconDefault,
  GrapesIconLight,
  GrapesIconRegular,
  GrapesIconThin,
  GrateIconDefault,
  GrateIconLight,
  GrateIconRegular,
  GrateIconThin,
  GrateDropletIconDefault,
  GrateDropletIconLight,
  GrateDropletIconRegular,
  GrateDropletIconThin,
  GreaterThanIconLight,
  GreaterThanIconRegular,
  GreaterThanIconThin,
  GreaterThanEqualIconDefault,
  GreaterThanEqualIconLight,
  GreaterThanEqualIconRegular,
  GreaterThanEqualIconThin,
  GridIconDefault,
  GridIconLight,
  GridIconRegular,
  GridIconThin,
  Grid2IconDefault,
  Grid2IconLight,
  Grid2IconRegular,
  Grid2IconThin,
  Grid2MinusIconDefault,
  Grid2MinusIconLight,
  Grid2MinusIconRegular,
  Grid2MinusIconThin,
  Grid2PlusIconDefault,
  Grid2PlusIconLight,
  Grid2PlusIconRegular,
  Grid2PlusIconThin,
  Grid4IconDefault,
  Grid4IconLight,
  Grid4IconRegular,
  Grid4IconThin,
  Grid5IconDefault,
  Grid5IconLight,
  Grid5IconRegular,
  Grid5IconThin,
  GridDividersIconDefault,
  GridDividersIconLight,
  GridDividersIconRegular,
  GridDividersIconThin,
  GridHorizontalIconDefault,
  GridHorizontalIconLight,
  GridHorizontalIconRegular,
  GridHorizontalIconThin,
  GridRoundIconDefault,
  GridRoundIconLight,
  GridRoundIconRegular,
  GridRoundIconThin,
  GridRound2IconDefault,
  GridRound2IconLight,
  GridRound2IconRegular,
  GridRound2IconThin,
  GridRound2MinusIconDefault,
  GridRound2MinusIconLight,
  GridRound2MinusIconRegular,
  GridRound2MinusIconThin,
  GridRound2PlusIconDefault,
  GridRound2PlusIconLight,
  GridRound2PlusIconRegular,
  GridRound2PlusIconThin,
  GridRound4IconDefault,
  GridRound4IconLight,
  GridRound4IconRegular,
  GridRound4IconThin,
  GridRound5IconDefault,
  GridRound5IconLight,
  GridRound5IconRegular,
  GridRound5IconThin,
  GridVerticalIconDefault,
  GridVerticalIconLight,
  GridVerticalIconRegular,
  GridVerticalIconThin,
  GrillIconDefault,
  GrillIconLight,
  GrillIconRegular,
  GrillIconThin,
  GrillFireIconDefault,
  GrillFireIconLight,
  GrillFireIconRegular,
  GrillFireIconThin,
  GrillHotIconDefault,
  GrillHotIconLight,
  GrillHotIconRegular,
  GrillHotIconThin,
  GripDotsIconDefault,
  GripDotsIconLight,
  GripDotsIconRegular,
  GripDotsIconThin,
  GripDotsVerticalIconDefault,
  GripDotsVerticalIconLight,
  GripDotsVerticalIconRegular,
  GripDotsVerticalIconThin,
  GripLinesIconDefault,
  GripLinesIconLight,
  GripLinesIconRegular,
  GripLinesIconThin,
  GripLinesVerticalIconDefault,
  GripLinesVerticalIconLight,
  GripLinesVerticalIconRegular,
  GripLinesVerticalIconThin,
  GroupArrowsRotateIconDefault,
  GroupArrowsRotateIconLight,
  GroupArrowsRotateIconRegular,
  GroupArrowsRotateIconThin,
  GuaraniSignIconDefault,
  GuaraniSignIconLight,
  GuaraniSignIconRegular,
  GuaraniSignIconThin,
  GuitarIconDefault,
  GuitarIconLight,
  GuitarIconRegular,
  GuitarIconThin,
  GuitarElectricIconDefault,
  GuitarElectricIconLight,
  GuitarElectricIconRegular,
  GuitarElectricIconThin,
  GuitarsIconDefault,
  GuitarsIconLight,
  GuitarsIconRegular,
  GuitarsIconThin,
  GunIconDefault,
  GunIconLight,
  GunIconRegular,
  GunIconThin,
  GunSlashIconDefault,
  GunSlashIconLight,
  GunSlashIconRegular,
  GunSlashIconThin,
  GunSquirtIconDefault,
  GunSquirtIconLight,
  GunSquirtIconRegular,
  GunSquirtIconThin,
} from "../../../icons/static/duotone/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GVariants = {
  "light": GIconLight,
  "regular": GIconRegular,
  "thin": GIconThin,
};

export const GIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GVariants[variant as keyof typeof GVariants]
      ?? GVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GIcon instead. */
export { GIcon as G };

const GalaxyVariants = {
  "default": GalaxyIconDefault,
  "light": GalaxyIconLight,
  "regular": GalaxyIconRegular,
  "thin": GalaxyIconThin,
};

export const GalaxyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GalaxyVariants[variant as keyof typeof GalaxyVariants]
      ?? GalaxyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GalaxyIcon instead. */
export { GalaxyIcon as Galaxy };

const GalleryThumbnailsVariants = {
  "default": GalleryThumbnailsIconDefault,
  "light": GalleryThumbnailsIconLight,
  "regular": GalleryThumbnailsIconRegular,
  "thin": GalleryThumbnailsIconThin,
};

export const GalleryThumbnailsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GalleryThumbnailsVariants[variant as keyof typeof GalleryThumbnailsVariants]
      ?? GalleryThumbnailsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GalleryThumbnailsIcon instead. */
export { GalleryThumbnailsIcon as GalleryThumbnails };

const GameBoardVariants = {
  "default": GameBoardIconDefault,
  "light": GameBoardIconLight,
  "regular": GameBoardIconRegular,
  "thin": GameBoardIconThin,
};

export const GameBoardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GameBoardVariants[variant as keyof typeof GameBoardVariants]
      ?? GameBoardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GameBoardIcon instead. */
export { GameBoardIcon as GameBoard };

const GameBoardAltVariants = {
  "default": GameBoardAltIconDefault,
  "light": GameBoardAltIconLight,
  "regular": GameBoardAltIconRegular,
  "thin": GameBoardAltIconThin,
};

export const GameBoardAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GameBoardAltVariants[variant as keyof typeof GameBoardAltVariants]
      ?? GameBoardAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GameBoardAltIcon instead. */
export { GameBoardAltIcon as GameBoardAlt };

const GameConsoleHandheldVariants = {
  "default": GameConsoleHandheldIconDefault,
  "light": GameConsoleHandheldIconLight,
  "regular": GameConsoleHandheldIconRegular,
  "thin": GameConsoleHandheldIconThin,
};

export const GameConsoleHandheldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GameConsoleHandheldVariants[variant as keyof typeof GameConsoleHandheldVariants]
      ?? GameConsoleHandheldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GameConsoleHandheldIcon instead. */
export { GameConsoleHandheldIcon as GameConsoleHandheld };

const GameConsoleHandheldCrankVariants = {
  "default": GameConsoleHandheldCrankIconDefault,
  "light": GameConsoleHandheldCrankIconLight,
  "regular": GameConsoleHandheldCrankIconRegular,
  "thin": GameConsoleHandheldCrankIconThin,
};

export const GameConsoleHandheldCrankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GameConsoleHandheldCrankVariants[variant as keyof typeof GameConsoleHandheldCrankVariants]
      ?? GameConsoleHandheldCrankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GameConsoleHandheldCrankIcon instead. */
export { GameConsoleHandheldCrankIcon as GameConsoleHandheldCrank };

const GamepadVariants = {
  "default": GamepadIconDefault,
  "light": GamepadIconLight,
  "regular": GamepadIconRegular,
  "thin": GamepadIconThin,
};

export const GamepadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadVariants[variant as keyof typeof GamepadVariants]
      ?? GamepadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadIcon instead. */
export { GamepadIcon as Gamepad };

const GamepadAltVariants = {
  "default": GamepadAltIconDefault,
  "light": GamepadAltIconLight,
  "regular": GamepadAltIconRegular,
  "thin": GamepadAltIconThin,
};

export const GamepadAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadAltVariants[variant as keyof typeof GamepadAltVariants]
      ?? GamepadAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadAltIcon instead. */
export { GamepadAltIcon as GamepadAlt };

const GarageVariants = {
  "default": GarageIconDefault,
  "light": GarageIconLight,
  "regular": GarageIconRegular,
  "thin": GarageIconThin,
};

export const GarageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GarageVariants[variant as keyof typeof GarageVariants]
      ?? GarageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GarageIcon instead. */
export { GarageIcon as Garage };

const GarageCarVariants = {
  "default": GarageCarIconDefault,
  "light": GarageCarIconLight,
  "regular": GarageCarIconRegular,
  "thin": GarageCarIconThin,
};

export const GarageCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GarageCarVariants[variant as keyof typeof GarageCarVariants]
      ?? GarageCarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GarageCarIcon instead. */
export { GarageCarIcon as GarageCar };

const GarageEmptyVariants = {
  "default": GarageEmptyIconDefault,
  "light": GarageEmptyIconLight,
  "regular": GarageEmptyIconRegular,
  "thin": GarageEmptyIconThin,
};

export const GarageEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GarageEmptyVariants[variant as keyof typeof GarageEmptyVariants]
      ?? GarageEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GarageEmptyIcon instead. */
export { GarageEmptyIcon as GarageEmpty };

const GarageOpenVariants = {
  "default": GarageOpenIconDefault,
  "light": GarageOpenIconLight,
  "regular": GarageOpenIconRegular,
  "thin": GarageOpenIconThin,
};

export const GarageOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GarageOpenVariants[variant as keyof typeof GarageOpenVariants]
      ?? GarageOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GarageOpenIcon instead. */
export { GarageOpenIcon as GarageOpen };

const GarlicVariants = {
  "default": GarlicIconDefault,
  "light": GarlicIconLight,
  "regular": GarlicIconRegular,
  "thin": GarlicIconThin,
};

export const GarlicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GarlicVariants[variant as keyof typeof GarlicVariants]
      ?? GarlicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GarlicIcon instead. */
export { GarlicIcon as Garlic };

const GasPumpVariants = {
  "default": GasPumpIconDefault,
  "light": GasPumpIconLight,
  "regular": GasPumpIconRegular,
  "thin": GasPumpIconThin,
};

export const GasPumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GasPumpVariants[variant as keyof typeof GasPumpVariants]
      ?? GasPumpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GasPumpIcon instead. */
export { GasPumpIcon as GasPump };

const GasPumpLeftVariants = {
  "default": GasPumpLeftIconDefault,
  "light": GasPumpLeftIconLight,
  "regular": GasPumpLeftIconRegular,
  "thin": GasPumpLeftIconThin,
};

export const GasPumpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GasPumpLeftVariants[variant as keyof typeof GasPumpLeftVariants]
      ?? GasPumpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GasPumpLeftIcon instead. */
export { GasPumpLeftIcon as GasPumpLeft };

const GasPumpRightVariants = {
  "default": GasPumpRightIconDefault,
  "light": GasPumpRightIconLight,
  "regular": GasPumpRightIconRegular,
  "thin": GasPumpRightIconThin,
};

export const GasPumpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GasPumpRightVariants[variant as keyof typeof GasPumpRightVariants]
      ?? GasPumpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GasPumpRightIcon instead. */
export { GasPumpRightIcon as GasPumpRight };

const GasPumpSlashVariants = {
  "default": GasPumpSlashIconDefault,
  "light": GasPumpSlashIconLight,
  "regular": GasPumpSlashIconRegular,
  "thin": GasPumpSlashIconThin,
};

export const GasPumpSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GasPumpSlashVariants[variant as keyof typeof GasPumpSlashVariants]
      ?? GasPumpSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GasPumpSlashIcon instead. */
export { GasPumpSlashIcon as GasPumpSlash };

const GaugeCircleBoltVariants = {
  "default": GaugeCircleBoltIconDefault,
  "light": GaugeCircleBoltIconLight,
  "regular": GaugeCircleBoltIconRegular,
  "thin": GaugeCircleBoltIconThin,
};

export const GaugeCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeCircleBoltVariants[variant as keyof typeof GaugeCircleBoltVariants]
      ?? GaugeCircleBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeCircleBoltIcon instead. */
export { GaugeCircleBoltIcon as GaugeCircleBolt };

const GaugeCircleMinusVariants = {
  "default": GaugeCircleMinusIconDefault,
  "light": GaugeCircleMinusIconLight,
  "regular": GaugeCircleMinusIconRegular,
  "thin": GaugeCircleMinusIconThin,
};

export const GaugeCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeCircleMinusVariants[variant as keyof typeof GaugeCircleMinusVariants]
      ?? GaugeCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeCircleMinusIcon instead. */
export { GaugeCircleMinusIcon as GaugeCircleMinus };

const GaugeCirclePlusVariants = {
  "default": GaugeCirclePlusIconDefault,
  "light": GaugeCirclePlusIconLight,
  "regular": GaugeCirclePlusIconRegular,
  "thin": GaugeCirclePlusIconThin,
};

export const GaugeCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeCirclePlusVariants[variant as keyof typeof GaugeCirclePlusVariants]
      ?? GaugeCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeCirclePlusIcon instead. */
export { GaugeCirclePlusIcon as GaugeCirclePlus };

const GaugeHighVariants = {
  "default": GaugeHighIconDefault,
  "light": GaugeHighIconLight,
  "regular": GaugeHighIconRegular,
  "thin": GaugeHighIconThin,
};

export const GaugeHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeHighVariants[variant as keyof typeof GaugeHighVariants]
      ?? GaugeHighVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeHighIcon instead. */
export { GaugeHighIcon as GaugeHigh };

const GaugeLowVariants = {
  "default": GaugeLowIconDefault,
  "light": GaugeLowIconLight,
  "regular": GaugeLowIconRegular,
  "thin": GaugeLowIconThin,
};

export const GaugeLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeLowVariants[variant as keyof typeof GaugeLowVariants]
      ?? GaugeLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeLowIcon instead. */
export { GaugeLowIcon as GaugeLow };

const GaugeMaxVariants = {
  "default": GaugeMaxIconDefault,
  "light": GaugeMaxIconLight,
  "regular": GaugeMaxIconRegular,
  "thin": GaugeMaxIconThin,
};

export const GaugeMaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeMaxVariants[variant as keyof typeof GaugeMaxVariants]
      ?? GaugeMaxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeMaxIcon instead. */
export { GaugeMaxIcon as GaugeMax };

const GaugeMinVariants = {
  "default": GaugeMinIconDefault,
  "light": GaugeMinIconLight,
  "regular": GaugeMinIconRegular,
  "thin": GaugeMinIconThin,
};

export const GaugeMinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeMinVariants[variant as keyof typeof GaugeMinVariants]
      ?? GaugeMinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeMinIcon instead. */
export { GaugeMinIcon as GaugeMin };

const GaugeSimpleVariants = {
  "default": GaugeSimpleIconDefault,
  "light": GaugeSimpleIconLight,
  "regular": GaugeSimpleIconRegular,
  "thin": GaugeSimpleIconThin,
};

export const GaugeSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeSimpleVariants[variant as keyof typeof GaugeSimpleVariants]
      ?? GaugeSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeSimpleIcon instead. */
export { GaugeSimpleIcon as GaugeSimple };

const GaugeSimpleHighVariants = {
  "default": GaugeSimpleHighIconDefault,
  "light": GaugeSimpleHighIconLight,
  "regular": GaugeSimpleHighIconRegular,
  "thin": GaugeSimpleHighIconThin,
};

export const GaugeSimpleHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeSimpleHighVariants[variant as keyof typeof GaugeSimpleHighVariants]
      ?? GaugeSimpleHighVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeSimpleHighIcon instead. */
export { GaugeSimpleHighIcon as GaugeSimpleHigh };

const GaugeSimpleLowVariants = {
  "default": GaugeSimpleLowIconDefault,
  "light": GaugeSimpleLowIconLight,
  "regular": GaugeSimpleLowIconRegular,
  "thin": GaugeSimpleLowIconThin,
};

export const GaugeSimpleLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeSimpleLowVariants[variant as keyof typeof GaugeSimpleLowVariants]
      ?? GaugeSimpleLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeSimpleLowIcon instead. */
export { GaugeSimpleLowIcon as GaugeSimpleLow };

const GaugeSimpleMaxVariants = {
  "default": GaugeSimpleMaxIconDefault,
  "light": GaugeSimpleMaxIconLight,
  "regular": GaugeSimpleMaxIconRegular,
  "thin": GaugeSimpleMaxIconThin,
};

export const GaugeSimpleMaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeSimpleMaxVariants[variant as keyof typeof GaugeSimpleMaxVariants]
      ?? GaugeSimpleMaxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeSimpleMaxIcon instead. */
export { GaugeSimpleMaxIcon as GaugeSimpleMax };

const GaugeSimpleMinVariants = {
  "default": GaugeSimpleMinIconDefault,
  "light": GaugeSimpleMinIconLight,
  "regular": GaugeSimpleMinIconRegular,
  "thin": GaugeSimpleMinIconThin,
};

export const GaugeSimpleMinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeSimpleMinVariants[variant as keyof typeof GaugeSimpleMinVariants]
      ?? GaugeSimpleMinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeSimpleMinIcon instead. */
export { GaugeSimpleMinIcon as GaugeSimpleMin };

const GavelVariants = {
  "default": GavelIconDefault,
  "light": GavelIconLight,
  "regular": GavelIconRegular,
  "thin": GavelIconThin,
};

export const GavelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GavelVariants[variant as keyof typeof GavelVariants]
      ?? GavelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GavelIcon instead. */
export { GavelIcon as Gavel };

const GbpVariants = {
  "default": GbpIconDefault,
  "light": GbpIconLight,
  "regular": GbpIconRegular,
  "thin": GbpIconThin,
};

export const GbpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GbpVariants[variant as keyof typeof GbpVariants]
      ?? GbpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GbpIcon instead. */
export { GbpIcon as Gbp };

const GearApiVariants = {
  "default": GearApiIconDefault,
  "light": GearApiIconLight,
  "regular": GearApiIconRegular,
  "thin": GearApiIconThin,
};

export const GearApiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GearApiVariants[variant as keyof typeof GearApiVariants]
      ?? GearApiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GearApiIcon instead. */
export { GearApiIcon as GearApi };

const GearCodeVariants = {
  "default": GearCodeIconDefault,
  "light": GearCodeIconLight,
  "regular": GearCodeIconRegular,
  "thin": GearCodeIconThin,
};

export const GearCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GearCodeVariants[variant as keyof typeof GearCodeVariants]
      ?? GearCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GearCodeIcon instead. */
export { GearCodeIcon as GearCode };

const GearComplexVariants = {
  "default": GearComplexIconDefault,
  "light": GearComplexIconLight,
  "regular": GearComplexIconRegular,
  "thin": GearComplexIconThin,
};

export const GearComplexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GearComplexVariants[variant as keyof typeof GearComplexVariants]
      ?? GearComplexVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GearComplexIcon instead. */
export { GearComplexIcon as GearComplex };

const GearComplexApiVariants = {
  "default": GearComplexApiIconDefault,
  "light": GearComplexApiIconLight,
  "regular": GearComplexApiIconRegular,
  "thin": GearComplexApiIconThin,
};

export const GearComplexApiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GearComplexApiVariants[variant as keyof typeof GearComplexApiVariants]
      ?? GearComplexApiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GearComplexApiIcon instead. */
export { GearComplexApiIcon as GearComplexApi };

const GearComplexCodeVariants = {
  "default": GearComplexCodeIconDefault,
  "light": GearComplexCodeIconLight,
  "regular": GearComplexCodeIconRegular,
  "thin": GearComplexCodeIconThin,
};

export const GearComplexCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GearComplexCodeVariants[variant as keyof typeof GearComplexCodeVariants]
      ?? GearComplexCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GearComplexCodeIcon instead. */
export { GearComplexCodeIcon as GearComplexCode };

const GemVariants = {
  "default": GemIconDefault,
  "light": GemIconLight,
  "regular": GemIconRegular,
  "thin": GemIconThin,
};

export const GemIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GemVariants[variant as keyof typeof GemVariants]
      ?? GemVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GemIcon instead. */
export { GemIcon as Gem };

const GeminiVariants = {
  "light": GeminiIconLight,
  "regular": GeminiIconRegular,
  "thin": GeminiIconThin,
};

export const GeminiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GeminiVariants[variant as keyof typeof GeminiVariants]
      ?? GeminiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GeminiIcon instead. */
export { GeminiIcon as Gemini };

const GenderlessVariants = {
  "default": GenderlessIconDefault,
  "light": GenderlessIconLight,
  "regular": GenderlessIconRegular,
  "thin": GenderlessIconThin,
};

export const GenderlessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GenderlessVariants[variant as keyof typeof GenderlessVariants]
      ?? GenderlessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GenderlessIcon instead. */
export { GenderlessIcon as Genderless };

const GhostVariants = {
  "default": GhostIconDefault,
  "light": GhostIconLight,
  "regular": GhostIconRegular,
  "thin": GhostIconThin,
};

export const GhostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GhostVariants[variant as keyof typeof GhostVariants]
      ?? GhostVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GhostIcon instead. */
export { GhostIcon as Ghost };

const GifVariants = {
  "default": GifIconDefault,
  "light": GifIconLight,
  "regular": GifIconRegular,
  "thin": GifIconThin,
};

export const GifIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GifVariants[variant as keyof typeof GifVariants]
      ?? GifVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GifIcon instead. */
export { GifIcon as Gif };

const GiftVariants = {
  "default": GiftIconDefault,
  "light": GiftIconLight,
  "regular": GiftIconRegular,
  "thin": GiftIconThin,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GiftCardVariants = {
  "default": GiftCardIconDefault,
  "light": GiftCardIconLight,
  "regular": GiftCardIconRegular,
  "thin": GiftCardIconThin,
};

export const GiftCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftCardVariants[variant as keyof typeof GiftCardVariants]
      ?? GiftCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftCardIcon instead. */
export { GiftCardIcon as GiftCard };

const GiftsVariants = {
  "default": GiftsIconDefault,
  "light": GiftsIconLight,
  "regular": GiftsIconRegular,
  "thin": GiftsIconThin,
};

export const GiftsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftsVariants[variant as keyof typeof GiftsVariants]
      ?? GiftsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftsIcon instead. */
export { GiftsIcon as Gifts };

const GingerbreadManVariants = {
  "default": GingerbreadManIconDefault,
  "light": GingerbreadManIconLight,
  "regular": GingerbreadManIconRegular,
  "thin": GingerbreadManIconThin,
};

export const GingerbreadManIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GingerbreadManVariants[variant as keyof typeof GingerbreadManVariants]
      ?? GingerbreadManVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GingerbreadManIcon instead. */
export { GingerbreadManIcon as GingerbreadMan };

const GlassVariants = {
  "default": GlassIconDefault,
  "light": GlassIconLight,
  "regular": GlassIconRegular,
  "thin": GlassIconThin,
};

export const GlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassVariants[variant as keyof typeof GlassVariants]
      ?? GlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassIcon instead. */
export { GlassIcon as Glass };

const GlassCitrusVariants = {
  "default": GlassCitrusIconDefault,
  "light": GlassCitrusIconLight,
  "regular": GlassCitrusIconRegular,
  "thin": GlassCitrusIconThin,
};

export const GlassCitrusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassCitrusVariants[variant as keyof typeof GlassCitrusVariants]
      ?? GlassCitrusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassCitrusIcon instead. */
export { GlassCitrusIcon as GlassCitrus };

const GlassEmptyVariants = {
  "light": GlassEmptyIconLight,
  "regular": GlassEmptyIconRegular,
  "thin": GlassEmptyIconThin,
};

export const GlassEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassEmptyVariants[variant as keyof typeof GlassEmptyVariants]
      ?? GlassEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassEmptyIcon instead. */
export { GlassEmptyIcon as GlassEmpty };

const GlassHalfVariants = {
  "default": GlassHalfIconDefault,
  "light": GlassHalfIconLight,
  "regular": GlassHalfIconRegular,
  "thin": GlassHalfIconThin,
};

export const GlassHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassHalfVariants[variant as keyof typeof GlassHalfVariants]
      ?? GlassHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassHalfIcon instead. */
export { GlassHalfIcon as GlassHalf };

const GlassMartiniVariants = {
  "light": GlassMartiniIconLight,
  "regular": GlassMartiniIconRegular,
  "thin": GlassMartiniIconThin,
};

export const GlassMartiniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniVariants[variant as keyof typeof GlassMartiniVariants]
      ?? GlassMartiniVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniIcon instead. */
export { GlassMartiniIcon as GlassMartini };

const GlassMartiniAltVariants = {
  "default": GlassMartiniAltIconDefault,
  "light": GlassMartiniAltIconLight,
  "regular": GlassMartiniAltIconRegular,
  "thin": GlassMartiniAltIconThin,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlassWaterVariants = {
  "default": GlassWaterIconDefault,
  "light": GlassWaterIconLight,
  "regular": GlassWaterIconRegular,
  "thin": GlassWaterIconThin,
};

export const GlassWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassWaterVariants[variant as keyof typeof GlassWaterVariants]
      ?? GlassWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassWaterIcon instead. */
export { GlassWaterIcon as GlassWater };

const GlassWaterDropletVariants = {
  "default": GlassWaterDropletIconDefault,
  "light": GlassWaterDropletIconLight,
  "regular": GlassWaterDropletIconRegular,
  "thin": GlassWaterDropletIconThin,
};

export const GlassWaterDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassWaterDropletVariants[variant as keyof typeof GlassWaterDropletVariants]
      ?? GlassWaterDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassWaterDropletIcon instead. */
export { GlassWaterDropletIcon as GlassWaterDroplet };

const GlassWhiskeyVariants = {
  "default": GlassWhiskeyIconDefault,
  "light": GlassWhiskeyIconLight,
  "regular": GlassWhiskeyIconRegular,
  "thin": GlassWhiskeyIconThin,
};

export const GlassWhiskeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassWhiskeyVariants[variant as keyof typeof GlassWhiskeyVariants]
      ?? GlassWhiskeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassWhiskeyIcon instead. */
export { GlassWhiskeyIcon as GlassWhiskey };

const GlassWhiskeyRocksVariants = {
  "default": GlassWhiskeyRocksIconDefault,
  "light": GlassWhiskeyRocksIconLight,
  "regular": GlassWhiskeyRocksIconRegular,
  "thin": GlassWhiskeyRocksIconThin,
};

export const GlassWhiskeyRocksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassWhiskeyRocksVariants[variant as keyof typeof GlassWhiskeyRocksVariants]
      ?? GlassWhiskeyRocksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassWhiskeyRocksIcon instead. */
export { GlassWhiskeyRocksIcon as GlassWhiskeyRocks };

const GlassesVariants = {
  "default": GlassesIconDefault,
  "light": GlassesIconLight,
  "regular": GlassesIconRegular,
  "thin": GlassesIconThin,
};

export const GlassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassesVariants[variant as keyof typeof GlassesVariants]
      ?? GlassesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassesIcon instead. */
export { GlassesIcon as Glasses };

const GlassesAltVariants = {
  "default": GlassesAltIconDefault,
  "light": GlassesAltIconLight,
  "regular": GlassesAltIconRegular,
  "thin": GlassesAltIconThin,
};

export const GlassesAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassesAltVariants[variant as keyof typeof GlassesAltVariants]
      ?? GlassesAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassesAltIcon instead. */
export { GlassesAltIcon as GlassesAlt };

const GlobeVariants = {
  "default": GlobeIconDefault,
  "light": GlobeIconLight,
  "regular": GlobeIconRegular,
  "thin": GlobeIconThin,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const GlobePointerVariants = {
  "default": GlobePointerIconDefault,
  "light": GlobePointerIconLight,
  "regular": GlobePointerIconRegular,
  "thin": GlobePointerIconThin,
};

export const GlobePointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobePointerVariants[variant as keyof typeof GlobePointerVariants]
      ?? GlobePointerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobePointerIcon instead. */
export { GlobePointerIcon as GlobePointer };

const GlobeSnowVariants = {
  "default": GlobeSnowIconDefault,
  "light": GlobeSnowIconLight,
  "regular": GlobeSnowIconRegular,
  "thin": GlobeSnowIconThin,
};

export const GlobeSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeSnowVariants[variant as keyof typeof GlobeSnowVariants]
      ?? GlobeSnowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeSnowIcon instead. */
export { GlobeSnowIcon as GlobeSnow };

const GlobeStandVariants = {
  "default": GlobeStandIconDefault,
  "light": GlobeStandIconLight,
  "regular": GlobeStandIconRegular,
  "thin": GlobeStandIconThin,
};

export const GlobeStandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeStandVariants[variant as keyof typeof GlobeStandVariants]
      ?? GlobeStandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeStandIcon instead. */
export { GlobeStandIcon as GlobeStand };

const GlobeWifiVariants = {
  "default": GlobeWifiIconDefault,
  "light": GlobeWifiIconLight,
  "regular": GlobeWifiIconRegular,
  "thin": GlobeWifiIconThin,
};

export const GlobeWifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeWifiVariants[variant as keyof typeof GlobeWifiVariants]
      ?? GlobeWifiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeWifiIcon instead. */
export { GlobeWifiIcon as GlobeWifi };

const GlobeWwwVariants = {
  "default": GlobeWwwIconDefault,
  "light": GlobeWwwIconLight,
  "regular": GlobeWwwIconRegular,
  "thin": GlobeWwwIconThin,
};

export const GlobeWwwIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeWwwVariants[variant as keyof typeof GlobeWwwVariants]
      ?? GlobeWwwVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeWwwIcon instead. */
export { GlobeWwwIcon as GlobeWww };

const GoalNetVariants = {
  "default": GoalNetIconDefault,
  "light": GoalNetIconLight,
  "regular": GoalNetIconRegular,
  "thin": GoalNetIconThin,
};

export const GoalNetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GoalNetVariants[variant as keyof typeof GoalNetVariants]
      ?? GoalNetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GoalNetIcon instead. */
export { GoalNetIcon as GoalNet };

const GolfBallVariants = {
  "default": GolfBallIconDefault,
  "light": GolfBallIconLight,
  "regular": GolfBallIconRegular,
  "thin": GolfBallIconThin,
};

export const GolfBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GolfBallVariants[variant as keyof typeof GolfBallVariants]
      ?? GolfBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GolfBallIcon instead. */
export { GolfBallIcon as GolfBall };

const GolfClubVariants = {
  "default": GolfClubIconDefault,
  "light": GolfClubIconLight,
  "regular": GolfClubIconRegular,
  "thin": GolfClubIconThin,
};

export const GolfClubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GolfClubVariants[variant as keyof typeof GolfClubVariants]
      ?? GolfClubVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GolfClubIcon instead. */
export { GolfClubIcon as GolfClub };

const GolfFlagHoleVariants = {
  "default": GolfFlagHoleIconDefault,
  "light": GolfFlagHoleIconLight,
  "regular": GolfFlagHoleIconRegular,
  "thin": GolfFlagHoleIconThin,
};

export const GolfFlagHoleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GolfFlagHoleVariants[variant as keyof typeof GolfFlagHoleVariants]
      ?? GolfFlagHoleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GolfFlagHoleIcon instead. */
export { GolfFlagHoleIcon as GolfFlagHole };

const GopuramVariants = {
  "default": GopuramIconDefault,
  "light": GopuramIconLight,
  "regular": GopuramIconRegular,
  "thin": GopuramIconThin,
};

export const GopuramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GopuramVariants[variant as keyof typeof GopuramVariants]
      ?? GopuramVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GopuramIcon instead. */
export { GopuramIcon as Gopuram };

const GpuVariants = {
  "default": GpuIconDefault,
  "light": GpuIconLight,
  "regular": GpuIconRegular,
  "thin": GpuIconThin,
};

export const GpuIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GpuVariants[variant as keyof typeof GpuVariants]
      ?? GpuVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GpuIcon instead. */
export { GpuIcon as Gpu };

const GraduationCapVariants = {
  "default": GraduationCapIconDefault,
  "light": GraduationCapIconLight,
  "regular": GraduationCapIconRegular,
  "thin": GraduationCapIconThin,
};

export const GraduationCapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GraduationCapVariants[variant as keyof typeof GraduationCapVariants]
      ?? GraduationCapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GraduationCapIcon instead. */
export { GraduationCapIcon as GraduationCap };

const GramophoneVariants = {
  "default": GramophoneIconDefault,
  "light": GramophoneIconLight,
  "regular": GramophoneIconRegular,
  "thin": GramophoneIconThin,
};

export const GramophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GramophoneVariants[variant as keyof typeof GramophoneVariants]
      ?? GramophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GramophoneIcon instead. */
export { GramophoneIcon as Gramophone };

const GrapesVariants = {
  "default": GrapesIconDefault,
  "light": GrapesIconLight,
  "regular": GrapesIconRegular,
  "thin": GrapesIconThin,
};

export const GrapesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GrapesVariants[variant as keyof typeof GrapesVariants]
      ?? GrapesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GrapesIcon instead. */
export { GrapesIcon as Grapes };

const GrateVariants = {
  "default": GrateIconDefault,
  "light": GrateIconLight,
  "regular": GrateIconRegular,
  "thin": GrateIconThin,
};

export const GrateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GrateVariants[variant as keyof typeof GrateVariants]
      ?? GrateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GrateIcon instead. */
export { GrateIcon as Grate };

const GrateDropletVariants = {
  "default": GrateDropletIconDefault,
  "light": GrateDropletIconLight,
  "regular": GrateDropletIconRegular,
  "thin": GrateDropletIconThin,
};

export const GrateDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GrateDropletVariants[variant as keyof typeof GrateDropletVariants]
      ?? GrateDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GrateDropletIcon instead. */
export { GrateDropletIcon as GrateDroplet };

const GreaterThanVariants = {
  "light": GreaterThanIconLight,
  "regular": GreaterThanIconRegular,
  "thin": GreaterThanIconThin,
};

export const GreaterThanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GreaterThanVariants[variant as keyof typeof GreaterThanVariants]
      ?? GreaterThanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GreaterThanIcon instead. */
export { GreaterThanIcon as GreaterThan };

const GreaterThanEqualVariants = {
  "default": GreaterThanEqualIconDefault,
  "light": GreaterThanEqualIconLight,
  "regular": GreaterThanEqualIconRegular,
  "thin": GreaterThanEqualIconThin,
};

export const GreaterThanEqualIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GreaterThanEqualVariants[variant as keyof typeof GreaterThanEqualVariants]
      ?? GreaterThanEqualVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GreaterThanEqualIcon instead. */
export { GreaterThanEqualIcon as GreaterThanEqual };

const GridVariants = {
  "default": GridIconDefault,
  "light": GridIconLight,
  "regular": GridIconRegular,
  "thin": GridIconThin,
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVariants[variant as keyof typeof GridVariants]
      ?? GridVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridIcon instead. */
export { GridIcon as Grid };

const Grid2Variants = {
  "default": Grid2IconDefault,
  "light": Grid2IconLight,
  "regular": Grid2IconRegular,
  "thin": Grid2IconThin,
};

export const Grid2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Grid2Variants[variant as keyof typeof Grid2Variants]
      ?? Grid2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Grid2Icon instead. */
export { Grid2Icon as Grid2 };

const Grid2MinusVariants = {
  "default": Grid2MinusIconDefault,
  "light": Grid2MinusIconLight,
  "regular": Grid2MinusIconRegular,
  "thin": Grid2MinusIconThin,
};

export const Grid2MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Grid2MinusVariants[variant as keyof typeof Grid2MinusVariants]
      ?? Grid2MinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Grid2MinusIcon instead. */
export { Grid2MinusIcon as Grid2Minus };

const Grid2PlusVariants = {
  "default": Grid2PlusIconDefault,
  "light": Grid2PlusIconLight,
  "regular": Grid2PlusIconRegular,
  "thin": Grid2PlusIconThin,
};

export const Grid2PlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Grid2PlusVariants[variant as keyof typeof Grid2PlusVariants]
      ?? Grid2PlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Grid2PlusIcon instead. */
export { Grid2PlusIcon as Grid2Plus };

const Grid4Variants = {
  "default": Grid4IconDefault,
  "light": Grid4IconLight,
  "regular": Grid4IconRegular,
  "thin": Grid4IconThin,
};

export const Grid4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Grid4Variants[variant as keyof typeof Grid4Variants]
      ?? Grid4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Grid4Icon instead. */
export { Grid4Icon as Grid4 };

const Grid5Variants = {
  "default": Grid5IconDefault,
  "light": Grid5IconLight,
  "regular": Grid5IconRegular,
  "thin": Grid5IconThin,
};

export const Grid5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Grid5Variants[variant as keyof typeof Grid5Variants]
      ?? Grid5Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Grid5Icon instead. */
export { Grid5Icon as Grid5 };

const GridDividersVariants = {
  "default": GridDividersIconDefault,
  "light": GridDividersIconLight,
  "regular": GridDividersIconRegular,
  "thin": GridDividersIconThin,
};

export const GridDividersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridDividersVariants[variant as keyof typeof GridDividersVariants]
      ?? GridDividersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridDividersIcon instead. */
export { GridDividersIcon as GridDividers };

const GridHorizontalVariants = {
  "default": GridHorizontalIconDefault,
  "light": GridHorizontalIconLight,
  "regular": GridHorizontalIconRegular,
  "thin": GridHorizontalIconThin,
};

export const GridHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridHorizontalVariants[variant as keyof typeof GridHorizontalVariants]
      ?? GridHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridHorizontalIcon instead. */
export { GridHorizontalIcon as GridHorizontal };

const GridRoundVariants = {
  "default": GridRoundIconDefault,
  "light": GridRoundIconLight,
  "regular": GridRoundIconRegular,
  "thin": GridRoundIconThin,
};

export const GridRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRoundVariants[variant as keyof typeof GridRoundVariants]
      ?? GridRoundVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRoundIcon instead. */
export { GridRoundIcon as GridRound };

const GridRound2Variants = {
  "default": GridRound2IconDefault,
  "light": GridRound2IconLight,
  "regular": GridRound2IconRegular,
  "thin": GridRound2IconThin,
};

export const GridRound2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRound2Variants[variant as keyof typeof GridRound2Variants]
      ?? GridRound2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRound2Icon instead. */
export { GridRound2Icon as GridRound2 };

const GridRound2MinusVariants = {
  "default": GridRound2MinusIconDefault,
  "light": GridRound2MinusIconLight,
  "regular": GridRound2MinusIconRegular,
  "thin": GridRound2MinusIconThin,
};

export const GridRound2MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRound2MinusVariants[variant as keyof typeof GridRound2MinusVariants]
      ?? GridRound2MinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRound2MinusIcon instead. */
export { GridRound2MinusIcon as GridRound2Minus };

const GridRound2PlusVariants = {
  "default": GridRound2PlusIconDefault,
  "light": GridRound2PlusIconLight,
  "regular": GridRound2PlusIconRegular,
  "thin": GridRound2PlusIconThin,
};

export const GridRound2PlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRound2PlusVariants[variant as keyof typeof GridRound2PlusVariants]
      ?? GridRound2PlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRound2PlusIcon instead. */
export { GridRound2PlusIcon as GridRound2Plus };

const GridRound4Variants = {
  "default": GridRound4IconDefault,
  "light": GridRound4IconLight,
  "regular": GridRound4IconRegular,
  "thin": GridRound4IconThin,
};

export const GridRound4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRound4Variants[variant as keyof typeof GridRound4Variants]
      ?? GridRound4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRound4Icon instead. */
export { GridRound4Icon as GridRound4 };

const GridRound5Variants = {
  "default": GridRound5IconDefault,
  "light": GridRound5IconLight,
  "regular": GridRound5IconRegular,
  "thin": GridRound5IconThin,
};

export const GridRound5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRound5Variants[variant as keyof typeof GridRound5Variants]
      ?? GridRound5Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRound5Icon instead. */
export { GridRound5Icon as GridRound5 };

const GridVerticalVariants = {
  "default": GridVerticalIconDefault,
  "light": GridVerticalIconLight,
  "regular": GridVerticalIconRegular,
  "thin": GridVerticalIconThin,
};

export const GridVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVerticalVariants[variant as keyof typeof GridVerticalVariants]
      ?? GridVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridVerticalIcon instead. */
export { GridVerticalIcon as GridVertical };

const GrillVariants = {
  "default": GrillIconDefault,
  "light": GrillIconLight,
  "regular": GrillIconRegular,
  "thin": GrillIconThin,
};

export const GrillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GrillVariants[variant as keyof typeof GrillVariants]
      ?? GrillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GrillIcon instead. */
export { GrillIcon as Grill };

const GrillFireVariants = {
  "default": GrillFireIconDefault,
  "light": GrillFireIconLight,
  "regular": GrillFireIconRegular,
  "thin": GrillFireIconThin,
};

export const GrillFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GrillFireVariants[variant as keyof typeof GrillFireVariants]
      ?? GrillFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GrillFireIcon instead. */
export { GrillFireIcon as GrillFire };

const GrillHotVariants = {
  "default": GrillHotIconDefault,
  "light": GrillHotIconLight,
  "regular": GrillHotIconRegular,
  "thin": GrillHotIconThin,
};

export const GrillHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GrillHotVariants[variant as keyof typeof GrillHotVariants]
      ?? GrillHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GrillHotIcon instead. */
export { GrillHotIcon as GrillHot };

const GripDotsVariants = {
  "default": GripDotsIconDefault,
  "light": GripDotsIconLight,
  "regular": GripDotsIconRegular,
  "thin": GripDotsIconThin,
};

export const GripDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GripDotsVariants[variant as keyof typeof GripDotsVariants]
      ?? GripDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GripDotsIcon instead. */
export { GripDotsIcon as GripDots };

const GripDotsVerticalVariants = {
  "default": GripDotsVerticalIconDefault,
  "light": GripDotsVerticalIconLight,
  "regular": GripDotsVerticalIconRegular,
  "thin": GripDotsVerticalIconThin,
};

export const GripDotsVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GripDotsVerticalVariants[variant as keyof typeof GripDotsVerticalVariants]
      ?? GripDotsVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GripDotsVerticalIcon instead. */
export { GripDotsVerticalIcon as GripDotsVertical };

const GripLinesVariants = {
  "default": GripLinesIconDefault,
  "light": GripLinesIconLight,
  "regular": GripLinesIconRegular,
  "thin": GripLinesIconThin,
};

export const GripLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GripLinesVariants[variant as keyof typeof GripLinesVariants]
      ?? GripLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GripLinesIcon instead. */
export { GripLinesIcon as GripLines };

const GripLinesVerticalVariants = {
  "default": GripLinesVerticalIconDefault,
  "light": GripLinesVerticalIconLight,
  "regular": GripLinesVerticalIconRegular,
  "thin": GripLinesVerticalIconThin,
};

export const GripLinesVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GripLinesVerticalVariants[variant as keyof typeof GripLinesVerticalVariants]
      ?? GripLinesVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GripLinesVerticalIcon instead. */
export { GripLinesVerticalIcon as GripLinesVertical };

const GroupArrowsRotateVariants = {
  "default": GroupArrowsRotateIconDefault,
  "light": GroupArrowsRotateIconLight,
  "regular": GroupArrowsRotateIconRegular,
  "thin": GroupArrowsRotateIconThin,
};

export const GroupArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GroupArrowsRotateVariants[variant as keyof typeof GroupArrowsRotateVariants]
      ?? GroupArrowsRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GroupArrowsRotateIcon instead. */
export { GroupArrowsRotateIcon as GroupArrowsRotate };

const GuaraniSignVariants = {
  "default": GuaraniSignIconDefault,
  "light": GuaraniSignIconLight,
  "regular": GuaraniSignIconRegular,
  "thin": GuaraniSignIconThin,
};

export const GuaraniSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GuaraniSignVariants[variant as keyof typeof GuaraniSignVariants]
      ?? GuaraniSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GuaraniSignIcon instead. */
export { GuaraniSignIcon as GuaraniSign };

const GuitarVariants = {
  "default": GuitarIconDefault,
  "light": GuitarIconLight,
  "regular": GuitarIconRegular,
  "thin": GuitarIconThin,
};

export const GuitarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GuitarVariants[variant as keyof typeof GuitarVariants]
      ?? GuitarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GuitarIcon instead. */
export { GuitarIcon as Guitar };

const GuitarElectricVariants = {
  "default": GuitarElectricIconDefault,
  "light": GuitarElectricIconLight,
  "regular": GuitarElectricIconRegular,
  "thin": GuitarElectricIconThin,
};

export const GuitarElectricIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GuitarElectricVariants[variant as keyof typeof GuitarElectricVariants]
      ?? GuitarElectricVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GuitarElectricIcon instead. */
export { GuitarElectricIcon as GuitarElectric };

const GuitarsVariants = {
  "default": GuitarsIconDefault,
  "light": GuitarsIconLight,
  "regular": GuitarsIconRegular,
  "thin": GuitarsIconThin,
};

export const GuitarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GuitarsVariants[variant as keyof typeof GuitarsVariants]
      ?? GuitarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GuitarsIcon instead. */
export { GuitarsIcon as Guitars };

const GunVariants = {
  "default": GunIconDefault,
  "light": GunIconLight,
  "regular": GunIconRegular,
  "thin": GunIconThin,
};

export const GunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GunVariants[variant as keyof typeof GunVariants]
      ?? GunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GunIcon instead. */
export { GunIcon as Gun };

const GunSlashVariants = {
  "default": GunSlashIconDefault,
  "light": GunSlashIconLight,
  "regular": GunSlashIconRegular,
  "thin": GunSlashIconThin,
};

export const GunSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GunSlashVariants[variant as keyof typeof GunSlashVariants]
      ?? GunSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GunSlashIcon instead. */
export { GunSlashIcon as GunSlash };

const GunSquirtVariants = {
  "default": GunSquirtIconDefault,
  "light": GunSquirtIconLight,
  "regular": GunSquirtIconRegular,
  "thin": GunSquirtIconThin,
};

export const GunSquirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GunSquirtVariants[variant as keyof typeof GunSquirtVariants]
      ?? GunSquirtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GunSquirtIcon instead. */
export { GunSquirtIcon as GunSquirt };

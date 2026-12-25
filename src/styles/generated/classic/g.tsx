import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GIconLight,
  GIconRegular,
  GIconSolid,
  GIconThin,
  GalaxyIconLight,
  GalaxyIconRegular,
  GalaxyIconSolid,
  GalaxyIconThin,
  GalleryThumbnailsIconLight,
  GalleryThumbnailsIconRegular,
  GalleryThumbnailsIconSolid,
  GalleryThumbnailsIconThin,
  GameBoardIconLight,
  GameBoardIconRegular,
  GameBoardIconSolid,
  GameBoardIconThin,
  GameBoardAltIconLight,
  GameBoardAltIconRegular,
  GameBoardAltIconSolid,
  GameBoardAltIconThin,
  GameConsoleHandheldIconLight,
  GameConsoleHandheldIconRegular,
  GameConsoleHandheldIconSolid,
  GameConsoleHandheldIconThin,
  GameConsoleHandheldCrankIconLight,
  GameConsoleHandheldCrankIconRegular,
  GameConsoleHandheldCrankIconSolid,
  GameConsoleHandheldCrankIconThin,
  GamepadIconLight,
  GamepadIconRegular,
  GamepadIconSolid,
  GamepadIconThin,
  GamepadAltIconLight,
  GamepadAltIconRegular,
  GamepadAltIconSolid,
  GamepadAltIconThin,
  GarageIconLight,
  GarageIconRegular,
  GarageIconSolid,
  GarageIconThin,
  GarageCarIconLight,
  GarageCarIconRegular,
  GarageCarIconSolid,
  GarageCarIconThin,
  GarageEmptyIconLight,
  GarageEmptyIconRegular,
  GarageEmptyIconSolid,
  GarageEmptyIconThin,
  GarageOpenIconLight,
  GarageOpenIconRegular,
  GarageOpenIconSolid,
  GarageOpenIconThin,
  GarlicIconLight,
  GarlicIconRegular,
  GarlicIconSolid,
  GarlicIconThin,
  GasPumpIconLight,
  GasPumpIconRegular,
  GasPumpIconSolid,
  GasPumpIconThin,
  GasPumpLeftIconLight,
  GasPumpLeftIconRegular,
  GasPumpLeftIconSolid,
  GasPumpLeftIconThin,
  GasPumpRightIconLight,
  GasPumpRightIconRegular,
  GasPumpRightIconSolid,
  GasPumpRightIconThin,
  GasPumpSlashIconLight,
  GasPumpSlashIconRegular,
  GasPumpSlashIconSolid,
  GasPumpSlashIconThin,
  GaugeCircleBoltIconLight,
  GaugeCircleBoltIconRegular,
  GaugeCircleBoltIconSolid,
  GaugeCircleBoltIconThin,
  GaugeCircleMinusIconLight,
  GaugeCircleMinusIconRegular,
  GaugeCircleMinusIconSolid,
  GaugeCircleMinusIconThin,
  GaugeCirclePlusIconLight,
  GaugeCirclePlusIconRegular,
  GaugeCirclePlusIconSolid,
  GaugeCirclePlusIconThin,
  GaugeHighIconLight,
  GaugeHighIconRegular,
  GaugeHighIconSolid,
  GaugeHighIconThin,
  GaugeLowIconLight,
  GaugeLowIconRegular,
  GaugeLowIconSolid,
  GaugeLowIconThin,
  GaugeMaxIconLight,
  GaugeMaxIconRegular,
  GaugeMaxIconSolid,
  GaugeMaxIconThin,
  GaugeMinIconLight,
  GaugeMinIconRegular,
  GaugeMinIconSolid,
  GaugeMinIconThin,
  GaugeSimpleIconLight,
  GaugeSimpleIconRegular,
  GaugeSimpleIconSolid,
  GaugeSimpleIconThin,
  GaugeSimpleHighIconLight,
  GaugeSimpleHighIconRegular,
  GaugeSimpleHighIconSolid,
  GaugeSimpleHighIconThin,
  GaugeSimpleLowIconLight,
  GaugeSimpleLowIconRegular,
  GaugeSimpleLowIconSolid,
  GaugeSimpleLowIconThin,
  GaugeSimpleMaxIconLight,
  GaugeSimpleMaxIconRegular,
  GaugeSimpleMaxIconSolid,
  GaugeSimpleMaxIconThin,
  GaugeSimpleMinIconLight,
  GaugeSimpleMinIconRegular,
  GaugeSimpleMinIconSolid,
  GaugeSimpleMinIconThin,
  GavelIconLight,
  GavelIconRegular,
  GavelIconSolid,
  GavelIconThin,
  GbpIconLight,
  GbpIconRegular,
  GbpIconSolid,
  GbpIconThin,
  GearApiIconLight,
  GearApiIconRegular,
  GearApiIconSolid,
  GearApiIconThin,
  GearCodeIconLight,
  GearCodeIconRegular,
  GearCodeIconSolid,
  GearCodeIconThin,
  GearComplexIconLight,
  GearComplexIconRegular,
  GearComplexIconSolid,
  GearComplexIconThin,
  GearComplexApiIconLight,
  GearComplexApiIconRegular,
  GearComplexApiIconSolid,
  GearComplexApiIconThin,
  GearComplexCodeIconLight,
  GearComplexCodeIconRegular,
  GearComplexCodeIconSolid,
  GearComplexCodeIconThin,
  GemIconLight,
  GemIconRegular,
  GemIconSolid,
  GemIconThin,
  GeminiIconLight,
  GeminiIconRegular,
  GeminiIconSolid,
  GeminiIconThin,
  GenderlessIconLight,
  GenderlessIconRegular,
  GenderlessIconSolid,
  GenderlessIconThin,
  GhostIconLight,
  GhostIconRegular,
  GhostIconSolid,
  GhostIconThin,
  GifIconLight,
  GifIconRegular,
  GifIconSolid,
  GifIconThin,
  GiftIconLight,
  GiftIconRegular,
  GiftIconSolid,
  GiftIconThin,
  GiftCardIconLight,
  GiftCardIconRegular,
  GiftCardIconSolid,
  GiftCardIconThin,
  GiftsIconLight,
  GiftsIconRegular,
  GiftsIconSolid,
  GiftsIconThin,
  GingerbreadManIconLight,
  GingerbreadManIconRegular,
  GingerbreadManIconSolid,
  GingerbreadManIconThin,
  GlassIconLight,
  GlassIconRegular,
  GlassIconSolid,
  GlassIconThin,
  GlassCitrusIconLight,
  GlassCitrusIconRegular,
  GlassCitrusIconSolid,
  GlassCitrusIconThin,
  GlassEmptyIconLight,
  GlassEmptyIconRegular,
  GlassEmptyIconSolid,
  GlassEmptyIconThin,
  GlassHalfIconLight,
  GlassHalfIconRegular,
  GlassHalfIconSolid,
  GlassHalfIconThin,
  GlassMartiniIconLight,
  GlassMartiniIconRegular,
  GlassMartiniIconSolid,
  GlassMartiniIconThin,
  GlassMartiniAltIconLight,
  GlassMartiniAltIconRegular,
  GlassMartiniAltIconSolid,
  GlassMartiniAltIconThin,
  GlassWaterIconLight,
  GlassWaterIconRegular,
  GlassWaterIconSolid,
  GlassWaterIconThin,
  GlassWaterDropletIconLight,
  GlassWaterDropletIconRegular,
  GlassWaterDropletIconSolid,
  GlassWaterDropletIconThin,
  GlassWhiskeyIconLight,
  GlassWhiskeyIconRegular,
  GlassWhiskeyIconSolid,
  GlassWhiskeyIconThin,
  GlassWhiskeyRocksIconLight,
  GlassWhiskeyRocksIconRegular,
  GlassWhiskeyRocksIconSolid,
  GlassWhiskeyRocksIconThin,
  GlassesIconLight,
  GlassesIconRegular,
  GlassesIconSolid,
  GlassesIconThin,
  GlassesAltIconLight,
  GlassesAltIconRegular,
  GlassesAltIconSolid,
  GlassesAltIconThin,
  GlobeIconLight,
  GlobeIconRegular,
  GlobeIconSolid,
  GlobeIconThin,
  GlobePointerIconLight,
  GlobePointerIconRegular,
  GlobePointerIconSolid,
  GlobePointerIconThin,
  GlobeSnowIconLight,
  GlobeSnowIconRegular,
  GlobeSnowIconSolid,
  GlobeSnowIconThin,
  GlobeStandIconLight,
  GlobeStandIconRegular,
  GlobeStandIconSolid,
  GlobeStandIconThin,
  GlobeWifiIconLight,
  GlobeWifiIconRegular,
  GlobeWifiIconSolid,
  GlobeWifiIconThin,
  GlobeWwwIconLight,
  GlobeWwwIconRegular,
  GlobeWwwIconSolid,
  GlobeWwwIconThin,
  GoalNetIconLight,
  GoalNetIconRegular,
  GoalNetIconSolid,
  GoalNetIconThin,
  GolfBallIconLight,
  GolfBallIconRegular,
  GolfBallIconSolid,
  GolfBallIconThin,
  GolfClubIconLight,
  GolfClubIconRegular,
  GolfClubIconSolid,
  GolfClubIconThin,
  GolfFlagHoleIconLight,
  GolfFlagHoleIconRegular,
  GolfFlagHoleIconSolid,
  GolfFlagHoleIconThin,
  GopuramIconLight,
  GopuramIconRegular,
  GopuramIconSolid,
  GopuramIconThin,
  GpuIconLight,
  GpuIconRegular,
  GpuIconSolid,
  GpuIconThin,
  GraduationCapIconLight,
  GraduationCapIconRegular,
  GraduationCapIconSolid,
  GraduationCapIconThin,
  GramophoneIconLight,
  GramophoneIconRegular,
  GramophoneIconSolid,
  GramophoneIconThin,
  GrapesIconLight,
  GrapesIconRegular,
  GrapesIconSolid,
  GrapesIconThin,
  GrateIconLight,
  GrateIconRegular,
  GrateIconSolid,
  GrateIconThin,
  GrateDropletIconLight,
  GrateDropletIconRegular,
  GrateDropletIconSolid,
  GrateDropletIconThin,
  GreaterThanIconLight,
  GreaterThanIconRegular,
  GreaterThanIconSolid,
  GreaterThanIconThin,
  GreaterThanEqualIconLight,
  GreaterThanEqualIconRegular,
  GreaterThanEqualIconSolid,
  GreaterThanEqualIconThin,
  GridIconLight,
  GridIconRegular,
  GridIconSolid,
  GridIconThin,
  Grid2IconLight,
  Grid2IconRegular,
  Grid2IconSolid,
  Grid2IconThin,
  Grid2MinusIconLight,
  Grid2MinusIconRegular,
  Grid2MinusIconSolid,
  Grid2MinusIconThin,
  Grid2PlusIconLight,
  Grid2PlusIconRegular,
  Grid2PlusIconSolid,
  Grid2PlusIconThin,
  Grid4IconLight,
  Grid4IconRegular,
  Grid4IconSolid,
  Grid4IconThin,
  Grid5IconLight,
  Grid5IconRegular,
  Grid5IconSolid,
  Grid5IconThin,
  GridDividersIconLight,
  GridDividersIconRegular,
  GridDividersIconSolid,
  GridDividersIconThin,
  GridHorizontalIconLight,
  GridHorizontalIconRegular,
  GridHorizontalIconSolid,
  GridHorizontalIconThin,
  GridRoundIconLight,
  GridRoundIconRegular,
  GridRoundIconSolid,
  GridRoundIconThin,
  GridRound2IconLight,
  GridRound2IconRegular,
  GridRound2IconSolid,
  GridRound2IconThin,
  GridRound2MinusIconLight,
  GridRound2MinusIconRegular,
  GridRound2MinusIconSolid,
  GridRound2MinusIconThin,
  GridRound2PlusIconLight,
  GridRound2PlusIconRegular,
  GridRound2PlusIconSolid,
  GridRound2PlusIconThin,
  GridRound4IconLight,
  GridRound4IconRegular,
  GridRound4IconSolid,
  GridRound4IconThin,
  GridRound5IconLight,
  GridRound5IconRegular,
  GridRound5IconSolid,
  GridRound5IconThin,
  GridVerticalIconLight,
  GridVerticalIconRegular,
  GridVerticalIconSolid,
  GridVerticalIconThin,
  GrillIconLight,
  GrillIconRegular,
  GrillIconSolid,
  GrillIconThin,
  GrillFireIconLight,
  GrillFireIconRegular,
  GrillFireIconSolid,
  GrillFireIconThin,
  GrillHotIconLight,
  GrillHotIconRegular,
  GrillHotIconSolid,
  GrillHotIconThin,
  GripDotsIconLight,
  GripDotsIconRegular,
  GripDotsIconSolid,
  GripDotsIconThin,
  GripDotsVerticalIconLight,
  GripDotsVerticalIconRegular,
  GripDotsVerticalIconSolid,
  GripDotsVerticalIconThin,
  GripLinesIconLight,
  GripLinesIconRegular,
  GripLinesIconSolid,
  GripLinesIconThin,
  GripLinesVerticalIconLight,
  GripLinesVerticalIconRegular,
  GripLinesVerticalIconSolid,
  GripLinesVerticalIconThin,
  GroupArrowsRotateIconLight,
  GroupArrowsRotateIconRegular,
  GroupArrowsRotateIconSolid,
  GroupArrowsRotateIconThin,
  GuaraniSignIconLight,
  GuaraniSignIconRegular,
  GuaraniSignIconSolid,
  GuaraniSignIconThin,
  GuitarIconLight,
  GuitarIconRegular,
  GuitarIconSolid,
  GuitarIconThin,
  GuitarElectricIconLight,
  GuitarElectricIconRegular,
  GuitarElectricIconSolid,
  GuitarElectricIconThin,
  GuitarsIconLight,
  GuitarsIconRegular,
  GuitarsIconSolid,
  GuitarsIconThin,
  GunIconLight,
  GunIconRegular,
  GunIconSolid,
  GunIconThin,
  GunSlashIconLight,
  GunSlashIconRegular,
  GunSlashIconSolid,
  GunSlashIconThin,
  GunSquirtIconLight,
  GunSquirtIconRegular,
  GunSquirtIconSolid,
  GunSquirtIconThin,
} from "../../../icons/static/classic/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GVariants = {
  "light": GIconLight,
  "regular": GIconRegular,
  "solid": GIconSolid,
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
  "light": GalaxyIconLight,
  "regular": GalaxyIconRegular,
  "solid": GalaxyIconSolid,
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
  "light": GalleryThumbnailsIconLight,
  "regular": GalleryThumbnailsIconRegular,
  "solid": GalleryThumbnailsIconSolid,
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
  "light": GameBoardIconLight,
  "regular": GameBoardIconRegular,
  "solid": GameBoardIconSolid,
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
  "light": GameBoardAltIconLight,
  "regular": GameBoardAltIconRegular,
  "solid": GameBoardAltIconSolid,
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
  "light": GameConsoleHandheldIconLight,
  "regular": GameConsoleHandheldIconRegular,
  "solid": GameConsoleHandheldIconSolid,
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
  "light": GameConsoleHandheldCrankIconLight,
  "regular": GameConsoleHandheldCrankIconRegular,
  "solid": GameConsoleHandheldCrankIconSolid,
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
  "light": GamepadIconLight,
  "regular": GamepadIconRegular,
  "solid": GamepadIconSolid,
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
  "light": GamepadAltIconLight,
  "regular": GamepadAltIconRegular,
  "solid": GamepadAltIconSolid,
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
  "light": GarageIconLight,
  "regular": GarageIconRegular,
  "solid": GarageIconSolid,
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
  "light": GarageCarIconLight,
  "regular": GarageCarIconRegular,
  "solid": GarageCarIconSolid,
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
  "light": GarageEmptyIconLight,
  "regular": GarageEmptyIconRegular,
  "solid": GarageEmptyIconSolid,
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
  "light": GarageOpenIconLight,
  "regular": GarageOpenIconRegular,
  "solid": GarageOpenIconSolid,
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
  "light": GarlicIconLight,
  "regular": GarlicIconRegular,
  "solid": GarlicIconSolid,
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
  "light": GasPumpIconLight,
  "regular": GasPumpIconRegular,
  "solid": GasPumpIconSolid,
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
  "light": GasPumpLeftIconLight,
  "regular": GasPumpLeftIconRegular,
  "solid": GasPumpLeftIconSolid,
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
  "light": GasPumpRightIconLight,
  "regular": GasPumpRightIconRegular,
  "solid": GasPumpRightIconSolid,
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
  "light": GasPumpSlashIconLight,
  "regular": GasPumpSlashIconRegular,
  "solid": GasPumpSlashIconSolid,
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
  "light": GaugeCircleBoltIconLight,
  "regular": GaugeCircleBoltIconRegular,
  "solid": GaugeCircleBoltIconSolid,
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
  "light": GaugeCircleMinusIconLight,
  "regular": GaugeCircleMinusIconRegular,
  "solid": GaugeCircleMinusIconSolid,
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
  "light": GaugeCirclePlusIconLight,
  "regular": GaugeCirclePlusIconRegular,
  "solid": GaugeCirclePlusIconSolid,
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
  "light": GaugeHighIconLight,
  "regular": GaugeHighIconRegular,
  "solid": GaugeHighIconSolid,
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
  "light": GaugeLowIconLight,
  "regular": GaugeLowIconRegular,
  "solid": GaugeLowIconSolid,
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
  "light": GaugeMaxIconLight,
  "regular": GaugeMaxIconRegular,
  "solid": GaugeMaxIconSolid,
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
  "light": GaugeMinIconLight,
  "regular": GaugeMinIconRegular,
  "solid": GaugeMinIconSolid,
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
  "light": GaugeSimpleIconLight,
  "regular": GaugeSimpleIconRegular,
  "solid": GaugeSimpleIconSolid,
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
  "light": GaugeSimpleHighIconLight,
  "regular": GaugeSimpleHighIconRegular,
  "solid": GaugeSimpleHighIconSolid,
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
  "light": GaugeSimpleLowIconLight,
  "regular": GaugeSimpleLowIconRegular,
  "solid": GaugeSimpleLowIconSolid,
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
  "light": GaugeSimpleMaxIconLight,
  "regular": GaugeSimpleMaxIconRegular,
  "solid": GaugeSimpleMaxIconSolid,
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
  "light": GaugeSimpleMinIconLight,
  "regular": GaugeSimpleMinIconRegular,
  "solid": GaugeSimpleMinIconSolid,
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
  "light": GavelIconLight,
  "regular": GavelIconRegular,
  "solid": GavelIconSolid,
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
  "light": GbpIconLight,
  "regular": GbpIconRegular,
  "solid": GbpIconSolid,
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
  "light": GearApiIconLight,
  "regular": GearApiIconRegular,
  "solid": GearApiIconSolid,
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
  "light": GearCodeIconLight,
  "regular": GearCodeIconRegular,
  "solid": GearCodeIconSolid,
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
  "light": GearComplexIconLight,
  "regular": GearComplexIconRegular,
  "solid": GearComplexIconSolid,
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
  "light": GearComplexApiIconLight,
  "regular": GearComplexApiIconRegular,
  "solid": GearComplexApiIconSolid,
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
  "light": GearComplexCodeIconLight,
  "regular": GearComplexCodeIconRegular,
  "solid": GearComplexCodeIconSolid,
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
  "light": GemIconLight,
  "regular": GemIconRegular,
  "solid": GemIconSolid,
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
  "solid": GeminiIconSolid,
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
  "light": GenderlessIconLight,
  "regular": GenderlessIconRegular,
  "solid": GenderlessIconSolid,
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
  "light": GhostIconLight,
  "regular": GhostIconRegular,
  "solid": GhostIconSolid,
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
  "light": GifIconLight,
  "regular": GifIconRegular,
  "solid": GifIconSolid,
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
  "light": GiftIconLight,
  "regular": GiftIconRegular,
  "solid": GiftIconSolid,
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
  "light": GiftCardIconLight,
  "regular": GiftCardIconRegular,
  "solid": GiftCardIconSolid,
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
  "light": GiftsIconLight,
  "regular": GiftsIconRegular,
  "solid": GiftsIconSolid,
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
  "light": GingerbreadManIconLight,
  "regular": GingerbreadManIconRegular,
  "solid": GingerbreadManIconSolid,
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
  "light": GlassIconLight,
  "regular": GlassIconRegular,
  "solid": GlassIconSolid,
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
  "light": GlassCitrusIconLight,
  "regular": GlassCitrusIconRegular,
  "solid": GlassCitrusIconSolid,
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
  "solid": GlassEmptyIconSolid,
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
  "light": GlassHalfIconLight,
  "regular": GlassHalfIconRegular,
  "solid": GlassHalfIconSolid,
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
  "solid": GlassMartiniIconSolid,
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
  "light": GlassMartiniAltIconLight,
  "regular": GlassMartiniAltIconRegular,
  "solid": GlassMartiniAltIconSolid,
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
  "light": GlassWaterIconLight,
  "regular": GlassWaterIconRegular,
  "solid": GlassWaterIconSolid,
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
  "light": GlassWaterDropletIconLight,
  "regular": GlassWaterDropletIconRegular,
  "solid": GlassWaterDropletIconSolid,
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
  "light": GlassWhiskeyIconLight,
  "regular": GlassWhiskeyIconRegular,
  "solid": GlassWhiskeyIconSolid,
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
  "light": GlassWhiskeyRocksIconLight,
  "regular": GlassWhiskeyRocksIconRegular,
  "solid": GlassWhiskeyRocksIconSolid,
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
  "light": GlassesIconLight,
  "regular": GlassesIconRegular,
  "solid": GlassesIconSolid,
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
  "light": GlassesAltIconLight,
  "regular": GlassesAltIconRegular,
  "solid": GlassesAltIconSolid,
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
  "light": GlobeIconLight,
  "regular": GlobeIconRegular,
  "solid": GlobeIconSolid,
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
  "light": GlobePointerIconLight,
  "regular": GlobePointerIconRegular,
  "solid": GlobePointerIconSolid,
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
  "light": GlobeSnowIconLight,
  "regular": GlobeSnowIconRegular,
  "solid": GlobeSnowIconSolid,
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
  "light": GlobeStandIconLight,
  "regular": GlobeStandIconRegular,
  "solid": GlobeStandIconSolid,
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
  "light": GlobeWifiIconLight,
  "regular": GlobeWifiIconRegular,
  "solid": GlobeWifiIconSolid,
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
  "light": GlobeWwwIconLight,
  "regular": GlobeWwwIconRegular,
  "solid": GlobeWwwIconSolid,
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
  "light": GoalNetIconLight,
  "regular": GoalNetIconRegular,
  "solid": GoalNetIconSolid,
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
  "light": GolfBallIconLight,
  "regular": GolfBallIconRegular,
  "solid": GolfBallIconSolid,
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
  "light": GolfClubIconLight,
  "regular": GolfClubIconRegular,
  "solid": GolfClubIconSolid,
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
  "light": GolfFlagHoleIconLight,
  "regular": GolfFlagHoleIconRegular,
  "solid": GolfFlagHoleIconSolid,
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
  "light": GopuramIconLight,
  "regular": GopuramIconRegular,
  "solid": GopuramIconSolid,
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
  "light": GpuIconLight,
  "regular": GpuIconRegular,
  "solid": GpuIconSolid,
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
  "light": GraduationCapIconLight,
  "regular": GraduationCapIconRegular,
  "solid": GraduationCapIconSolid,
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
  "light": GramophoneIconLight,
  "regular": GramophoneIconRegular,
  "solid": GramophoneIconSolid,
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
  "light": GrapesIconLight,
  "regular": GrapesIconRegular,
  "solid": GrapesIconSolid,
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
  "light": GrateIconLight,
  "regular": GrateIconRegular,
  "solid": GrateIconSolid,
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
  "light": GrateDropletIconLight,
  "regular": GrateDropletIconRegular,
  "solid": GrateDropletIconSolid,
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
  "solid": GreaterThanIconSolid,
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
  "light": GreaterThanEqualIconLight,
  "regular": GreaterThanEqualIconRegular,
  "solid": GreaterThanEqualIconSolid,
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
  "light": GridIconLight,
  "regular": GridIconRegular,
  "solid": GridIconSolid,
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
  "light": Grid2IconLight,
  "regular": Grid2IconRegular,
  "solid": Grid2IconSolid,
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
  "light": Grid2MinusIconLight,
  "regular": Grid2MinusIconRegular,
  "solid": Grid2MinusIconSolid,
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
  "light": Grid2PlusIconLight,
  "regular": Grid2PlusIconRegular,
  "solid": Grid2PlusIconSolid,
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
  "light": Grid4IconLight,
  "regular": Grid4IconRegular,
  "solid": Grid4IconSolid,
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
  "light": Grid5IconLight,
  "regular": Grid5IconRegular,
  "solid": Grid5IconSolid,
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
  "light": GridDividersIconLight,
  "regular": GridDividersIconRegular,
  "solid": GridDividersIconSolid,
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
  "light": GridHorizontalIconLight,
  "regular": GridHorizontalIconRegular,
  "solid": GridHorizontalIconSolid,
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
  "light": GridRoundIconLight,
  "regular": GridRoundIconRegular,
  "solid": GridRoundIconSolid,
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
  "light": GridRound2IconLight,
  "regular": GridRound2IconRegular,
  "solid": GridRound2IconSolid,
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
  "light": GridRound2MinusIconLight,
  "regular": GridRound2MinusIconRegular,
  "solid": GridRound2MinusIconSolid,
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
  "light": GridRound2PlusIconLight,
  "regular": GridRound2PlusIconRegular,
  "solid": GridRound2PlusIconSolid,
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
  "light": GridRound4IconLight,
  "regular": GridRound4IconRegular,
  "solid": GridRound4IconSolid,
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
  "light": GridRound5IconLight,
  "regular": GridRound5IconRegular,
  "solid": GridRound5IconSolid,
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
  "light": GridVerticalIconLight,
  "regular": GridVerticalIconRegular,
  "solid": GridVerticalIconSolid,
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
  "light": GrillIconLight,
  "regular": GrillIconRegular,
  "solid": GrillIconSolid,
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
  "light": GrillFireIconLight,
  "regular": GrillFireIconRegular,
  "solid": GrillFireIconSolid,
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
  "light": GrillHotIconLight,
  "regular": GrillHotIconRegular,
  "solid": GrillHotIconSolid,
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
  "light": GripDotsIconLight,
  "regular": GripDotsIconRegular,
  "solid": GripDotsIconSolid,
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
  "light": GripDotsVerticalIconLight,
  "regular": GripDotsVerticalIconRegular,
  "solid": GripDotsVerticalIconSolid,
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
  "light": GripLinesIconLight,
  "regular": GripLinesIconRegular,
  "solid": GripLinesIconSolid,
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
  "light": GripLinesVerticalIconLight,
  "regular": GripLinesVerticalIconRegular,
  "solid": GripLinesVerticalIconSolid,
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
  "light": GroupArrowsRotateIconLight,
  "regular": GroupArrowsRotateIconRegular,
  "solid": GroupArrowsRotateIconSolid,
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
  "light": GuaraniSignIconLight,
  "regular": GuaraniSignIconRegular,
  "solid": GuaraniSignIconSolid,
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
  "light": GuitarIconLight,
  "regular": GuitarIconRegular,
  "solid": GuitarIconSolid,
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
  "light": GuitarElectricIconLight,
  "regular": GuitarElectricIconRegular,
  "solid": GuitarElectricIconSolid,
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
  "light": GuitarsIconLight,
  "regular": GuitarsIconRegular,
  "solid": GuitarsIconSolid,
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
  "light": GunIconLight,
  "regular": GunIconRegular,
  "solid": GunIconSolid,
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
  "light": GunSlashIconLight,
  "regular": GunSlashIconRegular,
  "solid": GunSlashIconSolid,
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
  "light": GunSquirtIconLight,
  "regular": GunSquirtIconRegular,
  "solid": GunSquirtIconSolid,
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

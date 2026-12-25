import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DIconLight,
  DIconRegular,
  DIconThin,
  DaggerIconDefault,
  DaggerIconLight,
  DaggerIconRegular,
  DaggerIconThin,
  DanishKroneSignIconDefault,
  DanishKroneSignIconLight,
  DanishKroneSignIconRegular,
  DanishKroneSignIconThin,
  DashIconLight,
  DashIconRegular,
  DashIconThin,
  DashboardIconDefault,
  DashboardIconLight,
  DashboardIconRegular,
  DashboardIconThin,
  DatabaseIconDefault,
  DatabaseIconLight,
  DatabaseIconRegular,
  DatabaseIconThin,
  DeafIconDefault,
  DeafIconLight,
  DeafIconRegular,
  DeafIconThin,
  DedentIconDefault,
  DedentIconLight,
  DedentIconRegular,
  DedentIconThin,
  DeerIconDefault,
  DeerIconLight,
  DeerIconRegular,
  DeerIconThin,
  DeerRudolphIconDefault,
  DeerRudolphIconLight,
  DeerRudolphIconRegular,
  DeerRudolphIconThin,
  DeleteRightIconDefault,
  DeleteRightIconLight,
  DeleteRightIconRegular,
  DeleteRightIconThin,
  DemocratIconDefault,
  DemocratIconLight,
  DemocratIconRegular,
  DemocratIconThin,
  DeskIconDefault,
  DeskIconLight,
  DeskIconRegular,
  DeskIconThin,
  DesktopIconDefault,
  DesktopIconLight,
  DesktopIconRegular,
  DesktopIconThin,
  DesktopArrowDownIconDefault,
  DesktopArrowDownIconLight,
  DesktopArrowDownIconRegular,
  DesktopArrowDownIconThin,
  DesktopCodeIconDefault,
  DesktopCodeIconLight,
  DesktopCodeIconRegular,
  DesktopCodeIconThin,
  DesktopMedicalIconDefault,
  DesktopMedicalIconLight,
  DesktopMedicalIconRegular,
  DesktopMedicalIconThin,
  DesktopSlashIconDefault,
  DesktopSlashIconLight,
  DesktopSlashIconRegular,
  DesktopSlashIconThin,
  DewpointIconDefault,
  DewpointIconLight,
  DewpointIconRegular,
  DewpointIconThin,
  DharmachakraIconDefault,
  DharmachakraIconLight,
  DharmachakraIconRegular,
  DharmachakraIconThin,
  DiagnosesIconDefault,
  DiagnosesIconLight,
  DiagnosesIconRegular,
  DiagnosesIconThin,
  DiagramCellsIconDefault,
  DiagramCellsIconLight,
  DiagramCellsIconRegular,
  DiagramCellsIconThin,
  DiagramLeanCanvasIconDefault,
  DiagramLeanCanvasIconLight,
  DiagramLeanCanvasIconRegular,
  DiagramLeanCanvasIconThin,
  DiagramNestedIconDefault,
  DiagramNestedIconLight,
  DiagramNestedIconRegular,
  DiagramNestedIconThin,
  DiagramNextIconDefault,
  DiagramNextIconLight,
  DiagramNextIconRegular,
  DiagramNextIconThin,
  DiagramPredecessorIconDefault,
  DiagramPredecessorIconLight,
  DiagramPredecessorIconRegular,
  DiagramPredecessorIconThin,
  DiagramPreviousIconDefault,
  DiagramPreviousIconLight,
  DiagramPreviousIconRegular,
  DiagramPreviousIconThin,
  DiagramProjectIconDefault,
  DiagramProjectIconLight,
  DiagramProjectIconRegular,
  DiagramProjectIconThin,
  DiagramSankeyIconDefault,
  DiagramSankeyIconLight,
  DiagramSankeyIconRegular,
  DiagramSankeyIconThin,
  DiagramSubtaskIconDefault,
  DiagramSubtaskIconLight,
  DiagramSubtaskIconRegular,
  DiagramSubtaskIconThin,
  DiagramSuccessorIconDefault,
  DiagramSuccessorIconLight,
  DiagramSuccessorIconRegular,
  DiagramSuccessorIconThin,
  DiagramVennIconDefault,
  DiagramVennIconLight,
  DiagramVennIconRegular,
  DiagramVennIconThin,
  DialIconDefault,
  DialIconLight,
  DialIconRegular,
  DialIconThin,
  DialHighIconDefault,
  DialHighIconLight,
  DialHighIconRegular,
  DialHighIconThin,
  DialLowIconDefault,
  DialLowIconLight,
  DialLowIconRegular,
  DialLowIconThin,
  DialMaxIconDefault,
  DialMaxIconLight,
  DialMaxIconRegular,
  DialMaxIconThin,
  DialMedIconDefault,
  DialMedIconLight,
  DialMedIconRegular,
  DialMedIconThin,
  DialMedLowIconDefault,
  DialMedLowIconLight,
  DialMedLowIconRegular,
  DialMedLowIconThin,
  DialMinIconDefault,
  DialMinIconLight,
  DialMinIconRegular,
  DialMinIconThin,
  DialOffIconDefault,
  DialOffIconLight,
  DialOffIconRegular,
  DialOffIconThin,
  DialpadIconDefault,
  DialpadIconLight,
  DialpadIconRegular,
  DialpadIconThin,
  DiamondIconLight,
  DiamondIconRegular,
  DiamondIconThin,
  DiamondExclamationIconDefault,
  DiamondExclamationIconLight,
  DiamondExclamationIconRegular,
  DiamondExclamationIconThin,
  DiamondHalfIconDefault,
  DiamondHalfIconLight,
  DiamondHalfIconRegular,
  DiamondHalfIconThin,
  DiamondHalfStrokeIconDefault,
  DiamondHalfStrokeIconLight,
  DiamondHalfStrokeIconRegular,
  DiamondHalfStrokeIconThin,
  DiamondTurnRightIconDefault,
  DiamondTurnRightIconLight,
  DiamondTurnRightIconRegular,
  DiamondTurnRightIconThin,
  Diamonds4IconDefault,
  Diamonds4IconLight,
  Diamonds4IconRegular,
  Diamonds4IconThin,
  DiceIconDefault,
  DiceIconLight,
  DiceIconRegular,
  DiceIconThin,
  DiceD10IconDefault,
  DiceD10IconLight,
  DiceD10IconRegular,
  DiceD10IconThin,
  DiceD12IconDefault,
  DiceD12IconLight,
  DiceD12IconRegular,
  DiceD12IconThin,
  DiceD20IconDefault,
  DiceD20IconLight,
  DiceD20IconRegular,
  DiceD20IconThin,
  DiceD4IconDefault,
  DiceD4IconLight,
  DiceD4IconRegular,
  DiceD4IconThin,
  DiceD6IconDefault,
  DiceD6IconLight,
  DiceD6IconRegular,
  DiceD6IconThin,
  DiceD8IconDefault,
  DiceD8IconLight,
  DiceD8IconRegular,
  DiceD8IconThin,
  DiceFiveIconDefault,
  DiceFiveIconLight,
  DiceFiveIconRegular,
  DiceFiveIconThin,
  DiceFourIconDefault,
  DiceFourIconLight,
  DiceFourIconRegular,
  DiceFourIconThin,
  DiceOneIconDefault,
  DiceOneIconLight,
  DiceOneIconRegular,
  DiceOneIconThin,
  DiceSixIconDefault,
  DiceSixIconLight,
  DiceSixIconRegular,
  DiceSixIconThin,
  DiceThreeIconDefault,
  DiceThreeIconLight,
  DiceThreeIconRegular,
  DiceThreeIconThin,
  DiceTwoIconDefault,
  DiceTwoIconLight,
  DiceTwoIconRegular,
  DiceTwoIconThin,
  DiggingIconDefault,
  DiggingIconLight,
  DiggingIconRegular,
  DiggingIconThin,
  DigitalTachographIconDefault,
  DigitalTachographIconLight,
  DigitalTachographIconRegular,
  DigitalTachographIconThin,
  DinosaurIconDefault,
  DinosaurIconLight,
  DinosaurIconRegular,
  DinosaurIconThin,
  DiplomaIconDefault,
  DiplomaIconLight,
  DiplomaIconRegular,
  DiplomaIconThin,
  DirectionLeftRightIconDefault,
  DirectionLeftRightIconLight,
  DirectionLeftRightIconRegular,
  DirectionLeftRightIconThin,
  DirectionUpDownIconDefault,
  DirectionUpDownIconLight,
  DirectionUpDownIconRegular,
  DirectionUpDownIconThin,
  DiscDriveIconDefault,
  DiscDriveIconLight,
  DiscDriveIconRegular,
  DiscDriveIconThin,
  DiseaseIconDefault,
  DiseaseIconLight,
  DiseaseIconRegular,
  DiseaseIconThin,
  DisplayIconDefault,
  DisplayIconLight,
  DisplayIconRegular,
  DisplayIconThin,
  DisplayArrowDownIconDefault,
  DisplayArrowDownIconLight,
  DisplayArrowDownIconRegular,
  DisplayArrowDownIconThin,
  DisplayChartUpIconDefault,
  DisplayChartUpIconLight,
  DisplayChartUpIconRegular,
  DisplayChartUpIconThin,
  DisplayChartUpCircleCurrencyIconDefault,
  DisplayChartUpCircleCurrencyIconLight,
  DisplayChartUpCircleCurrencyIconRegular,
  DisplayChartUpCircleCurrencyIconThin,
  DisplayChartUpCircleDollarIconDefault,
  DisplayChartUpCircleDollarIconLight,
  DisplayChartUpCircleDollarIconRegular,
  DisplayChartUpCircleDollarIconThin,
  DistributeSpacingHorizontalIconDefault,
  DistributeSpacingHorizontalIconLight,
  DistributeSpacingHorizontalIconRegular,
  DistributeSpacingHorizontalIconThin,
  DistributeSpacingVerticalIconDefault,
  DistributeSpacingVerticalIconLight,
  DistributeSpacingVerticalIconRegular,
  DistributeSpacingVerticalIconThin,
  DivideIconDefault,
  DivideIconLight,
  DivideIconRegular,
  DivideIconThin,
  DizzyIconDefault,
  DizzyIconLight,
  DizzyIconRegular,
  DizzyIconThin,
  DnaIconDefault,
  DnaIconLight,
  DnaIconRegular,
  DnaIconThin,
  DoNotEnterIconDefault,
  DoNotEnterIconLight,
  DoNotEnterIconRegular,
  DoNotEnterIconThin,
  DogIconDefault,
  DogIconLight,
  DogIconRegular,
  DogIconThin,
  DogLeashedIconDefault,
  DogLeashedIconLight,
  DogLeashedIconRegular,
  DogLeashedIconThin,
  DollarIconDefault,
  DollarIconLight,
  DollarIconRegular,
  DollarIconThin,
  DollarSquareIconDefault,
  DollarSquareIconLight,
  DollarSquareIconRegular,
  DollarSquareIconThin,
  DollyIconDefault,
  DollyIconLight,
  DollyIconRegular,
  DollyIconThin,
  DollyEmptyIconDefault,
  DollyEmptyIconLight,
  DollyEmptyIconRegular,
  DollyEmptyIconThin,
  DolphinIconDefault,
  DolphinIconLight,
  DolphinIconRegular,
  DolphinIconThin,
  DongSignIconDefault,
  DongSignIconLight,
  DongSignIconRegular,
  DongSignIconThin,
  DonutIconDefault,
  DonutIconLight,
  DonutIconRegular,
  DonutIconThin,
  DoorClosedIconDefault,
  DoorClosedIconLight,
  DoorClosedIconRegular,
  DoorClosedIconThin,
  DoorOpenIconDefault,
  DoorOpenIconLight,
  DoorOpenIconRegular,
  DoorOpenIconThin,
  DotIconLight,
  DotIconRegular,
  DotIconThin,
  DoveIconDefault,
  DoveIconLight,
  DoveIconRegular,
  DoveIconThin,
  DownFromBracketIconDefault,
  DownFromBracketIconLight,
  DownFromBracketIconRegular,
  DownFromBracketIconThin,
  DownFromDottedLineIconDefault,
  DownFromDottedLineIconLight,
  DownFromDottedLineIconRegular,
  DownFromDottedLineIconThin,
  DownLeftIconDefault,
  DownLeftIconLight,
  DownLeftIconRegular,
  DownLeftIconThin,
  DownLongIconDefault,
  DownLongIconLight,
  DownLongIconRegular,
  DownLongIconThin,
  DownLongToLineIconDefault,
  DownLongToLineIconLight,
  DownLongToLineIconRegular,
  DownLongToLineIconThin,
  DownRightIconDefault,
  DownRightIconLight,
  DownRightIconRegular,
  DownRightIconThin,
  DownToBracketIconDefault,
  DownToBracketIconLight,
  DownToBracketIconRegular,
  DownToBracketIconThin,
  DownToDottedLineIconDefault,
  DownToDottedLineIconLight,
  DownToDottedLineIconRegular,
  DownToDottedLineIconThin,
  DownUpIconDefault,
  DownUpIconLight,
  DownUpIconRegular,
  DownUpIconThin,
  DownloadIconDefault,
  DownloadIconLight,
  DownloadIconRegular,
  DownloadIconThin,
  DragonIconDefault,
  DragonIconLight,
  DragonIconRegular,
  DragonIconThin,
  DrawCircleIconDefault,
  DrawCircleIconLight,
  DrawCircleIconRegular,
  DrawCircleIconThin,
  DrawPolygonIconDefault,
  DrawPolygonIconLight,
  DrawPolygonIconRegular,
  DrawPolygonIconThin,
  DrawSquareIconDefault,
  DrawSquareIconLight,
  DrawSquareIconRegular,
  DrawSquareIconThin,
  DreidelIconDefault,
  DreidelIconLight,
  DreidelIconRegular,
  DreidelIconThin,
  DressIconDefault,
  DressIconLight,
  DressIconRegular,
  DressIconThin,
  DresserIconDefault,
  DresserIconLight,
  DresserIconRegular,
  DresserIconThin,
  DriversLicenseIconDefault,
  DriversLicenseIconLight,
  DriversLicenseIconRegular,
  DriversLicenseIconThin,
  DroneIconDefault,
  DroneIconLight,
  DroneIconRegular,
  DroneIconThin,
  DroneAltIconDefault,
  DroneAltIconLight,
  DroneAltIconRegular,
  DroneAltIconThin,
  DropletIconDefault,
  DropletIconLight,
  DropletIconRegular,
  DropletIconThin,
  DropletPercentIconDefault,
  DropletPercentIconLight,
  DropletPercentIconRegular,
  DropletPercentIconThin,
  DropletPlusIconDefault,
  DropletPlusIconLight,
  DropletPlusIconRegular,
  DropletPlusIconThin,
  DropletSlashIconDefault,
  DropletSlashIconLight,
  DropletSlashIconRegular,
  DropletSlashIconThin,
  DrumIconDefault,
  DrumIconLight,
  DrumIconRegular,
  DrumIconThin,
  DrumSteelpanIconDefault,
  DrumSteelpanIconLight,
  DrumSteelpanIconRegular,
  DrumSteelpanIconThin,
  DrumstickIconDefault,
  DrumstickIconLight,
  DrumstickIconRegular,
  DrumstickIconThin,
  DrumstickBiteIconDefault,
  DrumstickBiteIconLight,
  DrumstickBiteIconRegular,
  DrumstickBiteIconThin,
  DryerIconDefault,
  DryerIconLight,
  DryerIconRegular,
  DryerIconThin,
  DryerAltIconDefault,
  DryerAltIconLight,
  DryerAltIconRegular,
  DryerAltIconThin,
  DuckIconDefault,
  DuckIconLight,
  DuckIconRegular,
  DuckIconThin,
  DumbbellIconDefault,
  DumbbellIconLight,
  DumbbellIconRegular,
  DumbbellIconThin,
  DumpsterIconDefault,
  DumpsterIconLight,
  DumpsterIconRegular,
  DumpsterIconThin,
  DumpsterFireIconDefault,
  DumpsterFireIconLight,
  DumpsterFireIconRegular,
  DumpsterFireIconThin,
  DungeonIconDefault,
  DungeonIconLight,
  DungeonIconRegular,
  DungeonIconThin,
} from "../../../icons/static/duotone/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DVariants = {
  "light": DIconLight,
  "regular": DIconRegular,
  "thin": DIconThin,
};

export const DIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DVariants[variant as keyof typeof DVariants]
      ?? DVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DIcon instead. */
export { DIcon as D };

const DaggerVariants = {
  "default": DaggerIconDefault,
  "light": DaggerIconLight,
  "regular": DaggerIconRegular,
  "thin": DaggerIconThin,
};

export const DaggerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DaggerVariants[variant as keyof typeof DaggerVariants]
      ?? DaggerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DaggerIcon instead. */
export { DaggerIcon as Dagger };

const DanishKroneSignVariants = {
  "default": DanishKroneSignIconDefault,
  "light": DanishKroneSignIconLight,
  "regular": DanishKroneSignIconRegular,
  "thin": DanishKroneSignIconThin,
};

export const DanishKroneSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DanishKroneSignVariants[variant as keyof typeof DanishKroneSignVariants]
      ?? DanishKroneSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DanishKroneSignIcon instead. */
export { DanishKroneSignIcon as DanishKroneSign };

const DashVariants = {
  "light": DashIconLight,
  "regular": DashIconRegular,
  "thin": DashIconThin,
};

export const DashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashVariants[variant as keyof typeof DashVariants]
      ?? DashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashIcon instead. */
export { DashIcon as Dash };

const DashboardVariants = {
  "default": DashboardIconDefault,
  "light": DashboardIconLight,
  "regular": DashboardIconRegular,
  "thin": DashboardIconThin,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "default": DatabaseIconDefault,
  "light": DatabaseIconLight,
  "regular": DatabaseIconRegular,
  "thin": DatabaseIconThin,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DeafVariants = {
  "default": DeafIconDefault,
  "light": DeafIconLight,
  "regular": DeafIconRegular,
  "thin": DeafIconThin,
};

export const DeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DeafVariants[variant as keyof typeof DeafVariants]
      ?? DeafVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DeafIcon instead. */
export { DeafIcon as Deaf };

const DedentVariants = {
  "default": DedentIconDefault,
  "light": DedentIconLight,
  "regular": DedentIconRegular,
  "thin": DedentIconThin,
};

export const DedentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DedentVariants[variant as keyof typeof DedentVariants]
      ?? DedentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DedentIcon instead. */
export { DedentIcon as Dedent };

const DeerVariants = {
  "default": DeerIconDefault,
  "light": DeerIconLight,
  "regular": DeerIconRegular,
  "thin": DeerIconThin,
};

export const DeerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DeerVariants[variant as keyof typeof DeerVariants]
      ?? DeerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DeerIcon instead. */
export { DeerIcon as Deer };

const DeerRudolphVariants = {
  "default": DeerRudolphIconDefault,
  "light": DeerRudolphIconLight,
  "regular": DeerRudolphIconRegular,
  "thin": DeerRudolphIconThin,
};

export const DeerRudolphIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DeerRudolphVariants[variant as keyof typeof DeerRudolphVariants]
      ?? DeerRudolphVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DeerRudolphIcon instead. */
export { DeerRudolphIcon as DeerRudolph };

const DeleteRightVariants = {
  "default": DeleteRightIconDefault,
  "light": DeleteRightIconLight,
  "regular": DeleteRightIconRegular,
  "thin": DeleteRightIconThin,
};

export const DeleteRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DeleteRightVariants[variant as keyof typeof DeleteRightVariants]
      ?? DeleteRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DeleteRightIcon instead. */
export { DeleteRightIcon as DeleteRight };

const DemocratVariants = {
  "default": DemocratIconDefault,
  "light": DemocratIconLight,
  "regular": DemocratIconRegular,
  "thin": DemocratIconThin,
};

export const DemocratIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DemocratVariants[variant as keyof typeof DemocratVariants]
      ?? DemocratVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DemocratIcon instead. */
export { DemocratIcon as Democrat };

const DeskVariants = {
  "default": DeskIconDefault,
  "light": DeskIconLight,
  "regular": DeskIconRegular,
  "thin": DeskIconThin,
};

export const DeskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DeskVariants[variant as keyof typeof DeskVariants]
      ?? DeskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DeskIcon instead. */
export { DeskIcon as Desk };

const DesktopVariants = {
  "default": DesktopIconDefault,
  "light": DesktopIconLight,
  "regular": DesktopIconRegular,
  "thin": DesktopIconThin,
};

export const DesktopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopVariants[variant as keyof typeof DesktopVariants]
      ?? DesktopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopIcon instead. */
export { DesktopIcon as Desktop };

const DesktopArrowDownVariants = {
  "default": DesktopArrowDownIconDefault,
  "light": DesktopArrowDownIconLight,
  "regular": DesktopArrowDownIconRegular,
  "thin": DesktopArrowDownIconThin,
};

export const DesktopArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopArrowDownVariants[variant as keyof typeof DesktopArrowDownVariants]
      ?? DesktopArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopArrowDownIcon instead. */
export { DesktopArrowDownIcon as DesktopArrowDown };

const DesktopCodeVariants = {
  "default": DesktopCodeIconDefault,
  "light": DesktopCodeIconLight,
  "regular": DesktopCodeIconRegular,
  "thin": DesktopCodeIconThin,
};

export const DesktopCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopCodeVariants[variant as keyof typeof DesktopCodeVariants]
      ?? DesktopCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopCodeIcon instead. */
export { DesktopCodeIcon as DesktopCode };

const DesktopMedicalVariants = {
  "default": DesktopMedicalIconDefault,
  "light": DesktopMedicalIconLight,
  "regular": DesktopMedicalIconRegular,
  "thin": DesktopMedicalIconThin,
};

export const DesktopMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopMedicalVariants[variant as keyof typeof DesktopMedicalVariants]
      ?? DesktopMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopMedicalIcon instead. */
export { DesktopMedicalIcon as DesktopMedical };

const DesktopSlashVariants = {
  "default": DesktopSlashIconDefault,
  "light": DesktopSlashIconLight,
  "regular": DesktopSlashIconRegular,
  "thin": DesktopSlashIconThin,
};

export const DesktopSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopSlashVariants[variant as keyof typeof DesktopSlashVariants]
      ?? DesktopSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopSlashIcon instead. */
export { DesktopSlashIcon as DesktopSlash };

const DewpointVariants = {
  "default": DewpointIconDefault,
  "light": DewpointIconLight,
  "regular": DewpointIconRegular,
  "thin": DewpointIconThin,
};

export const DewpointIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DewpointVariants[variant as keyof typeof DewpointVariants]
      ?? DewpointVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DewpointIcon instead. */
export { DewpointIcon as Dewpoint };

const DharmachakraVariants = {
  "default": DharmachakraIconDefault,
  "light": DharmachakraIconLight,
  "regular": DharmachakraIconRegular,
  "thin": DharmachakraIconThin,
};

export const DharmachakraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DharmachakraVariants[variant as keyof typeof DharmachakraVariants]
      ?? DharmachakraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DharmachakraIcon instead. */
export { DharmachakraIcon as Dharmachakra };

const DiagnosesVariants = {
  "default": DiagnosesIconDefault,
  "light": DiagnosesIconLight,
  "regular": DiagnosesIconRegular,
  "thin": DiagnosesIconThin,
};

export const DiagnosesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagnosesVariants[variant as keyof typeof DiagnosesVariants]
      ?? DiagnosesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagnosesIcon instead. */
export { DiagnosesIcon as Diagnoses };

const DiagramCellsVariants = {
  "default": DiagramCellsIconDefault,
  "light": DiagramCellsIconLight,
  "regular": DiagramCellsIconRegular,
  "thin": DiagramCellsIconThin,
};

export const DiagramCellsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramCellsVariants[variant as keyof typeof DiagramCellsVariants]
      ?? DiagramCellsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramCellsIcon instead. */
export { DiagramCellsIcon as DiagramCells };

const DiagramLeanCanvasVariants = {
  "default": DiagramLeanCanvasIconDefault,
  "light": DiagramLeanCanvasIconLight,
  "regular": DiagramLeanCanvasIconRegular,
  "thin": DiagramLeanCanvasIconThin,
};

export const DiagramLeanCanvasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramLeanCanvasVariants[variant as keyof typeof DiagramLeanCanvasVariants]
      ?? DiagramLeanCanvasVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramLeanCanvasIcon instead. */
export { DiagramLeanCanvasIcon as DiagramLeanCanvas };

const DiagramNestedVariants = {
  "default": DiagramNestedIconDefault,
  "light": DiagramNestedIconLight,
  "regular": DiagramNestedIconRegular,
  "thin": DiagramNestedIconThin,
};

export const DiagramNestedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramNestedVariants[variant as keyof typeof DiagramNestedVariants]
      ?? DiagramNestedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramNestedIcon instead. */
export { DiagramNestedIcon as DiagramNested };

const DiagramNextVariants = {
  "default": DiagramNextIconDefault,
  "light": DiagramNextIconLight,
  "regular": DiagramNextIconRegular,
  "thin": DiagramNextIconThin,
};

export const DiagramNextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramNextVariants[variant as keyof typeof DiagramNextVariants]
      ?? DiagramNextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramNextIcon instead. */
export { DiagramNextIcon as DiagramNext };

const DiagramPredecessorVariants = {
  "default": DiagramPredecessorIconDefault,
  "light": DiagramPredecessorIconLight,
  "regular": DiagramPredecessorIconRegular,
  "thin": DiagramPredecessorIconThin,
};

export const DiagramPredecessorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramPredecessorVariants[variant as keyof typeof DiagramPredecessorVariants]
      ?? DiagramPredecessorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramPredecessorIcon instead. */
export { DiagramPredecessorIcon as DiagramPredecessor };

const DiagramPreviousVariants = {
  "default": DiagramPreviousIconDefault,
  "light": DiagramPreviousIconLight,
  "regular": DiagramPreviousIconRegular,
  "thin": DiagramPreviousIconThin,
};

export const DiagramPreviousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramPreviousVariants[variant as keyof typeof DiagramPreviousVariants]
      ?? DiagramPreviousVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramPreviousIcon instead. */
export { DiagramPreviousIcon as DiagramPrevious };

const DiagramProjectVariants = {
  "default": DiagramProjectIconDefault,
  "light": DiagramProjectIconLight,
  "regular": DiagramProjectIconRegular,
  "thin": DiagramProjectIconThin,
};

export const DiagramProjectIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramProjectVariants[variant as keyof typeof DiagramProjectVariants]
      ?? DiagramProjectVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramProjectIcon instead. */
export { DiagramProjectIcon as DiagramProject };

const DiagramSankeyVariants = {
  "default": DiagramSankeyIconDefault,
  "light": DiagramSankeyIconLight,
  "regular": DiagramSankeyIconRegular,
  "thin": DiagramSankeyIconThin,
};

export const DiagramSankeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramSankeyVariants[variant as keyof typeof DiagramSankeyVariants]
      ?? DiagramSankeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramSankeyIcon instead. */
export { DiagramSankeyIcon as DiagramSankey };

const DiagramSubtaskVariants = {
  "default": DiagramSubtaskIconDefault,
  "light": DiagramSubtaskIconLight,
  "regular": DiagramSubtaskIconRegular,
  "thin": DiagramSubtaskIconThin,
};

export const DiagramSubtaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramSubtaskVariants[variant as keyof typeof DiagramSubtaskVariants]
      ?? DiagramSubtaskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramSubtaskIcon instead. */
export { DiagramSubtaskIcon as DiagramSubtask };

const DiagramSuccessorVariants = {
  "default": DiagramSuccessorIconDefault,
  "light": DiagramSuccessorIconLight,
  "regular": DiagramSuccessorIconRegular,
  "thin": DiagramSuccessorIconThin,
};

export const DiagramSuccessorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramSuccessorVariants[variant as keyof typeof DiagramSuccessorVariants]
      ?? DiagramSuccessorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramSuccessorIcon instead. */
export { DiagramSuccessorIcon as DiagramSuccessor };

const DiagramVennVariants = {
  "default": DiagramVennIconDefault,
  "light": DiagramVennIconLight,
  "regular": DiagramVennIconRegular,
  "thin": DiagramVennIconThin,
};

export const DiagramVennIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiagramVennVariants[variant as keyof typeof DiagramVennVariants]
      ?? DiagramVennVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiagramVennIcon instead. */
export { DiagramVennIcon as DiagramVenn };

const DialVariants = {
  "default": DialIconDefault,
  "light": DialIconLight,
  "regular": DialIconRegular,
  "thin": DialIconThin,
};

export const DialIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialVariants[variant as keyof typeof DialVariants]
      ?? DialVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialIcon instead. */
export { DialIcon as Dial };

const DialHighVariants = {
  "default": DialHighIconDefault,
  "light": DialHighIconLight,
  "regular": DialHighIconRegular,
  "thin": DialHighIconThin,
};

export const DialHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialHighVariants[variant as keyof typeof DialHighVariants]
      ?? DialHighVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialHighIcon instead. */
export { DialHighIcon as DialHigh };

const DialLowVariants = {
  "default": DialLowIconDefault,
  "light": DialLowIconLight,
  "regular": DialLowIconRegular,
  "thin": DialLowIconThin,
};

export const DialLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialLowVariants[variant as keyof typeof DialLowVariants]
      ?? DialLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialLowIcon instead. */
export { DialLowIcon as DialLow };

const DialMaxVariants = {
  "default": DialMaxIconDefault,
  "light": DialMaxIconLight,
  "regular": DialMaxIconRegular,
  "thin": DialMaxIconThin,
};

export const DialMaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialMaxVariants[variant as keyof typeof DialMaxVariants]
      ?? DialMaxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialMaxIcon instead. */
export { DialMaxIcon as DialMax };

const DialMedVariants = {
  "default": DialMedIconDefault,
  "light": DialMedIconLight,
  "regular": DialMedIconRegular,
  "thin": DialMedIconThin,
};

export const DialMedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialMedVariants[variant as keyof typeof DialMedVariants]
      ?? DialMedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialMedIcon instead. */
export { DialMedIcon as DialMed };

const DialMedLowVariants = {
  "default": DialMedLowIconDefault,
  "light": DialMedLowIconLight,
  "regular": DialMedLowIconRegular,
  "thin": DialMedLowIconThin,
};

export const DialMedLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialMedLowVariants[variant as keyof typeof DialMedLowVariants]
      ?? DialMedLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialMedLowIcon instead. */
export { DialMedLowIcon as DialMedLow };

const DialMinVariants = {
  "default": DialMinIconDefault,
  "light": DialMinIconLight,
  "regular": DialMinIconRegular,
  "thin": DialMinIconThin,
};

export const DialMinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialMinVariants[variant as keyof typeof DialMinVariants]
      ?? DialMinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialMinIcon instead. */
export { DialMinIcon as DialMin };

const DialOffVariants = {
  "default": DialOffIconDefault,
  "light": DialOffIconLight,
  "regular": DialOffIconRegular,
  "thin": DialOffIconThin,
};

export const DialOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialOffVariants[variant as keyof typeof DialOffVariants]
      ?? DialOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialOffIcon instead. */
export { DialOffIcon as DialOff };

const DialpadVariants = {
  "default": DialpadIconDefault,
  "light": DialpadIconLight,
  "regular": DialpadIconRegular,
  "thin": DialpadIconThin,
};

export const DialpadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DialpadVariants[variant as keyof typeof DialpadVariants]
      ?? DialpadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DialpadIcon instead. */
export { DialpadIcon as Dialpad };

const DiamondVariants = {
  "light": DiamondIconLight,
  "regular": DiamondIconRegular,
  "thin": DiamondIconThin,
};

export const DiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondVariants[variant as keyof typeof DiamondVariants]
      ?? DiamondVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondIcon instead. */
export { DiamondIcon as Diamond };

const DiamondExclamationVariants = {
  "default": DiamondExclamationIconDefault,
  "light": DiamondExclamationIconLight,
  "regular": DiamondExclamationIconRegular,
  "thin": DiamondExclamationIconThin,
};

export const DiamondExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondExclamationVariants[variant as keyof typeof DiamondExclamationVariants]
      ?? DiamondExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondExclamationIcon instead. */
export { DiamondExclamationIcon as DiamondExclamation };

const DiamondHalfVariants = {
  "default": DiamondHalfIconDefault,
  "light": DiamondHalfIconLight,
  "regular": DiamondHalfIconRegular,
  "thin": DiamondHalfIconThin,
};

export const DiamondHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondHalfVariants[variant as keyof typeof DiamondHalfVariants]
      ?? DiamondHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondHalfIcon instead. */
export { DiamondHalfIcon as DiamondHalf };

const DiamondHalfStrokeVariants = {
  "default": DiamondHalfStrokeIconDefault,
  "light": DiamondHalfStrokeIconLight,
  "regular": DiamondHalfStrokeIconRegular,
  "thin": DiamondHalfStrokeIconThin,
};

export const DiamondHalfStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondHalfStrokeVariants[variant as keyof typeof DiamondHalfStrokeVariants]
      ?? DiamondHalfStrokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondHalfStrokeIcon instead. */
export { DiamondHalfStrokeIcon as DiamondHalfStroke };

const DiamondTurnRightVariants = {
  "default": DiamondTurnRightIconDefault,
  "light": DiamondTurnRightIconLight,
  "regular": DiamondTurnRightIconRegular,
  "thin": DiamondTurnRightIconThin,
};

export const DiamondTurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondTurnRightVariants[variant as keyof typeof DiamondTurnRightVariants]
      ?? DiamondTurnRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondTurnRightIcon instead. */
export { DiamondTurnRightIcon as DiamondTurnRight };

const Diamonds4Variants = {
  "default": Diamonds4IconDefault,
  "light": Diamonds4IconLight,
  "regular": Diamonds4IconRegular,
  "thin": Diamonds4IconThin,
};

export const Diamonds4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Diamonds4Variants[variant as keyof typeof Diamonds4Variants]
      ?? Diamonds4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Diamonds4Icon instead. */
export { Diamonds4Icon as Diamonds4 };

const DiceVariants = {
  "default": DiceIconDefault,
  "light": DiceIconLight,
  "regular": DiceIconRegular,
  "thin": DiceIconThin,
};

export const DiceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceVariants[variant as keyof typeof DiceVariants]
      ?? DiceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceIcon instead. */
export { DiceIcon as Dice };

const DiceD10Variants = {
  "default": DiceD10IconDefault,
  "light": DiceD10IconLight,
  "regular": DiceD10IconRegular,
  "thin": DiceD10IconThin,
};

export const DiceD10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceD10Variants[variant as keyof typeof DiceD10Variants]
      ?? DiceD10Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceD10Icon instead. */
export { DiceD10Icon as DiceD10 };

const DiceD12Variants = {
  "default": DiceD12IconDefault,
  "light": DiceD12IconLight,
  "regular": DiceD12IconRegular,
  "thin": DiceD12IconThin,
};

export const DiceD12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceD12Variants[variant as keyof typeof DiceD12Variants]
      ?? DiceD12Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceD12Icon instead. */
export { DiceD12Icon as DiceD12 };

const DiceD20Variants = {
  "default": DiceD20IconDefault,
  "light": DiceD20IconLight,
  "regular": DiceD20IconRegular,
  "thin": DiceD20IconThin,
};

export const DiceD20Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceD20Variants[variant as keyof typeof DiceD20Variants]
      ?? DiceD20Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceD20Icon instead. */
export { DiceD20Icon as DiceD20 };

const DiceD4Variants = {
  "default": DiceD4IconDefault,
  "light": DiceD4IconLight,
  "regular": DiceD4IconRegular,
  "thin": DiceD4IconThin,
};

export const DiceD4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceD4Variants[variant as keyof typeof DiceD4Variants]
      ?? DiceD4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceD4Icon instead. */
export { DiceD4Icon as DiceD4 };

const DiceD6Variants = {
  "default": DiceD6IconDefault,
  "light": DiceD6IconLight,
  "regular": DiceD6IconRegular,
  "thin": DiceD6IconThin,
};

export const DiceD6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceD6Variants[variant as keyof typeof DiceD6Variants]
      ?? DiceD6Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceD6Icon instead. */
export { DiceD6Icon as DiceD6 };

const DiceD8Variants = {
  "default": DiceD8IconDefault,
  "light": DiceD8IconLight,
  "regular": DiceD8IconRegular,
  "thin": DiceD8IconThin,
};

export const DiceD8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceD8Variants[variant as keyof typeof DiceD8Variants]
      ?? DiceD8Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceD8Icon instead. */
export { DiceD8Icon as DiceD8 };

const DiceFiveVariants = {
  "default": DiceFiveIconDefault,
  "light": DiceFiveIconLight,
  "regular": DiceFiveIconRegular,
  "thin": DiceFiveIconThin,
};

export const DiceFiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceFiveVariants[variant as keyof typeof DiceFiveVariants]
      ?? DiceFiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceFiveIcon instead. */
export { DiceFiveIcon as DiceFive };

const DiceFourVariants = {
  "default": DiceFourIconDefault,
  "light": DiceFourIconLight,
  "regular": DiceFourIconRegular,
  "thin": DiceFourIconThin,
};

export const DiceFourIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceFourVariants[variant as keyof typeof DiceFourVariants]
      ?? DiceFourVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceFourIcon instead. */
export { DiceFourIcon as DiceFour };

const DiceOneVariants = {
  "default": DiceOneIconDefault,
  "light": DiceOneIconLight,
  "regular": DiceOneIconRegular,
  "thin": DiceOneIconThin,
};

export const DiceOneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceOneVariants[variant as keyof typeof DiceOneVariants]
      ?? DiceOneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceOneIcon instead. */
export { DiceOneIcon as DiceOne };

const DiceSixVariants = {
  "default": DiceSixIconDefault,
  "light": DiceSixIconLight,
  "regular": DiceSixIconRegular,
  "thin": DiceSixIconThin,
};

export const DiceSixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceSixVariants[variant as keyof typeof DiceSixVariants]
      ?? DiceSixVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceSixIcon instead. */
export { DiceSixIcon as DiceSix };

const DiceThreeVariants = {
  "default": DiceThreeIconDefault,
  "light": DiceThreeIconLight,
  "regular": DiceThreeIconRegular,
  "thin": DiceThreeIconThin,
};

export const DiceThreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceThreeVariants[variant as keyof typeof DiceThreeVariants]
      ?? DiceThreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceThreeIcon instead. */
export { DiceThreeIcon as DiceThree };

const DiceTwoVariants = {
  "default": DiceTwoIconDefault,
  "light": DiceTwoIconLight,
  "regular": DiceTwoIconRegular,
  "thin": DiceTwoIconThin,
};

export const DiceTwoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiceTwoVariants[variant as keyof typeof DiceTwoVariants]
      ?? DiceTwoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiceTwoIcon instead. */
export { DiceTwoIcon as DiceTwo };

const DiggingVariants = {
  "default": DiggingIconDefault,
  "light": DiggingIconLight,
  "regular": DiggingIconRegular,
  "thin": DiggingIconThin,
};

export const DiggingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiggingVariants[variant as keyof typeof DiggingVariants]
      ?? DiggingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiggingIcon instead. */
export { DiggingIcon as Digging };

const DigitalTachographVariants = {
  "default": DigitalTachographIconDefault,
  "light": DigitalTachographIconLight,
  "regular": DigitalTachographIconRegular,
  "thin": DigitalTachographIconThin,
};

export const DigitalTachographIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DigitalTachographVariants[variant as keyof typeof DigitalTachographVariants]
      ?? DigitalTachographVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DigitalTachographIcon instead. */
export { DigitalTachographIcon as DigitalTachograph };

const DinosaurVariants = {
  "default": DinosaurIconDefault,
  "light": DinosaurIconLight,
  "regular": DinosaurIconRegular,
  "thin": DinosaurIconThin,
};

export const DinosaurIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DinosaurVariants[variant as keyof typeof DinosaurVariants]
      ?? DinosaurVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DinosaurIcon instead. */
export { DinosaurIcon as Dinosaur };

const DiplomaVariants = {
  "default": DiplomaIconDefault,
  "light": DiplomaIconLight,
  "regular": DiplomaIconRegular,
  "thin": DiplomaIconThin,
};

export const DiplomaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiplomaVariants[variant as keyof typeof DiplomaVariants]
      ?? DiplomaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiplomaIcon instead. */
export { DiplomaIcon as Diploma };

const DirectionLeftRightVariants = {
  "default": DirectionLeftRightIconDefault,
  "light": DirectionLeftRightIconLight,
  "regular": DirectionLeftRightIconRegular,
  "thin": DirectionLeftRightIconThin,
};

export const DirectionLeftRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DirectionLeftRightVariants[variant as keyof typeof DirectionLeftRightVariants]
      ?? DirectionLeftRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DirectionLeftRightIcon instead. */
export { DirectionLeftRightIcon as DirectionLeftRight };

const DirectionUpDownVariants = {
  "default": DirectionUpDownIconDefault,
  "light": DirectionUpDownIconLight,
  "regular": DirectionUpDownIconRegular,
  "thin": DirectionUpDownIconThin,
};

export const DirectionUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DirectionUpDownVariants[variant as keyof typeof DirectionUpDownVariants]
      ?? DirectionUpDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DirectionUpDownIcon instead. */
export { DirectionUpDownIcon as DirectionUpDown };

const DiscDriveVariants = {
  "default": DiscDriveIconDefault,
  "light": DiscDriveIconLight,
  "regular": DiscDriveIconRegular,
  "thin": DiscDriveIconThin,
};

export const DiscDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiscDriveVariants[variant as keyof typeof DiscDriveVariants]
      ?? DiscDriveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiscDriveIcon instead. */
export { DiscDriveIcon as DiscDrive };

const DiseaseVariants = {
  "default": DiseaseIconDefault,
  "light": DiseaseIconLight,
  "regular": DiseaseIconRegular,
  "thin": DiseaseIconThin,
};

export const DiseaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiseaseVariants[variant as keyof typeof DiseaseVariants]
      ?? DiseaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiseaseIcon instead. */
export { DiseaseIcon as Disease };

const DisplayVariants = {
  "default": DisplayIconDefault,
  "light": DisplayIconLight,
  "regular": DisplayIconRegular,
  "thin": DisplayIconThin,
};

export const DisplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayVariants[variant as keyof typeof DisplayVariants]
      ?? DisplayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayIcon instead. */
export { DisplayIcon as Display };

const DisplayArrowDownVariants = {
  "default": DisplayArrowDownIconDefault,
  "light": DisplayArrowDownIconLight,
  "regular": DisplayArrowDownIconRegular,
  "thin": DisplayArrowDownIconThin,
};

export const DisplayArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayArrowDownVariants[variant as keyof typeof DisplayArrowDownVariants]
      ?? DisplayArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayArrowDownIcon instead. */
export { DisplayArrowDownIcon as DisplayArrowDown };

const DisplayChartUpVariants = {
  "default": DisplayChartUpIconDefault,
  "light": DisplayChartUpIconLight,
  "regular": DisplayChartUpIconRegular,
  "thin": DisplayChartUpIconThin,
};

export const DisplayChartUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayChartUpVariants[variant as keyof typeof DisplayChartUpVariants]
      ?? DisplayChartUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayChartUpIcon instead. */
export { DisplayChartUpIcon as DisplayChartUp };

const DisplayChartUpCircleCurrencyVariants = {
  "default": DisplayChartUpCircleCurrencyIconDefault,
  "light": DisplayChartUpCircleCurrencyIconLight,
  "regular": DisplayChartUpCircleCurrencyIconRegular,
  "thin": DisplayChartUpCircleCurrencyIconThin,
};

export const DisplayChartUpCircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayChartUpCircleCurrencyVariants[variant as keyof typeof DisplayChartUpCircleCurrencyVariants]
      ?? DisplayChartUpCircleCurrencyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayChartUpCircleCurrencyIcon instead. */
export { DisplayChartUpCircleCurrencyIcon as DisplayChartUpCircleCurrency };

const DisplayChartUpCircleDollarVariants = {
  "default": DisplayChartUpCircleDollarIconDefault,
  "light": DisplayChartUpCircleDollarIconLight,
  "regular": DisplayChartUpCircleDollarIconRegular,
  "thin": DisplayChartUpCircleDollarIconThin,
};

export const DisplayChartUpCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayChartUpCircleDollarVariants[variant as keyof typeof DisplayChartUpCircleDollarVariants]
      ?? DisplayChartUpCircleDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayChartUpCircleDollarIcon instead. */
export { DisplayChartUpCircleDollarIcon as DisplayChartUpCircleDollar };

const DistributeSpacingHorizontalVariants = {
  "default": DistributeSpacingHorizontalIconDefault,
  "light": DistributeSpacingHorizontalIconLight,
  "regular": DistributeSpacingHorizontalIconRegular,
  "thin": DistributeSpacingHorizontalIconThin,
};

export const DistributeSpacingHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DistributeSpacingHorizontalVariants[variant as keyof typeof DistributeSpacingHorizontalVariants]
      ?? DistributeSpacingHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DistributeSpacingHorizontalIcon instead. */
export { DistributeSpacingHorizontalIcon as DistributeSpacingHorizontal };

const DistributeSpacingVerticalVariants = {
  "default": DistributeSpacingVerticalIconDefault,
  "light": DistributeSpacingVerticalIconLight,
  "regular": DistributeSpacingVerticalIconRegular,
  "thin": DistributeSpacingVerticalIconThin,
};

export const DistributeSpacingVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DistributeSpacingVerticalVariants[variant as keyof typeof DistributeSpacingVerticalVariants]
      ?? DistributeSpacingVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DistributeSpacingVerticalIcon instead. */
export { DistributeSpacingVerticalIcon as DistributeSpacingVertical };

const DivideVariants = {
  "default": DivideIconDefault,
  "light": DivideIconLight,
  "regular": DivideIconRegular,
  "thin": DivideIconThin,
};

export const DivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DivideVariants[variant as keyof typeof DivideVariants]
      ?? DivideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DivideIcon instead. */
export { DivideIcon as Divide };

const DizzyVariants = {
  "default": DizzyIconDefault,
  "light": DizzyIconLight,
  "regular": DizzyIconRegular,
  "thin": DizzyIconThin,
};

export const DizzyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DizzyVariants[variant as keyof typeof DizzyVariants]
      ?? DizzyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DizzyIcon instead. */
export { DizzyIcon as Dizzy };

const DnaVariants = {
  "default": DnaIconDefault,
  "light": DnaIconLight,
  "regular": DnaIconRegular,
  "thin": DnaIconThin,
};

export const DnaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DnaVariants[variant as keyof typeof DnaVariants]
      ?? DnaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DnaIcon instead. */
export { DnaIcon as Dna };

const DoNotEnterVariants = {
  "default": DoNotEnterIconDefault,
  "light": DoNotEnterIconLight,
  "regular": DoNotEnterIconRegular,
  "thin": DoNotEnterIconThin,
};

export const DoNotEnterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DoNotEnterVariants[variant as keyof typeof DoNotEnterVariants]
      ?? DoNotEnterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DoNotEnterIcon instead. */
export { DoNotEnterIcon as DoNotEnter };

const DogVariants = {
  "default": DogIconDefault,
  "light": DogIconLight,
  "regular": DogIconRegular,
  "thin": DogIconThin,
};

export const DogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DogVariants[variant as keyof typeof DogVariants]
      ?? DogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DogIcon instead. */
export { DogIcon as Dog };

const DogLeashedVariants = {
  "default": DogLeashedIconDefault,
  "light": DogLeashedIconLight,
  "regular": DogLeashedIconRegular,
  "thin": DogLeashedIconThin,
};

export const DogLeashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DogLeashedVariants[variant as keyof typeof DogLeashedVariants]
      ?? DogLeashedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DogLeashedIcon instead. */
export { DogLeashedIcon as DogLeashed };

const DollarVariants = {
  "default": DollarIconDefault,
  "light": DollarIconLight,
  "regular": DollarIconRegular,
  "thin": DollarIconThin,
};

export const DollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DollarVariants[variant as keyof typeof DollarVariants]
      ?? DollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DollarIcon instead. */
export { DollarIcon as Dollar };

const DollarSquareVariants = {
  "default": DollarSquareIconDefault,
  "light": DollarSquareIconLight,
  "regular": DollarSquareIconRegular,
  "thin": DollarSquareIconThin,
};

export const DollarSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DollarSquareVariants[variant as keyof typeof DollarSquareVariants]
      ?? DollarSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DollarSquareIcon instead. */
export { DollarSquareIcon as DollarSquare };

const DollyVariants = {
  "default": DollyIconDefault,
  "light": DollyIconLight,
  "regular": DollyIconRegular,
  "thin": DollyIconThin,
};

export const DollyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DollyVariants[variant as keyof typeof DollyVariants]
      ?? DollyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DollyIcon instead. */
export { DollyIcon as Dolly };

const DollyEmptyVariants = {
  "default": DollyEmptyIconDefault,
  "light": DollyEmptyIconLight,
  "regular": DollyEmptyIconRegular,
  "thin": DollyEmptyIconThin,
};

export const DollyEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DollyEmptyVariants[variant as keyof typeof DollyEmptyVariants]
      ?? DollyEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DollyEmptyIcon instead. */
export { DollyEmptyIcon as DollyEmpty };

const DolphinVariants = {
  "default": DolphinIconDefault,
  "light": DolphinIconLight,
  "regular": DolphinIconRegular,
  "thin": DolphinIconThin,
};

export const DolphinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DolphinVariants[variant as keyof typeof DolphinVariants]
      ?? DolphinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DolphinIcon instead. */
export { DolphinIcon as Dolphin };

const DongSignVariants = {
  "default": DongSignIconDefault,
  "light": DongSignIconLight,
  "regular": DongSignIconRegular,
  "thin": DongSignIconThin,
};

export const DongSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DongSignVariants[variant as keyof typeof DongSignVariants]
      ?? DongSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DongSignIcon instead. */
export { DongSignIcon as DongSign };

const DonutVariants = {
  "default": DonutIconDefault,
  "light": DonutIconLight,
  "regular": DonutIconRegular,
  "thin": DonutIconThin,
};

export const DonutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DonutVariants[variant as keyof typeof DonutVariants]
      ?? DonutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DonutIcon instead. */
export { DonutIcon as Donut };

const DoorClosedVariants = {
  "default": DoorClosedIconDefault,
  "light": DoorClosedIconLight,
  "regular": DoorClosedIconRegular,
  "thin": DoorClosedIconThin,
};

export const DoorClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DoorClosedVariants[variant as keyof typeof DoorClosedVariants]
      ?? DoorClosedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DoorClosedIcon instead. */
export { DoorClosedIcon as DoorClosed };

const DoorOpenVariants = {
  "default": DoorOpenIconDefault,
  "light": DoorOpenIconLight,
  "regular": DoorOpenIconRegular,
  "thin": DoorOpenIconThin,
};

export const DoorOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DoorOpenVariants[variant as keyof typeof DoorOpenVariants]
      ?? DoorOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DoorOpenIcon instead. */
export { DoorOpenIcon as DoorOpen };

const DotVariants = {
  "light": DotIconLight,
  "regular": DotIconRegular,
  "thin": DotIconThin,
};

export const DotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DotVariants[variant as keyof typeof DotVariants]
      ?? DotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DotIcon instead. */
export { DotIcon as Dot };

const DoveVariants = {
  "default": DoveIconDefault,
  "light": DoveIconLight,
  "regular": DoveIconRegular,
  "thin": DoveIconThin,
};

export const DoveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DoveVariants[variant as keyof typeof DoveVariants]
      ?? DoveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DoveIcon instead. */
export { DoveIcon as Dove };

const DownFromBracketVariants = {
  "default": DownFromBracketIconDefault,
  "light": DownFromBracketIconLight,
  "regular": DownFromBracketIconRegular,
  "thin": DownFromBracketIconThin,
};

export const DownFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownFromBracketVariants[variant as keyof typeof DownFromBracketVariants]
      ?? DownFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownFromBracketIcon instead. */
export { DownFromBracketIcon as DownFromBracket };

const DownFromDottedLineVariants = {
  "default": DownFromDottedLineIconDefault,
  "light": DownFromDottedLineIconLight,
  "regular": DownFromDottedLineIconRegular,
  "thin": DownFromDottedLineIconThin,
};

export const DownFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownFromDottedLineVariants[variant as keyof typeof DownFromDottedLineVariants]
      ?? DownFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownFromDottedLineIcon instead. */
export { DownFromDottedLineIcon as DownFromDottedLine };

const DownLeftVariants = {
  "default": DownLeftIconDefault,
  "light": DownLeftIconLight,
  "regular": DownLeftIconRegular,
  "thin": DownLeftIconThin,
};

export const DownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownLeftVariants[variant as keyof typeof DownLeftVariants]
      ?? DownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownLeftIcon instead. */
export { DownLeftIcon as DownLeft };

const DownLongVariants = {
  "default": DownLongIconDefault,
  "light": DownLongIconLight,
  "regular": DownLongIconRegular,
  "thin": DownLongIconThin,
};

export const DownLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownLongVariants[variant as keyof typeof DownLongVariants]
      ?? DownLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownLongIcon instead. */
export { DownLongIcon as DownLong };

const DownLongToLineVariants = {
  "default": DownLongToLineIconDefault,
  "light": DownLongToLineIconLight,
  "regular": DownLongToLineIconRegular,
  "thin": DownLongToLineIconThin,
};

export const DownLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownLongToLineVariants[variant as keyof typeof DownLongToLineVariants]
      ?? DownLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownLongToLineIcon instead. */
export { DownLongToLineIcon as DownLongToLine };

const DownRightVariants = {
  "default": DownRightIconDefault,
  "light": DownRightIconLight,
  "regular": DownRightIconRegular,
  "thin": DownRightIconThin,
};

export const DownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownRightVariants[variant as keyof typeof DownRightVariants]
      ?? DownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownRightIcon instead. */
export { DownRightIcon as DownRight };

const DownToBracketVariants = {
  "default": DownToBracketIconDefault,
  "light": DownToBracketIconLight,
  "regular": DownToBracketIconRegular,
  "thin": DownToBracketIconThin,
};

export const DownToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownToBracketVariants[variant as keyof typeof DownToBracketVariants]
      ?? DownToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownToBracketIcon instead. */
export { DownToBracketIcon as DownToBracket };

const DownToDottedLineVariants = {
  "default": DownToDottedLineIconDefault,
  "light": DownToDottedLineIconLight,
  "regular": DownToDottedLineIconRegular,
  "thin": DownToDottedLineIconThin,
};

export const DownToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownToDottedLineVariants[variant as keyof typeof DownToDottedLineVariants]
      ?? DownToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownToDottedLineIcon instead. */
export { DownToDottedLineIcon as DownToDottedLine };

const DownUpVariants = {
  "default": DownUpIconDefault,
  "light": DownUpIconLight,
  "regular": DownUpIconRegular,
  "thin": DownUpIconThin,
};

export const DownUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownUpVariants[variant as keyof typeof DownUpVariants]
      ?? DownUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownUpIcon instead. */
export { DownUpIcon as DownUp };

const DownloadVariants = {
  "default": DownloadIconDefault,
  "light": DownloadIconLight,
  "regular": DownloadIconRegular,
  "thin": DownloadIconThin,
};

export const DownloadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DownloadVariants[variant as keyof typeof DownloadVariants]
      ?? DownloadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DownloadIcon instead. */
export { DownloadIcon as Download };

const DragonVariants = {
  "default": DragonIconDefault,
  "light": DragonIconLight,
  "regular": DragonIconRegular,
  "thin": DragonIconThin,
};

export const DragonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DragonVariants[variant as keyof typeof DragonVariants]
      ?? DragonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DragonIcon instead. */
export { DragonIcon as Dragon };

const DrawCircleVariants = {
  "default": DrawCircleIconDefault,
  "light": DrawCircleIconLight,
  "regular": DrawCircleIconRegular,
  "thin": DrawCircleIconThin,
};

export const DrawCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrawCircleVariants[variant as keyof typeof DrawCircleVariants]
      ?? DrawCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrawCircleIcon instead. */
export { DrawCircleIcon as DrawCircle };

const DrawPolygonVariants = {
  "default": DrawPolygonIconDefault,
  "light": DrawPolygonIconLight,
  "regular": DrawPolygonIconRegular,
  "thin": DrawPolygonIconThin,
};

export const DrawPolygonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrawPolygonVariants[variant as keyof typeof DrawPolygonVariants]
      ?? DrawPolygonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrawPolygonIcon instead. */
export { DrawPolygonIcon as DrawPolygon };

const DrawSquareVariants = {
  "default": DrawSquareIconDefault,
  "light": DrawSquareIconLight,
  "regular": DrawSquareIconRegular,
  "thin": DrawSquareIconThin,
};

export const DrawSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrawSquareVariants[variant as keyof typeof DrawSquareVariants]
      ?? DrawSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrawSquareIcon instead. */
export { DrawSquareIcon as DrawSquare };

const DreidelVariants = {
  "default": DreidelIconDefault,
  "light": DreidelIconLight,
  "regular": DreidelIconRegular,
  "thin": DreidelIconThin,
};

export const DreidelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DreidelVariants[variant as keyof typeof DreidelVariants]
      ?? DreidelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DreidelIcon instead. */
export { DreidelIcon as Dreidel };

const DressVariants = {
  "default": DressIconDefault,
  "light": DressIconLight,
  "regular": DressIconRegular,
  "thin": DressIconThin,
};

export const DressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DressVariants[variant as keyof typeof DressVariants]
      ?? DressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DressIcon instead. */
export { DressIcon as Dress };

const DresserVariants = {
  "default": DresserIconDefault,
  "light": DresserIconLight,
  "regular": DresserIconRegular,
  "thin": DresserIconThin,
};

export const DresserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DresserVariants[variant as keyof typeof DresserVariants]
      ?? DresserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DresserIcon instead. */
export { DresserIcon as Dresser };

const DriversLicenseVariants = {
  "default": DriversLicenseIconDefault,
  "light": DriversLicenseIconLight,
  "regular": DriversLicenseIconRegular,
  "thin": DriversLicenseIconThin,
};

export const DriversLicenseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DriversLicenseVariants[variant as keyof typeof DriversLicenseVariants]
      ?? DriversLicenseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DriversLicenseIcon instead. */
export { DriversLicenseIcon as DriversLicense };

const DroneVariants = {
  "default": DroneIconDefault,
  "light": DroneIconLight,
  "regular": DroneIconRegular,
  "thin": DroneIconThin,
};

export const DroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DroneVariants[variant as keyof typeof DroneVariants]
      ?? DroneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DroneIcon instead. */
export { DroneIcon as Drone };

const DroneAltVariants = {
  "default": DroneAltIconDefault,
  "light": DroneAltIconLight,
  "regular": DroneAltIconRegular,
  "thin": DroneAltIconThin,
};

export const DroneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DroneAltVariants[variant as keyof typeof DroneAltVariants]
      ?? DroneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DroneAltIcon instead. */
export { DroneAltIcon as DroneAlt };

const DropletVariants = {
  "default": DropletIconDefault,
  "light": DropletIconLight,
  "regular": DropletIconRegular,
  "thin": DropletIconThin,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };

const DropletPercentVariants = {
  "default": DropletPercentIconDefault,
  "light": DropletPercentIconLight,
  "regular": DropletPercentIconRegular,
  "thin": DropletPercentIconThin,
};

export const DropletPercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletPercentVariants[variant as keyof typeof DropletPercentVariants]
      ?? DropletPercentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletPercentIcon instead. */
export { DropletPercentIcon as DropletPercent };

const DropletPlusVariants = {
  "default": DropletPlusIconDefault,
  "light": DropletPlusIconLight,
  "regular": DropletPlusIconRegular,
  "thin": DropletPlusIconThin,
};

export const DropletPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletPlusVariants[variant as keyof typeof DropletPlusVariants]
      ?? DropletPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletPlusIcon instead. */
export { DropletPlusIcon as DropletPlus };

const DropletSlashVariants = {
  "default": DropletSlashIconDefault,
  "light": DropletSlashIconLight,
  "regular": DropletSlashIconRegular,
  "thin": DropletSlashIconThin,
};

export const DropletSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletSlashVariants[variant as keyof typeof DropletSlashVariants]
      ?? DropletSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletSlashIcon instead. */
export { DropletSlashIcon as DropletSlash };

const DrumVariants = {
  "default": DrumIconDefault,
  "light": DrumIconLight,
  "regular": DrumIconRegular,
  "thin": DrumIconThin,
};

export const DrumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrumVariants[variant as keyof typeof DrumVariants]
      ?? DrumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrumIcon instead. */
export { DrumIcon as Drum };

const DrumSteelpanVariants = {
  "default": DrumSteelpanIconDefault,
  "light": DrumSteelpanIconLight,
  "regular": DrumSteelpanIconRegular,
  "thin": DrumSteelpanIconThin,
};

export const DrumSteelpanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrumSteelpanVariants[variant as keyof typeof DrumSteelpanVariants]
      ?? DrumSteelpanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrumSteelpanIcon instead. */
export { DrumSteelpanIcon as DrumSteelpan };

const DrumstickVariants = {
  "default": DrumstickIconDefault,
  "light": DrumstickIconLight,
  "regular": DrumstickIconRegular,
  "thin": DrumstickIconThin,
};

export const DrumstickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrumstickVariants[variant as keyof typeof DrumstickVariants]
      ?? DrumstickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrumstickIcon instead. */
export { DrumstickIcon as Drumstick };

const DrumstickBiteVariants = {
  "default": DrumstickBiteIconDefault,
  "light": DrumstickBiteIconLight,
  "regular": DrumstickBiteIconRegular,
  "thin": DrumstickBiteIconThin,
};

export const DrumstickBiteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DrumstickBiteVariants[variant as keyof typeof DrumstickBiteVariants]
      ?? DrumstickBiteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DrumstickBiteIcon instead. */
export { DrumstickBiteIcon as DrumstickBite };

const DryerVariants = {
  "default": DryerIconDefault,
  "light": DryerIconLight,
  "regular": DryerIconRegular,
  "thin": DryerIconThin,
};

export const DryerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DryerVariants[variant as keyof typeof DryerVariants]
      ?? DryerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DryerIcon instead. */
export { DryerIcon as Dryer };

const DryerAltVariants = {
  "default": DryerAltIconDefault,
  "light": DryerAltIconLight,
  "regular": DryerAltIconRegular,
  "thin": DryerAltIconThin,
};

export const DryerAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DryerAltVariants[variant as keyof typeof DryerAltVariants]
      ?? DryerAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DryerAltIcon instead. */
export { DryerAltIcon as DryerAlt };

const DuckVariants = {
  "default": DuckIconDefault,
  "light": DuckIconLight,
  "regular": DuckIconRegular,
  "thin": DuckIconThin,
};

export const DuckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DuckVariants[variant as keyof typeof DuckVariants]
      ?? DuckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DuckIcon instead. */
export { DuckIcon as Duck };

const DumbbellVariants = {
  "default": DumbbellIconDefault,
  "light": DumbbellIconLight,
  "regular": DumbbellIconRegular,
  "thin": DumbbellIconThin,
};

export const DumbbellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DumbbellVariants[variant as keyof typeof DumbbellVariants]
      ?? DumbbellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DumbbellIcon instead. */
export { DumbbellIcon as Dumbbell };

const DumpsterVariants = {
  "default": DumpsterIconDefault,
  "light": DumpsterIconLight,
  "regular": DumpsterIconRegular,
  "thin": DumpsterIconThin,
};

export const DumpsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DumpsterVariants[variant as keyof typeof DumpsterVariants]
      ?? DumpsterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DumpsterIcon instead. */
export { DumpsterIcon as Dumpster };

const DumpsterFireVariants = {
  "default": DumpsterFireIconDefault,
  "light": DumpsterFireIconLight,
  "regular": DumpsterFireIconRegular,
  "thin": DumpsterFireIconThin,
};

export const DumpsterFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DumpsterFireVariants[variant as keyof typeof DumpsterFireVariants]
      ?? DumpsterFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DumpsterFireIcon instead. */
export { DumpsterFireIcon as DumpsterFire };

const DungeonVariants = {
  "default": DungeonIconDefault,
  "light": DungeonIconLight,
  "regular": DungeonIconRegular,
  "thin": DungeonIconThin,
};

export const DungeonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DungeonVariants[variant as keyof typeof DungeonVariants]
      ?? DungeonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DungeonIcon instead. */
export { DungeonIcon as Dungeon };

import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DIconLight,
  DIconRegular,
  DIconSolid,
  DIconThin,
  DaggerIconLight,
  DaggerIconRegular,
  DaggerIconSolid,
  DaggerIconThin,
  DanishKroneSignIconLight,
  DanishKroneSignIconRegular,
  DanishKroneSignIconSolid,
  DanishKroneSignIconThin,
  DashIconLight,
  DashIconRegular,
  DashIconSolid,
  DashIconThin,
  DashboardIconLight,
  DashboardIconRegular,
  DashboardIconSolid,
  DashboardIconThin,
  DatabaseIconLight,
  DatabaseIconRegular,
  DatabaseIconSolid,
  DatabaseIconThin,
  DeafIconLight,
  DeafIconRegular,
  DeafIconSolid,
  DeafIconThin,
  DedentIconLight,
  DedentIconRegular,
  DedentIconSolid,
  DedentIconThin,
  DeerIconLight,
  DeerIconRegular,
  DeerIconSolid,
  DeerIconThin,
  DeerRudolphIconLight,
  DeerRudolphIconRegular,
  DeerRudolphIconSolid,
  DeerRudolphIconThin,
  DeleteRightIconLight,
  DeleteRightIconRegular,
  DeleteRightIconSolid,
  DeleteRightIconThin,
  DemocratIconLight,
  DemocratIconRegular,
  DemocratIconSolid,
  DemocratIconThin,
  DeskIconLight,
  DeskIconRegular,
  DeskIconSolid,
  DeskIconThin,
  DesktopIconLight,
  DesktopIconRegular,
  DesktopIconSolid,
  DesktopIconThin,
  DesktopArrowDownIconLight,
  DesktopArrowDownIconRegular,
  DesktopArrowDownIconSolid,
  DesktopArrowDownIconThin,
  DesktopCodeIconLight,
  DesktopCodeIconRegular,
  DesktopCodeIconSolid,
  DesktopCodeIconThin,
  DesktopMedicalIconLight,
  DesktopMedicalIconRegular,
  DesktopMedicalIconSolid,
  DesktopMedicalIconThin,
  DesktopSlashIconLight,
  DesktopSlashIconRegular,
  DesktopSlashIconSolid,
  DesktopSlashIconThin,
  DewpointIconLight,
  DewpointIconRegular,
  DewpointIconSolid,
  DewpointIconThin,
  DharmachakraIconLight,
  DharmachakraIconRegular,
  DharmachakraIconSolid,
  DharmachakraIconThin,
  DiagnosesIconLight,
  DiagnosesIconRegular,
  DiagnosesIconSolid,
  DiagnosesIconThin,
  DiagramCellsIconLight,
  DiagramCellsIconRegular,
  DiagramCellsIconSolid,
  DiagramCellsIconThin,
  DiagramLeanCanvasIconLight,
  DiagramLeanCanvasIconRegular,
  DiagramLeanCanvasIconSolid,
  DiagramLeanCanvasIconThin,
  DiagramNestedIconLight,
  DiagramNestedIconRegular,
  DiagramNestedIconSolid,
  DiagramNestedIconThin,
  DiagramNextIconLight,
  DiagramNextIconRegular,
  DiagramNextIconSolid,
  DiagramNextIconThin,
  DiagramPredecessorIconLight,
  DiagramPredecessorIconRegular,
  DiagramPredecessorIconSolid,
  DiagramPredecessorIconThin,
  DiagramPreviousIconLight,
  DiagramPreviousIconRegular,
  DiagramPreviousIconSolid,
  DiagramPreviousIconThin,
  DiagramProjectIconLight,
  DiagramProjectIconRegular,
  DiagramProjectIconSolid,
  DiagramProjectIconThin,
  DiagramSankeyIconLight,
  DiagramSankeyIconRegular,
  DiagramSankeyIconSolid,
  DiagramSankeyIconThin,
  DiagramSubtaskIconLight,
  DiagramSubtaskIconRegular,
  DiagramSubtaskIconSolid,
  DiagramSubtaskIconThin,
  DiagramSuccessorIconLight,
  DiagramSuccessorIconRegular,
  DiagramSuccessorIconSolid,
  DiagramSuccessorIconThin,
  DiagramVennIconLight,
  DiagramVennIconRegular,
  DiagramVennIconSolid,
  DiagramVennIconThin,
  DialIconLight,
  DialIconRegular,
  DialIconSolid,
  DialIconThin,
  DialHighIconLight,
  DialHighIconRegular,
  DialHighIconSolid,
  DialHighIconThin,
  DialLowIconLight,
  DialLowIconRegular,
  DialLowIconSolid,
  DialLowIconThin,
  DialMaxIconLight,
  DialMaxIconRegular,
  DialMaxIconSolid,
  DialMaxIconThin,
  DialMedIconLight,
  DialMedIconRegular,
  DialMedIconSolid,
  DialMedIconThin,
  DialMedLowIconLight,
  DialMedLowIconRegular,
  DialMedLowIconSolid,
  DialMedLowIconThin,
  DialMinIconLight,
  DialMinIconRegular,
  DialMinIconSolid,
  DialMinIconThin,
  DialOffIconLight,
  DialOffIconRegular,
  DialOffIconSolid,
  DialOffIconThin,
  DialpadIconLight,
  DialpadIconRegular,
  DialpadIconSolid,
  DialpadIconThin,
  DiamondIconLight,
  DiamondIconRegular,
  DiamondIconSolid,
  DiamondIconThin,
  DiamondExclamationIconLight,
  DiamondExclamationIconRegular,
  DiamondExclamationIconSolid,
  DiamondExclamationIconThin,
  DiamondHalfIconLight,
  DiamondHalfIconRegular,
  DiamondHalfIconSolid,
  DiamondHalfIconThin,
  DiamondHalfStrokeIconLight,
  DiamondHalfStrokeIconRegular,
  DiamondHalfStrokeIconSolid,
  DiamondHalfStrokeIconThin,
  DiamondTurnRightIconLight,
  DiamondTurnRightIconRegular,
  DiamondTurnRightIconSolid,
  DiamondTurnRightIconThin,
  Diamonds4IconLight,
  Diamonds4IconRegular,
  Diamonds4IconSolid,
  Diamonds4IconThin,
  DiceIconLight,
  DiceIconRegular,
  DiceIconSolid,
  DiceIconThin,
  DiceD10IconLight,
  DiceD10IconRegular,
  DiceD10IconSolid,
  DiceD10IconThin,
  DiceD12IconLight,
  DiceD12IconRegular,
  DiceD12IconSolid,
  DiceD12IconThin,
  DiceD20IconLight,
  DiceD20IconRegular,
  DiceD20IconSolid,
  DiceD20IconThin,
  DiceD4IconLight,
  DiceD4IconRegular,
  DiceD4IconSolid,
  DiceD4IconThin,
  DiceD6IconLight,
  DiceD6IconRegular,
  DiceD6IconSolid,
  DiceD6IconThin,
  DiceD8IconLight,
  DiceD8IconRegular,
  DiceD8IconSolid,
  DiceD8IconThin,
  DiceFiveIconLight,
  DiceFiveIconRegular,
  DiceFiveIconSolid,
  DiceFiveIconThin,
  DiceFourIconLight,
  DiceFourIconRegular,
  DiceFourIconSolid,
  DiceFourIconThin,
  DiceOneIconLight,
  DiceOneIconRegular,
  DiceOneIconSolid,
  DiceOneIconThin,
  DiceSixIconLight,
  DiceSixIconRegular,
  DiceSixIconSolid,
  DiceSixIconThin,
  DiceThreeIconLight,
  DiceThreeIconRegular,
  DiceThreeIconSolid,
  DiceThreeIconThin,
  DiceTwoIconLight,
  DiceTwoIconRegular,
  DiceTwoIconSolid,
  DiceTwoIconThin,
  DiggingIconLight,
  DiggingIconRegular,
  DiggingIconSolid,
  DiggingIconThin,
  DigitalTachographIconLight,
  DigitalTachographIconRegular,
  DigitalTachographIconSolid,
  DigitalTachographIconThin,
  DinosaurIconLight,
  DinosaurIconRegular,
  DinosaurIconSolid,
  DinosaurIconThin,
  DiplomaIconLight,
  DiplomaIconRegular,
  DiplomaIconSolid,
  DiplomaIconThin,
  DirectionLeftRightIconLight,
  DirectionLeftRightIconRegular,
  DirectionLeftRightIconSolid,
  DirectionLeftRightIconThin,
  DirectionUpDownIconLight,
  DirectionUpDownIconRegular,
  DirectionUpDownIconSolid,
  DirectionUpDownIconThin,
  DiscDriveIconLight,
  DiscDriveIconRegular,
  DiscDriveIconSolid,
  DiscDriveIconThin,
  DiseaseIconLight,
  DiseaseIconRegular,
  DiseaseIconSolid,
  DiseaseIconThin,
  DisplayIconLight,
  DisplayIconRegular,
  DisplayIconSolid,
  DisplayIconThin,
  DisplayArrowDownIconLight,
  DisplayArrowDownIconRegular,
  DisplayArrowDownIconSolid,
  DisplayArrowDownIconThin,
  DisplayChartUpIconLight,
  DisplayChartUpIconRegular,
  DisplayChartUpIconSolid,
  DisplayChartUpIconThin,
  DisplayChartUpCircleCurrencyIconLight,
  DisplayChartUpCircleCurrencyIconRegular,
  DisplayChartUpCircleCurrencyIconSolid,
  DisplayChartUpCircleCurrencyIconThin,
  DisplayChartUpCircleDollarIconLight,
  DisplayChartUpCircleDollarIconRegular,
  DisplayChartUpCircleDollarIconSolid,
  DisplayChartUpCircleDollarIconThin,
  DistributeSpacingHorizontalIconLight,
  DistributeSpacingHorizontalIconRegular,
  DistributeSpacingHorizontalIconSolid,
  DistributeSpacingHorizontalIconThin,
  DistributeSpacingVerticalIconLight,
  DistributeSpacingVerticalIconRegular,
  DistributeSpacingVerticalIconSolid,
  DistributeSpacingVerticalIconThin,
  DivideIconLight,
  DivideIconRegular,
  DivideIconSolid,
  DivideIconThin,
  DizzyIconLight,
  DizzyIconRegular,
  DizzyIconSolid,
  DizzyIconThin,
  DnaIconLight,
  DnaIconRegular,
  DnaIconSolid,
  DnaIconThin,
  DoNotEnterIconLight,
  DoNotEnterIconRegular,
  DoNotEnterIconSolid,
  DoNotEnterIconThin,
  DogIconLight,
  DogIconRegular,
  DogIconSolid,
  DogIconThin,
  DogLeashedIconLight,
  DogLeashedIconRegular,
  DogLeashedIconSolid,
  DogLeashedIconThin,
  DollarIconLight,
  DollarIconRegular,
  DollarIconSolid,
  DollarIconThin,
  DollarSquareIconLight,
  DollarSquareIconRegular,
  DollarSquareIconSolid,
  DollarSquareIconThin,
  DollyIconLight,
  DollyIconRegular,
  DollyIconSolid,
  DollyIconThin,
  DollyEmptyIconLight,
  DollyEmptyIconRegular,
  DollyEmptyIconSolid,
  DollyEmptyIconThin,
  DolphinIconLight,
  DolphinIconRegular,
  DolphinIconSolid,
  DolphinIconThin,
  DongSignIconLight,
  DongSignIconRegular,
  DongSignIconSolid,
  DongSignIconThin,
  DonutIconLight,
  DonutIconRegular,
  DonutIconSolid,
  DonutIconThin,
  DoorClosedIconLight,
  DoorClosedIconRegular,
  DoorClosedIconSolid,
  DoorClosedIconThin,
  DoorOpenIconLight,
  DoorOpenIconRegular,
  DoorOpenIconSolid,
  DoorOpenIconThin,
  DotIconLight,
  DotIconRegular,
  DotIconSolid,
  DotIconThin,
  DoveIconLight,
  DoveIconRegular,
  DoveIconSolid,
  DoveIconThin,
  DownFromBracketIconLight,
  DownFromBracketIconRegular,
  DownFromBracketIconSolid,
  DownFromBracketIconThin,
  DownFromDottedLineIconLight,
  DownFromDottedLineIconRegular,
  DownFromDottedLineIconSolid,
  DownFromDottedLineIconThin,
  DownLeftIconLight,
  DownLeftIconRegular,
  DownLeftIconSolid,
  DownLeftIconThin,
  DownLongIconLight,
  DownLongIconRegular,
  DownLongIconSolid,
  DownLongIconThin,
  DownLongToLineIconLight,
  DownLongToLineIconRegular,
  DownLongToLineIconSolid,
  DownLongToLineIconThin,
  DownRightIconLight,
  DownRightIconRegular,
  DownRightIconSolid,
  DownRightIconThin,
  DownToBracketIconLight,
  DownToBracketIconRegular,
  DownToBracketIconSolid,
  DownToBracketIconThin,
  DownToDottedLineIconLight,
  DownToDottedLineIconRegular,
  DownToDottedLineIconSolid,
  DownToDottedLineIconThin,
  DownUpIconLight,
  DownUpIconRegular,
  DownUpIconSolid,
  DownUpIconThin,
  DownloadIconLight,
  DownloadIconRegular,
  DownloadIconSolid,
  DownloadIconThin,
  DragonIconLight,
  DragonIconRegular,
  DragonIconSolid,
  DragonIconThin,
  DrawCircleIconLight,
  DrawCircleIconRegular,
  DrawCircleIconSolid,
  DrawCircleIconThin,
  DrawPolygonIconLight,
  DrawPolygonIconRegular,
  DrawPolygonIconSolid,
  DrawPolygonIconThin,
  DrawSquareIconLight,
  DrawSquareIconRegular,
  DrawSquareIconSolid,
  DrawSquareIconThin,
  DreidelIconLight,
  DreidelIconRegular,
  DreidelIconSolid,
  DreidelIconThin,
  DressIconLight,
  DressIconRegular,
  DressIconSolid,
  DressIconThin,
  DresserIconLight,
  DresserIconRegular,
  DresserIconSolid,
  DresserIconThin,
  DriversLicenseIconLight,
  DriversLicenseIconRegular,
  DriversLicenseIconSolid,
  DriversLicenseIconThin,
  DroneIconLight,
  DroneIconRegular,
  DroneIconSolid,
  DroneIconThin,
  DroneAltIconLight,
  DroneAltIconRegular,
  DroneAltIconSolid,
  DroneAltIconThin,
  DropletIconLight,
  DropletIconRegular,
  DropletIconSolid,
  DropletIconThin,
  DropletPercentIconLight,
  DropletPercentIconRegular,
  DropletPercentIconSolid,
  DropletPercentIconThin,
  DropletPlusIconLight,
  DropletPlusIconRegular,
  DropletPlusIconSolid,
  DropletPlusIconThin,
  DropletSlashIconLight,
  DropletSlashIconRegular,
  DropletSlashIconSolid,
  DropletSlashIconThin,
  DrumIconLight,
  DrumIconRegular,
  DrumIconSolid,
  DrumIconThin,
  DrumSteelpanIconLight,
  DrumSteelpanIconRegular,
  DrumSteelpanIconSolid,
  DrumSteelpanIconThin,
  DrumstickIconLight,
  DrumstickIconRegular,
  DrumstickIconSolid,
  DrumstickIconThin,
  DrumstickBiteIconLight,
  DrumstickBiteIconRegular,
  DrumstickBiteIconSolid,
  DrumstickBiteIconThin,
  DryerIconLight,
  DryerIconRegular,
  DryerIconSolid,
  DryerIconThin,
  DryerAltIconLight,
  DryerAltIconRegular,
  DryerAltIconSolid,
  DryerAltIconThin,
  DuckIconLight,
  DuckIconRegular,
  DuckIconSolid,
  DuckIconThin,
  DumbbellIconLight,
  DumbbellIconRegular,
  DumbbellIconSolid,
  DumbbellIconThin,
  DumpsterIconLight,
  DumpsterIconRegular,
  DumpsterIconSolid,
  DumpsterIconThin,
  DumpsterFireIconLight,
  DumpsterFireIconRegular,
  DumpsterFireIconSolid,
  DumpsterFireIconThin,
  DungeonIconLight,
  DungeonIconRegular,
  DungeonIconSolid,
  DungeonIconThin,
} from "../../../icons/static/classic/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DVariants = {
  "light": DIconLight,
  "regular": DIconRegular,
  "solid": DIconSolid,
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
  "light": DaggerIconLight,
  "regular": DaggerIconRegular,
  "solid": DaggerIconSolid,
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
  "light": DanishKroneSignIconLight,
  "regular": DanishKroneSignIconRegular,
  "solid": DanishKroneSignIconSolid,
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
  "solid": DashIconSolid,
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
  "light": DashboardIconLight,
  "regular": DashboardIconRegular,
  "solid": DashboardIconSolid,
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
  "light": DatabaseIconLight,
  "regular": DatabaseIconRegular,
  "solid": DatabaseIconSolid,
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
  "light": DeafIconLight,
  "regular": DeafIconRegular,
  "solid": DeafIconSolid,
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
  "light": DedentIconLight,
  "regular": DedentIconRegular,
  "solid": DedentIconSolid,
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
  "light": DeerIconLight,
  "regular": DeerIconRegular,
  "solid": DeerIconSolid,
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
  "light": DeerRudolphIconLight,
  "regular": DeerRudolphIconRegular,
  "solid": DeerRudolphIconSolid,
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
  "light": DeleteRightIconLight,
  "regular": DeleteRightIconRegular,
  "solid": DeleteRightIconSolid,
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
  "light": DemocratIconLight,
  "regular": DemocratIconRegular,
  "solid": DemocratIconSolid,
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
  "light": DeskIconLight,
  "regular": DeskIconRegular,
  "solid": DeskIconSolid,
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
  "light": DesktopIconLight,
  "regular": DesktopIconRegular,
  "solid": DesktopIconSolid,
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
  "light": DesktopArrowDownIconLight,
  "regular": DesktopArrowDownIconRegular,
  "solid": DesktopArrowDownIconSolid,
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
  "light": DesktopCodeIconLight,
  "regular": DesktopCodeIconRegular,
  "solid": DesktopCodeIconSolid,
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
  "light": DesktopMedicalIconLight,
  "regular": DesktopMedicalIconRegular,
  "solid": DesktopMedicalIconSolid,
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
  "light": DesktopSlashIconLight,
  "regular": DesktopSlashIconRegular,
  "solid": DesktopSlashIconSolid,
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
  "light": DewpointIconLight,
  "regular": DewpointIconRegular,
  "solid": DewpointIconSolid,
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
  "light": DharmachakraIconLight,
  "regular": DharmachakraIconRegular,
  "solid": DharmachakraIconSolid,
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
  "light": DiagnosesIconLight,
  "regular": DiagnosesIconRegular,
  "solid": DiagnosesIconSolid,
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
  "light": DiagramCellsIconLight,
  "regular": DiagramCellsIconRegular,
  "solid": DiagramCellsIconSolid,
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
  "light": DiagramLeanCanvasIconLight,
  "regular": DiagramLeanCanvasIconRegular,
  "solid": DiagramLeanCanvasIconSolid,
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
  "light": DiagramNestedIconLight,
  "regular": DiagramNestedIconRegular,
  "solid": DiagramNestedIconSolid,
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
  "light": DiagramNextIconLight,
  "regular": DiagramNextIconRegular,
  "solid": DiagramNextIconSolid,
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
  "light": DiagramPredecessorIconLight,
  "regular": DiagramPredecessorIconRegular,
  "solid": DiagramPredecessorIconSolid,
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
  "light": DiagramPreviousIconLight,
  "regular": DiagramPreviousIconRegular,
  "solid": DiagramPreviousIconSolid,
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
  "light": DiagramProjectIconLight,
  "regular": DiagramProjectIconRegular,
  "solid": DiagramProjectIconSolid,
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
  "light": DiagramSankeyIconLight,
  "regular": DiagramSankeyIconRegular,
  "solid": DiagramSankeyIconSolid,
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
  "light": DiagramSubtaskIconLight,
  "regular": DiagramSubtaskIconRegular,
  "solid": DiagramSubtaskIconSolid,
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
  "light": DiagramSuccessorIconLight,
  "regular": DiagramSuccessorIconRegular,
  "solid": DiagramSuccessorIconSolid,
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
  "light": DiagramVennIconLight,
  "regular": DiagramVennIconRegular,
  "solid": DiagramVennIconSolid,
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
  "light": DialIconLight,
  "regular": DialIconRegular,
  "solid": DialIconSolid,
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
  "light": DialHighIconLight,
  "regular": DialHighIconRegular,
  "solid": DialHighIconSolid,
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
  "light": DialLowIconLight,
  "regular": DialLowIconRegular,
  "solid": DialLowIconSolid,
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
  "light": DialMaxIconLight,
  "regular": DialMaxIconRegular,
  "solid": DialMaxIconSolid,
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
  "light": DialMedIconLight,
  "regular": DialMedIconRegular,
  "solid": DialMedIconSolid,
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
  "light": DialMedLowIconLight,
  "regular": DialMedLowIconRegular,
  "solid": DialMedLowIconSolid,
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
  "light": DialMinIconLight,
  "regular": DialMinIconRegular,
  "solid": DialMinIconSolid,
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
  "light": DialOffIconLight,
  "regular": DialOffIconRegular,
  "solid": DialOffIconSolid,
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
  "light": DialpadIconLight,
  "regular": DialpadIconRegular,
  "solid": DialpadIconSolid,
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
  "solid": DiamondIconSolid,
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
  "light": DiamondExclamationIconLight,
  "regular": DiamondExclamationIconRegular,
  "solid": DiamondExclamationIconSolid,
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
  "light": DiamondHalfIconLight,
  "regular": DiamondHalfIconRegular,
  "solid": DiamondHalfIconSolid,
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
  "light": DiamondHalfStrokeIconLight,
  "regular": DiamondHalfStrokeIconRegular,
  "solid": DiamondHalfStrokeIconSolid,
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
  "light": DiamondTurnRightIconLight,
  "regular": DiamondTurnRightIconRegular,
  "solid": DiamondTurnRightIconSolid,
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
  "light": Diamonds4IconLight,
  "regular": Diamonds4IconRegular,
  "solid": Diamonds4IconSolid,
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
  "light": DiceIconLight,
  "regular": DiceIconRegular,
  "solid": DiceIconSolid,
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
  "light": DiceD10IconLight,
  "regular": DiceD10IconRegular,
  "solid": DiceD10IconSolid,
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
  "light": DiceD12IconLight,
  "regular": DiceD12IconRegular,
  "solid": DiceD12IconSolid,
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
  "light": DiceD20IconLight,
  "regular": DiceD20IconRegular,
  "solid": DiceD20IconSolid,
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
  "light": DiceD4IconLight,
  "regular": DiceD4IconRegular,
  "solid": DiceD4IconSolid,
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
  "light": DiceD6IconLight,
  "regular": DiceD6IconRegular,
  "solid": DiceD6IconSolid,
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
  "light": DiceD8IconLight,
  "regular": DiceD8IconRegular,
  "solid": DiceD8IconSolid,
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
  "light": DiceFiveIconLight,
  "regular": DiceFiveIconRegular,
  "solid": DiceFiveIconSolid,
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
  "light": DiceFourIconLight,
  "regular": DiceFourIconRegular,
  "solid": DiceFourIconSolid,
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
  "light": DiceOneIconLight,
  "regular": DiceOneIconRegular,
  "solid": DiceOneIconSolid,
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
  "light": DiceSixIconLight,
  "regular": DiceSixIconRegular,
  "solid": DiceSixIconSolid,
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
  "light": DiceThreeIconLight,
  "regular": DiceThreeIconRegular,
  "solid": DiceThreeIconSolid,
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
  "light": DiceTwoIconLight,
  "regular": DiceTwoIconRegular,
  "solid": DiceTwoIconSolid,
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
  "light": DiggingIconLight,
  "regular": DiggingIconRegular,
  "solid": DiggingIconSolid,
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
  "light": DigitalTachographIconLight,
  "regular": DigitalTachographIconRegular,
  "solid": DigitalTachographIconSolid,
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
  "light": DinosaurIconLight,
  "regular": DinosaurIconRegular,
  "solid": DinosaurIconSolid,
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
  "light": DiplomaIconLight,
  "regular": DiplomaIconRegular,
  "solid": DiplomaIconSolid,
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
  "light": DirectionLeftRightIconLight,
  "regular": DirectionLeftRightIconRegular,
  "solid": DirectionLeftRightIconSolid,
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
  "light": DirectionUpDownIconLight,
  "regular": DirectionUpDownIconRegular,
  "solid": DirectionUpDownIconSolid,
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
  "light": DiscDriveIconLight,
  "regular": DiscDriveIconRegular,
  "solid": DiscDriveIconSolid,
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
  "light": DiseaseIconLight,
  "regular": DiseaseIconRegular,
  "solid": DiseaseIconSolid,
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
  "light": DisplayIconLight,
  "regular": DisplayIconRegular,
  "solid": DisplayIconSolid,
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
  "light": DisplayArrowDownIconLight,
  "regular": DisplayArrowDownIconRegular,
  "solid": DisplayArrowDownIconSolid,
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
  "light": DisplayChartUpIconLight,
  "regular": DisplayChartUpIconRegular,
  "solid": DisplayChartUpIconSolid,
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
  "light": DisplayChartUpCircleCurrencyIconLight,
  "regular": DisplayChartUpCircleCurrencyIconRegular,
  "solid": DisplayChartUpCircleCurrencyIconSolid,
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
  "light": DisplayChartUpCircleDollarIconLight,
  "regular": DisplayChartUpCircleDollarIconRegular,
  "solid": DisplayChartUpCircleDollarIconSolid,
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
  "light": DistributeSpacingHorizontalIconLight,
  "regular": DistributeSpacingHorizontalIconRegular,
  "solid": DistributeSpacingHorizontalIconSolid,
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
  "light": DistributeSpacingVerticalIconLight,
  "regular": DistributeSpacingVerticalIconRegular,
  "solid": DistributeSpacingVerticalIconSolid,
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
  "light": DivideIconLight,
  "regular": DivideIconRegular,
  "solid": DivideIconSolid,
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
  "light": DizzyIconLight,
  "regular": DizzyIconRegular,
  "solid": DizzyIconSolid,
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
  "light": DnaIconLight,
  "regular": DnaIconRegular,
  "solid": DnaIconSolid,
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
  "light": DoNotEnterIconLight,
  "regular": DoNotEnterIconRegular,
  "solid": DoNotEnterIconSolid,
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
  "light": DogIconLight,
  "regular": DogIconRegular,
  "solid": DogIconSolid,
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
  "light": DogLeashedIconLight,
  "regular": DogLeashedIconRegular,
  "solid": DogLeashedIconSolid,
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
  "light": DollarIconLight,
  "regular": DollarIconRegular,
  "solid": DollarIconSolid,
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
  "light": DollarSquareIconLight,
  "regular": DollarSquareIconRegular,
  "solid": DollarSquareIconSolid,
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
  "light": DollyIconLight,
  "regular": DollyIconRegular,
  "solid": DollyIconSolid,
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
  "light": DollyEmptyIconLight,
  "regular": DollyEmptyIconRegular,
  "solid": DollyEmptyIconSolid,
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
  "light": DolphinIconLight,
  "regular": DolphinIconRegular,
  "solid": DolphinIconSolid,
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
  "light": DongSignIconLight,
  "regular": DongSignIconRegular,
  "solid": DongSignIconSolid,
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
  "light": DonutIconLight,
  "regular": DonutIconRegular,
  "solid": DonutIconSolid,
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
  "light": DoorClosedIconLight,
  "regular": DoorClosedIconRegular,
  "solid": DoorClosedIconSolid,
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
  "light": DoorOpenIconLight,
  "regular": DoorOpenIconRegular,
  "solid": DoorOpenIconSolid,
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
  "solid": DotIconSolid,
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
  "light": DoveIconLight,
  "regular": DoveIconRegular,
  "solid": DoveIconSolid,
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
  "light": DownFromBracketIconLight,
  "regular": DownFromBracketIconRegular,
  "solid": DownFromBracketIconSolid,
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
  "light": DownFromDottedLineIconLight,
  "regular": DownFromDottedLineIconRegular,
  "solid": DownFromDottedLineIconSolid,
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
  "light": DownLeftIconLight,
  "regular": DownLeftIconRegular,
  "solid": DownLeftIconSolid,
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
  "light": DownLongIconLight,
  "regular": DownLongIconRegular,
  "solid": DownLongIconSolid,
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
  "light": DownLongToLineIconLight,
  "regular": DownLongToLineIconRegular,
  "solid": DownLongToLineIconSolid,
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
  "light": DownRightIconLight,
  "regular": DownRightIconRegular,
  "solid": DownRightIconSolid,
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
  "light": DownToBracketIconLight,
  "regular": DownToBracketIconRegular,
  "solid": DownToBracketIconSolid,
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
  "light": DownToDottedLineIconLight,
  "regular": DownToDottedLineIconRegular,
  "solid": DownToDottedLineIconSolid,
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
  "light": DownUpIconLight,
  "regular": DownUpIconRegular,
  "solid": DownUpIconSolid,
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
  "light": DownloadIconLight,
  "regular": DownloadIconRegular,
  "solid": DownloadIconSolid,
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
  "light": DragonIconLight,
  "regular": DragonIconRegular,
  "solid": DragonIconSolid,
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
  "light": DrawCircleIconLight,
  "regular": DrawCircleIconRegular,
  "solid": DrawCircleIconSolid,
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
  "light": DrawPolygonIconLight,
  "regular": DrawPolygonIconRegular,
  "solid": DrawPolygonIconSolid,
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
  "light": DrawSquareIconLight,
  "regular": DrawSquareIconRegular,
  "solid": DrawSquareIconSolid,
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
  "light": DreidelIconLight,
  "regular": DreidelIconRegular,
  "solid": DreidelIconSolid,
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
  "light": DressIconLight,
  "regular": DressIconRegular,
  "solid": DressIconSolid,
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
  "light": DresserIconLight,
  "regular": DresserIconRegular,
  "solid": DresserIconSolid,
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
  "light": DriversLicenseIconLight,
  "regular": DriversLicenseIconRegular,
  "solid": DriversLicenseIconSolid,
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
  "light": DroneIconLight,
  "regular": DroneIconRegular,
  "solid": DroneIconSolid,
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
  "light": DroneAltIconLight,
  "regular": DroneAltIconRegular,
  "solid": DroneAltIconSolid,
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
  "light": DropletIconLight,
  "regular": DropletIconRegular,
  "solid": DropletIconSolid,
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
  "light": DropletPercentIconLight,
  "regular": DropletPercentIconRegular,
  "solid": DropletPercentIconSolid,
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
  "light": DropletPlusIconLight,
  "regular": DropletPlusIconRegular,
  "solid": DropletPlusIconSolid,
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
  "light": DropletSlashIconLight,
  "regular": DropletSlashIconRegular,
  "solid": DropletSlashIconSolid,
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
  "light": DrumIconLight,
  "regular": DrumIconRegular,
  "solid": DrumIconSolid,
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
  "light": DrumSteelpanIconLight,
  "regular": DrumSteelpanIconRegular,
  "solid": DrumSteelpanIconSolid,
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
  "light": DrumstickIconLight,
  "regular": DrumstickIconRegular,
  "solid": DrumstickIconSolid,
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
  "light": DrumstickBiteIconLight,
  "regular": DrumstickBiteIconRegular,
  "solid": DrumstickBiteIconSolid,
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
  "light": DryerIconLight,
  "regular": DryerIconRegular,
  "solid": DryerIconSolid,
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
  "light": DryerAltIconLight,
  "regular": DryerAltIconRegular,
  "solid": DryerAltIconSolid,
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
  "light": DuckIconLight,
  "regular": DuckIconRegular,
  "solid": DuckIconSolid,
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
  "light": DumbbellIconLight,
  "regular": DumbbellIconRegular,
  "solid": DumbbellIconSolid,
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
  "light": DumpsterIconLight,
  "regular": DumpsterIconRegular,
  "solid": DumpsterIconSolid,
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
  "light": DumpsterFireIconLight,
  "regular": DumpsterFireIconRegular,
  "solid": DumpsterFireIconSolid,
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
  "light": DungeonIconLight,
  "regular": DungeonIconRegular,
  "solid": DungeonIconSolid,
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

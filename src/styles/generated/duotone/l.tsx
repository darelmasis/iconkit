import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LIconLight,
  LIconRegular,
  LIconThin,
  LabelIconLight,
  LabelIconRegular,
  LabelIconThin,
  LacrosseStickIconDefault,
  LacrosseStickIconLight,
  LacrosseStickIconRegular,
  LacrosseStickIconThin,
  LacrosseStickBallIconDefault,
  LacrosseStickBallIconLight,
  LacrosseStickBallIconRegular,
  LacrosseStickBallIconThin,
  LadderWaterIconDefault,
  LadderWaterIconLight,
  LadderWaterIconRegular,
  LadderWaterIconThin,
  LambdaIconLight,
  LambdaIconRegular,
  LambdaIconThin,
  LampIconDefault,
  LampIconLight,
  LampIconRegular,
  LampIconThin,
  LampDeskIconDefault,
  LampDeskIconLight,
  LampDeskIconRegular,
  LampDeskIconThin,
  LampFloorIconDefault,
  LampFloorIconLight,
  LampFloorIconRegular,
  LampFloorIconThin,
  LampStreetIconDefault,
  LampStreetIconLight,
  LampStreetIconRegular,
  LampStreetIconThin,
  LandMineOnIconDefault,
  LandMineOnIconLight,
  LandMineOnIconRegular,
  LandMineOnIconThin,
  LandmarkIconDefault,
  LandmarkIconLight,
  LandmarkIconRegular,
  LandmarkIconThin,
  LandmarkAltIconDefault,
  LandmarkAltIconLight,
  LandmarkAltIconRegular,
  LandmarkAltIconThin,
  LandmarkFlagIconDefault,
  LandmarkFlagIconLight,
  LandmarkFlagIconRegular,
  LandmarkFlagIconThin,
  LandmarkMagnifyingGlassIconDefault,
  LandmarkMagnifyingGlassIconLight,
  LandmarkMagnifyingGlassIconRegular,
  LandmarkMagnifyingGlassIconThin,
  LanguageIconDefault,
  LanguageIconLight,
  LanguageIconRegular,
  LanguageIconThin,
  LaptopIconDefault,
  LaptopIconLight,
  LaptopIconRegular,
  LaptopIconThin,
  LaptopArrowDownIconDefault,
  LaptopArrowDownIconLight,
  LaptopArrowDownIconRegular,
  LaptopArrowDownIconThin,
  LaptopBinaryIconDefault,
  LaptopBinaryIconLight,
  LaptopBinaryIconRegular,
  LaptopBinaryIconThin,
  LaptopCodeIconDefault,
  LaptopCodeIconLight,
  LaptopCodeIconRegular,
  LaptopCodeIconThin,
  LaptopFileIconDefault,
  LaptopFileIconLight,
  LaptopFileIconRegular,
  LaptopFileIconThin,
  LaptopMedicalIconDefault,
  LaptopMedicalIconLight,
  LaptopMedicalIconRegular,
  LaptopMedicalIconThin,
  LaptopMobileIconDefault,
  LaptopMobileIconLight,
  LaptopMobileIconRegular,
  LaptopMobileIconThin,
  LaptopSlashIconDefault,
  LaptopSlashIconLight,
  LaptopSlashIconRegular,
  LaptopSlashIconThin,
  LariSignIconDefault,
  LariSignIconLight,
  LariSignIconRegular,
  LariSignIconThin,
  LassoIconDefault,
  LassoIconLight,
  LassoIconRegular,
  LassoIconThin,
  LassoSparklesIconDefault,
  LassoSparklesIconLight,
  LassoSparklesIconRegular,
  LassoSparklesIconThin,
  LayerIconDefault,
  LayerIconLight,
  LayerIconRegular,
  LayerIconThin,
  LayerGroupIconDefault,
  LayerGroupIconLight,
  LayerGroupIconRegular,
  LayerGroupIconThin,
  LayerGroupMinusIconDefault,
  LayerGroupMinusIconLight,
  LayerGroupMinusIconRegular,
  LayerGroupMinusIconThin,
  LayerGroupPlusIconDefault,
  LayerGroupPlusIconLight,
  LayerGroupPlusIconRegular,
  LayerGroupPlusIconThin,
  LeafIconDefault,
  LeafIconLight,
  LeafIconRegular,
  LeafIconThin,
  LeafHeartIconDefault,
  LeafHeartIconLight,
  LeafHeartIconRegular,
  LeafHeartIconThin,
  LeafMapleIconDefault,
  LeafMapleIconLight,
  LeafMapleIconRegular,
  LeafMapleIconThin,
  LeafOakIconDefault,
  LeafOakIconLight,
  LeafOakIconRegular,
  LeafOakIconThin,
  LeafyGreenIconDefault,
  LeafyGreenIconLight,
  LeafyGreenIconRegular,
  LeafyGreenIconThin,
  LeftFromBracketIconDefault,
  LeftFromBracketIconLight,
  LeftFromBracketIconRegular,
  LeftFromBracketIconThin,
  LeftFromDottedLineIconDefault,
  LeftFromDottedLineIconLight,
  LeftFromDottedLineIconRegular,
  LeftFromDottedLineIconThin,
  LeftLongIconDefault,
  LeftLongIconLight,
  LeftLongIconRegular,
  LeftLongIconThin,
  LeftLongToLineIconDefault,
  LeftLongToLineIconLight,
  LeftLongToLineIconRegular,
  LeftLongToLineIconThin,
  LeftToBracketIconDefault,
  LeftToBracketIconLight,
  LeftToBracketIconRegular,
  LeftToBracketIconThin,
  LeftToDottedLineIconDefault,
  LeftToDottedLineIconLight,
  LeftToDottedLineIconRegular,
  LeftToDottedLineIconThin,
  LemonIconDefault,
  LemonIconLight,
  LemonIconRegular,
  LemonIconThin,
  LeoIconLight,
  LeoIconRegular,
  LeoIconThin,
  LessThanIconLight,
  LessThanIconRegular,
  LessThanIconThin,
  LessThanEqualIconDefault,
  LessThanEqualIconLight,
  LessThanEqualIconRegular,
  LessThanEqualIconThin,
  LevelDownAltIconDefault,
  LevelDownAltIconLight,
  LevelDownAltIconRegular,
  LevelDownAltIconThin,
  LevelUpAltIconDefault,
  LevelUpAltIconLight,
  LevelUpAltIconRegular,
  LevelUpAltIconThin,
  LibraIconLight,
  LibraIconRegular,
  LibraIconThin,
  LifeRingIconDefault,
  LifeRingIconLight,
  LifeRingIconRegular,
  LifeRingIconThin,
  LightCeilingIconDefault,
  LightCeilingIconLight,
  LightCeilingIconRegular,
  LightCeilingIconThin,
  LightEmergencyIconDefault,
  LightEmergencyIconLight,
  LightEmergencyIconRegular,
  LightEmergencyIconThin,
  LightEmergencyOnIconDefault,
  LightEmergencyOnIconLight,
  LightEmergencyOnIconRegular,
  LightEmergencyOnIconThin,
  LightSwitchIconDefault,
  LightSwitchIconLight,
  LightSwitchIconRegular,
  LightSwitchIconThin,
  LightSwitchOffIconDefault,
  LightSwitchOffIconLight,
  LightSwitchOffIconRegular,
  LightSwitchOffIconThin,
  LightSwitchOnIconDefault,
  LightSwitchOnIconLight,
  LightSwitchOnIconRegular,
  LightSwitchOnIconThin,
  LightbulbIconDefault,
  LightbulbIconLight,
  LightbulbIconRegular,
  LightbulbIconThin,
  LightbulbCflIconDefault,
  LightbulbCflIconLight,
  LightbulbCflIconRegular,
  LightbulbCflIconThin,
  LightbulbCflOnIconDefault,
  LightbulbCflOnIconLight,
  LightbulbCflOnIconRegular,
  LightbulbCflOnIconThin,
  LightbulbDollarIconDefault,
  LightbulbDollarIconLight,
  LightbulbDollarIconRegular,
  LightbulbDollarIconThin,
  LightbulbExclamationIconDefault,
  LightbulbExclamationIconLight,
  LightbulbExclamationIconRegular,
  LightbulbExclamationIconThin,
  LightbulbExclamationOnIconDefault,
  LightbulbExclamationOnIconLight,
  LightbulbExclamationOnIconRegular,
  LightbulbExclamationOnIconThin,
  LightbulbGearIconDefault,
  LightbulbGearIconLight,
  LightbulbGearIconRegular,
  LightbulbGearIconThin,
  LightbulbMessageIconDefault,
  LightbulbMessageIconLight,
  LightbulbMessageIconRegular,
  LightbulbMessageIconThin,
  LightbulbOnIconDefault,
  LightbulbOnIconLight,
  LightbulbOnIconRegular,
  LightbulbOnIconThin,
  LightbulbSlashIconDefault,
  LightbulbSlashIconLight,
  LightbulbSlashIconRegular,
  LightbulbSlashIconThin,
  LighthouseIconDefault,
  LighthouseIconLight,
  LighthouseIconRegular,
  LighthouseIconThin,
  LightsHolidayIconDefault,
  LightsHolidayIconLight,
  LightsHolidayIconRegular,
  LightsHolidayIconThin,
  LineColumnsIconDefault,
  LineColumnsIconLight,
  LineColumnsIconRegular,
  LineColumnsIconThin,
  LineHeightIconDefault,
  LineHeightIconLight,
  LineHeightIconRegular,
  LineHeightIconThin,
  LinesLeaningIconDefault,
  LinesLeaningIconLight,
  LinesLeaningIconRegular,
  LinesLeaningIconThin,
  LinkBrokenIconDefault,
  LinkBrokenIconLight,
  LinkBrokenIconRegular,
  LinkBrokenIconThin,
  LinkSimpleIconDefault,
  LinkSimpleIconLight,
  LinkSimpleIconRegular,
  LinkSimpleIconThin,
  LinkSimpleSlashIconDefault,
  LinkSimpleSlashIconLight,
  LinkSimpleSlashIconRegular,
  LinkSimpleSlashIconThin,
  LipsIconDefault,
  LipsIconLight,
  LipsIconRegular,
  LipsIconThin,
  LiraSignIconDefault,
  LiraSignIconLight,
  LiraSignIconRegular,
  LiraSignIconThin,
  ListIconDefault,
  ListIconLight,
  ListIconRegular,
  ListIconThin,
  List12IconDefault,
  List12IconLight,
  List12IconRegular,
  List12IconThin,
  ListAltIconDefault,
  ListAltIconLight,
  ListAltIconRegular,
  ListAltIconThin,
  ListCheckIconDefault,
  ListCheckIconLight,
  ListCheckIconRegular,
  ListCheckIconThin,
  ListDotsIconDefault,
  ListDotsIconLight,
  ListDotsIconRegular,
  ListDotsIconThin,
  ListDropdownIconDefault,
  ListDropdownIconLight,
  ListDropdownIconRegular,
  ListDropdownIconThin,
  ListMusicIconDefault,
  ListMusicIconLight,
  ListMusicIconRegular,
  ListMusicIconThin,
  ListRadioIconDefault,
  ListRadioIconLight,
  ListRadioIconRegular,
  ListRadioIconThin,
  ListTimelineIconDefault,
  ListTimelineIconLight,
  ListTimelineIconRegular,
  ListTimelineIconThin,
  ListTreeIconDefault,
  ListTreeIconLight,
  ListTreeIconRegular,
  ListTreeIconThin,
  LitecoinSignIconDefault,
  LitecoinSignIconLight,
  LitecoinSignIconRegular,
  LitecoinSignIconThin,
  LoaderIconDefault,
  LoaderIconLight,
  LoaderIconRegular,
  LoaderIconThin,
  LobsterIconDefault,
  LobsterIconLight,
  LobsterIconRegular,
  LobsterIconThin,
  LocationIconDefault,
  LocationIconLight,
  LocationIconRegular,
  LocationIconThin,
  LocationArrowIconLight,
  LocationArrowIconRegular,
  LocationArrowIconThin,
  LocationArrowSlashIconDefault,
  LocationArrowSlashIconLight,
  LocationArrowSlashIconRegular,
  LocationArrowSlashIconThin,
  LocationArrowUpIconLight,
  LocationArrowUpIconRegular,
  LocationArrowUpIconThin,
  LocationCheckIconDefault,
  LocationCheckIconLight,
  LocationCheckIconRegular,
  LocationCheckIconThin,
  LocationCrosshairsSlashIconDefault,
  LocationCrosshairsSlashIconLight,
  LocationCrosshairsSlashIconRegular,
  LocationCrosshairsSlashIconThin,
  LocationDotIconDefault,
  LocationDotIconLight,
  LocationDotIconRegular,
  LocationDotIconThin,
  LocationDotSlashIconDefault,
  LocationDotSlashIconLight,
  LocationDotSlashIconRegular,
  LocationDotSlashIconThin,
  LocationExclamationIconDefault,
  LocationExclamationIconLight,
  LocationExclamationIconRegular,
  LocationExclamationIconThin,
  LocationMinusIconDefault,
  LocationMinusIconLight,
  LocationMinusIconRegular,
  LocationMinusIconThin,
  LocationPenIconDefault,
  LocationPenIconLight,
  LocationPenIconRegular,
  LocationPenIconThin,
  LocationPinIconLight,
  LocationPinIconRegular,
  LocationPinIconThin,
  LocationPinLockIconDefault,
  LocationPinLockIconLight,
  LocationPinLockIconRegular,
  LocationPinLockIconThin,
  LocationPinSlashIconDefault,
  LocationPinSlashIconLight,
  LocationPinSlashIconRegular,
  LocationPinSlashIconThin,
  LocationPlusIconDefault,
  LocationPlusIconLight,
  LocationPlusIconRegular,
  LocationPlusIconThin,
  LocationQuestionIconDefault,
  LocationQuestionIconLight,
  LocationQuestionIconRegular,
  LocationQuestionIconThin,
  LocationSmileIconDefault,
  LocationSmileIconLight,
  LocationSmileIconRegular,
  LocationSmileIconThin,
  LocationXmarkIconDefault,
  LocationXmarkIconLight,
  LocationXmarkIconRegular,
  LocationXmarkIconThin,
  LockIconDefault,
  LockIconLight,
  LockIconRegular,
  LockIconThin,
  LockAIconDefault,
  LockAIconLight,
  LockAIconRegular,
  LockAIconThin,
  LockAltIconDefault,
  LockAltIconLight,
  LockAltIconRegular,
  LockAltIconThin,
  LockHashtagIconDefault,
  LockHashtagIconLight,
  LockHashtagIconRegular,
  LockHashtagIconThin,
  LockKeyholeOpenIconDefault,
  LockKeyholeOpenIconLight,
  LockKeyholeOpenIconRegular,
  LockKeyholeOpenIconThin,
  LockOpenIconDefault,
  LockOpenIconLight,
  LockOpenIconRegular,
  LockOpenIconThin,
  LocustIconDefault,
  LocustIconLight,
  LocustIconRegular,
  LocustIconThin,
  LollipopIconDefault,
  LollipopIconLight,
  LollipopIconRegular,
  LollipopIconThin,
  LongArrowAltRightIconDefault,
  LongArrowAltRightIconLight,
  LongArrowAltRightIconRegular,
  LongArrowAltRightIconThin,
  LongArrowAltUpIconDefault,
  LongArrowAltUpIconLight,
  LongArrowAltUpIconRegular,
  LongArrowAltUpIconThin,
  LotusIconDefault,
  LotusIconLight,
  LotusIconRegular,
  LotusIconThin,
  LuchadorIconDefault,
  LuchadorIconLight,
  LuchadorIconRegular,
  LuchadorIconThin,
  LungsIconDefault,
  LungsIconLight,
  LungsIconRegular,
  LungsIconThin,
  LungsVirusIconDefault,
  LungsVirusIconLight,
  LungsVirusIconRegular,
  LungsVirusIconThin,
  LycheeIconDefault,
  LycheeIconLight,
  LycheeIconRegular,
  LycheeIconThin,
} from "../../../icons/static/duotone/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LVariants = {
  "light": LIconLight,
  "regular": LIconRegular,
  "thin": LIconThin,
};

export const LIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LVariants[variant as keyof typeof LVariants]
      ?? LVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LIcon instead. */
export { LIcon as L };

const LabelVariants = {
  "light": LabelIconLight,
  "regular": LabelIconRegular,
  "thin": LabelIconThin,
};

export const LabelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LabelVariants[variant as keyof typeof LabelVariants]
      ?? LabelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LabelIcon instead. */
export { LabelIcon as Label };

const LacrosseStickVariants = {
  "default": LacrosseStickIconDefault,
  "light": LacrosseStickIconLight,
  "regular": LacrosseStickIconRegular,
  "thin": LacrosseStickIconThin,
};

export const LacrosseStickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LacrosseStickVariants[variant as keyof typeof LacrosseStickVariants]
      ?? LacrosseStickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LacrosseStickIcon instead. */
export { LacrosseStickIcon as LacrosseStick };

const LacrosseStickBallVariants = {
  "default": LacrosseStickBallIconDefault,
  "light": LacrosseStickBallIconLight,
  "regular": LacrosseStickBallIconRegular,
  "thin": LacrosseStickBallIconThin,
};

export const LacrosseStickBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LacrosseStickBallVariants[variant as keyof typeof LacrosseStickBallVariants]
      ?? LacrosseStickBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LacrosseStickBallIcon instead. */
export { LacrosseStickBallIcon as LacrosseStickBall };

const LadderWaterVariants = {
  "default": LadderWaterIconDefault,
  "light": LadderWaterIconLight,
  "regular": LadderWaterIconRegular,
  "thin": LadderWaterIconThin,
};

export const LadderWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LadderWaterVariants[variant as keyof typeof LadderWaterVariants]
      ?? LadderWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LadderWaterIcon instead. */
export { LadderWaterIcon as LadderWater };

const LambdaVariants = {
  "light": LambdaIconLight,
  "regular": LambdaIconRegular,
  "thin": LambdaIconThin,
};

export const LambdaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LambdaVariants[variant as keyof typeof LambdaVariants]
      ?? LambdaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LambdaIcon instead. */
export { LambdaIcon as Lambda };

const LampVariants = {
  "default": LampIconDefault,
  "light": LampIconLight,
  "regular": LampIconRegular,
  "thin": LampIconThin,
};

export const LampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LampVariants[variant as keyof typeof LampVariants]
      ?? LampVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LampIcon instead. */
export { LampIcon as Lamp };

const LampDeskVariants = {
  "default": LampDeskIconDefault,
  "light": LampDeskIconLight,
  "regular": LampDeskIconRegular,
  "thin": LampDeskIconThin,
};

export const LampDeskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LampDeskVariants[variant as keyof typeof LampDeskVariants]
      ?? LampDeskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LampDeskIcon instead. */
export { LampDeskIcon as LampDesk };

const LampFloorVariants = {
  "default": LampFloorIconDefault,
  "light": LampFloorIconLight,
  "regular": LampFloorIconRegular,
  "thin": LampFloorIconThin,
};

export const LampFloorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LampFloorVariants[variant as keyof typeof LampFloorVariants]
      ?? LampFloorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LampFloorIcon instead. */
export { LampFloorIcon as LampFloor };

const LampStreetVariants = {
  "default": LampStreetIconDefault,
  "light": LampStreetIconLight,
  "regular": LampStreetIconRegular,
  "thin": LampStreetIconThin,
};

export const LampStreetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LampStreetVariants[variant as keyof typeof LampStreetVariants]
      ?? LampStreetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LampStreetIcon instead. */
export { LampStreetIcon as LampStreet };

const LandMineOnVariants = {
  "default": LandMineOnIconDefault,
  "light": LandMineOnIconLight,
  "regular": LandMineOnIconRegular,
  "thin": LandMineOnIconThin,
};

export const LandMineOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandMineOnVariants[variant as keyof typeof LandMineOnVariants]
      ?? LandMineOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandMineOnIcon instead. */
export { LandMineOnIcon as LandMineOn };

const LandmarkVariants = {
  "default": LandmarkIconDefault,
  "light": LandmarkIconLight,
  "regular": LandmarkIconRegular,
  "thin": LandmarkIconThin,
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkVariants[variant as keyof typeof LandmarkVariants]
      ?? LandmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkIcon instead. */
export { LandmarkIcon as Landmark };

const LandmarkAltVariants = {
  "default": LandmarkAltIconDefault,
  "light": LandmarkAltIconLight,
  "regular": LandmarkAltIconRegular,
  "thin": LandmarkAltIconThin,
};

export const LandmarkAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkAltVariants[variant as keyof typeof LandmarkAltVariants]
      ?? LandmarkAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkAltIcon instead. */
export { LandmarkAltIcon as LandmarkAlt };

const LandmarkFlagVariants = {
  "default": LandmarkFlagIconDefault,
  "light": LandmarkFlagIconLight,
  "regular": LandmarkFlagIconRegular,
  "thin": LandmarkFlagIconThin,
};

export const LandmarkFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkFlagVariants[variant as keyof typeof LandmarkFlagVariants]
      ?? LandmarkFlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkFlagIcon instead. */
export { LandmarkFlagIcon as LandmarkFlag };

const LandmarkMagnifyingGlassVariants = {
  "default": LandmarkMagnifyingGlassIconDefault,
  "light": LandmarkMagnifyingGlassIconLight,
  "regular": LandmarkMagnifyingGlassIconRegular,
  "thin": LandmarkMagnifyingGlassIconThin,
};

export const LandmarkMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LandmarkMagnifyingGlassVariants[variant as keyof typeof LandmarkMagnifyingGlassVariants]
      ?? LandmarkMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LandmarkMagnifyingGlassIcon instead. */
export { LandmarkMagnifyingGlassIcon as LandmarkMagnifyingGlass };

const LanguageVariants = {
  "default": LanguageIconDefault,
  "light": LanguageIconLight,
  "regular": LanguageIconRegular,
  "thin": LanguageIconThin,
};

export const LanguageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LanguageVariants[variant as keyof typeof LanguageVariants]
      ?? LanguageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LanguageIcon instead. */
export { LanguageIcon as Language };

const LaptopVariants = {
  "default": LaptopIconDefault,
  "light": LaptopIconLight,
  "regular": LaptopIconRegular,
  "thin": LaptopIconThin,
};

export const LaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopVariants[variant as keyof typeof LaptopVariants]
      ?? LaptopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopIcon instead. */
export { LaptopIcon as Laptop };

const LaptopArrowDownVariants = {
  "default": LaptopArrowDownIconDefault,
  "light": LaptopArrowDownIconLight,
  "regular": LaptopArrowDownIconRegular,
  "thin": LaptopArrowDownIconThin,
};

export const LaptopArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopArrowDownVariants[variant as keyof typeof LaptopArrowDownVariants]
      ?? LaptopArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopArrowDownIcon instead. */
export { LaptopArrowDownIcon as LaptopArrowDown };

const LaptopBinaryVariants = {
  "default": LaptopBinaryIconDefault,
  "light": LaptopBinaryIconLight,
  "regular": LaptopBinaryIconRegular,
  "thin": LaptopBinaryIconThin,
};

export const LaptopBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopBinaryVariants[variant as keyof typeof LaptopBinaryVariants]
      ?? LaptopBinaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopBinaryIcon instead. */
export { LaptopBinaryIcon as LaptopBinary };

const LaptopCodeVariants = {
  "default": LaptopCodeIconDefault,
  "light": LaptopCodeIconLight,
  "regular": LaptopCodeIconRegular,
  "thin": LaptopCodeIconThin,
};

export const LaptopCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopCodeVariants[variant as keyof typeof LaptopCodeVariants]
      ?? LaptopCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopCodeIcon instead. */
export { LaptopCodeIcon as LaptopCode };

const LaptopFileVariants = {
  "default": LaptopFileIconDefault,
  "light": LaptopFileIconLight,
  "regular": LaptopFileIconRegular,
  "thin": LaptopFileIconThin,
};

export const LaptopFileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopFileVariants[variant as keyof typeof LaptopFileVariants]
      ?? LaptopFileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopFileIcon instead. */
export { LaptopFileIcon as LaptopFile };

const LaptopMedicalVariants = {
  "default": LaptopMedicalIconDefault,
  "light": LaptopMedicalIconLight,
  "regular": LaptopMedicalIconRegular,
  "thin": LaptopMedicalIconThin,
};

export const LaptopMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopMedicalVariants[variant as keyof typeof LaptopMedicalVariants]
      ?? LaptopMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopMedicalIcon instead. */
export { LaptopMedicalIcon as LaptopMedical };

const LaptopMobileVariants = {
  "default": LaptopMobileIconDefault,
  "light": LaptopMobileIconLight,
  "regular": LaptopMobileIconRegular,
  "thin": LaptopMobileIconThin,
};

export const LaptopMobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopMobileVariants[variant as keyof typeof LaptopMobileVariants]
      ?? LaptopMobileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopMobileIcon instead. */
export { LaptopMobileIcon as LaptopMobile };

const LaptopSlashVariants = {
  "default": LaptopSlashIconDefault,
  "light": LaptopSlashIconLight,
  "regular": LaptopSlashIconRegular,
  "thin": LaptopSlashIconThin,
};

export const LaptopSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaptopSlashVariants[variant as keyof typeof LaptopSlashVariants]
      ?? LaptopSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaptopSlashIcon instead. */
export { LaptopSlashIcon as LaptopSlash };

const LariSignVariants = {
  "default": LariSignIconDefault,
  "light": LariSignIconLight,
  "regular": LariSignIconRegular,
  "thin": LariSignIconThin,
};

export const LariSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LariSignVariants[variant as keyof typeof LariSignVariants]
      ?? LariSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LariSignIcon instead. */
export { LariSignIcon as LariSign };

const LassoVariants = {
  "default": LassoIconDefault,
  "light": LassoIconLight,
  "regular": LassoIconRegular,
  "thin": LassoIconThin,
};

export const LassoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LassoVariants[variant as keyof typeof LassoVariants]
      ?? LassoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LassoIcon instead. */
export { LassoIcon as Lasso };

const LassoSparklesVariants = {
  "default": LassoSparklesIconDefault,
  "light": LassoSparklesIconLight,
  "regular": LassoSparklesIconRegular,
  "thin": LassoSparklesIconThin,
};

export const LassoSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LassoSparklesVariants[variant as keyof typeof LassoSparklesVariants]
      ?? LassoSparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LassoSparklesIcon instead. */
export { LassoSparklesIcon as LassoSparkles };

const LayerVariants = {
  "default": LayerIconDefault,
  "light": LayerIconLight,
  "regular": LayerIconRegular,
  "thin": LayerIconThin,
};

export const LayerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerVariants[variant as keyof typeof LayerVariants]
      ?? LayerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerIcon instead. */
export { LayerIcon as Layer };

const LayerGroupVariants = {
  "default": LayerGroupIconDefault,
  "light": LayerGroupIconLight,
  "regular": LayerGroupIconRegular,
  "thin": LayerGroupIconThin,
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupVariants[variant as keyof typeof LayerGroupVariants]
      ?? LayerGroupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupIcon instead. */
export { LayerGroupIcon as LayerGroup };

const LayerGroupMinusVariants = {
  "default": LayerGroupMinusIconDefault,
  "light": LayerGroupMinusIconLight,
  "regular": LayerGroupMinusIconRegular,
  "thin": LayerGroupMinusIconThin,
};

export const LayerGroupMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupMinusVariants[variant as keyof typeof LayerGroupMinusVariants]
      ?? LayerGroupMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupMinusIcon instead. */
export { LayerGroupMinusIcon as LayerGroupMinus };

const LayerGroupPlusVariants = {
  "default": LayerGroupPlusIconDefault,
  "light": LayerGroupPlusIconLight,
  "regular": LayerGroupPlusIconRegular,
  "thin": LayerGroupPlusIconThin,
};

export const LayerGroupPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LayerGroupPlusVariants[variant as keyof typeof LayerGroupPlusVariants]
      ?? LayerGroupPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LayerGroupPlusIcon instead. */
export { LayerGroupPlusIcon as LayerGroupPlus };

const LeafVariants = {
  "default": LeafIconDefault,
  "light": LeafIconLight,
  "regular": LeafIconRegular,
  "thin": LeafIconThin,
};

export const LeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafVariants[variant as keyof typeof LeafVariants]
      ?? LeafVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafIcon instead. */
export { LeafIcon as Leaf };

const LeafHeartVariants = {
  "default": LeafHeartIconDefault,
  "light": LeafHeartIconLight,
  "regular": LeafHeartIconRegular,
  "thin": LeafHeartIconThin,
};

export const LeafHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafHeartVariants[variant as keyof typeof LeafHeartVariants]
      ?? LeafHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafHeartIcon instead. */
export { LeafHeartIcon as LeafHeart };

const LeafMapleVariants = {
  "default": LeafMapleIconDefault,
  "light": LeafMapleIconLight,
  "regular": LeafMapleIconRegular,
  "thin": LeafMapleIconThin,
};

export const LeafMapleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafMapleVariants[variant as keyof typeof LeafMapleVariants]
      ?? LeafMapleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafMapleIcon instead. */
export { LeafMapleIcon as LeafMaple };

const LeafOakVariants = {
  "default": LeafOakIconDefault,
  "light": LeafOakIconLight,
  "regular": LeafOakIconRegular,
  "thin": LeafOakIconThin,
};

export const LeafOakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafOakVariants[variant as keyof typeof LeafOakVariants]
      ?? LeafOakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafOakIcon instead. */
export { LeafOakIcon as LeafOak };

const LeafyGreenVariants = {
  "default": LeafyGreenIconDefault,
  "light": LeafyGreenIconLight,
  "regular": LeafyGreenIconRegular,
  "thin": LeafyGreenIconThin,
};

export const LeafyGreenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeafyGreenVariants[variant as keyof typeof LeafyGreenVariants]
      ?? LeafyGreenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeafyGreenIcon instead. */
export { LeafyGreenIcon as LeafyGreen };

const LeftFromBracketVariants = {
  "default": LeftFromBracketIconDefault,
  "light": LeftFromBracketIconLight,
  "regular": LeftFromBracketIconRegular,
  "thin": LeftFromBracketIconThin,
};

export const LeftFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeftFromBracketVariants[variant as keyof typeof LeftFromBracketVariants]
      ?? LeftFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeftFromBracketIcon instead. */
export { LeftFromBracketIcon as LeftFromBracket };

const LeftFromDottedLineVariants = {
  "default": LeftFromDottedLineIconDefault,
  "light": LeftFromDottedLineIconLight,
  "regular": LeftFromDottedLineIconRegular,
  "thin": LeftFromDottedLineIconThin,
};

export const LeftFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeftFromDottedLineVariants[variant as keyof typeof LeftFromDottedLineVariants]
      ?? LeftFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeftFromDottedLineIcon instead. */
export { LeftFromDottedLineIcon as LeftFromDottedLine };

const LeftLongVariants = {
  "default": LeftLongIconDefault,
  "light": LeftLongIconLight,
  "regular": LeftLongIconRegular,
  "thin": LeftLongIconThin,
};

export const LeftLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeftLongVariants[variant as keyof typeof LeftLongVariants]
      ?? LeftLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeftLongIcon instead. */
export { LeftLongIcon as LeftLong };

const LeftLongToLineVariants = {
  "default": LeftLongToLineIconDefault,
  "light": LeftLongToLineIconLight,
  "regular": LeftLongToLineIconRegular,
  "thin": LeftLongToLineIconThin,
};

export const LeftLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeftLongToLineVariants[variant as keyof typeof LeftLongToLineVariants]
      ?? LeftLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeftLongToLineIcon instead. */
export { LeftLongToLineIcon as LeftLongToLine };

const LeftToBracketVariants = {
  "default": LeftToBracketIconDefault,
  "light": LeftToBracketIconLight,
  "regular": LeftToBracketIconRegular,
  "thin": LeftToBracketIconThin,
};

export const LeftToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeftToBracketVariants[variant as keyof typeof LeftToBracketVariants]
      ?? LeftToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeftToBracketIcon instead. */
export { LeftToBracketIcon as LeftToBracket };

const LeftToDottedLineVariants = {
  "default": LeftToDottedLineIconDefault,
  "light": LeftToDottedLineIconLight,
  "regular": LeftToDottedLineIconRegular,
  "thin": LeftToDottedLineIconThin,
};

export const LeftToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeftToDottedLineVariants[variant as keyof typeof LeftToDottedLineVariants]
      ?? LeftToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeftToDottedLineIcon instead. */
export { LeftToDottedLineIcon as LeftToDottedLine };

const LemonVariants = {
  "default": LemonIconDefault,
  "light": LemonIconLight,
  "regular": LemonIconRegular,
  "thin": LemonIconThin,
};

export const LemonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LemonVariants[variant as keyof typeof LemonVariants]
      ?? LemonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LemonIcon instead. */
export { LemonIcon as Lemon };

const LeoVariants = {
  "light": LeoIconLight,
  "regular": LeoIconRegular,
  "thin": LeoIconThin,
};

export const LeoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeoVariants[variant as keyof typeof LeoVariants]
      ?? LeoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeoIcon instead. */
export { LeoIcon as Leo };

const LessThanVariants = {
  "light": LessThanIconLight,
  "regular": LessThanIconRegular,
  "thin": LessThanIconThin,
};

export const LessThanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LessThanVariants[variant as keyof typeof LessThanVariants]
      ?? LessThanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LessThanIcon instead. */
export { LessThanIcon as LessThan };

const LessThanEqualVariants = {
  "default": LessThanEqualIconDefault,
  "light": LessThanEqualIconLight,
  "regular": LessThanEqualIconRegular,
  "thin": LessThanEqualIconThin,
};

export const LessThanEqualIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LessThanEqualVariants[variant as keyof typeof LessThanEqualVariants]
      ?? LessThanEqualVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LessThanEqualIcon instead. */
export { LessThanEqualIcon as LessThanEqual };

const LevelDownAltVariants = {
  "default": LevelDownAltIconDefault,
  "light": LevelDownAltIconLight,
  "regular": LevelDownAltIconRegular,
  "thin": LevelDownAltIconThin,
};

export const LevelDownAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LevelDownAltVariants[variant as keyof typeof LevelDownAltVariants]
      ?? LevelDownAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LevelDownAltIcon instead. */
export { LevelDownAltIcon as LevelDownAlt };

const LevelUpAltVariants = {
  "default": LevelUpAltIconDefault,
  "light": LevelUpAltIconLight,
  "regular": LevelUpAltIconRegular,
  "thin": LevelUpAltIconThin,
};

export const LevelUpAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LevelUpAltVariants[variant as keyof typeof LevelUpAltVariants]
      ?? LevelUpAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LevelUpAltIcon instead. */
export { LevelUpAltIcon as LevelUpAlt };

const LibraVariants = {
  "light": LibraIconLight,
  "regular": LibraIconRegular,
  "thin": LibraIconThin,
};

export const LibraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LibraVariants[variant as keyof typeof LibraVariants]
      ?? LibraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LibraIcon instead. */
export { LibraIcon as Libra };

const LifeRingVariants = {
  "default": LifeRingIconDefault,
  "light": LifeRingIconLight,
  "regular": LifeRingIconRegular,
  "thin": LifeRingIconThin,
};

export const LifeRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LifeRingVariants[variant as keyof typeof LifeRingVariants]
      ?? LifeRingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LifeRingIcon instead. */
export { LifeRingIcon as LifeRing };

const LightCeilingVariants = {
  "default": LightCeilingIconDefault,
  "light": LightCeilingIconLight,
  "regular": LightCeilingIconRegular,
  "thin": LightCeilingIconThin,
};

export const LightCeilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightCeilingVariants[variant as keyof typeof LightCeilingVariants]
      ?? LightCeilingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightCeilingIcon instead. */
export { LightCeilingIcon as LightCeiling };

const LightEmergencyVariants = {
  "default": LightEmergencyIconDefault,
  "light": LightEmergencyIconLight,
  "regular": LightEmergencyIconRegular,
  "thin": LightEmergencyIconThin,
};

export const LightEmergencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightEmergencyVariants[variant as keyof typeof LightEmergencyVariants]
      ?? LightEmergencyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightEmergencyIcon instead. */
export { LightEmergencyIcon as LightEmergency };

const LightEmergencyOnVariants = {
  "default": LightEmergencyOnIconDefault,
  "light": LightEmergencyOnIconLight,
  "regular": LightEmergencyOnIconRegular,
  "thin": LightEmergencyOnIconThin,
};

export const LightEmergencyOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightEmergencyOnVariants[variant as keyof typeof LightEmergencyOnVariants]
      ?? LightEmergencyOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightEmergencyOnIcon instead. */
export { LightEmergencyOnIcon as LightEmergencyOn };

const LightSwitchVariants = {
  "default": LightSwitchIconDefault,
  "light": LightSwitchIconLight,
  "regular": LightSwitchIconRegular,
  "thin": LightSwitchIconThin,
};

export const LightSwitchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightSwitchVariants[variant as keyof typeof LightSwitchVariants]
      ?? LightSwitchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightSwitchIcon instead. */
export { LightSwitchIcon as LightSwitch };

const LightSwitchOffVariants = {
  "default": LightSwitchOffIconDefault,
  "light": LightSwitchOffIconLight,
  "regular": LightSwitchOffIconRegular,
  "thin": LightSwitchOffIconThin,
};

export const LightSwitchOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightSwitchOffVariants[variant as keyof typeof LightSwitchOffVariants]
      ?? LightSwitchOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightSwitchOffIcon instead. */
export { LightSwitchOffIcon as LightSwitchOff };

const LightSwitchOnVariants = {
  "default": LightSwitchOnIconDefault,
  "light": LightSwitchOnIconLight,
  "regular": LightSwitchOnIconRegular,
  "thin": LightSwitchOnIconThin,
};

export const LightSwitchOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightSwitchOnVariants[variant as keyof typeof LightSwitchOnVariants]
      ?? LightSwitchOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightSwitchOnIcon instead. */
export { LightSwitchOnIcon as LightSwitchOn };

const LightbulbVariants = {
  "default": LightbulbIconDefault,
  "light": LightbulbIconLight,
  "regular": LightbulbIconRegular,
  "thin": LightbulbIconThin,
};

export const LightbulbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbVariants[variant as keyof typeof LightbulbVariants]
      ?? LightbulbVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbIcon instead. */
export { LightbulbIcon as Lightbulb };

const LightbulbCflVariants = {
  "default": LightbulbCflIconDefault,
  "light": LightbulbCflIconLight,
  "regular": LightbulbCflIconRegular,
  "thin": LightbulbCflIconThin,
};

export const LightbulbCflIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbCflVariants[variant as keyof typeof LightbulbCflVariants]
      ?? LightbulbCflVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbCflIcon instead. */
export { LightbulbCflIcon as LightbulbCfl };

const LightbulbCflOnVariants = {
  "default": LightbulbCflOnIconDefault,
  "light": LightbulbCflOnIconLight,
  "regular": LightbulbCflOnIconRegular,
  "thin": LightbulbCflOnIconThin,
};

export const LightbulbCflOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbCflOnVariants[variant as keyof typeof LightbulbCflOnVariants]
      ?? LightbulbCflOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbCflOnIcon instead. */
export { LightbulbCflOnIcon as LightbulbCflOn };

const LightbulbDollarVariants = {
  "default": LightbulbDollarIconDefault,
  "light": LightbulbDollarIconLight,
  "regular": LightbulbDollarIconRegular,
  "thin": LightbulbDollarIconThin,
};

export const LightbulbDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbDollarVariants[variant as keyof typeof LightbulbDollarVariants]
      ?? LightbulbDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbDollarIcon instead. */
export { LightbulbDollarIcon as LightbulbDollar };

const LightbulbExclamationVariants = {
  "default": LightbulbExclamationIconDefault,
  "light": LightbulbExclamationIconLight,
  "regular": LightbulbExclamationIconRegular,
  "thin": LightbulbExclamationIconThin,
};

export const LightbulbExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbExclamationVariants[variant as keyof typeof LightbulbExclamationVariants]
      ?? LightbulbExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbExclamationIcon instead. */
export { LightbulbExclamationIcon as LightbulbExclamation };

const LightbulbExclamationOnVariants = {
  "default": LightbulbExclamationOnIconDefault,
  "light": LightbulbExclamationOnIconLight,
  "regular": LightbulbExclamationOnIconRegular,
  "thin": LightbulbExclamationOnIconThin,
};

export const LightbulbExclamationOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbExclamationOnVariants[variant as keyof typeof LightbulbExclamationOnVariants]
      ?? LightbulbExclamationOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbExclamationOnIcon instead. */
export { LightbulbExclamationOnIcon as LightbulbExclamationOn };

const LightbulbGearVariants = {
  "default": LightbulbGearIconDefault,
  "light": LightbulbGearIconLight,
  "regular": LightbulbGearIconRegular,
  "thin": LightbulbGearIconThin,
};

export const LightbulbGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbGearVariants[variant as keyof typeof LightbulbGearVariants]
      ?? LightbulbGearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbGearIcon instead. */
export { LightbulbGearIcon as LightbulbGear };

const LightbulbMessageVariants = {
  "default": LightbulbMessageIconDefault,
  "light": LightbulbMessageIconLight,
  "regular": LightbulbMessageIconRegular,
  "thin": LightbulbMessageIconThin,
};

export const LightbulbMessageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbMessageVariants[variant as keyof typeof LightbulbMessageVariants]
      ?? LightbulbMessageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbMessageIcon instead. */
export { LightbulbMessageIcon as LightbulbMessage };

const LightbulbOnVariants = {
  "default": LightbulbOnIconDefault,
  "light": LightbulbOnIconLight,
  "regular": LightbulbOnIconRegular,
  "thin": LightbulbOnIconThin,
};

export const LightbulbOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbOnVariants[variant as keyof typeof LightbulbOnVariants]
      ?? LightbulbOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbOnIcon instead. */
export { LightbulbOnIcon as LightbulbOn };

const LightbulbSlashVariants = {
  "default": LightbulbSlashIconDefault,
  "light": LightbulbSlashIconLight,
  "regular": LightbulbSlashIconRegular,
  "thin": LightbulbSlashIconThin,
};

export const LightbulbSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightbulbSlashVariants[variant as keyof typeof LightbulbSlashVariants]
      ?? LightbulbSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightbulbSlashIcon instead. */
export { LightbulbSlashIcon as LightbulbSlash };

const LighthouseVariants = {
  "default": LighthouseIconDefault,
  "light": LighthouseIconLight,
  "regular": LighthouseIconRegular,
  "thin": LighthouseIconThin,
};

export const LighthouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LighthouseVariants[variant as keyof typeof LighthouseVariants]
      ?? LighthouseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LighthouseIcon instead. */
export { LighthouseIcon as Lighthouse };

const LightsHolidayVariants = {
  "default": LightsHolidayIconDefault,
  "light": LightsHolidayIconLight,
  "regular": LightsHolidayIconRegular,
  "thin": LightsHolidayIconThin,
};

export const LightsHolidayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LightsHolidayVariants[variant as keyof typeof LightsHolidayVariants]
      ?? LightsHolidayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LightsHolidayIcon instead. */
export { LightsHolidayIcon as LightsHoliday };

const LineColumnsVariants = {
  "default": LineColumnsIconDefault,
  "light": LineColumnsIconLight,
  "regular": LineColumnsIconRegular,
  "thin": LineColumnsIconThin,
};

export const LineColumnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LineColumnsVariants[variant as keyof typeof LineColumnsVariants]
      ?? LineColumnsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LineColumnsIcon instead. */
export { LineColumnsIcon as LineColumns };

const LineHeightVariants = {
  "default": LineHeightIconDefault,
  "light": LineHeightIconLight,
  "regular": LineHeightIconRegular,
  "thin": LineHeightIconThin,
};

export const LineHeightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LineHeightVariants[variant as keyof typeof LineHeightVariants]
      ?? LineHeightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LineHeightIcon instead. */
export { LineHeightIcon as LineHeight };

const LinesLeaningVariants = {
  "default": LinesLeaningIconDefault,
  "light": LinesLeaningIconLight,
  "regular": LinesLeaningIconRegular,
  "thin": LinesLeaningIconThin,
};

export const LinesLeaningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinesLeaningVariants[variant as keyof typeof LinesLeaningVariants]
      ?? LinesLeaningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinesLeaningIcon instead. */
export { LinesLeaningIcon as LinesLeaning };

const LinkBrokenVariants = {
  "default": LinkBrokenIconDefault,
  "light": LinkBrokenIconLight,
  "regular": LinkBrokenIconRegular,
  "thin": LinkBrokenIconThin,
};

export const LinkBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkBrokenVariants[variant as keyof typeof LinkBrokenVariants]
      ?? LinkBrokenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkBrokenIcon instead. */
export { LinkBrokenIcon as LinkBroken };

const LinkSimpleVariants = {
  "default": LinkSimpleIconDefault,
  "light": LinkSimpleIconLight,
  "regular": LinkSimpleIconRegular,
  "thin": LinkSimpleIconThin,
};

export const LinkSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkSimpleVariants[variant as keyof typeof LinkSimpleVariants]
      ?? LinkSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkSimpleIcon instead. */
export { LinkSimpleIcon as LinkSimple };

const LinkSimpleSlashVariants = {
  "default": LinkSimpleSlashIconDefault,
  "light": LinkSimpleSlashIconLight,
  "regular": LinkSimpleSlashIconRegular,
  "thin": LinkSimpleSlashIconThin,
};

export const LinkSimpleSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkSimpleSlashVariants[variant as keyof typeof LinkSimpleSlashVariants]
      ?? LinkSimpleSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkSimpleSlashIcon instead. */
export { LinkSimpleSlashIcon as LinkSimpleSlash };

const LipsVariants = {
  "default": LipsIconDefault,
  "light": LipsIconLight,
  "regular": LipsIconRegular,
  "thin": LipsIconThin,
};

export const LipsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LipsVariants[variant as keyof typeof LipsVariants]
      ?? LipsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LipsIcon instead. */
export { LipsIcon as Lips };

const LiraSignVariants = {
  "default": LiraSignIconDefault,
  "light": LiraSignIconLight,
  "regular": LiraSignIconRegular,
  "thin": LiraSignIconThin,
};

export const LiraSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LiraSignVariants[variant as keyof typeof LiraSignVariants]
      ?? LiraSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LiraSignIcon instead. */
export { LiraSignIcon as LiraSign };

const ListVariants = {
  "default": ListIconDefault,
  "light": ListIconLight,
  "regular": ListIconRegular,
  "thin": ListIconThin,
};

export const ListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListVariants[variant as keyof typeof ListVariants]
      ?? ListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListIcon instead. */
export { ListIcon as List };

const List12Variants = {
  "default": List12IconDefault,
  "light": List12IconLight,
  "regular": List12IconRegular,
  "thin": List12IconThin,
};

export const List12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = List12Variants[variant as keyof typeof List12Variants]
      ?? List12Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use List12Icon instead. */
export { List12Icon as List12 };

const ListAltVariants = {
  "default": ListAltIconDefault,
  "light": ListAltIconLight,
  "regular": ListAltIconRegular,
  "thin": ListAltIconThin,
};

export const ListAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListAltVariants[variant as keyof typeof ListAltVariants]
      ?? ListAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListAltIcon instead. */
export { ListAltIcon as ListAlt };

const ListCheckVariants = {
  "default": ListCheckIconDefault,
  "light": ListCheckIconLight,
  "regular": ListCheckIconRegular,
  "thin": ListCheckIconThin,
};

export const ListCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListCheckVariants[variant as keyof typeof ListCheckVariants]
      ?? ListCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListCheckIcon instead. */
export { ListCheckIcon as ListCheck };

const ListDotsVariants = {
  "default": ListDotsIconDefault,
  "light": ListDotsIconLight,
  "regular": ListDotsIconRegular,
  "thin": ListDotsIconThin,
};

export const ListDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListDotsVariants[variant as keyof typeof ListDotsVariants]
      ?? ListDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListDotsIcon instead. */
export { ListDotsIcon as ListDots };

const ListDropdownVariants = {
  "default": ListDropdownIconDefault,
  "light": ListDropdownIconLight,
  "regular": ListDropdownIconRegular,
  "thin": ListDropdownIconThin,
};

export const ListDropdownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListDropdownVariants[variant as keyof typeof ListDropdownVariants]
      ?? ListDropdownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListDropdownIcon instead. */
export { ListDropdownIcon as ListDropdown };

const ListMusicVariants = {
  "default": ListMusicIconDefault,
  "light": ListMusicIconLight,
  "regular": ListMusicIconRegular,
  "thin": ListMusicIconThin,
};

export const ListMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListMusicVariants[variant as keyof typeof ListMusicVariants]
      ?? ListMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListMusicIcon instead. */
export { ListMusicIcon as ListMusic };

const ListRadioVariants = {
  "default": ListRadioIconDefault,
  "light": ListRadioIconLight,
  "regular": ListRadioIconRegular,
  "thin": ListRadioIconThin,
};

export const ListRadioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListRadioVariants[variant as keyof typeof ListRadioVariants]
      ?? ListRadioVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListRadioIcon instead. */
export { ListRadioIcon as ListRadio };

const ListTimelineVariants = {
  "default": ListTimelineIconDefault,
  "light": ListTimelineIconLight,
  "regular": ListTimelineIconRegular,
  "thin": ListTimelineIconThin,
};

export const ListTimelineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListTimelineVariants[variant as keyof typeof ListTimelineVariants]
      ?? ListTimelineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListTimelineIcon instead. */
export { ListTimelineIcon as ListTimeline };

const ListTreeVariants = {
  "default": ListTreeIconDefault,
  "light": ListTreeIconLight,
  "regular": ListTreeIconRegular,
  "thin": ListTreeIconThin,
};

export const ListTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ListTreeVariants[variant as keyof typeof ListTreeVariants]
      ?? ListTreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ListTreeIcon instead. */
export { ListTreeIcon as ListTree };

const LitecoinSignVariants = {
  "default": LitecoinSignIconDefault,
  "light": LitecoinSignIconLight,
  "regular": LitecoinSignIconRegular,
  "thin": LitecoinSignIconThin,
};

export const LitecoinSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LitecoinSignVariants[variant as keyof typeof LitecoinSignVariants]
      ?? LitecoinSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LitecoinSignIcon instead. */
export { LitecoinSignIcon as LitecoinSign };

const LoaderVariants = {
  "default": LoaderIconDefault,
  "light": LoaderIconLight,
  "regular": LoaderIconRegular,
  "thin": LoaderIconThin,
};

export const LoaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LoaderVariants[variant as keyof typeof LoaderVariants]
      ?? LoaderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LoaderIcon instead. */
export { LoaderIcon as Loader };

const LobsterVariants = {
  "default": LobsterIconDefault,
  "light": LobsterIconLight,
  "regular": LobsterIconRegular,
  "thin": LobsterIconThin,
};

export const LobsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LobsterVariants[variant as keyof typeof LobsterVariants]
      ?? LobsterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LobsterIcon instead. */
export { LobsterIcon as Lobster };

const LocationVariants = {
  "default": LocationIconDefault,
  "light": LocationIconLight,
  "regular": LocationIconRegular,
  "thin": LocationIconThin,
};

export const LocationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationVariants[variant as keyof typeof LocationVariants]
      ?? LocationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationIcon instead. */
export { LocationIcon as Location };

const LocationArrowVariants = {
  "light": LocationArrowIconLight,
  "regular": LocationArrowIconRegular,
  "thin": LocationArrowIconThin,
};

export const LocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowVariants[variant as keyof typeof LocationArrowVariants]
      ?? LocationArrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowIcon instead. */
export { LocationArrowIcon as LocationArrow };

const LocationArrowSlashVariants = {
  "default": LocationArrowSlashIconDefault,
  "light": LocationArrowSlashIconLight,
  "regular": LocationArrowSlashIconRegular,
  "thin": LocationArrowSlashIconThin,
};

export const LocationArrowSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowSlashVariants[variant as keyof typeof LocationArrowSlashVariants]
      ?? LocationArrowSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowSlashIcon instead. */
export { LocationArrowSlashIcon as LocationArrowSlash };

const LocationArrowUpVariants = {
  "light": LocationArrowUpIconLight,
  "regular": LocationArrowUpIconRegular,
  "thin": LocationArrowUpIconThin,
};

export const LocationArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationArrowUpVariants[variant as keyof typeof LocationArrowUpVariants]
      ?? LocationArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationArrowUpIcon instead. */
export { LocationArrowUpIcon as LocationArrowUp };

const LocationCheckVariants = {
  "default": LocationCheckIconDefault,
  "light": LocationCheckIconLight,
  "regular": LocationCheckIconRegular,
  "thin": LocationCheckIconThin,
};

export const LocationCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationCheckVariants[variant as keyof typeof LocationCheckVariants]
      ?? LocationCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationCheckIcon instead. */
export { LocationCheckIcon as LocationCheck };

const LocationCrosshairsSlashVariants = {
  "default": LocationCrosshairsSlashIconDefault,
  "light": LocationCrosshairsSlashIconLight,
  "regular": LocationCrosshairsSlashIconRegular,
  "thin": LocationCrosshairsSlashIconThin,
};

export const LocationCrosshairsSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationCrosshairsSlashVariants[variant as keyof typeof LocationCrosshairsSlashVariants]
      ?? LocationCrosshairsSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationCrosshairsSlashIcon instead. */
export { LocationCrosshairsSlashIcon as LocationCrosshairsSlash };

const LocationDotVariants = {
  "default": LocationDotIconDefault,
  "light": LocationDotIconLight,
  "regular": LocationDotIconRegular,
  "thin": LocationDotIconThin,
};

export const LocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotVariants[variant as keyof typeof LocationDotVariants]
      ?? LocationDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotIcon instead. */
export { LocationDotIcon as LocationDot };

const LocationDotSlashVariants = {
  "default": LocationDotSlashIconDefault,
  "light": LocationDotSlashIconLight,
  "regular": LocationDotSlashIconRegular,
  "thin": LocationDotSlashIconThin,
};

export const LocationDotSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationDotSlashVariants[variant as keyof typeof LocationDotSlashVariants]
      ?? LocationDotSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationDotSlashIcon instead. */
export { LocationDotSlashIcon as LocationDotSlash };

const LocationExclamationVariants = {
  "default": LocationExclamationIconDefault,
  "light": LocationExclamationIconLight,
  "regular": LocationExclamationIconRegular,
  "thin": LocationExclamationIconThin,
};

export const LocationExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationExclamationVariants[variant as keyof typeof LocationExclamationVariants]
      ?? LocationExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationExclamationIcon instead. */
export { LocationExclamationIcon as LocationExclamation };

const LocationMinusVariants = {
  "default": LocationMinusIconDefault,
  "light": LocationMinusIconLight,
  "regular": LocationMinusIconRegular,
  "thin": LocationMinusIconThin,
};

export const LocationMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationMinusVariants[variant as keyof typeof LocationMinusVariants]
      ?? LocationMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationMinusIcon instead. */
export { LocationMinusIcon as LocationMinus };

const LocationPenVariants = {
  "default": LocationPenIconDefault,
  "light": LocationPenIconLight,
  "regular": LocationPenIconRegular,
  "thin": LocationPenIconThin,
};

export const LocationPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationPenVariants[variant as keyof typeof LocationPenVariants]
      ?? LocationPenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationPenIcon instead. */
export { LocationPenIcon as LocationPen };

const LocationPinVariants = {
  "light": LocationPinIconLight,
  "regular": LocationPinIconRegular,
  "thin": LocationPinIconThin,
};

export const LocationPinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationPinVariants[variant as keyof typeof LocationPinVariants]
      ?? LocationPinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationPinIcon instead. */
export { LocationPinIcon as LocationPin };

const LocationPinLockVariants = {
  "default": LocationPinLockIconDefault,
  "light": LocationPinLockIconLight,
  "regular": LocationPinLockIconRegular,
  "thin": LocationPinLockIconThin,
};

export const LocationPinLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationPinLockVariants[variant as keyof typeof LocationPinLockVariants]
      ?? LocationPinLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationPinLockIcon instead. */
export { LocationPinLockIcon as LocationPinLock };

const LocationPinSlashVariants = {
  "default": LocationPinSlashIconDefault,
  "light": LocationPinSlashIconLight,
  "regular": LocationPinSlashIconRegular,
  "thin": LocationPinSlashIconThin,
};

export const LocationPinSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationPinSlashVariants[variant as keyof typeof LocationPinSlashVariants]
      ?? LocationPinSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationPinSlashIcon instead. */
export { LocationPinSlashIcon as LocationPinSlash };

const LocationPlusVariants = {
  "default": LocationPlusIconDefault,
  "light": LocationPlusIconLight,
  "regular": LocationPlusIconRegular,
  "thin": LocationPlusIconThin,
};

export const LocationPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationPlusVariants[variant as keyof typeof LocationPlusVariants]
      ?? LocationPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationPlusIcon instead. */
export { LocationPlusIcon as LocationPlus };

const LocationQuestionVariants = {
  "default": LocationQuestionIconDefault,
  "light": LocationQuestionIconLight,
  "regular": LocationQuestionIconRegular,
  "thin": LocationQuestionIconThin,
};

export const LocationQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationQuestionVariants[variant as keyof typeof LocationQuestionVariants]
      ?? LocationQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationQuestionIcon instead. */
export { LocationQuestionIcon as LocationQuestion };

const LocationSmileVariants = {
  "default": LocationSmileIconDefault,
  "light": LocationSmileIconLight,
  "regular": LocationSmileIconRegular,
  "thin": LocationSmileIconThin,
};

export const LocationSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationSmileVariants[variant as keyof typeof LocationSmileVariants]
      ?? LocationSmileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationSmileIcon instead. */
export { LocationSmileIcon as LocationSmile };

const LocationXmarkVariants = {
  "default": LocationXmarkIconDefault,
  "light": LocationXmarkIconLight,
  "regular": LocationXmarkIconRegular,
  "thin": LocationXmarkIconThin,
};

export const LocationXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocationXmarkVariants[variant as keyof typeof LocationXmarkVariants]
      ?? LocationXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocationXmarkIcon instead. */
export { LocationXmarkIcon as LocationXmark };

const LockVariants = {
  "default": LockIconDefault,
  "light": LockIconLight,
  "regular": LockIconRegular,
  "thin": LockIconThin,
};

export const LockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockVariants[variant as keyof typeof LockVariants]
      ?? LockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockIcon instead. */
export { LockIcon as Lock };

const LockAVariants = {
  "default": LockAIconDefault,
  "light": LockAIconLight,
  "regular": LockAIconRegular,
  "thin": LockAIconThin,
};

export const LockAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockAVariants[variant as keyof typeof LockAVariants]
      ?? LockAVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockAIcon instead. */
export { LockAIcon as LockA };

const LockAltVariants = {
  "default": LockAltIconDefault,
  "light": LockAltIconLight,
  "regular": LockAltIconRegular,
  "thin": LockAltIconThin,
};

export const LockAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockAltVariants[variant as keyof typeof LockAltVariants]
      ?? LockAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockAltIcon instead. */
export { LockAltIcon as LockAlt };

const LockHashtagVariants = {
  "default": LockHashtagIconDefault,
  "light": LockHashtagIconLight,
  "regular": LockHashtagIconRegular,
  "thin": LockHashtagIconThin,
};

export const LockHashtagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockHashtagVariants[variant as keyof typeof LockHashtagVariants]
      ?? LockHashtagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockHashtagIcon instead. */
export { LockHashtagIcon as LockHashtag };

const LockKeyholeOpenVariants = {
  "default": LockKeyholeOpenIconDefault,
  "light": LockKeyholeOpenIconLight,
  "regular": LockKeyholeOpenIconRegular,
  "thin": LockKeyholeOpenIconThin,
};

export const LockKeyholeOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockKeyholeOpenVariants[variant as keyof typeof LockKeyholeOpenVariants]
      ?? LockKeyholeOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockKeyholeOpenIcon instead. */
export { LockKeyholeOpenIcon as LockKeyholeOpen };

const LockOpenVariants = {
  "default": LockOpenIconDefault,
  "light": LockOpenIconLight,
  "regular": LockOpenIconRegular,
  "thin": LockOpenIconThin,
};

export const LockOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LockOpenVariants[variant as keyof typeof LockOpenVariants]
      ?? LockOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LockOpenIcon instead. */
export { LockOpenIcon as LockOpen };

const LocustVariants = {
  "default": LocustIconDefault,
  "light": LocustIconLight,
  "regular": LocustIconRegular,
  "thin": LocustIconThin,
};

export const LocustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LocustVariants[variant as keyof typeof LocustVariants]
      ?? LocustVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LocustIcon instead. */
export { LocustIcon as Locust };

const LollipopVariants = {
  "default": LollipopIconDefault,
  "light": LollipopIconLight,
  "regular": LollipopIconRegular,
  "thin": LollipopIconThin,
};

export const LollipopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LollipopVariants[variant as keyof typeof LollipopVariants]
      ?? LollipopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LollipopIcon instead. */
export { LollipopIcon as Lollipop };

const LongArrowAltRightVariants = {
  "default": LongArrowAltRightIconDefault,
  "light": LongArrowAltRightIconLight,
  "regular": LongArrowAltRightIconRegular,
  "thin": LongArrowAltRightIconThin,
};

export const LongArrowAltRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LongArrowAltRightVariants[variant as keyof typeof LongArrowAltRightVariants]
      ?? LongArrowAltRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LongArrowAltRightIcon instead. */
export { LongArrowAltRightIcon as LongArrowAltRight };

const LongArrowAltUpVariants = {
  "default": LongArrowAltUpIconDefault,
  "light": LongArrowAltUpIconLight,
  "regular": LongArrowAltUpIconRegular,
  "thin": LongArrowAltUpIconThin,
};

export const LongArrowAltUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LongArrowAltUpVariants[variant as keyof typeof LongArrowAltUpVariants]
      ?? LongArrowAltUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LongArrowAltUpIcon instead. */
export { LongArrowAltUpIcon as LongArrowAltUp };

const LotusVariants = {
  "default": LotusIconDefault,
  "light": LotusIconLight,
  "regular": LotusIconRegular,
  "thin": LotusIconThin,
};

export const LotusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LotusVariants[variant as keyof typeof LotusVariants]
      ?? LotusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LotusIcon instead. */
export { LotusIcon as Lotus };

const LuchadorVariants = {
  "default": LuchadorIconDefault,
  "light": LuchadorIconLight,
  "regular": LuchadorIconRegular,
  "thin": LuchadorIconThin,
};

export const LuchadorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LuchadorVariants[variant as keyof typeof LuchadorVariants]
      ?? LuchadorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LuchadorIcon instead. */
export { LuchadorIcon as Luchador };

const LungsVariants = {
  "default": LungsIconDefault,
  "light": LungsIconLight,
  "regular": LungsIconRegular,
  "thin": LungsIconThin,
};

export const LungsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LungsVariants[variant as keyof typeof LungsVariants]
      ?? LungsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LungsIcon instead. */
export { LungsIcon as Lungs };

const LungsVirusVariants = {
  "default": LungsVirusIconDefault,
  "light": LungsVirusIconLight,
  "regular": LungsVirusIconRegular,
  "thin": LungsVirusIconThin,
};

export const LungsVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LungsVirusVariants[variant as keyof typeof LungsVirusVariants]
      ?? LungsVirusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LungsVirusIcon instead. */
export { LungsVirusIcon as LungsVirus };

const LycheeVariants = {
  "default": LycheeIconDefault,
  "light": LycheeIconLight,
  "regular": LycheeIconRegular,
  "thin": LycheeIconThin,
};

export const LycheeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LycheeVariants[variant as keyof typeof LycheeVariants]
      ?? LycheeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LycheeIcon instead. */
export { LycheeIcon as Lychee };

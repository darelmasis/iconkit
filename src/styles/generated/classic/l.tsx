import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LIconLight,
  LIconRegular,
  LIconSolid,
  LIconThin,
  LabelIconLight,
  LabelIconRegular,
  LabelIconSolid,
  LabelIconThin,
  LacrosseStickIconLight,
  LacrosseStickIconRegular,
  LacrosseStickIconSolid,
  LacrosseStickIconThin,
  LacrosseStickBallIconLight,
  LacrosseStickBallIconRegular,
  LacrosseStickBallIconSolid,
  LacrosseStickBallIconThin,
  LadderWaterIconLight,
  LadderWaterIconRegular,
  LadderWaterIconSolid,
  LadderWaterIconThin,
  LambdaIconLight,
  LambdaIconRegular,
  LambdaIconSolid,
  LambdaIconThin,
  LampIconLight,
  LampIconRegular,
  LampIconSolid,
  LampIconThin,
  LampDeskIconLight,
  LampDeskIconRegular,
  LampDeskIconSolid,
  LampDeskIconThin,
  LampFloorIconLight,
  LampFloorIconRegular,
  LampFloorIconSolid,
  LampFloorIconThin,
  LampStreetIconLight,
  LampStreetIconRegular,
  LampStreetIconSolid,
  LampStreetIconThin,
  LandMineOnIconLight,
  LandMineOnIconRegular,
  LandMineOnIconSolid,
  LandMineOnIconThin,
  LandmarkIconLight,
  LandmarkIconRegular,
  LandmarkIconSolid,
  LandmarkIconThin,
  LandmarkAltIconLight,
  LandmarkAltIconRegular,
  LandmarkAltIconSolid,
  LandmarkAltIconThin,
  LandmarkFlagIconLight,
  LandmarkFlagIconRegular,
  LandmarkFlagIconSolid,
  LandmarkFlagIconThin,
  LandmarkMagnifyingGlassIconLight,
  LandmarkMagnifyingGlassIconRegular,
  LandmarkMagnifyingGlassIconSolid,
  LandmarkMagnifyingGlassIconThin,
  LanguageIconLight,
  LanguageIconRegular,
  LanguageIconSolid,
  LanguageIconThin,
  LaptopIconLight,
  LaptopIconRegular,
  LaptopIconSolid,
  LaptopIconThin,
  LaptopArrowDownIconLight,
  LaptopArrowDownIconRegular,
  LaptopArrowDownIconSolid,
  LaptopArrowDownIconThin,
  LaptopBinaryIconLight,
  LaptopBinaryIconRegular,
  LaptopBinaryIconSolid,
  LaptopBinaryIconThin,
  LaptopCodeIconLight,
  LaptopCodeIconRegular,
  LaptopCodeIconSolid,
  LaptopCodeIconThin,
  LaptopFileIconLight,
  LaptopFileIconRegular,
  LaptopFileIconSolid,
  LaptopFileIconThin,
  LaptopMedicalIconLight,
  LaptopMedicalIconRegular,
  LaptopMedicalIconSolid,
  LaptopMedicalIconThin,
  LaptopMobileIconLight,
  LaptopMobileIconRegular,
  LaptopMobileIconSolid,
  LaptopMobileIconThin,
  LaptopSlashIconLight,
  LaptopSlashIconRegular,
  LaptopSlashIconSolid,
  LaptopSlashIconThin,
  LariSignIconLight,
  LariSignIconRegular,
  LariSignIconSolid,
  LariSignIconThin,
  LassoIconLight,
  LassoIconRegular,
  LassoIconSolid,
  LassoIconThin,
  LassoSparklesIconLight,
  LassoSparklesIconRegular,
  LassoSparklesIconSolid,
  LassoSparklesIconThin,
  LayerIconLight,
  LayerIconRegular,
  LayerIconSolid,
  LayerIconThin,
  LayerGroupIconLight,
  LayerGroupIconRegular,
  LayerGroupIconSolid,
  LayerGroupIconThin,
  LayerGroupMinusIconLight,
  LayerGroupMinusIconRegular,
  LayerGroupMinusIconSolid,
  LayerGroupMinusIconThin,
  LayerGroupPlusIconLight,
  LayerGroupPlusIconRegular,
  LayerGroupPlusIconSolid,
  LayerGroupPlusIconThin,
  LeafIconLight,
  LeafIconRegular,
  LeafIconSolid,
  LeafIconThin,
  LeafHeartIconLight,
  LeafHeartIconRegular,
  LeafHeartIconSolid,
  LeafHeartIconThin,
  LeafMapleIconLight,
  LeafMapleIconRegular,
  LeafMapleIconSolid,
  LeafMapleIconThin,
  LeafOakIconLight,
  LeafOakIconRegular,
  LeafOakIconSolid,
  LeafOakIconThin,
  LeafyGreenIconLight,
  LeafyGreenIconRegular,
  LeafyGreenIconSolid,
  LeafyGreenIconThin,
  LeftFromBracketIconLight,
  LeftFromBracketIconRegular,
  LeftFromBracketIconSolid,
  LeftFromBracketIconThin,
  LeftFromDottedLineIconLight,
  LeftFromDottedLineIconRegular,
  LeftFromDottedLineIconSolid,
  LeftFromDottedLineIconThin,
  LeftLongIconLight,
  LeftLongIconRegular,
  LeftLongIconSolid,
  LeftLongIconThin,
  LeftLongToLineIconLight,
  LeftLongToLineIconRegular,
  LeftLongToLineIconSolid,
  LeftLongToLineIconThin,
  LeftToBracketIconLight,
  LeftToBracketIconRegular,
  LeftToBracketIconSolid,
  LeftToBracketIconThin,
  LeftToDottedLineIconLight,
  LeftToDottedLineIconRegular,
  LeftToDottedLineIconSolid,
  LeftToDottedLineIconThin,
  LemonIconLight,
  LemonIconRegular,
  LemonIconSolid,
  LemonIconThin,
  LeoIconLight,
  LeoIconRegular,
  LeoIconSolid,
  LeoIconThin,
  LessThanIconLight,
  LessThanIconRegular,
  LessThanIconSolid,
  LessThanIconThin,
  LessThanEqualIconLight,
  LessThanEqualIconRegular,
  LessThanEqualIconSolid,
  LessThanEqualIconThin,
  LevelDownAltIconLight,
  LevelDownAltIconRegular,
  LevelDownAltIconSolid,
  LevelDownAltIconThin,
  LevelUpAltIconLight,
  LevelUpAltIconRegular,
  LevelUpAltIconSolid,
  LevelUpAltIconThin,
  LibraIconLight,
  LibraIconRegular,
  LibraIconSolid,
  LibraIconThin,
  LifeRingIconLight,
  LifeRingIconRegular,
  LifeRingIconSolid,
  LifeRingIconThin,
  LightCeilingIconLight,
  LightCeilingIconRegular,
  LightCeilingIconSolid,
  LightCeilingIconThin,
  LightEmergencyIconLight,
  LightEmergencyIconRegular,
  LightEmergencyIconSolid,
  LightEmergencyIconThin,
  LightEmergencyOnIconLight,
  LightEmergencyOnIconRegular,
  LightEmergencyOnIconSolid,
  LightEmergencyOnIconThin,
  LightSwitchIconLight,
  LightSwitchIconRegular,
  LightSwitchIconSolid,
  LightSwitchIconThin,
  LightSwitchOffIconLight,
  LightSwitchOffIconRegular,
  LightSwitchOffIconSolid,
  LightSwitchOffIconThin,
  LightSwitchOnIconLight,
  LightSwitchOnIconRegular,
  LightSwitchOnIconSolid,
  LightSwitchOnIconThin,
  LightbulbIconLight,
  LightbulbIconRegular,
  LightbulbIconSolid,
  LightbulbIconThin,
  LightbulbCflIconLight,
  LightbulbCflIconRegular,
  LightbulbCflIconSolid,
  LightbulbCflIconThin,
  LightbulbCflOnIconLight,
  LightbulbCflOnIconRegular,
  LightbulbCflOnIconSolid,
  LightbulbCflOnIconThin,
  LightbulbDollarIconLight,
  LightbulbDollarIconRegular,
  LightbulbDollarIconSolid,
  LightbulbDollarIconThin,
  LightbulbExclamationIconLight,
  LightbulbExclamationIconRegular,
  LightbulbExclamationIconSolid,
  LightbulbExclamationIconThin,
  LightbulbExclamationOnIconLight,
  LightbulbExclamationOnIconRegular,
  LightbulbExclamationOnIconSolid,
  LightbulbExclamationOnIconThin,
  LightbulbGearIconLight,
  LightbulbGearIconRegular,
  LightbulbGearIconSolid,
  LightbulbGearIconThin,
  LightbulbMessageIconLight,
  LightbulbMessageIconRegular,
  LightbulbMessageIconSolid,
  LightbulbMessageIconThin,
  LightbulbOnIconLight,
  LightbulbOnIconRegular,
  LightbulbOnIconSolid,
  LightbulbOnIconThin,
  LightbulbSlashIconLight,
  LightbulbSlashIconRegular,
  LightbulbSlashIconSolid,
  LightbulbSlashIconThin,
  LighthouseIconLight,
  LighthouseIconRegular,
  LighthouseIconSolid,
  LighthouseIconThin,
  LightsHolidayIconLight,
  LightsHolidayIconRegular,
  LightsHolidayIconSolid,
  LightsHolidayIconThin,
  LineColumnsIconLight,
  LineColumnsIconRegular,
  LineColumnsIconSolid,
  LineColumnsIconThin,
  LineHeightIconLight,
  LineHeightIconRegular,
  LineHeightIconSolid,
  LineHeightIconThin,
  LinesLeaningIconLight,
  LinesLeaningIconRegular,
  LinesLeaningIconSolid,
  LinesLeaningIconThin,
  LinkBrokenIconLight,
  LinkBrokenIconRegular,
  LinkBrokenIconSolid,
  LinkBrokenIconThin,
  LinkSimpleIconLight,
  LinkSimpleIconRegular,
  LinkSimpleIconSolid,
  LinkSimpleIconThin,
  LinkSimpleSlashIconLight,
  LinkSimpleSlashIconRegular,
  LinkSimpleSlashIconSolid,
  LinkSimpleSlashIconThin,
  LipsIconLight,
  LipsIconRegular,
  LipsIconSolid,
  LipsIconThin,
  LiraSignIconLight,
  LiraSignIconRegular,
  LiraSignIconSolid,
  LiraSignIconThin,
  ListIconLight,
  ListIconRegular,
  ListIconSolid,
  ListIconThin,
  List12IconLight,
  List12IconRegular,
  List12IconSolid,
  List12IconThin,
  ListAltIconLight,
  ListAltIconRegular,
  ListAltIconSolid,
  ListAltIconThin,
  ListCheckIconLight,
  ListCheckIconRegular,
  ListCheckIconSolid,
  ListCheckIconThin,
  ListDotsIconLight,
  ListDotsIconRegular,
  ListDotsIconSolid,
  ListDotsIconThin,
  ListDropdownIconLight,
  ListDropdownIconRegular,
  ListDropdownIconSolid,
  ListDropdownIconThin,
  ListMusicIconLight,
  ListMusicIconRegular,
  ListMusicIconSolid,
  ListMusicIconThin,
  ListRadioIconLight,
  ListRadioIconRegular,
  ListRadioIconSolid,
  ListRadioIconThin,
  ListTimelineIconLight,
  ListTimelineIconRegular,
  ListTimelineIconSolid,
  ListTimelineIconThin,
  ListTreeIconLight,
  ListTreeIconRegular,
  ListTreeIconSolid,
  ListTreeIconThin,
  LitecoinSignIconLight,
  LitecoinSignIconRegular,
  LitecoinSignIconSolid,
  LitecoinSignIconThin,
  LoaderIconLight,
  LoaderIconRegular,
  LoaderIconSolid,
  LoaderIconThin,
  LobsterIconLight,
  LobsterIconRegular,
  LobsterIconSolid,
  LobsterIconThin,
  LocationIconLight,
  LocationIconRegular,
  LocationIconSolid,
  LocationIconThin,
  LocationArrowIconLight,
  LocationArrowIconRegular,
  LocationArrowIconSolid,
  LocationArrowIconThin,
  LocationArrowSlashIconLight,
  LocationArrowSlashIconRegular,
  LocationArrowSlashIconSolid,
  LocationArrowSlashIconThin,
  LocationArrowUpIconLight,
  LocationArrowUpIconRegular,
  LocationArrowUpIconSolid,
  LocationArrowUpIconThin,
  LocationCheckIconLight,
  LocationCheckIconRegular,
  LocationCheckIconSolid,
  LocationCheckIconThin,
  LocationCrosshairsSlashIconLight,
  LocationCrosshairsSlashIconRegular,
  LocationCrosshairsSlashIconSolid,
  LocationCrosshairsSlashIconThin,
  LocationDotIconLight,
  LocationDotIconRegular,
  LocationDotIconSolid,
  LocationDotIconThin,
  LocationDotSlashIconLight,
  LocationDotSlashIconRegular,
  LocationDotSlashIconSolid,
  LocationDotSlashIconThin,
  LocationExclamationIconLight,
  LocationExclamationIconRegular,
  LocationExclamationIconSolid,
  LocationExclamationIconThin,
  LocationMinusIconLight,
  LocationMinusIconRegular,
  LocationMinusIconSolid,
  LocationMinusIconThin,
  LocationPenIconLight,
  LocationPenIconRegular,
  LocationPenIconSolid,
  LocationPenIconThin,
  LocationPinIconLight,
  LocationPinIconRegular,
  LocationPinIconSolid,
  LocationPinIconThin,
  LocationPinLockIconLight,
  LocationPinLockIconRegular,
  LocationPinLockIconSolid,
  LocationPinLockIconThin,
  LocationPinSlashIconLight,
  LocationPinSlashIconRegular,
  LocationPinSlashIconSolid,
  LocationPinSlashIconThin,
  LocationPlusIconLight,
  LocationPlusIconRegular,
  LocationPlusIconSolid,
  LocationPlusIconThin,
  LocationQuestionIconLight,
  LocationQuestionIconRegular,
  LocationQuestionIconSolid,
  LocationQuestionIconThin,
  LocationSmileIconLight,
  LocationSmileIconRegular,
  LocationSmileIconSolid,
  LocationSmileIconThin,
  LocationXmarkIconLight,
  LocationXmarkIconRegular,
  LocationXmarkIconSolid,
  LocationXmarkIconThin,
  LockIconLight,
  LockIconRegular,
  LockIconSolid,
  LockIconThin,
  LockAIconLight,
  LockAIconRegular,
  LockAIconSolid,
  LockAIconThin,
  LockAltIconLight,
  LockAltIconRegular,
  LockAltIconSolid,
  LockAltIconThin,
  LockHashtagIconLight,
  LockHashtagIconRegular,
  LockHashtagIconSolid,
  LockHashtagIconThin,
  LockKeyholeOpenIconLight,
  LockKeyholeOpenIconRegular,
  LockKeyholeOpenIconSolid,
  LockKeyholeOpenIconThin,
  LockOpenIconLight,
  LockOpenIconRegular,
  LockOpenIconSolid,
  LockOpenIconThin,
  LocustIconLight,
  LocustIconRegular,
  LocustIconSolid,
  LocustIconThin,
  LollipopIconLight,
  LollipopIconRegular,
  LollipopIconSolid,
  LollipopIconThin,
  LongArrowAltRightIconLight,
  LongArrowAltRightIconRegular,
  LongArrowAltRightIconSolid,
  LongArrowAltRightIconThin,
  LongArrowAltUpIconLight,
  LongArrowAltUpIconRegular,
  LongArrowAltUpIconSolid,
  LongArrowAltUpIconThin,
  LotusIconLight,
  LotusIconRegular,
  LotusIconSolid,
  LotusIconThin,
  LuchadorIconLight,
  LuchadorIconRegular,
  LuchadorIconSolid,
  LuchadorIconThin,
  LungsIconLight,
  LungsIconRegular,
  LungsIconSolid,
  LungsIconThin,
  LungsVirusIconLight,
  LungsVirusIconRegular,
  LungsVirusIconSolid,
  LungsVirusIconThin,
  LycheeIconLight,
  LycheeIconRegular,
  LycheeIconSolid,
  LycheeIconThin,
} from "../../../icons/static/classic/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LVariants = {
  "light": LIconLight,
  "regular": LIconRegular,
  "solid": LIconSolid,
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
  "solid": LabelIconSolid,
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
  "light": LacrosseStickIconLight,
  "regular": LacrosseStickIconRegular,
  "solid": LacrosseStickIconSolid,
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
  "light": LacrosseStickBallIconLight,
  "regular": LacrosseStickBallIconRegular,
  "solid": LacrosseStickBallIconSolid,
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
  "light": LadderWaterIconLight,
  "regular": LadderWaterIconRegular,
  "solid": LadderWaterIconSolid,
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
  "solid": LambdaIconSolid,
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
  "light": LampIconLight,
  "regular": LampIconRegular,
  "solid": LampIconSolid,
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
  "light": LampDeskIconLight,
  "regular": LampDeskIconRegular,
  "solid": LampDeskIconSolid,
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
  "light": LampFloorIconLight,
  "regular": LampFloorIconRegular,
  "solid": LampFloorIconSolid,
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
  "light": LampStreetIconLight,
  "regular": LampStreetIconRegular,
  "solid": LampStreetIconSolid,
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
  "light": LandMineOnIconLight,
  "regular": LandMineOnIconRegular,
  "solid": LandMineOnIconSolid,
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
  "light": LandmarkIconLight,
  "regular": LandmarkIconRegular,
  "solid": LandmarkIconSolid,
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
  "light": LandmarkAltIconLight,
  "regular": LandmarkAltIconRegular,
  "solid": LandmarkAltIconSolid,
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
  "light": LandmarkFlagIconLight,
  "regular": LandmarkFlagIconRegular,
  "solid": LandmarkFlagIconSolid,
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
  "light": LandmarkMagnifyingGlassIconLight,
  "regular": LandmarkMagnifyingGlassIconRegular,
  "solid": LandmarkMagnifyingGlassIconSolid,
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
  "light": LanguageIconLight,
  "regular": LanguageIconRegular,
  "solid": LanguageIconSolid,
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
  "light": LaptopIconLight,
  "regular": LaptopIconRegular,
  "solid": LaptopIconSolid,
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
  "light": LaptopArrowDownIconLight,
  "regular": LaptopArrowDownIconRegular,
  "solid": LaptopArrowDownIconSolid,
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
  "light": LaptopBinaryIconLight,
  "regular": LaptopBinaryIconRegular,
  "solid": LaptopBinaryIconSolid,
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
  "light": LaptopCodeIconLight,
  "regular": LaptopCodeIconRegular,
  "solid": LaptopCodeIconSolid,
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
  "light": LaptopFileIconLight,
  "regular": LaptopFileIconRegular,
  "solid": LaptopFileIconSolid,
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
  "light": LaptopMedicalIconLight,
  "regular": LaptopMedicalIconRegular,
  "solid": LaptopMedicalIconSolid,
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
  "light": LaptopMobileIconLight,
  "regular": LaptopMobileIconRegular,
  "solid": LaptopMobileIconSolid,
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
  "light": LaptopSlashIconLight,
  "regular": LaptopSlashIconRegular,
  "solid": LaptopSlashIconSolid,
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
  "light": LariSignIconLight,
  "regular": LariSignIconRegular,
  "solid": LariSignIconSolid,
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
  "light": LassoIconLight,
  "regular": LassoIconRegular,
  "solid": LassoIconSolid,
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
  "light": LassoSparklesIconLight,
  "regular": LassoSparklesIconRegular,
  "solid": LassoSparklesIconSolid,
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
  "light": LayerIconLight,
  "regular": LayerIconRegular,
  "solid": LayerIconSolid,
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
  "light": LayerGroupIconLight,
  "regular": LayerGroupIconRegular,
  "solid": LayerGroupIconSolid,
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
  "light": LayerGroupMinusIconLight,
  "regular": LayerGroupMinusIconRegular,
  "solid": LayerGroupMinusIconSolid,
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
  "light": LayerGroupPlusIconLight,
  "regular": LayerGroupPlusIconRegular,
  "solid": LayerGroupPlusIconSolid,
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
  "light": LeafIconLight,
  "regular": LeafIconRegular,
  "solid": LeafIconSolid,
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
  "light": LeafHeartIconLight,
  "regular": LeafHeartIconRegular,
  "solid": LeafHeartIconSolid,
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
  "light": LeafMapleIconLight,
  "regular": LeafMapleIconRegular,
  "solid": LeafMapleIconSolid,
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
  "light": LeafOakIconLight,
  "regular": LeafOakIconRegular,
  "solid": LeafOakIconSolid,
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
  "light": LeafyGreenIconLight,
  "regular": LeafyGreenIconRegular,
  "solid": LeafyGreenIconSolid,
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
  "light": LeftFromBracketIconLight,
  "regular": LeftFromBracketIconRegular,
  "solid": LeftFromBracketIconSolid,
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
  "light": LeftFromDottedLineIconLight,
  "regular": LeftFromDottedLineIconRegular,
  "solid": LeftFromDottedLineIconSolid,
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
  "light": LeftLongIconLight,
  "regular": LeftLongIconRegular,
  "solid": LeftLongIconSolid,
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
  "light": LeftLongToLineIconLight,
  "regular": LeftLongToLineIconRegular,
  "solid": LeftLongToLineIconSolid,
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
  "light": LeftToBracketIconLight,
  "regular": LeftToBracketIconRegular,
  "solid": LeftToBracketIconSolid,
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
  "light": LeftToDottedLineIconLight,
  "regular": LeftToDottedLineIconRegular,
  "solid": LeftToDottedLineIconSolid,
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
  "light": LemonIconLight,
  "regular": LemonIconRegular,
  "solid": LemonIconSolid,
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
  "solid": LeoIconSolid,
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
  "solid": LessThanIconSolid,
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
  "light": LessThanEqualIconLight,
  "regular": LessThanEqualIconRegular,
  "solid": LessThanEqualIconSolid,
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
  "light": LevelDownAltIconLight,
  "regular": LevelDownAltIconRegular,
  "solid": LevelDownAltIconSolid,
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
  "light": LevelUpAltIconLight,
  "regular": LevelUpAltIconRegular,
  "solid": LevelUpAltIconSolid,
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
  "solid": LibraIconSolid,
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
  "light": LifeRingIconLight,
  "regular": LifeRingIconRegular,
  "solid": LifeRingIconSolid,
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
  "light": LightCeilingIconLight,
  "regular": LightCeilingIconRegular,
  "solid": LightCeilingIconSolid,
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
  "light": LightEmergencyIconLight,
  "regular": LightEmergencyIconRegular,
  "solid": LightEmergencyIconSolid,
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
  "light": LightEmergencyOnIconLight,
  "regular": LightEmergencyOnIconRegular,
  "solid": LightEmergencyOnIconSolid,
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
  "light": LightSwitchIconLight,
  "regular": LightSwitchIconRegular,
  "solid": LightSwitchIconSolid,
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
  "light": LightSwitchOffIconLight,
  "regular": LightSwitchOffIconRegular,
  "solid": LightSwitchOffIconSolid,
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
  "light": LightSwitchOnIconLight,
  "regular": LightSwitchOnIconRegular,
  "solid": LightSwitchOnIconSolid,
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
  "light": LightbulbIconLight,
  "regular": LightbulbIconRegular,
  "solid": LightbulbIconSolid,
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
  "light": LightbulbCflIconLight,
  "regular": LightbulbCflIconRegular,
  "solid": LightbulbCflIconSolid,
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
  "light": LightbulbCflOnIconLight,
  "regular": LightbulbCflOnIconRegular,
  "solid": LightbulbCflOnIconSolid,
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
  "light": LightbulbDollarIconLight,
  "regular": LightbulbDollarIconRegular,
  "solid": LightbulbDollarIconSolid,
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
  "light": LightbulbExclamationIconLight,
  "regular": LightbulbExclamationIconRegular,
  "solid": LightbulbExclamationIconSolid,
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
  "light": LightbulbExclamationOnIconLight,
  "regular": LightbulbExclamationOnIconRegular,
  "solid": LightbulbExclamationOnIconSolid,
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
  "light": LightbulbGearIconLight,
  "regular": LightbulbGearIconRegular,
  "solid": LightbulbGearIconSolid,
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
  "light": LightbulbMessageIconLight,
  "regular": LightbulbMessageIconRegular,
  "solid": LightbulbMessageIconSolid,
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
  "light": LightbulbOnIconLight,
  "regular": LightbulbOnIconRegular,
  "solid": LightbulbOnIconSolid,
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
  "light": LightbulbSlashIconLight,
  "regular": LightbulbSlashIconRegular,
  "solid": LightbulbSlashIconSolid,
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
  "light": LighthouseIconLight,
  "regular": LighthouseIconRegular,
  "solid": LighthouseIconSolid,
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
  "light": LightsHolidayIconLight,
  "regular": LightsHolidayIconRegular,
  "solid": LightsHolidayIconSolid,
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
  "light": LineColumnsIconLight,
  "regular": LineColumnsIconRegular,
  "solid": LineColumnsIconSolid,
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
  "light": LineHeightIconLight,
  "regular": LineHeightIconRegular,
  "solid": LineHeightIconSolid,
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
  "light": LinesLeaningIconLight,
  "regular": LinesLeaningIconRegular,
  "solid": LinesLeaningIconSolid,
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
  "light": LinkBrokenIconLight,
  "regular": LinkBrokenIconRegular,
  "solid": LinkBrokenIconSolid,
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
  "light": LinkSimpleIconLight,
  "regular": LinkSimpleIconRegular,
  "solid": LinkSimpleIconSolid,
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
  "light": LinkSimpleSlashIconLight,
  "regular": LinkSimpleSlashIconRegular,
  "solid": LinkSimpleSlashIconSolid,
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
  "light": LipsIconLight,
  "regular": LipsIconRegular,
  "solid": LipsIconSolid,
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
  "light": LiraSignIconLight,
  "regular": LiraSignIconRegular,
  "solid": LiraSignIconSolid,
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
  "light": ListIconLight,
  "regular": ListIconRegular,
  "solid": ListIconSolid,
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
  "light": List12IconLight,
  "regular": List12IconRegular,
  "solid": List12IconSolid,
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
  "light": ListAltIconLight,
  "regular": ListAltIconRegular,
  "solid": ListAltIconSolid,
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
  "light": ListCheckIconLight,
  "regular": ListCheckIconRegular,
  "solid": ListCheckIconSolid,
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
  "light": ListDotsIconLight,
  "regular": ListDotsIconRegular,
  "solid": ListDotsIconSolid,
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
  "light": ListDropdownIconLight,
  "regular": ListDropdownIconRegular,
  "solid": ListDropdownIconSolid,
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
  "light": ListMusicIconLight,
  "regular": ListMusicIconRegular,
  "solid": ListMusicIconSolid,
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
  "light": ListRadioIconLight,
  "regular": ListRadioIconRegular,
  "solid": ListRadioIconSolid,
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
  "light": ListTimelineIconLight,
  "regular": ListTimelineIconRegular,
  "solid": ListTimelineIconSolid,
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
  "light": ListTreeIconLight,
  "regular": ListTreeIconRegular,
  "solid": ListTreeIconSolid,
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
  "light": LitecoinSignIconLight,
  "regular": LitecoinSignIconRegular,
  "solid": LitecoinSignIconSolid,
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
  "light": LoaderIconLight,
  "regular": LoaderIconRegular,
  "solid": LoaderIconSolid,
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
  "light": LobsterIconLight,
  "regular": LobsterIconRegular,
  "solid": LobsterIconSolid,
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
  "light": LocationIconLight,
  "regular": LocationIconRegular,
  "solid": LocationIconSolid,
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
  "solid": LocationArrowIconSolid,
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
  "light": LocationArrowSlashIconLight,
  "regular": LocationArrowSlashIconRegular,
  "solid": LocationArrowSlashIconSolid,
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
  "solid": LocationArrowUpIconSolid,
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
  "light": LocationCheckIconLight,
  "regular": LocationCheckIconRegular,
  "solid": LocationCheckIconSolid,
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
  "light": LocationCrosshairsSlashIconLight,
  "regular": LocationCrosshairsSlashIconRegular,
  "solid": LocationCrosshairsSlashIconSolid,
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
  "light": LocationDotIconLight,
  "regular": LocationDotIconRegular,
  "solid": LocationDotIconSolid,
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
  "light": LocationDotSlashIconLight,
  "regular": LocationDotSlashIconRegular,
  "solid": LocationDotSlashIconSolid,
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
  "light": LocationExclamationIconLight,
  "regular": LocationExclamationIconRegular,
  "solid": LocationExclamationIconSolid,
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
  "light": LocationMinusIconLight,
  "regular": LocationMinusIconRegular,
  "solid": LocationMinusIconSolid,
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
  "light": LocationPenIconLight,
  "regular": LocationPenIconRegular,
  "solid": LocationPenIconSolid,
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
  "solid": LocationPinIconSolid,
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
  "light": LocationPinLockIconLight,
  "regular": LocationPinLockIconRegular,
  "solid": LocationPinLockIconSolid,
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
  "light": LocationPinSlashIconLight,
  "regular": LocationPinSlashIconRegular,
  "solid": LocationPinSlashIconSolid,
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
  "light": LocationPlusIconLight,
  "regular": LocationPlusIconRegular,
  "solid": LocationPlusIconSolid,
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
  "light": LocationQuestionIconLight,
  "regular": LocationQuestionIconRegular,
  "solid": LocationQuestionIconSolid,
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
  "light": LocationSmileIconLight,
  "regular": LocationSmileIconRegular,
  "solid": LocationSmileIconSolid,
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
  "light": LocationXmarkIconLight,
  "regular": LocationXmarkIconRegular,
  "solid": LocationXmarkIconSolid,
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
  "light": LockIconLight,
  "regular": LockIconRegular,
  "solid": LockIconSolid,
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
  "light": LockAIconLight,
  "regular": LockAIconRegular,
  "solid": LockAIconSolid,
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
  "light": LockAltIconLight,
  "regular": LockAltIconRegular,
  "solid": LockAltIconSolid,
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
  "light": LockHashtagIconLight,
  "regular": LockHashtagIconRegular,
  "solid": LockHashtagIconSolid,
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
  "light": LockKeyholeOpenIconLight,
  "regular": LockKeyholeOpenIconRegular,
  "solid": LockKeyholeOpenIconSolid,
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
  "light": LockOpenIconLight,
  "regular": LockOpenIconRegular,
  "solid": LockOpenIconSolid,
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
  "light": LocustIconLight,
  "regular": LocustIconRegular,
  "solid": LocustIconSolid,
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
  "light": LollipopIconLight,
  "regular": LollipopIconRegular,
  "solid": LollipopIconSolid,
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
  "light": LongArrowAltRightIconLight,
  "regular": LongArrowAltRightIconRegular,
  "solid": LongArrowAltRightIconSolid,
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
  "light": LongArrowAltUpIconLight,
  "regular": LongArrowAltUpIconRegular,
  "solid": LongArrowAltUpIconSolid,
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
  "light": LotusIconLight,
  "regular": LotusIconRegular,
  "solid": LotusIconSolid,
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
  "light": LuchadorIconLight,
  "regular": LuchadorIconRegular,
  "solid": LuchadorIconSolid,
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
  "light": LungsIconLight,
  "regular": LungsIconRegular,
  "solid": LungsIconSolid,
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
  "light": LungsVirusIconLight,
  "regular": LungsVirusIconRegular,
  "solid": LungsVirusIconSolid,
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
  "light": LycheeIconLight,
  "regular": LycheeIconRegular,
  "solid": LycheeIconSolid,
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

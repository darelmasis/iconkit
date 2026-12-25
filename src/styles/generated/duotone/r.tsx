import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RIconLight,
  RIconRegular,
  RIconThin,
  RabbitIconDefault,
  RabbitIconLight,
  RabbitIconRegular,
  RabbitIconThin,
  RabbitFastIconDefault,
  RabbitFastIconLight,
  RabbitFastIconRegular,
  RabbitFastIconThin,
  RaccoonIconDefault,
  RaccoonIconLight,
  RaccoonIconRegular,
  RaccoonIconThin,
  RacquetIconDefault,
  RacquetIconLight,
  RacquetIconRegular,
  RacquetIconThin,
  RadarIconDefault,
  RadarIconLight,
  RadarIconRegular,
  RadarIconThin,
  RadiationIconDefault,
  RadiationIconLight,
  RadiationIconRegular,
  RadiationIconThin,
  RadioIconDefault,
  RadioIconLight,
  RadioIconRegular,
  RadioIconThin,
  RadioAltIconDefault,
  RadioAltIconLight,
  RadioAltIconRegular,
  RadioAltIconThin,
  RainbowIconDefault,
  RainbowIconLight,
  RainbowIconRegular,
  RainbowIconThin,
  RainbowHalfIconDefault,
  RainbowHalfIconLight,
  RainbowHalfIconRegular,
  RainbowHalfIconThin,
  RaindropsIconDefault,
  RaindropsIconLight,
  RaindropsIconRegular,
  RaindropsIconThin,
  RamIconDefault,
  RamIconLight,
  RamIconRegular,
  RamIconThin,
  RampLoadingIconDefault,
  RampLoadingIconLight,
  RampLoadingIconRegular,
  RampLoadingIconThin,
  RandomIconDefault,
  RandomIconLight,
  RandomIconRegular,
  RandomIconThin,
  RankingStarIconDefault,
  RankingStarIconLight,
  RankingStarIconRegular,
  RankingStarIconThin,
  RaygunIconDefault,
  RaygunIconLight,
  RaygunIconRegular,
  RaygunIconThin,
  ReceiptIconDefault,
  ReceiptIconLight,
  ReceiptIconRegular,
  ReceiptIconThin,
  RecordVinylIconDefault,
  RecordVinylIconLight,
  RecordVinylIconRegular,
  RecordVinylIconThin,
  RectangleIconLight,
  RectangleIconRegular,
  RectangleIconThin,
  Rectangle4kIconDefault,
  Rectangle4kIconLight,
  Rectangle4kIconRegular,
  Rectangle4kIconThin,
  RectangleApiIconDefault,
  RectangleApiIconLight,
  RectangleApiIconRegular,
  RectangleApiIconThin,
  RectangleBetaIconDefault,
  RectangleBetaIconLight,
  RectangleBetaIconRegular,
  RectangleBetaIconThin,
  RectangleCodeIconDefault,
  RectangleCodeIconLight,
  RectangleCodeIconRegular,
  RectangleCodeIconThin,
  RectangleHdrIconDefault,
  RectangleHdrIconLight,
  RectangleHdrIconRegular,
  RectangleHdrIconThin,
  RectangleHistoryIconDefault,
  RectangleHistoryIconLight,
  RectangleHistoryIconRegular,
  RectangleHistoryIconThin,
  RectangleHistoryCirclePlusIconDefault,
  RectangleHistoryCirclePlusIconLight,
  RectangleHistoryCirclePlusIconRegular,
  RectangleHistoryCirclePlusIconThin,
  RectangleHistoryCircleUserIconDefault,
  RectangleHistoryCircleUserIconLight,
  RectangleHistoryCircleUserIconRegular,
  RectangleHistoryCircleUserIconThin,
  RectangleIrcIconDefault,
  RectangleIrcIconLight,
  RectangleIrcIconRegular,
  RectangleIrcIconThin,
  RectangleMinusIconDefault,
  RectangleMinusIconLight,
  RectangleMinusIconRegular,
  RectangleMinusIconThin,
  RectangleNAIconDefault,
  RectangleNAIconLight,
  RectangleNAIconRegular,
  RectangleNAIconThin,
  RectangleNewIconDefault,
  RectangleNewIconLight,
  RectangleNewIconRegular,
  RectangleNewIconThin,
  RectanglePlusIconDefault,
  RectanglePlusIconLight,
  RectanglePlusIconRegular,
  RectanglePlusIconThin,
  RectanglePortraitIconLight,
  RectanglePortraitIconRegular,
  RectanglePortraitIconThin,
  RectangleSdIconDefault,
  RectangleSdIconLight,
  RectangleSdIconRegular,
  RectangleSdIconThin,
  RectangleTallIconLight,
  RectangleTallIconRegular,
  RectangleTallIconThin,
  RectangleTerminalIconDefault,
  RectangleTerminalIconLight,
  RectangleTerminalIconRegular,
  RectangleTerminalIconThin,
  RectangleTimesIconDefault,
  RectangleTimesIconLight,
  RectangleTimesIconRegular,
  RectangleTimesIconThin,
  RectangleVerticalHistoryIconDefault,
  RectangleVerticalHistoryIconLight,
  RectangleVerticalHistoryIconRegular,
  RectangleVerticalHistoryIconThin,
  RectangleVideoOnDemandIconDefault,
  RectangleVideoOnDemandIconLight,
  RectangleVideoOnDemandIconRegular,
  RectangleVideoOnDemandIconThin,
  RectangleWideIconLight,
  RectangleWideIconRegular,
  RectangleWideIconThin,
  RectanglesMixedIconDefault,
  RectanglesMixedIconLight,
  RectanglesMixedIconRegular,
  RectanglesMixedIconThin,
  RecycleIconDefault,
  RecycleIconLight,
  RecycleIconRegular,
  RecycleIconThin,
  RedoAltIconDefault,
  RedoAltIconLight,
  RedoAltIconRegular,
  RedoAltIconThin,
  ReelIconDefault,
  ReelIconLight,
  ReelIconRegular,
  ReelIconThin,
  ReflectBothIconDefault,
  ReflectBothIconLight,
  ReflectBothIconRegular,
  ReflectBothIconThin,
  ReflectHorizontalIconDefault,
  ReflectHorizontalIconLight,
  ReflectHorizontalIconRegular,
  ReflectHorizontalIconThin,
  ReflectVerticalIconDefault,
  ReflectVerticalIconLight,
  ReflectVerticalIconRegular,
  ReflectVerticalIconThin,
  RefrigeratorIconDefault,
  RefrigeratorIconLight,
  RefrigeratorIconRegular,
  RefrigeratorIconThin,
  RegisteredIconDefault,
  RegisteredIconLight,
  RegisteredIconRegular,
  RegisteredIconThin,
  RemoteIconDefault,
  RemoteIconLight,
  RemoteIconRegular,
  RemoteIconThin,
  RemoveFormatIconDefault,
  RemoveFormatIconLight,
  RemoveFormatIconRegular,
  RemoveFormatIconThin,
  RenminbiSignIconDefault,
  RenminbiSignIconLight,
  RenminbiSignIconRegular,
  RenminbiSignIconThin,
  RepeatIconDefault,
  RepeatIconLight,
  RepeatIconRegular,
  RepeatIconThin,
  Repeat1IconDefault,
  Repeat1IconLight,
  Repeat1IconRegular,
  Repeat1IconThin,
  ReplyClockIconDefault,
  ReplyClockIconLight,
  ReplyClockIconRegular,
  ReplyClockIconThin,
  RepublicanIconDefault,
  RepublicanIconLight,
  RepublicanIconRegular,
  RepublicanIconThin,
  RestroomIconDefault,
  RestroomIconLight,
  RestroomIconRegular,
  RestroomIconThin,
  RestroomSimpleIconDefault,
  RestroomSimpleIconLight,
  RestroomSimpleIconRegular,
  RestroomSimpleIconThin,
  RetweetIconDefault,
  RetweetIconLight,
  RetweetIconRegular,
  RetweetIconThin,
  RhombusIconLight,
  RhombusIconRegular,
  RhombusIconThin,
  RibbonIconDefault,
  RibbonIconLight,
  RibbonIconRegular,
  RibbonIconThin,
  RightFromBracketIconDefault,
  RightFromBracketIconLight,
  RightFromBracketIconRegular,
  RightFromBracketIconThin,
  RightFromDottedLineIconDefault,
  RightFromDottedLineIconLight,
  RightFromDottedLineIconRegular,
  RightFromDottedLineIconThin,
  RightLeftLargeIconDefault,
  RightLeftLargeIconLight,
  RightLeftLargeIconRegular,
  RightLeftLargeIconThin,
  RightLongToLineIconDefault,
  RightLongToLineIconLight,
  RightLongToLineIconRegular,
  RightLongToLineIconThin,
  RightToBracketIconDefault,
  RightToBracketIconLight,
  RightToBracketIconRegular,
  RightToBracketIconThin,
  RightToDottedLineIconDefault,
  RightToDottedLineIconLight,
  RightToDottedLineIconRegular,
  RightToDottedLineIconThin,
  RingIconDefault,
  RingIconLight,
  RingIconRegular,
  RingIconThin,
  RingDiamondIconDefault,
  RingDiamondIconLight,
  RingDiamondIconRegular,
  RingDiamondIconThin,
  RingsWeddingIconDefault,
  RingsWeddingIconLight,
  RingsWeddingIconRegular,
  RingsWeddingIconThin,
  RoadIconDefault,
  RoadIconLight,
  RoadIconRegular,
  RoadIconThin,
  RoadBarrierIconDefault,
  RoadBarrierIconLight,
  RoadBarrierIconRegular,
  RoadBarrierIconThin,
  RoadBridgeIconDefault,
  RoadBridgeIconLight,
  RoadBridgeIconRegular,
  RoadBridgeIconThin,
  RoadCircleCheckIconDefault,
  RoadCircleCheckIconLight,
  RoadCircleCheckIconRegular,
  RoadCircleCheckIconThin,
  RoadCircleExclamationIconDefault,
  RoadCircleExclamationIconLight,
  RoadCircleExclamationIconRegular,
  RoadCircleExclamationIconThin,
  RoadCircleXmarkIconDefault,
  RoadCircleXmarkIconLight,
  RoadCircleXmarkIconRegular,
  RoadCircleXmarkIconThin,
  RoadLockIconDefault,
  RoadLockIconLight,
  RoadLockIconRegular,
  RoadLockIconThin,
  RoadSpikesIconDefault,
  RoadSpikesIconLight,
  RoadSpikesIconRegular,
  RoadSpikesIconThin,
  RobotIconDefault,
  RobotIconLight,
  RobotIconRegular,
  RobotIconThin,
  RobotAstromechIconDefault,
  RobotAstromechIconLight,
  RobotAstromechIconRegular,
  RobotAstromechIconThin,
  RocketIconDefault,
  RocketIconLight,
  RocketIconRegular,
  RocketIconThin,
  RocketLaunchIconDefault,
  RocketLaunchIconLight,
  RocketLaunchIconRegular,
  RocketLaunchIconThin,
  RocketVerticalIconDefault,
  RocketVerticalIconLight,
  RocketVerticalIconRegular,
  RocketVerticalIconThin,
  RodAsclepiusIconDefault,
  RodAsclepiusIconLight,
  RodAsclepiusIconRegular,
  RodAsclepiusIconThin,
  RollerCoasterIconDefault,
  RollerCoasterIconLight,
  RollerCoasterIconRegular,
  RollerCoasterIconThin,
  RotateIconDefault,
  RotateIconLight,
  RotateIconRegular,
  RotateIconThin,
  RotateBackIconDefault,
  RotateBackIconLight,
  RotateBackIconRegular,
  RotateBackIconThin,
  RotateExclamationIconDefault,
  RotateExclamationIconLight,
  RotateExclamationIconRegular,
  RotateExclamationIconThin,
  RotateReverseIconDefault,
  RotateReverseIconLight,
  RotateReverseIconRegular,
  RotateReverseIconThin,
  RoubleIconDefault,
  RoubleIconLight,
  RoubleIconRegular,
  RoubleIconThin,
  RouteIconDefault,
  RouteIconLight,
  RouteIconRegular,
  RouteIconThin,
  RouteHighwayIconDefault,
  RouteHighwayIconLight,
  RouteHighwayIconRegular,
  RouteHighwayIconThin,
  RouteInterstateIconDefault,
  RouteInterstateIconLight,
  RouteInterstateIconRegular,
  RouteInterstateIconThin,
  RouterIconDefault,
  RouterIconLight,
  RouterIconRegular,
  RouterIconThin,
  RowsIconDefault,
  RowsIconLight,
  RowsIconRegular,
  RowsIconThin,
  Rows3IconDefault,
  Rows3IconLight,
  Rows3IconRegular,
  Rows3IconThin,
  RssSquareIconDefault,
  RssSquareIconLight,
  RssSquareIconRegular,
  RssSquareIconThin,
  RugIconDefault,
  RugIconLight,
  RugIconRegular,
  RugIconThin,
  RugbyBallIconDefault,
  RugbyBallIconLight,
  RugbyBallIconRegular,
  RugbyBallIconThin,
  RulerIconDefault,
  RulerIconLight,
  RulerIconRegular,
  RulerIconThin,
  RulerCombinedIconDefault,
  RulerCombinedIconLight,
  RulerCombinedIconRegular,
  RulerCombinedIconThin,
  RulerHorizontalIconDefault,
  RulerHorizontalIconLight,
  RulerHorizontalIconRegular,
  RulerHorizontalIconThin,
  RulerTriangleIconDefault,
  RulerTriangleIconLight,
  RulerTriangleIconRegular,
  RulerTriangleIconThin,
  RulerVerticalIconDefault,
  RulerVerticalIconLight,
  RulerVerticalIconRegular,
  RulerVerticalIconThin,
  RupeeIconDefault,
  RupeeIconLight,
  RupeeIconRegular,
  RupeeIconThin,
  RupiahSignIconDefault,
  RupiahSignIconLight,
  RupiahSignIconRegular,
  RupiahSignIconThin,
  RvIconDefault,
  RvIconLight,
  RvIconRegular,
  RvIconThin,
} from "../../../icons/static/duotone/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RVariants = {
  "light": RIconLight,
  "regular": RIconRegular,
  "thin": RIconThin,
};

export const RIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RVariants[variant as keyof typeof RVariants]
      ?? RVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RIcon instead. */
export { RIcon as R };

const RabbitVariants = {
  "default": RabbitIconDefault,
  "light": RabbitIconLight,
  "regular": RabbitIconRegular,
  "thin": RabbitIconThin,
};

export const RabbitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RabbitVariants[variant as keyof typeof RabbitVariants]
      ?? RabbitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RabbitIcon instead. */
export { RabbitIcon as Rabbit };

const RabbitFastVariants = {
  "default": RabbitFastIconDefault,
  "light": RabbitFastIconLight,
  "regular": RabbitFastIconRegular,
  "thin": RabbitFastIconThin,
};

export const RabbitFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RabbitFastVariants[variant as keyof typeof RabbitFastVariants]
      ?? RabbitFastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RabbitFastIcon instead. */
export { RabbitFastIcon as RabbitFast };

const RaccoonVariants = {
  "default": RaccoonIconDefault,
  "light": RaccoonIconLight,
  "regular": RaccoonIconRegular,
  "thin": RaccoonIconThin,
};

export const RaccoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RaccoonVariants[variant as keyof typeof RaccoonVariants]
      ?? RaccoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RaccoonIcon instead. */
export { RaccoonIcon as Raccoon };

const RacquetVariants = {
  "default": RacquetIconDefault,
  "light": RacquetIconLight,
  "regular": RacquetIconRegular,
  "thin": RacquetIconThin,
};

export const RacquetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RacquetVariants[variant as keyof typeof RacquetVariants]
      ?? RacquetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RacquetIcon instead. */
export { RacquetIcon as Racquet };

const RadarVariants = {
  "default": RadarIconDefault,
  "light": RadarIconLight,
  "regular": RadarIconRegular,
  "thin": RadarIconThin,
};

export const RadarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RadarVariants[variant as keyof typeof RadarVariants]
      ?? RadarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RadarIcon instead. */
export { RadarIcon as Radar };

const RadiationVariants = {
  "default": RadiationIconDefault,
  "light": RadiationIconLight,
  "regular": RadiationIconRegular,
  "thin": RadiationIconThin,
};

export const RadiationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RadiationVariants[variant as keyof typeof RadiationVariants]
      ?? RadiationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RadiationIcon instead. */
export { RadiationIcon as Radiation };

const RadioVariants = {
  "default": RadioIconDefault,
  "light": RadioIconLight,
  "regular": RadioIconRegular,
  "thin": RadioIconThin,
};

export const RadioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RadioVariants[variant as keyof typeof RadioVariants]
      ?? RadioVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RadioIcon instead. */
export { RadioIcon as Radio };

const RadioAltVariants = {
  "default": RadioAltIconDefault,
  "light": RadioAltIconLight,
  "regular": RadioAltIconRegular,
  "thin": RadioAltIconThin,
};

export const RadioAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RadioAltVariants[variant as keyof typeof RadioAltVariants]
      ?? RadioAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RadioAltIcon instead. */
export { RadioAltIcon as RadioAlt };

const RainbowVariants = {
  "default": RainbowIconDefault,
  "light": RainbowIconLight,
  "regular": RainbowIconRegular,
  "thin": RainbowIconThin,
};

export const RainbowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RainbowVariants[variant as keyof typeof RainbowVariants]
      ?? RainbowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RainbowIcon instead. */
export { RainbowIcon as Rainbow };

const RainbowHalfVariants = {
  "default": RainbowHalfIconDefault,
  "light": RainbowHalfIconLight,
  "regular": RainbowHalfIconRegular,
  "thin": RainbowHalfIconThin,
};

export const RainbowHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RainbowHalfVariants[variant as keyof typeof RainbowHalfVariants]
      ?? RainbowHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RainbowHalfIcon instead. */
export { RainbowHalfIcon as RainbowHalf };

const RaindropsVariants = {
  "default": RaindropsIconDefault,
  "light": RaindropsIconLight,
  "regular": RaindropsIconRegular,
  "thin": RaindropsIconThin,
};

export const RaindropsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RaindropsVariants[variant as keyof typeof RaindropsVariants]
      ?? RaindropsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RaindropsIcon instead. */
export { RaindropsIcon as Raindrops };

const RamVariants = {
  "default": RamIconDefault,
  "light": RamIconLight,
  "regular": RamIconRegular,
  "thin": RamIconThin,
};

export const RamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RamVariants[variant as keyof typeof RamVariants]
      ?? RamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RamIcon instead. */
export { RamIcon as Ram };

const RampLoadingVariants = {
  "default": RampLoadingIconDefault,
  "light": RampLoadingIconLight,
  "regular": RampLoadingIconRegular,
  "thin": RampLoadingIconThin,
};

export const RampLoadingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RampLoadingVariants[variant as keyof typeof RampLoadingVariants]
      ?? RampLoadingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RampLoadingIcon instead. */
export { RampLoadingIcon as RampLoading };

const RandomVariants = {
  "default": RandomIconDefault,
  "light": RandomIconLight,
  "regular": RandomIconRegular,
  "thin": RandomIconThin,
};

export const RandomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RandomVariants[variant as keyof typeof RandomVariants]
      ?? RandomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RandomIcon instead. */
export { RandomIcon as Random };

const RankingStarVariants = {
  "default": RankingStarIconDefault,
  "light": RankingStarIconLight,
  "regular": RankingStarIconRegular,
  "thin": RankingStarIconThin,
};

export const RankingStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RankingStarVariants[variant as keyof typeof RankingStarVariants]
      ?? RankingStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RankingStarIcon instead. */
export { RankingStarIcon as RankingStar };

const RaygunVariants = {
  "default": RaygunIconDefault,
  "light": RaygunIconLight,
  "regular": RaygunIconRegular,
  "thin": RaygunIconThin,
};

export const RaygunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RaygunVariants[variant as keyof typeof RaygunVariants]
      ?? RaygunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RaygunIcon instead. */
export { RaygunIcon as Raygun };

const ReceiptVariants = {
  "default": ReceiptIconDefault,
  "light": ReceiptIconLight,
  "regular": ReceiptIconRegular,
  "thin": ReceiptIconThin,
};

export const ReceiptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ReceiptVariants[variant as keyof typeof ReceiptVariants]
      ?? ReceiptVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ReceiptIcon instead. */
export { ReceiptIcon as Receipt };

const RecordVinylVariants = {
  "default": RecordVinylIconDefault,
  "light": RecordVinylIconLight,
  "regular": RecordVinylIconRegular,
  "thin": RecordVinylIconThin,
};

export const RecordVinylIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RecordVinylVariants[variant as keyof typeof RecordVinylVariants]
      ?? RecordVinylVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RecordVinylIcon instead. */
export { RecordVinylIcon as RecordVinyl };

const RectangleVariants = {
  "light": RectangleIconLight,
  "regular": RectangleIconRegular,
  "thin": RectangleIconThin,
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVariants[variant as keyof typeof RectangleVariants]
      ?? RectangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIcon instead. */
export { RectangleIcon as Rectangle };

const Rectangle4kVariants = {
  "default": Rectangle4kIconDefault,
  "light": Rectangle4kIconLight,
  "regular": Rectangle4kIconRegular,
  "thin": Rectangle4kIconThin,
};

export const Rectangle4kIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Rectangle4kVariants[variant as keyof typeof Rectangle4kVariants]
      ?? Rectangle4kVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Rectangle4kIcon instead. */
export { Rectangle4kIcon as Rectangle4k };

const RectangleApiVariants = {
  "default": RectangleApiIconDefault,
  "light": RectangleApiIconLight,
  "regular": RectangleApiIconRegular,
  "thin": RectangleApiIconThin,
};

export const RectangleApiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleApiVariants[variant as keyof typeof RectangleApiVariants]
      ?? RectangleApiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleApiIcon instead. */
export { RectangleApiIcon as RectangleApi };

const RectangleBetaVariants = {
  "default": RectangleBetaIconDefault,
  "light": RectangleBetaIconLight,
  "regular": RectangleBetaIconRegular,
  "thin": RectangleBetaIconThin,
};

export const RectangleBetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleBetaVariants[variant as keyof typeof RectangleBetaVariants]
      ?? RectangleBetaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleBetaIcon instead. */
export { RectangleBetaIcon as RectangleBeta };

const RectangleCodeVariants = {
  "default": RectangleCodeIconDefault,
  "light": RectangleCodeIconLight,
  "regular": RectangleCodeIconRegular,
  "thin": RectangleCodeIconThin,
};

export const RectangleCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleCodeVariants[variant as keyof typeof RectangleCodeVariants]
      ?? RectangleCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleCodeIcon instead. */
export { RectangleCodeIcon as RectangleCode };

const RectangleHdrVariants = {
  "default": RectangleHdrIconDefault,
  "light": RectangleHdrIconLight,
  "regular": RectangleHdrIconRegular,
  "thin": RectangleHdrIconThin,
};

export const RectangleHdrIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleHdrVariants[variant as keyof typeof RectangleHdrVariants]
      ?? RectangleHdrVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleHdrIcon instead. */
export { RectangleHdrIcon as RectangleHdr };

const RectangleHistoryVariants = {
  "default": RectangleHistoryIconDefault,
  "light": RectangleHistoryIconLight,
  "regular": RectangleHistoryIconRegular,
  "thin": RectangleHistoryIconThin,
};

export const RectangleHistoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleHistoryVariants[variant as keyof typeof RectangleHistoryVariants]
      ?? RectangleHistoryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleHistoryIcon instead. */
export { RectangleHistoryIcon as RectangleHistory };

const RectangleHistoryCirclePlusVariants = {
  "default": RectangleHistoryCirclePlusIconDefault,
  "light": RectangleHistoryCirclePlusIconLight,
  "regular": RectangleHistoryCirclePlusIconRegular,
  "thin": RectangleHistoryCirclePlusIconThin,
};

export const RectangleHistoryCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleHistoryCirclePlusVariants[variant as keyof typeof RectangleHistoryCirclePlusVariants]
      ?? RectangleHistoryCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleHistoryCirclePlusIcon instead. */
export { RectangleHistoryCirclePlusIcon as RectangleHistoryCirclePlus };

const RectangleHistoryCircleUserVariants = {
  "default": RectangleHistoryCircleUserIconDefault,
  "light": RectangleHistoryCircleUserIconLight,
  "regular": RectangleHistoryCircleUserIconRegular,
  "thin": RectangleHistoryCircleUserIconThin,
};

export const RectangleHistoryCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleHistoryCircleUserVariants[variant as keyof typeof RectangleHistoryCircleUserVariants]
      ?? RectangleHistoryCircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleHistoryCircleUserIcon instead. */
export { RectangleHistoryCircleUserIcon as RectangleHistoryCircleUser };

const RectangleIrcVariants = {
  "default": RectangleIrcIconDefault,
  "light": RectangleIrcIconLight,
  "regular": RectangleIrcIconRegular,
  "thin": RectangleIrcIconThin,
};

export const RectangleIrcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleIrcVariants[variant as keyof typeof RectangleIrcVariants]
      ?? RectangleIrcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIrcIcon instead. */
export { RectangleIrcIcon as RectangleIrc };

const RectangleMinusVariants = {
  "default": RectangleMinusIconDefault,
  "light": RectangleMinusIconLight,
  "regular": RectangleMinusIconRegular,
  "thin": RectangleMinusIconThin,
};

export const RectangleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleMinusVariants[variant as keyof typeof RectangleMinusVariants]
      ?? RectangleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleMinusIcon instead. */
export { RectangleMinusIcon as RectangleMinus };

const RectangleNAVariants = {
  "default": RectangleNAIconDefault,
  "light": RectangleNAIconLight,
  "regular": RectangleNAIconRegular,
  "thin": RectangleNAIconThin,
};

export const RectangleNAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleNAVariants[variant as keyof typeof RectangleNAVariants]
      ?? RectangleNAVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleNAIcon instead. */
export { RectangleNAIcon as RectangleNA };

const RectangleNewVariants = {
  "default": RectangleNewIconDefault,
  "light": RectangleNewIconLight,
  "regular": RectangleNewIconRegular,
  "thin": RectangleNewIconThin,
};

export const RectangleNewIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleNewVariants[variant as keyof typeof RectangleNewVariants]
      ?? RectangleNewVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleNewIcon instead. */
export { RectangleNewIcon as RectangleNew };

const RectanglePlusVariants = {
  "default": RectanglePlusIconDefault,
  "light": RectanglePlusIconLight,
  "regular": RectanglePlusIconRegular,
  "thin": RectanglePlusIconThin,
};

export const RectanglePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePlusVariants[variant as keyof typeof RectanglePlusVariants]
      ?? RectanglePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePlusIcon instead. */
export { RectanglePlusIcon as RectanglePlus };

const RectanglePortraitVariants = {
  "light": RectanglePortraitIconLight,
  "regular": RectanglePortraitIconRegular,
  "thin": RectanglePortraitIconThin,
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePortraitVariants[variant as keyof typeof RectanglePortraitVariants]
      ?? RectanglePortraitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePortraitIcon instead. */
export { RectanglePortraitIcon as RectanglePortrait };

const RectangleSdVariants = {
  "default": RectangleSdIconDefault,
  "light": RectangleSdIconLight,
  "regular": RectangleSdIconRegular,
  "thin": RectangleSdIconThin,
};

export const RectangleSdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleSdVariants[variant as keyof typeof RectangleSdVariants]
      ?? RectangleSdVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleSdIcon instead. */
export { RectangleSdIcon as RectangleSd };

const RectangleTallVariants = {
  "light": RectangleTallIconLight,
  "regular": RectangleTallIconRegular,
  "thin": RectangleTallIconThin,
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTallVariants[variant as keyof typeof RectangleTallVariants]
      ?? RectangleTallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTallIcon instead. */
export { RectangleTallIcon as RectangleTall };

const RectangleTerminalVariants = {
  "default": RectangleTerminalIconDefault,
  "light": RectangleTerminalIconLight,
  "regular": RectangleTerminalIconRegular,
  "thin": RectangleTerminalIconThin,
};

export const RectangleTerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTerminalVariants[variant as keyof typeof RectangleTerminalVariants]
      ?? RectangleTerminalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTerminalIcon instead. */
export { RectangleTerminalIcon as RectangleTerminal };

const RectangleTimesVariants = {
  "default": RectangleTimesIconDefault,
  "light": RectangleTimesIconLight,
  "regular": RectangleTimesIconRegular,
  "thin": RectangleTimesIconThin,
};

export const RectangleTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTimesVariants[variant as keyof typeof RectangleTimesVariants]
      ?? RectangleTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTimesIcon instead. */
export { RectangleTimesIcon as RectangleTimes };

const RectangleVerticalHistoryVariants = {
  "default": RectangleVerticalHistoryIconDefault,
  "light": RectangleVerticalHistoryIconLight,
  "regular": RectangleVerticalHistoryIconRegular,
  "thin": RectangleVerticalHistoryIconThin,
};

export const RectangleVerticalHistoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVerticalHistoryVariants[variant as keyof typeof RectangleVerticalHistoryVariants]
      ?? RectangleVerticalHistoryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleVerticalHistoryIcon instead. */
export { RectangleVerticalHistoryIcon as RectangleVerticalHistory };

const RectangleVideoOnDemandVariants = {
  "default": RectangleVideoOnDemandIconDefault,
  "light": RectangleVideoOnDemandIconLight,
  "regular": RectangleVideoOnDemandIconRegular,
  "thin": RectangleVideoOnDemandIconThin,
};

export const RectangleVideoOnDemandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVideoOnDemandVariants[variant as keyof typeof RectangleVideoOnDemandVariants]
      ?? RectangleVideoOnDemandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleVideoOnDemandIcon instead. */
export { RectangleVideoOnDemandIcon as RectangleVideoOnDemand };

const RectangleWideVariants = {
  "light": RectangleWideIconLight,
  "regular": RectangleWideIconRegular,
  "thin": RectangleWideIconThin,
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleWideVariants[variant as keyof typeof RectangleWideVariants]
      ?? RectangleWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleWideIcon instead. */
export { RectangleWideIcon as RectangleWide };

const RectanglesMixedVariants = {
  "default": RectanglesMixedIconDefault,
  "light": RectanglesMixedIconLight,
  "regular": RectanglesMixedIconRegular,
  "thin": RectanglesMixedIconThin,
};

export const RectanglesMixedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglesMixedVariants[variant as keyof typeof RectanglesMixedVariants]
      ?? RectanglesMixedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglesMixedIcon instead. */
export { RectanglesMixedIcon as RectanglesMixed };

const RecycleVariants = {
  "default": RecycleIconDefault,
  "light": RecycleIconLight,
  "regular": RecycleIconRegular,
  "thin": RecycleIconThin,
};

export const RecycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RecycleVariants[variant as keyof typeof RecycleVariants]
      ?? RecycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RecycleIcon instead. */
export { RecycleIcon as Recycle };

const RedoAltVariants = {
  "default": RedoAltIconDefault,
  "light": RedoAltIconLight,
  "regular": RedoAltIconRegular,
  "thin": RedoAltIconThin,
};

export const RedoAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RedoAltVariants[variant as keyof typeof RedoAltVariants]
      ?? RedoAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RedoAltIcon instead. */
export { RedoAltIcon as RedoAlt };

const ReelVariants = {
  "default": ReelIconDefault,
  "light": ReelIconLight,
  "regular": ReelIconRegular,
  "thin": ReelIconThin,
};

export const ReelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ReelVariants[variant as keyof typeof ReelVariants]
      ?? ReelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ReelIcon instead. */
export { ReelIcon as Reel };

const ReflectBothVariants = {
  "default": ReflectBothIconDefault,
  "light": ReflectBothIconLight,
  "regular": ReflectBothIconRegular,
  "thin": ReflectBothIconThin,
};

export const ReflectBothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ReflectBothVariants[variant as keyof typeof ReflectBothVariants]
      ?? ReflectBothVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ReflectBothIcon instead. */
export { ReflectBothIcon as ReflectBoth };

const ReflectHorizontalVariants = {
  "default": ReflectHorizontalIconDefault,
  "light": ReflectHorizontalIconLight,
  "regular": ReflectHorizontalIconRegular,
  "thin": ReflectHorizontalIconThin,
};

export const ReflectHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ReflectHorizontalVariants[variant as keyof typeof ReflectHorizontalVariants]
      ?? ReflectHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ReflectHorizontalIcon instead. */
export { ReflectHorizontalIcon as ReflectHorizontal };

const ReflectVerticalVariants = {
  "default": ReflectVerticalIconDefault,
  "light": ReflectVerticalIconLight,
  "regular": ReflectVerticalIconRegular,
  "thin": ReflectVerticalIconThin,
};

export const ReflectVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ReflectVerticalVariants[variant as keyof typeof ReflectVerticalVariants]
      ?? ReflectVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ReflectVerticalIcon instead. */
export { ReflectVerticalIcon as ReflectVertical };

const RefrigeratorVariants = {
  "default": RefrigeratorIconDefault,
  "light": RefrigeratorIconLight,
  "regular": RefrigeratorIconRegular,
  "thin": RefrigeratorIconThin,
};

export const RefrigeratorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RefrigeratorVariants[variant as keyof typeof RefrigeratorVariants]
      ?? RefrigeratorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RefrigeratorIcon instead. */
export { RefrigeratorIcon as Refrigerator };

const RegisteredVariants = {
  "default": RegisteredIconDefault,
  "light": RegisteredIconLight,
  "regular": RegisteredIconRegular,
  "thin": RegisteredIconThin,
};

export const RegisteredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RegisteredVariants[variant as keyof typeof RegisteredVariants]
      ?? RegisteredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RegisteredIcon instead. */
export { RegisteredIcon as Registered };

const RemoteVariants = {
  "default": RemoteIconDefault,
  "light": RemoteIconLight,
  "regular": RemoteIconRegular,
  "thin": RemoteIconThin,
};

export const RemoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RemoteVariants[variant as keyof typeof RemoteVariants]
      ?? RemoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RemoteIcon instead. */
export { RemoteIcon as Remote };

const RemoveFormatVariants = {
  "default": RemoveFormatIconDefault,
  "light": RemoveFormatIconLight,
  "regular": RemoveFormatIconRegular,
  "thin": RemoveFormatIconThin,
};

export const RemoveFormatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RemoveFormatVariants[variant as keyof typeof RemoveFormatVariants]
      ?? RemoveFormatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RemoveFormatIcon instead. */
export { RemoveFormatIcon as RemoveFormat };

const RenminbiSignVariants = {
  "default": RenminbiSignIconDefault,
  "light": RenminbiSignIconLight,
  "regular": RenminbiSignIconRegular,
  "thin": RenminbiSignIconThin,
};

export const RenminbiSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RenminbiSignVariants[variant as keyof typeof RenminbiSignVariants]
      ?? RenminbiSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RenminbiSignIcon instead. */
export { RenminbiSignIcon as RenminbiSign };

const RepeatVariants = {
  "default": RepeatIconDefault,
  "light": RepeatIconLight,
  "regular": RepeatIconRegular,
  "thin": RepeatIconThin,
};

export const RepeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RepeatVariants[variant as keyof typeof RepeatVariants]
      ?? RepeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RepeatIcon instead. */
export { RepeatIcon as Repeat };

const Repeat1Variants = {
  "default": Repeat1IconDefault,
  "light": Repeat1IconLight,
  "regular": Repeat1IconRegular,
  "thin": Repeat1IconThin,
};

export const Repeat1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Repeat1Variants[variant as keyof typeof Repeat1Variants]
      ?? Repeat1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Repeat1Icon instead. */
export { Repeat1Icon as Repeat1 };

const ReplyClockVariants = {
  "default": ReplyClockIconDefault,
  "light": ReplyClockIconLight,
  "regular": ReplyClockIconRegular,
  "thin": ReplyClockIconThin,
};

export const ReplyClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ReplyClockVariants[variant as keyof typeof ReplyClockVariants]
      ?? ReplyClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ReplyClockIcon instead. */
export { ReplyClockIcon as ReplyClock };

const RepublicanVariants = {
  "default": RepublicanIconDefault,
  "light": RepublicanIconLight,
  "regular": RepublicanIconRegular,
  "thin": RepublicanIconThin,
};

export const RepublicanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RepublicanVariants[variant as keyof typeof RepublicanVariants]
      ?? RepublicanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RepublicanIcon instead. */
export { RepublicanIcon as Republican };

const RestroomVariants = {
  "default": RestroomIconDefault,
  "light": RestroomIconLight,
  "regular": RestroomIconRegular,
  "thin": RestroomIconThin,
};

export const RestroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RestroomVariants[variant as keyof typeof RestroomVariants]
      ?? RestroomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RestroomIcon instead. */
export { RestroomIcon as Restroom };

const RestroomSimpleVariants = {
  "default": RestroomSimpleIconDefault,
  "light": RestroomSimpleIconLight,
  "regular": RestroomSimpleIconRegular,
  "thin": RestroomSimpleIconThin,
};

export const RestroomSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RestroomSimpleVariants[variant as keyof typeof RestroomSimpleVariants]
      ?? RestroomSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RestroomSimpleIcon instead. */
export { RestroomSimpleIcon as RestroomSimple };

const RetweetVariants = {
  "default": RetweetIconDefault,
  "light": RetweetIconLight,
  "regular": RetweetIconRegular,
  "thin": RetweetIconThin,
};

export const RetweetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RetweetVariants[variant as keyof typeof RetweetVariants]
      ?? RetweetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RetweetIcon instead. */
export { RetweetIcon as Retweet };

const RhombusVariants = {
  "light": RhombusIconLight,
  "regular": RhombusIconRegular,
  "thin": RhombusIconThin,
};

export const RhombusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RhombusVariants[variant as keyof typeof RhombusVariants]
      ?? RhombusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RhombusIcon instead. */
export { RhombusIcon as Rhombus };

const RibbonVariants = {
  "default": RibbonIconDefault,
  "light": RibbonIconLight,
  "regular": RibbonIconRegular,
  "thin": RibbonIconThin,
};

export const RibbonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RibbonVariants[variant as keyof typeof RibbonVariants]
      ?? RibbonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RibbonIcon instead. */
export { RibbonIcon as Ribbon };

const RightFromBracketVariants = {
  "default": RightFromBracketIconDefault,
  "light": RightFromBracketIconLight,
  "regular": RightFromBracketIconRegular,
  "thin": RightFromBracketIconThin,
};

export const RightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RightFromBracketVariants[variant as keyof typeof RightFromBracketVariants]
      ?? RightFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RightFromBracketIcon instead. */
export { RightFromBracketIcon as RightFromBracket };

const RightFromDottedLineVariants = {
  "default": RightFromDottedLineIconDefault,
  "light": RightFromDottedLineIconLight,
  "regular": RightFromDottedLineIconRegular,
  "thin": RightFromDottedLineIconThin,
};

export const RightFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RightFromDottedLineVariants[variant as keyof typeof RightFromDottedLineVariants]
      ?? RightFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RightFromDottedLineIcon instead. */
export { RightFromDottedLineIcon as RightFromDottedLine };

const RightLeftLargeVariants = {
  "default": RightLeftLargeIconDefault,
  "light": RightLeftLargeIconLight,
  "regular": RightLeftLargeIconRegular,
  "thin": RightLeftLargeIconThin,
};

export const RightLeftLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RightLeftLargeVariants[variant as keyof typeof RightLeftLargeVariants]
      ?? RightLeftLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RightLeftLargeIcon instead. */
export { RightLeftLargeIcon as RightLeftLarge };

const RightLongToLineVariants = {
  "default": RightLongToLineIconDefault,
  "light": RightLongToLineIconLight,
  "regular": RightLongToLineIconRegular,
  "thin": RightLongToLineIconThin,
};

export const RightLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RightLongToLineVariants[variant as keyof typeof RightLongToLineVariants]
      ?? RightLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RightLongToLineIcon instead. */
export { RightLongToLineIcon as RightLongToLine };

const RightToBracketVariants = {
  "default": RightToBracketIconDefault,
  "light": RightToBracketIconLight,
  "regular": RightToBracketIconRegular,
  "thin": RightToBracketIconThin,
};

export const RightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RightToBracketVariants[variant as keyof typeof RightToBracketVariants]
      ?? RightToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RightToBracketIcon instead. */
export { RightToBracketIcon as RightToBracket };

const RightToDottedLineVariants = {
  "default": RightToDottedLineIconDefault,
  "light": RightToDottedLineIconLight,
  "regular": RightToDottedLineIconRegular,
  "thin": RightToDottedLineIconThin,
};

export const RightToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RightToDottedLineVariants[variant as keyof typeof RightToDottedLineVariants]
      ?? RightToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RightToDottedLineIcon instead. */
export { RightToDottedLineIcon as RightToDottedLine };

const RingVariants = {
  "default": RingIconDefault,
  "light": RingIconLight,
  "regular": RingIconRegular,
  "thin": RingIconThin,
};

export const RingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RingVariants[variant as keyof typeof RingVariants]
      ?? RingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RingIcon instead. */
export { RingIcon as Ring };

const RingDiamondVariants = {
  "default": RingDiamondIconDefault,
  "light": RingDiamondIconLight,
  "regular": RingDiamondIconRegular,
  "thin": RingDiamondIconThin,
};

export const RingDiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RingDiamondVariants[variant as keyof typeof RingDiamondVariants]
      ?? RingDiamondVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RingDiamondIcon instead. */
export { RingDiamondIcon as RingDiamond };

const RingsWeddingVariants = {
  "default": RingsWeddingIconDefault,
  "light": RingsWeddingIconLight,
  "regular": RingsWeddingIconRegular,
  "thin": RingsWeddingIconThin,
};

export const RingsWeddingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RingsWeddingVariants[variant as keyof typeof RingsWeddingVariants]
      ?? RingsWeddingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RingsWeddingIcon instead. */
export { RingsWeddingIcon as RingsWedding };

const RoadVariants = {
  "default": RoadIconDefault,
  "light": RoadIconLight,
  "regular": RoadIconRegular,
  "thin": RoadIconThin,
};

export const RoadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadVariants[variant as keyof typeof RoadVariants]
      ?? RoadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadIcon instead. */
export { RoadIcon as Road };

const RoadBarrierVariants = {
  "default": RoadBarrierIconDefault,
  "light": RoadBarrierIconLight,
  "regular": RoadBarrierIconRegular,
  "thin": RoadBarrierIconThin,
};

export const RoadBarrierIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadBarrierVariants[variant as keyof typeof RoadBarrierVariants]
      ?? RoadBarrierVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadBarrierIcon instead. */
export { RoadBarrierIcon as RoadBarrier };

const RoadBridgeVariants = {
  "default": RoadBridgeIconDefault,
  "light": RoadBridgeIconLight,
  "regular": RoadBridgeIconRegular,
  "thin": RoadBridgeIconThin,
};

export const RoadBridgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadBridgeVariants[variant as keyof typeof RoadBridgeVariants]
      ?? RoadBridgeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadBridgeIcon instead. */
export { RoadBridgeIcon as RoadBridge };

const RoadCircleCheckVariants = {
  "default": RoadCircleCheckIconDefault,
  "light": RoadCircleCheckIconLight,
  "regular": RoadCircleCheckIconRegular,
  "thin": RoadCircleCheckIconThin,
};

export const RoadCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadCircleCheckVariants[variant as keyof typeof RoadCircleCheckVariants]
      ?? RoadCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadCircleCheckIcon instead. */
export { RoadCircleCheckIcon as RoadCircleCheck };

const RoadCircleExclamationVariants = {
  "default": RoadCircleExclamationIconDefault,
  "light": RoadCircleExclamationIconLight,
  "regular": RoadCircleExclamationIconRegular,
  "thin": RoadCircleExclamationIconThin,
};

export const RoadCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadCircleExclamationVariants[variant as keyof typeof RoadCircleExclamationVariants]
      ?? RoadCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadCircleExclamationIcon instead. */
export { RoadCircleExclamationIcon as RoadCircleExclamation };

const RoadCircleXmarkVariants = {
  "default": RoadCircleXmarkIconDefault,
  "light": RoadCircleXmarkIconLight,
  "regular": RoadCircleXmarkIconRegular,
  "thin": RoadCircleXmarkIconThin,
};

export const RoadCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadCircleXmarkVariants[variant as keyof typeof RoadCircleXmarkVariants]
      ?? RoadCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadCircleXmarkIcon instead. */
export { RoadCircleXmarkIcon as RoadCircleXmark };

const RoadLockVariants = {
  "default": RoadLockIconDefault,
  "light": RoadLockIconLight,
  "regular": RoadLockIconRegular,
  "thin": RoadLockIconThin,
};

export const RoadLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadLockVariants[variant as keyof typeof RoadLockVariants]
      ?? RoadLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadLockIcon instead. */
export { RoadLockIcon as RoadLock };

const RoadSpikesVariants = {
  "default": RoadSpikesIconDefault,
  "light": RoadSpikesIconLight,
  "regular": RoadSpikesIconRegular,
  "thin": RoadSpikesIconThin,
};

export const RoadSpikesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoadSpikesVariants[variant as keyof typeof RoadSpikesVariants]
      ?? RoadSpikesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoadSpikesIcon instead. */
export { RoadSpikesIcon as RoadSpikes };

const RobotVariants = {
  "default": RobotIconDefault,
  "light": RobotIconLight,
  "regular": RobotIconRegular,
  "thin": RobotIconThin,
};

export const RobotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RobotVariants[variant as keyof typeof RobotVariants]
      ?? RobotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RobotIcon instead. */
export { RobotIcon as Robot };

const RobotAstromechVariants = {
  "default": RobotAstromechIconDefault,
  "light": RobotAstromechIconLight,
  "regular": RobotAstromechIconRegular,
  "thin": RobotAstromechIconThin,
};

export const RobotAstromechIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RobotAstromechVariants[variant as keyof typeof RobotAstromechVariants]
      ?? RobotAstromechVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RobotAstromechIcon instead. */
export { RobotAstromechIcon as RobotAstromech };

const RocketVariants = {
  "default": RocketIconDefault,
  "light": RocketIconLight,
  "regular": RocketIconRegular,
  "thin": RocketIconThin,
};

export const RocketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RocketVariants[variant as keyof typeof RocketVariants]
      ?? RocketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RocketIcon instead. */
export { RocketIcon as Rocket };

const RocketLaunchVariants = {
  "default": RocketLaunchIconDefault,
  "light": RocketLaunchIconLight,
  "regular": RocketLaunchIconRegular,
  "thin": RocketLaunchIconThin,
};

export const RocketLaunchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RocketLaunchVariants[variant as keyof typeof RocketLaunchVariants]
      ?? RocketLaunchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RocketLaunchIcon instead. */
export { RocketLaunchIcon as RocketLaunch };

const RocketVerticalVariants = {
  "default": RocketVerticalIconDefault,
  "light": RocketVerticalIconLight,
  "regular": RocketVerticalIconRegular,
  "thin": RocketVerticalIconThin,
};

export const RocketVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RocketVerticalVariants[variant as keyof typeof RocketVerticalVariants]
      ?? RocketVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RocketVerticalIcon instead. */
export { RocketVerticalIcon as RocketVertical };

const RodAsclepiusVariants = {
  "default": RodAsclepiusIconDefault,
  "light": RodAsclepiusIconLight,
  "regular": RodAsclepiusIconRegular,
  "thin": RodAsclepiusIconThin,
};

export const RodAsclepiusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RodAsclepiusVariants[variant as keyof typeof RodAsclepiusVariants]
      ?? RodAsclepiusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RodAsclepiusIcon instead. */
export { RodAsclepiusIcon as RodAsclepius };

const RollerCoasterVariants = {
  "default": RollerCoasterIconDefault,
  "light": RollerCoasterIconLight,
  "regular": RollerCoasterIconRegular,
  "thin": RollerCoasterIconThin,
};

export const RollerCoasterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RollerCoasterVariants[variant as keyof typeof RollerCoasterVariants]
      ?? RollerCoasterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RollerCoasterIcon instead. */
export { RollerCoasterIcon as RollerCoaster };

const RotateVariants = {
  "default": RotateIconDefault,
  "light": RotateIconLight,
  "regular": RotateIconRegular,
  "thin": RotateIconThin,
};

export const RotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RotateVariants[variant as keyof typeof RotateVariants]
      ?? RotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RotateIcon instead. */
export { RotateIcon as Rotate };

const RotateBackVariants = {
  "default": RotateBackIconDefault,
  "light": RotateBackIconLight,
  "regular": RotateBackIconRegular,
  "thin": RotateBackIconThin,
};

export const RotateBackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RotateBackVariants[variant as keyof typeof RotateBackVariants]
      ?? RotateBackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RotateBackIcon instead. */
export { RotateBackIcon as RotateBack };

const RotateExclamationVariants = {
  "default": RotateExclamationIconDefault,
  "light": RotateExclamationIconLight,
  "regular": RotateExclamationIconRegular,
  "thin": RotateExclamationIconThin,
};

export const RotateExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RotateExclamationVariants[variant as keyof typeof RotateExclamationVariants]
      ?? RotateExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RotateExclamationIcon instead. */
export { RotateExclamationIcon as RotateExclamation };

const RotateReverseVariants = {
  "default": RotateReverseIconDefault,
  "light": RotateReverseIconLight,
  "regular": RotateReverseIconRegular,
  "thin": RotateReverseIconThin,
};

export const RotateReverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RotateReverseVariants[variant as keyof typeof RotateReverseVariants]
      ?? RotateReverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RotateReverseIcon instead. */
export { RotateReverseIcon as RotateReverse };

const RoubleVariants = {
  "default": RoubleIconDefault,
  "light": RoubleIconLight,
  "regular": RoubleIconRegular,
  "thin": RoubleIconThin,
};

export const RoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RoubleVariants[variant as keyof typeof RoubleVariants]
      ?? RoubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RoubleIcon instead. */
export { RoubleIcon as Rouble };

const RouteVariants = {
  "default": RouteIconDefault,
  "light": RouteIconLight,
  "regular": RouteIconRegular,
  "thin": RouteIconThin,
};

export const RouteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RouteVariants[variant as keyof typeof RouteVariants]
      ?? RouteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RouteIcon instead. */
export { RouteIcon as Route };

const RouteHighwayVariants = {
  "default": RouteHighwayIconDefault,
  "light": RouteHighwayIconLight,
  "regular": RouteHighwayIconRegular,
  "thin": RouteHighwayIconThin,
};

export const RouteHighwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RouteHighwayVariants[variant as keyof typeof RouteHighwayVariants]
      ?? RouteHighwayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RouteHighwayIcon instead. */
export { RouteHighwayIcon as RouteHighway };

const RouteInterstateVariants = {
  "default": RouteInterstateIconDefault,
  "light": RouteInterstateIconLight,
  "regular": RouteInterstateIconRegular,
  "thin": RouteInterstateIconThin,
};

export const RouteInterstateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RouteInterstateVariants[variant as keyof typeof RouteInterstateVariants]
      ?? RouteInterstateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RouteInterstateIcon instead. */
export { RouteInterstateIcon as RouteInterstate };

const RouterVariants = {
  "default": RouterIconDefault,
  "light": RouterIconLight,
  "regular": RouterIconRegular,
  "thin": RouterIconThin,
};

export const RouterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RouterVariants[variant as keyof typeof RouterVariants]
      ?? RouterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RouterIcon instead. */
export { RouterIcon as Router };

const RowsVariants = {
  "default": RowsIconDefault,
  "light": RowsIconLight,
  "regular": RowsIconRegular,
  "thin": RowsIconThin,
};

export const RowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RowsVariants[variant as keyof typeof RowsVariants]
      ?? RowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RowsIcon instead. */
export { RowsIcon as Rows };

const Rows3Variants = {
  "default": Rows3IconDefault,
  "light": Rows3IconLight,
  "regular": Rows3IconRegular,
  "thin": Rows3IconThin,
};

export const Rows3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Rows3Variants[variant as keyof typeof Rows3Variants]
      ?? Rows3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Rows3Icon instead. */
export { Rows3Icon as Rows3 };

const RssSquareVariants = {
  "default": RssSquareIconDefault,
  "light": RssSquareIconLight,
  "regular": RssSquareIconRegular,
  "thin": RssSquareIconThin,
};

export const RssSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RssSquareVariants[variant as keyof typeof RssSquareVariants]
      ?? RssSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RssSquareIcon instead. */
export { RssSquareIcon as RssSquare };

const RugVariants = {
  "default": RugIconDefault,
  "light": RugIconLight,
  "regular": RugIconRegular,
  "thin": RugIconThin,
};

export const RugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RugVariants[variant as keyof typeof RugVariants]
      ?? RugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RugIcon instead. */
export { RugIcon as Rug };

const RugbyBallVariants = {
  "default": RugbyBallIconDefault,
  "light": RugbyBallIconLight,
  "regular": RugbyBallIconRegular,
  "thin": RugbyBallIconThin,
};

export const RugbyBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RugbyBallVariants[variant as keyof typeof RugbyBallVariants]
      ?? RugbyBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RugbyBallIcon instead. */
export { RugbyBallIcon as RugbyBall };

const RulerVariants = {
  "default": RulerIconDefault,
  "light": RulerIconLight,
  "regular": RulerIconRegular,
  "thin": RulerIconThin,
};

export const RulerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RulerVariants[variant as keyof typeof RulerVariants]
      ?? RulerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RulerIcon instead. */
export { RulerIcon as Ruler };

const RulerCombinedVariants = {
  "default": RulerCombinedIconDefault,
  "light": RulerCombinedIconLight,
  "regular": RulerCombinedIconRegular,
  "thin": RulerCombinedIconThin,
};

export const RulerCombinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RulerCombinedVariants[variant as keyof typeof RulerCombinedVariants]
      ?? RulerCombinedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RulerCombinedIcon instead. */
export { RulerCombinedIcon as RulerCombined };

const RulerHorizontalVariants = {
  "default": RulerHorizontalIconDefault,
  "light": RulerHorizontalIconLight,
  "regular": RulerHorizontalIconRegular,
  "thin": RulerHorizontalIconThin,
};

export const RulerHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RulerHorizontalVariants[variant as keyof typeof RulerHorizontalVariants]
      ?? RulerHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RulerHorizontalIcon instead. */
export { RulerHorizontalIcon as RulerHorizontal };

const RulerTriangleVariants = {
  "default": RulerTriangleIconDefault,
  "light": RulerTriangleIconLight,
  "regular": RulerTriangleIconRegular,
  "thin": RulerTriangleIconThin,
};

export const RulerTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RulerTriangleVariants[variant as keyof typeof RulerTriangleVariants]
      ?? RulerTriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RulerTriangleIcon instead. */
export { RulerTriangleIcon as RulerTriangle };

const RulerVerticalVariants = {
  "default": RulerVerticalIconDefault,
  "light": RulerVerticalIconLight,
  "regular": RulerVerticalIconRegular,
  "thin": RulerVerticalIconThin,
};

export const RulerVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RulerVerticalVariants[variant as keyof typeof RulerVerticalVariants]
      ?? RulerVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RulerVerticalIcon instead. */
export { RulerVerticalIcon as RulerVertical };

const RupeeVariants = {
  "default": RupeeIconDefault,
  "light": RupeeIconLight,
  "regular": RupeeIconRegular,
  "thin": RupeeIconThin,
};

export const RupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RupeeVariants[variant as keyof typeof RupeeVariants]
      ?? RupeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RupeeIcon instead. */
export { RupeeIcon as Rupee };

const RupiahSignVariants = {
  "default": RupiahSignIconDefault,
  "light": RupiahSignIconLight,
  "regular": RupiahSignIconRegular,
  "thin": RupiahSignIconThin,
};

export const RupiahSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RupiahSignVariants[variant as keyof typeof RupiahSignVariants]
      ?? RupiahSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RupiahSignIcon instead. */
export { RupiahSignIcon as RupiahSign };

const RvVariants = {
  "default": RvIconDefault,
  "light": RvIconLight,
  "regular": RvIconRegular,
  "thin": RvIconThin,
};

export const RvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RvVariants[variant as keyof typeof RvVariants]
      ?? RvVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RvIcon instead. */
export { RvIcon as Rv };

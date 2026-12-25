import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RIconLight,
  RIconRegular,
  RIconSolid,
  RIconThin,
  RabbitIconLight,
  RabbitIconRegular,
  RabbitIconSolid,
  RabbitIconThin,
  RabbitFastIconLight,
  RabbitFastIconRegular,
  RabbitFastIconSolid,
  RabbitFastIconThin,
  RaccoonIconLight,
  RaccoonIconRegular,
  RaccoonIconSolid,
  RaccoonIconThin,
  RacquetIconLight,
  RacquetIconRegular,
  RacquetIconSolid,
  RacquetIconThin,
  RadarIconLight,
  RadarIconRegular,
  RadarIconSolid,
  RadarIconThin,
  RadiationIconLight,
  RadiationIconRegular,
  RadiationIconSolid,
  RadiationIconThin,
  RadioIconLight,
  RadioIconRegular,
  RadioIconSolid,
  RadioIconThin,
  RadioAltIconLight,
  RadioAltIconRegular,
  RadioAltIconSolid,
  RadioAltIconThin,
  RainbowIconLight,
  RainbowIconRegular,
  RainbowIconSolid,
  RainbowIconThin,
  RainbowHalfIconLight,
  RainbowHalfIconRegular,
  RainbowHalfIconSolid,
  RainbowHalfIconThin,
  RaindropsIconLight,
  RaindropsIconRegular,
  RaindropsIconSolid,
  RaindropsIconThin,
  RamIconLight,
  RamIconRegular,
  RamIconSolid,
  RamIconThin,
  RampLoadingIconLight,
  RampLoadingIconRegular,
  RampLoadingIconSolid,
  RampLoadingIconThin,
  RandomIconLight,
  RandomIconRegular,
  RandomIconSolid,
  RandomIconThin,
  RankingStarIconLight,
  RankingStarIconRegular,
  RankingStarIconSolid,
  RankingStarIconThin,
  RaygunIconLight,
  RaygunIconRegular,
  RaygunIconSolid,
  RaygunIconThin,
  ReceiptIconLight,
  ReceiptIconRegular,
  ReceiptIconSolid,
  ReceiptIconThin,
  RecordVinylIconLight,
  RecordVinylIconRegular,
  RecordVinylIconSolid,
  RecordVinylIconThin,
  RectangleIconLight,
  RectangleIconRegular,
  RectangleIconSolid,
  RectangleIconThin,
  Rectangle4kIconLight,
  Rectangle4kIconRegular,
  Rectangle4kIconSolid,
  Rectangle4kIconThin,
  RectangleApiIconLight,
  RectangleApiIconRegular,
  RectangleApiIconSolid,
  RectangleApiIconThin,
  RectangleBetaIconLight,
  RectangleBetaIconRegular,
  RectangleBetaIconSolid,
  RectangleBetaIconThin,
  RectangleCodeIconLight,
  RectangleCodeIconRegular,
  RectangleCodeIconSolid,
  RectangleCodeIconThin,
  RectangleHdrIconLight,
  RectangleHdrIconRegular,
  RectangleHdrIconSolid,
  RectangleHdrIconThin,
  RectangleHistoryIconLight,
  RectangleHistoryIconRegular,
  RectangleHistoryIconSolid,
  RectangleHistoryIconThin,
  RectangleHistoryCirclePlusIconLight,
  RectangleHistoryCirclePlusIconRegular,
  RectangleHistoryCirclePlusIconSolid,
  RectangleHistoryCirclePlusIconThin,
  RectangleHistoryCircleUserIconLight,
  RectangleHistoryCircleUserIconRegular,
  RectangleHistoryCircleUserIconSolid,
  RectangleHistoryCircleUserIconThin,
  RectangleIrcIconLight,
  RectangleIrcIconRegular,
  RectangleIrcIconSolid,
  RectangleIrcIconThin,
  RectangleMinusIconLight,
  RectangleMinusIconRegular,
  RectangleMinusIconSolid,
  RectangleMinusIconThin,
  RectangleNAIconLight,
  RectangleNAIconRegular,
  RectangleNAIconSolid,
  RectangleNAIconThin,
  RectangleNewIconLight,
  RectangleNewIconRegular,
  RectangleNewIconSolid,
  RectangleNewIconThin,
  RectanglePlusIconLight,
  RectanglePlusIconRegular,
  RectanglePlusIconSolid,
  RectanglePlusIconThin,
  RectanglePortraitIconLight,
  RectanglePortraitIconRegular,
  RectanglePortraitIconSolid,
  RectanglePortraitIconThin,
  RectangleSdIconLight,
  RectangleSdIconRegular,
  RectangleSdIconSolid,
  RectangleSdIconThin,
  RectangleTallIconLight,
  RectangleTallIconRegular,
  RectangleTallIconSolid,
  RectangleTallIconThin,
  RectangleTerminalIconLight,
  RectangleTerminalIconRegular,
  RectangleTerminalIconSolid,
  RectangleTerminalIconThin,
  RectangleTimesIconLight,
  RectangleTimesIconRegular,
  RectangleTimesIconSolid,
  RectangleTimesIconThin,
  RectangleVerticalHistoryIconLight,
  RectangleVerticalHistoryIconRegular,
  RectangleVerticalHistoryIconSolid,
  RectangleVerticalHistoryIconThin,
  RectangleVideoOnDemandIconLight,
  RectangleVideoOnDemandIconRegular,
  RectangleVideoOnDemandIconSolid,
  RectangleVideoOnDemandIconThin,
  RectangleWideIconLight,
  RectangleWideIconRegular,
  RectangleWideIconSolid,
  RectangleWideIconThin,
  RectanglesMixedIconLight,
  RectanglesMixedIconRegular,
  RectanglesMixedIconSolid,
  RectanglesMixedIconThin,
  RecycleIconLight,
  RecycleIconRegular,
  RecycleIconSolid,
  RecycleIconThin,
  RedoAltIconLight,
  RedoAltIconRegular,
  RedoAltIconSolid,
  RedoAltIconThin,
  ReelIconLight,
  ReelIconRegular,
  ReelIconSolid,
  ReelIconThin,
  ReflectBothIconLight,
  ReflectBothIconRegular,
  ReflectBothIconSolid,
  ReflectBothIconThin,
  ReflectHorizontalIconLight,
  ReflectHorizontalIconRegular,
  ReflectHorizontalIconSolid,
  ReflectHorizontalIconThin,
  ReflectVerticalIconLight,
  ReflectVerticalIconRegular,
  ReflectVerticalIconSolid,
  ReflectVerticalIconThin,
  RefrigeratorIconLight,
  RefrigeratorIconRegular,
  RefrigeratorIconSolid,
  RefrigeratorIconThin,
  RegisteredIconLight,
  RegisteredIconRegular,
  RegisteredIconSolid,
  RegisteredIconThin,
  RemoteIconLight,
  RemoteIconRegular,
  RemoteIconSolid,
  RemoteIconThin,
  RemoveFormatIconLight,
  RemoveFormatIconRegular,
  RemoveFormatIconSolid,
  RemoveFormatIconThin,
  RenminbiSignIconLight,
  RenminbiSignIconRegular,
  RenminbiSignIconSolid,
  RenminbiSignIconThin,
  RepeatIconLight,
  RepeatIconRegular,
  RepeatIconSolid,
  RepeatIconThin,
  Repeat1IconLight,
  Repeat1IconRegular,
  Repeat1IconSolid,
  Repeat1IconThin,
  ReplyClockIconLight,
  ReplyClockIconRegular,
  ReplyClockIconSolid,
  ReplyClockIconThin,
  RepublicanIconLight,
  RepublicanIconRegular,
  RepublicanIconSolid,
  RepublicanIconThin,
  RestroomIconLight,
  RestroomIconRegular,
  RestroomIconSolid,
  RestroomIconThin,
  RestroomSimpleIconLight,
  RestroomSimpleIconRegular,
  RestroomSimpleIconSolid,
  RestroomSimpleIconThin,
  RetweetIconLight,
  RetweetIconRegular,
  RetweetIconSolid,
  RetweetIconThin,
  RhombusIconLight,
  RhombusIconRegular,
  RhombusIconSolid,
  RhombusIconThin,
  RibbonIconLight,
  RibbonIconRegular,
  RibbonIconSolid,
  RibbonIconThin,
  RightFromBracketIconLight,
  RightFromBracketIconRegular,
  RightFromBracketIconSolid,
  RightFromBracketIconThin,
  RightFromDottedLineIconLight,
  RightFromDottedLineIconRegular,
  RightFromDottedLineIconSolid,
  RightFromDottedLineIconThin,
  RightLeftLargeIconLight,
  RightLeftLargeIconRegular,
  RightLeftLargeIconSolid,
  RightLeftLargeIconThin,
  RightLongToLineIconLight,
  RightLongToLineIconRegular,
  RightLongToLineIconSolid,
  RightLongToLineIconThin,
  RightToBracketIconLight,
  RightToBracketIconRegular,
  RightToBracketIconSolid,
  RightToBracketIconThin,
  RightToDottedLineIconLight,
  RightToDottedLineIconRegular,
  RightToDottedLineIconSolid,
  RightToDottedLineIconThin,
  RingIconLight,
  RingIconRegular,
  RingIconSolid,
  RingIconThin,
  RingDiamondIconLight,
  RingDiamondIconRegular,
  RingDiamondIconSolid,
  RingDiamondIconThin,
  RingsWeddingIconLight,
  RingsWeddingIconRegular,
  RingsWeddingIconSolid,
  RingsWeddingIconThin,
  RoadIconLight,
  RoadIconRegular,
  RoadIconSolid,
  RoadIconThin,
  RoadBarrierIconLight,
  RoadBarrierIconRegular,
  RoadBarrierIconSolid,
  RoadBarrierIconThin,
  RoadBridgeIconLight,
  RoadBridgeIconRegular,
  RoadBridgeIconSolid,
  RoadBridgeIconThin,
  RoadCircleCheckIconLight,
  RoadCircleCheckIconRegular,
  RoadCircleCheckIconSolid,
  RoadCircleCheckIconThin,
  RoadCircleExclamationIconLight,
  RoadCircleExclamationIconRegular,
  RoadCircleExclamationIconSolid,
  RoadCircleExclamationIconThin,
  RoadCircleXmarkIconLight,
  RoadCircleXmarkIconRegular,
  RoadCircleXmarkIconSolid,
  RoadCircleXmarkIconThin,
  RoadLockIconLight,
  RoadLockIconRegular,
  RoadLockIconSolid,
  RoadLockIconThin,
  RoadSpikesIconLight,
  RoadSpikesIconRegular,
  RoadSpikesIconSolid,
  RoadSpikesIconThin,
  RobotIconLight,
  RobotIconRegular,
  RobotIconSolid,
  RobotIconThin,
  RobotAstromechIconLight,
  RobotAstromechIconRegular,
  RobotAstromechIconSolid,
  RobotAstromechIconThin,
  RocketIconLight,
  RocketIconRegular,
  RocketIconSolid,
  RocketIconThin,
  RocketLaunchIconLight,
  RocketLaunchIconRegular,
  RocketLaunchIconSolid,
  RocketLaunchIconThin,
  RocketVerticalIconLight,
  RocketVerticalIconRegular,
  RocketVerticalIconSolid,
  RocketVerticalIconThin,
  RodAsclepiusIconLight,
  RodAsclepiusIconRegular,
  RodAsclepiusIconSolid,
  RodAsclepiusIconThin,
  RollerCoasterIconLight,
  RollerCoasterIconRegular,
  RollerCoasterIconSolid,
  RollerCoasterIconThin,
  RotateIconLight,
  RotateIconRegular,
  RotateIconSolid,
  RotateIconThin,
  RotateBackIconLight,
  RotateBackIconRegular,
  RotateBackIconSolid,
  RotateBackIconThin,
  RotateExclamationIconLight,
  RotateExclamationIconRegular,
  RotateExclamationIconSolid,
  RotateExclamationIconThin,
  RotateReverseIconLight,
  RotateReverseIconRegular,
  RotateReverseIconSolid,
  RotateReverseIconThin,
  RoubleIconLight,
  RoubleIconRegular,
  RoubleIconSolid,
  RoubleIconThin,
  RouteIconLight,
  RouteIconRegular,
  RouteIconSolid,
  RouteIconThin,
  RouteHighwayIconLight,
  RouteHighwayIconRegular,
  RouteHighwayIconSolid,
  RouteHighwayIconThin,
  RouteInterstateIconLight,
  RouteInterstateIconRegular,
  RouteInterstateIconSolid,
  RouteInterstateIconThin,
  RouterIconLight,
  RouterIconRegular,
  RouterIconSolid,
  RouterIconThin,
  RowsIconLight,
  RowsIconRegular,
  RowsIconSolid,
  RowsIconThin,
  Rows3IconLight,
  Rows3IconRegular,
  Rows3IconSolid,
  Rows3IconThin,
  RssSquareIconLight,
  RssSquareIconRegular,
  RssSquareIconSolid,
  RssSquareIconThin,
  RugIconLight,
  RugIconRegular,
  RugIconSolid,
  RugIconThin,
  RugbyBallIconLight,
  RugbyBallIconRegular,
  RugbyBallIconSolid,
  RugbyBallIconThin,
  RulerIconLight,
  RulerIconRegular,
  RulerIconSolid,
  RulerIconThin,
  RulerCombinedIconLight,
  RulerCombinedIconRegular,
  RulerCombinedIconSolid,
  RulerCombinedIconThin,
  RulerHorizontalIconLight,
  RulerHorizontalIconRegular,
  RulerHorizontalIconSolid,
  RulerHorizontalIconThin,
  RulerTriangleIconLight,
  RulerTriangleIconRegular,
  RulerTriangleIconSolid,
  RulerTriangleIconThin,
  RulerVerticalIconLight,
  RulerVerticalIconRegular,
  RulerVerticalIconSolid,
  RulerVerticalIconThin,
  RupeeIconLight,
  RupeeIconRegular,
  RupeeIconSolid,
  RupeeIconThin,
  RupiahSignIconLight,
  RupiahSignIconRegular,
  RupiahSignIconSolid,
  RupiahSignIconThin,
  RvIconLight,
  RvIconRegular,
  RvIconSolid,
  RvIconThin,
} from "../../../icons/static/classic/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RVariants = {
  "light": RIconLight,
  "regular": RIconRegular,
  "solid": RIconSolid,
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
  "light": RabbitIconLight,
  "regular": RabbitIconRegular,
  "solid": RabbitIconSolid,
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
  "light": RabbitFastIconLight,
  "regular": RabbitFastIconRegular,
  "solid": RabbitFastIconSolid,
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
  "light": RaccoonIconLight,
  "regular": RaccoonIconRegular,
  "solid": RaccoonIconSolid,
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
  "light": RacquetIconLight,
  "regular": RacquetIconRegular,
  "solid": RacquetIconSolid,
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
  "light": RadarIconLight,
  "regular": RadarIconRegular,
  "solid": RadarIconSolid,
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
  "light": RadiationIconLight,
  "regular": RadiationIconRegular,
  "solid": RadiationIconSolid,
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
  "light": RadioIconLight,
  "regular": RadioIconRegular,
  "solid": RadioIconSolid,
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
  "light": RadioAltIconLight,
  "regular": RadioAltIconRegular,
  "solid": RadioAltIconSolid,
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
  "light": RainbowIconLight,
  "regular": RainbowIconRegular,
  "solid": RainbowIconSolid,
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
  "light": RainbowHalfIconLight,
  "regular": RainbowHalfIconRegular,
  "solid": RainbowHalfIconSolid,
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
  "light": RaindropsIconLight,
  "regular": RaindropsIconRegular,
  "solid": RaindropsIconSolid,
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
  "light": RamIconLight,
  "regular": RamIconRegular,
  "solid": RamIconSolid,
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
  "light": RampLoadingIconLight,
  "regular": RampLoadingIconRegular,
  "solid": RampLoadingIconSolid,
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
  "light": RandomIconLight,
  "regular": RandomIconRegular,
  "solid": RandomIconSolid,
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
  "light": RankingStarIconLight,
  "regular": RankingStarIconRegular,
  "solid": RankingStarIconSolid,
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
  "light": RaygunIconLight,
  "regular": RaygunIconRegular,
  "solid": RaygunIconSolid,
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
  "light": ReceiptIconLight,
  "regular": ReceiptIconRegular,
  "solid": ReceiptIconSolid,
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
  "light": RecordVinylIconLight,
  "regular": RecordVinylIconRegular,
  "solid": RecordVinylIconSolid,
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
  "solid": RectangleIconSolid,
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
  "light": Rectangle4kIconLight,
  "regular": Rectangle4kIconRegular,
  "solid": Rectangle4kIconSolid,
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
  "light": RectangleApiIconLight,
  "regular": RectangleApiIconRegular,
  "solid": RectangleApiIconSolid,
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
  "light": RectangleBetaIconLight,
  "regular": RectangleBetaIconRegular,
  "solid": RectangleBetaIconSolid,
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
  "light": RectangleCodeIconLight,
  "regular": RectangleCodeIconRegular,
  "solid": RectangleCodeIconSolid,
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
  "light": RectangleHdrIconLight,
  "regular": RectangleHdrIconRegular,
  "solid": RectangleHdrIconSolid,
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
  "light": RectangleHistoryIconLight,
  "regular": RectangleHistoryIconRegular,
  "solid": RectangleHistoryIconSolid,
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
  "light": RectangleHistoryCirclePlusIconLight,
  "regular": RectangleHistoryCirclePlusIconRegular,
  "solid": RectangleHistoryCirclePlusIconSolid,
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
  "light": RectangleHistoryCircleUserIconLight,
  "regular": RectangleHistoryCircleUserIconRegular,
  "solid": RectangleHistoryCircleUserIconSolid,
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
  "light": RectangleIrcIconLight,
  "regular": RectangleIrcIconRegular,
  "solid": RectangleIrcIconSolid,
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
  "light": RectangleMinusIconLight,
  "regular": RectangleMinusIconRegular,
  "solid": RectangleMinusIconSolid,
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
  "light": RectangleNAIconLight,
  "regular": RectangleNAIconRegular,
  "solid": RectangleNAIconSolid,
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
  "light": RectangleNewIconLight,
  "regular": RectangleNewIconRegular,
  "solid": RectangleNewIconSolid,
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
  "light": RectanglePlusIconLight,
  "regular": RectanglePlusIconRegular,
  "solid": RectanglePlusIconSolid,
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
  "solid": RectanglePortraitIconSolid,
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
  "light": RectangleSdIconLight,
  "regular": RectangleSdIconRegular,
  "solid": RectangleSdIconSolid,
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
  "solid": RectangleTallIconSolid,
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
  "light": RectangleTerminalIconLight,
  "regular": RectangleTerminalIconRegular,
  "solid": RectangleTerminalIconSolid,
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
  "light": RectangleTimesIconLight,
  "regular": RectangleTimesIconRegular,
  "solid": RectangleTimesIconSolid,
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
  "light": RectangleVerticalHistoryIconLight,
  "regular": RectangleVerticalHistoryIconRegular,
  "solid": RectangleVerticalHistoryIconSolid,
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
  "light": RectangleVideoOnDemandIconLight,
  "regular": RectangleVideoOnDemandIconRegular,
  "solid": RectangleVideoOnDemandIconSolid,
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
  "solid": RectangleWideIconSolid,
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
  "light": RectanglesMixedIconLight,
  "regular": RectanglesMixedIconRegular,
  "solid": RectanglesMixedIconSolid,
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
  "light": RecycleIconLight,
  "regular": RecycleIconRegular,
  "solid": RecycleIconSolid,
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
  "light": RedoAltIconLight,
  "regular": RedoAltIconRegular,
  "solid": RedoAltIconSolid,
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
  "light": ReelIconLight,
  "regular": ReelIconRegular,
  "solid": ReelIconSolid,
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
  "light": ReflectBothIconLight,
  "regular": ReflectBothIconRegular,
  "solid": ReflectBothIconSolid,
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
  "light": ReflectHorizontalIconLight,
  "regular": ReflectHorizontalIconRegular,
  "solid": ReflectHorizontalIconSolid,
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
  "light": ReflectVerticalIconLight,
  "regular": ReflectVerticalIconRegular,
  "solid": ReflectVerticalIconSolid,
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
  "light": RefrigeratorIconLight,
  "regular": RefrigeratorIconRegular,
  "solid": RefrigeratorIconSolid,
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
  "light": RegisteredIconLight,
  "regular": RegisteredIconRegular,
  "solid": RegisteredIconSolid,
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
  "light": RemoteIconLight,
  "regular": RemoteIconRegular,
  "solid": RemoteIconSolid,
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
  "light": RemoveFormatIconLight,
  "regular": RemoveFormatIconRegular,
  "solid": RemoveFormatIconSolid,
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
  "light": RenminbiSignIconLight,
  "regular": RenminbiSignIconRegular,
  "solid": RenminbiSignIconSolid,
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
  "light": RepeatIconLight,
  "regular": RepeatIconRegular,
  "solid": RepeatIconSolid,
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
  "light": Repeat1IconLight,
  "regular": Repeat1IconRegular,
  "solid": Repeat1IconSolid,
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
  "light": ReplyClockIconLight,
  "regular": ReplyClockIconRegular,
  "solid": ReplyClockIconSolid,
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
  "light": RepublicanIconLight,
  "regular": RepublicanIconRegular,
  "solid": RepublicanIconSolid,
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
  "light": RestroomIconLight,
  "regular": RestroomIconRegular,
  "solid": RestroomIconSolid,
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
  "light": RestroomSimpleIconLight,
  "regular": RestroomSimpleIconRegular,
  "solid": RestroomSimpleIconSolid,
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
  "light": RetweetIconLight,
  "regular": RetweetIconRegular,
  "solid": RetweetIconSolid,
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
  "solid": RhombusIconSolid,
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
  "light": RibbonIconLight,
  "regular": RibbonIconRegular,
  "solid": RibbonIconSolid,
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
  "light": RightFromBracketIconLight,
  "regular": RightFromBracketIconRegular,
  "solid": RightFromBracketIconSolid,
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
  "light": RightFromDottedLineIconLight,
  "regular": RightFromDottedLineIconRegular,
  "solid": RightFromDottedLineIconSolid,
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
  "light": RightLeftLargeIconLight,
  "regular": RightLeftLargeIconRegular,
  "solid": RightLeftLargeIconSolid,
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
  "light": RightLongToLineIconLight,
  "regular": RightLongToLineIconRegular,
  "solid": RightLongToLineIconSolid,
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
  "light": RightToBracketIconLight,
  "regular": RightToBracketIconRegular,
  "solid": RightToBracketIconSolid,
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
  "light": RightToDottedLineIconLight,
  "regular": RightToDottedLineIconRegular,
  "solid": RightToDottedLineIconSolid,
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
  "light": RingIconLight,
  "regular": RingIconRegular,
  "solid": RingIconSolid,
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
  "light": RingDiamondIconLight,
  "regular": RingDiamondIconRegular,
  "solid": RingDiamondIconSolid,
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
  "light": RingsWeddingIconLight,
  "regular": RingsWeddingIconRegular,
  "solid": RingsWeddingIconSolid,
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
  "light": RoadIconLight,
  "regular": RoadIconRegular,
  "solid": RoadIconSolid,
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
  "light": RoadBarrierIconLight,
  "regular": RoadBarrierIconRegular,
  "solid": RoadBarrierIconSolid,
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
  "light": RoadBridgeIconLight,
  "regular": RoadBridgeIconRegular,
  "solid": RoadBridgeIconSolid,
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
  "light": RoadCircleCheckIconLight,
  "regular": RoadCircleCheckIconRegular,
  "solid": RoadCircleCheckIconSolid,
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
  "light": RoadCircleExclamationIconLight,
  "regular": RoadCircleExclamationIconRegular,
  "solid": RoadCircleExclamationIconSolid,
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
  "light": RoadCircleXmarkIconLight,
  "regular": RoadCircleXmarkIconRegular,
  "solid": RoadCircleXmarkIconSolid,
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
  "light": RoadLockIconLight,
  "regular": RoadLockIconRegular,
  "solid": RoadLockIconSolid,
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
  "light": RoadSpikesIconLight,
  "regular": RoadSpikesIconRegular,
  "solid": RoadSpikesIconSolid,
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
  "light": RobotIconLight,
  "regular": RobotIconRegular,
  "solid": RobotIconSolid,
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
  "light": RobotAstromechIconLight,
  "regular": RobotAstromechIconRegular,
  "solid": RobotAstromechIconSolid,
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
  "light": RocketIconLight,
  "regular": RocketIconRegular,
  "solid": RocketIconSolid,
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
  "light": RocketLaunchIconLight,
  "regular": RocketLaunchIconRegular,
  "solid": RocketLaunchIconSolid,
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
  "light": RocketVerticalIconLight,
  "regular": RocketVerticalIconRegular,
  "solid": RocketVerticalIconSolid,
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
  "light": RodAsclepiusIconLight,
  "regular": RodAsclepiusIconRegular,
  "solid": RodAsclepiusIconSolid,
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
  "light": RollerCoasterIconLight,
  "regular": RollerCoasterIconRegular,
  "solid": RollerCoasterIconSolid,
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
  "light": RotateIconLight,
  "regular": RotateIconRegular,
  "solid": RotateIconSolid,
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
  "light": RotateBackIconLight,
  "regular": RotateBackIconRegular,
  "solid": RotateBackIconSolid,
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
  "light": RotateExclamationIconLight,
  "regular": RotateExclamationIconRegular,
  "solid": RotateExclamationIconSolid,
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
  "light": RotateReverseIconLight,
  "regular": RotateReverseIconRegular,
  "solid": RotateReverseIconSolid,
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
  "light": RoubleIconLight,
  "regular": RoubleIconRegular,
  "solid": RoubleIconSolid,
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
  "light": RouteIconLight,
  "regular": RouteIconRegular,
  "solid": RouteIconSolid,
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
  "light": RouteHighwayIconLight,
  "regular": RouteHighwayIconRegular,
  "solid": RouteHighwayIconSolid,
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
  "light": RouteInterstateIconLight,
  "regular": RouteInterstateIconRegular,
  "solid": RouteInterstateIconSolid,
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
  "light": RouterIconLight,
  "regular": RouterIconRegular,
  "solid": RouterIconSolid,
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
  "light": RowsIconLight,
  "regular": RowsIconRegular,
  "solid": RowsIconSolid,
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
  "light": Rows3IconLight,
  "regular": Rows3IconRegular,
  "solid": Rows3IconSolid,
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
  "light": RssSquareIconLight,
  "regular": RssSquareIconRegular,
  "solid": RssSquareIconSolid,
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
  "light": RugIconLight,
  "regular": RugIconRegular,
  "solid": RugIconSolid,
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
  "light": RugbyBallIconLight,
  "regular": RugbyBallIconRegular,
  "solid": RugbyBallIconSolid,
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
  "light": RulerIconLight,
  "regular": RulerIconRegular,
  "solid": RulerIconSolid,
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
  "light": RulerCombinedIconLight,
  "regular": RulerCombinedIconRegular,
  "solid": RulerCombinedIconSolid,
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
  "light": RulerHorizontalIconLight,
  "regular": RulerHorizontalIconRegular,
  "solid": RulerHorizontalIconSolid,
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
  "light": RulerTriangleIconLight,
  "regular": RulerTriangleIconRegular,
  "solid": RulerTriangleIconSolid,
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
  "light": RulerVerticalIconLight,
  "regular": RulerVerticalIconRegular,
  "solid": RulerVerticalIconSolid,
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
  "light": RupeeIconLight,
  "regular": RupeeIconRegular,
  "solid": RupeeIconSolid,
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
  "light": RupiahSignIconLight,
  "regular": RupiahSignIconRegular,
  "solid": RupiahSignIconSolid,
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
  "light": RvIconLight,
  "regular": RvIconRegular,
  "solid": RvIconSolid,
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

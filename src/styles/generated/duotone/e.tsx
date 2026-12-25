import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EIconLight,
  EIconRegular,
  EIconThin,
  EarIconDefault,
  EarIconLight,
  EarIconRegular,
  EarIconThin,
  EarCircleCheckmarkIconDefault,
  EarCircleCheckmarkIconLight,
  EarCircleCheckmarkIconRegular,
  EarCircleCheckmarkIconThin,
  EarMuffsIconDefault,
  EarMuffsIconLight,
  EarMuffsIconRegular,
  EarMuffsIconThin,
  EarTriangleExclamationIconDefault,
  EarTriangleExclamationIconLight,
  EarTriangleExclamationIconRegular,
  EarTriangleExclamationIconThin,
  EarWaveformIconDefault,
  EarWaveformIconLight,
  EarWaveformIconRegular,
  EarWaveformIconThin,
  EarthIconDefault,
  EarthIconLight,
  EarthIconRegular,
  EarthIconThin,
  EarthAfricaIconDefault,
  EarthAfricaIconLight,
  EarthAfricaIconRegular,
  EarthAfricaIconThin,
  EarthAsiaIconDefault,
  EarthAsiaIconLight,
  EarthAsiaIconRegular,
  EarthAsiaIconThin,
  EarthEuropeIconDefault,
  EarthEuropeIconLight,
  EarthEuropeIconRegular,
  EarthEuropeIconThin,
  EarthOceaniaIconDefault,
  EarthOceaniaIconLight,
  EarthOceaniaIconRegular,
  EarthOceaniaIconThin,
  EclipseIconDefault,
  EclipseIconLight,
  EclipseIconRegular,
  EclipseIconThin,
  EclipseAltIconDefault,
  EclipseAltIconLight,
  EclipseAltIconRegular,
  EclipseAltIconThin,
  EditIconDefault,
  EditIconLight,
  EditIconRegular,
  EditIconThin,
  EggIconDefault,
  EggIconLight,
  EggIconRegular,
  EggIconThin,
  EggFriedIconDefault,
  EggFriedIconLight,
  EggFriedIconRegular,
  EggFriedIconThin,
  EggplantIconDefault,
  EggplantIconLight,
  EggplantIconRegular,
  EggplantIconThin,
  EjectIconDefault,
  EjectIconLight,
  EjectIconRegular,
  EjectIconThin,
  ElephantIconDefault,
  ElephantIconLight,
  ElephantIconRegular,
  ElephantIconThin,
  ElevatorIconDefault,
  ElevatorIconLight,
  ElevatorIconRegular,
  ElevatorIconThin,
  EllipsisIconDefault,
  EllipsisIconLight,
  EllipsisIconRegular,
  EllipsisIconThin,
  EllipsisHAltIconDefault,
  EllipsisHAltIconLight,
  EllipsisHAltIconRegular,
  EllipsisHAltIconThin,
  EllipsisStrokeVerticalIconDefault,
  EllipsisStrokeVerticalIconLight,
  EllipsisStrokeVerticalIconRegular,
  EllipsisStrokeVerticalIconThin,
  EllipsisVIconDefault,
  EllipsisVIconLight,
  EllipsisVIconRegular,
  EllipsisVIconThin,
  EmptySetIconDefault,
  EmptySetIconLight,
  EmptySetIconRegular,
  EmptySetIconThin,
  EngineIconDefault,
  EngineIconLight,
  EngineIconRegular,
  EngineIconThin,
  EngineExclamationIconDefault,
  EngineExclamationIconLight,
  EngineExclamationIconRegular,
  EngineExclamationIconThin,
  EnvelopeIconDefault,
  EnvelopeIconLight,
  EnvelopeIconRegular,
  EnvelopeIconThin,
  EnvelopeBadgeIconDefault,
  EnvelopeBadgeIconLight,
  EnvelopeBadgeIconRegular,
  EnvelopeBadgeIconThin,
  EnvelopeCertificateIconDefault,
  EnvelopeCertificateIconLight,
  EnvelopeCertificateIconRegular,
  EnvelopeCertificateIconThin,
  EnvelopeCircleCheckIconDefault,
  EnvelopeCircleCheckIconLight,
  EnvelopeCircleCheckIconRegular,
  EnvelopeCircleCheckIconThin,
  EnvelopeCircleUserIconDefault,
  EnvelopeCircleUserIconLight,
  EnvelopeCircleUserIconRegular,
  EnvelopeCircleUserIconThin,
  EnvelopeHeartIconDefault,
  EnvelopeHeartIconLight,
  EnvelopeHeartIconRegular,
  EnvelopeHeartIconThin,
  EnvelopeOpenIconDefault,
  EnvelopeOpenIconLight,
  EnvelopeOpenIconRegular,
  EnvelopeOpenIconThin,
  EnvelopeOpenDollarIconDefault,
  EnvelopeOpenDollarIconLight,
  EnvelopeOpenDollarIconRegular,
  EnvelopeOpenDollarIconThin,
  EnvelopeOpenTextIconDefault,
  EnvelopeOpenTextIconLight,
  EnvelopeOpenTextIconRegular,
  EnvelopeOpenTextIconThin,
  EnvelopeSquareIconDefault,
  EnvelopeSquareIconLight,
  EnvelopeSquareIconRegular,
  EnvelopeSquareIconThin,
  EnvelopesIconDefault,
  EnvelopesIconLight,
  EnvelopesIconRegular,
  EnvelopesIconThin,
  EnvelopesBulkIconDefault,
  EnvelopesBulkIconLight,
  EnvelopesBulkIconRegular,
  EnvelopesBulkIconThin,
  EqualsIconLight,
  EqualsIconRegular,
  EqualsIconThin,
  EraserIconDefault,
  EraserIconLight,
  EraserIconRegular,
  EraserIconThin,
  EscalatorIconDefault,
  EscalatorIconLight,
  EscalatorIconRegular,
  EscalatorIconThin,
  EthernetIconDefault,
  EthernetIconLight,
  EthernetIconRegular,
  EthernetIconThin,
  EurIconDefault,
  EurIconLight,
  EurIconRegular,
  EurIconThin,
  EurozoneSignIconDefault,
  EurozoneSignIconLight,
  EurozoneSignIconRegular,
  EurozoneSignIconThin,
  ExcavatorIconDefault,
  ExcavatorIconLight,
  ExcavatorIconRegular,
  ExcavatorIconThin,
  ExchangeAltIconDefault,
  ExchangeAltIconLight,
  ExchangeAltIconRegular,
  ExchangeAltIconThin,
  ExclamationIconDefault,
  ExclamationIconLight,
  ExclamationIconRegular,
  ExclamationIconThin,
  ExclamationSquareIconDefault,
  ExclamationSquareIconLight,
  ExclamationSquareIconRegular,
  ExclamationSquareIconThin,
  ExclamationTriangleIconDefault,
  ExclamationTriangleIconLight,
  ExclamationTriangleIconRegular,
  ExclamationTriangleIconThin,
  ExpandIconDefault,
  ExpandIconLight,
  ExpandIconRegular,
  ExpandIconThin,
  ExpandAltIconDefault,
  ExpandAltIconLight,
  ExpandAltIconRegular,
  ExpandAltIconThin,
  ExpandArrowsAltIconDefault,
  ExpandArrowsAltIconLight,
  ExpandArrowsAltIconRegular,
  ExpandArrowsAltIconThin,
  ExpandWideIconDefault,
  ExpandWideIconLight,
  ExpandWideIconRegular,
  ExpandWideIconThin,
  ExplodingHeadIconDefault,
  ExplodingHeadIconLight,
  ExplodingHeadIconRegular,
  ExplodingHeadIconThin,
  ExplosionIconDefault,
  ExplosionIconLight,
  ExplosionIconRegular,
  ExplosionIconThin,
  ExternalLinkAltIconDefault,
  ExternalLinkAltIconLight,
  ExternalLinkAltIconRegular,
  ExternalLinkAltIconThin,
  ExternalLinkSquareIconDefault,
  ExternalLinkSquareIconLight,
  ExternalLinkSquareIconRegular,
  ExternalLinkSquareIconThin,
  ExternalLinkSquareAltIconDefault,
  ExternalLinkSquareAltIconLight,
  ExternalLinkSquareAltIconRegular,
  ExternalLinkSquareAltIconThin,
  EyeIconDefault,
  EyeIconLight,
  EyeIconRegular,
  EyeIconThin,
  EyeClosedIconDefault,
  EyeClosedIconLight,
  EyeClosedIconRegular,
  EyeClosedIconThin,
  EyeDropperIconDefault,
  EyeDropperIconLight,
  EyeDropperIconRegular,
  EyeDropperIconThin,
  EyeDropperFullIconDefault,
  EyeDropperFullIconLight,
  EyeDropperFullIconRegular,
  EyeDropperFullIconThin,
  EyeDropperHalfIconDefault,
  EyeDropperHalfIconLight,
  EyeDropperHalfIconRegular,
  EyeDropperHalfIconThin,
  EyeEvilIconDefault,
  EyeEvilIconLight,
  EyeEvilIconRegular,
  EyeEvilIconThin,
  EyeLowVisionIconDefault,
  EyeLowVisionIconLight,
  EyeLowVisionIconRegular,
  EyeLowVisionIconThin,
  EyeSlashIconDefault,
  EyeSlashIconLight,
  EyeSlashIconRegular,
  EyeSlashIconThin,
  EyesIconDefault,
  EyesIconLight,
  EyesIconRegular,
  EyesIconThin,
} from "../../../icons/static/duotone/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EVariants = {
  "light": EIconLight,
  "regular": EIconRegular,
  "thin": EIconThin,
};

export const EIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EVariants[variant as keyof typeof EVariants]
      ?? EVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EIcon instead. */
export { EIcon as E };

const EarVariants = {
  "default": EarIconDefault,
  "light": EarIconLight,
  "regular": EarIconRegular,
  "thin": EarIconThin,
};

export const EarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarVariants[variant as keyof typeof EarVariants]
      ?? EarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarIcon instead. */
export { EarIcon as Ear };

const EarCircleCheckmarkVariants = {
  "default": EarCircleCheckmarkIconDefault,
  "light": EarCircleCheckmarkIconLight,
  "regular": EarCircleCheckmarkIconRegular,
  "thin": EarCircleCheckmarkIconThin,
};

export const EarCircleCheckmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarCircleCheckmarkVariants[variant as keyof typeof EarCircleCheckmarkVariants]
      ?? EarCircleCheckmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarCircleCheckmarkIcon instead. */
export { EarCircleCheckmarkIcon as EarCircleCheckmark };

const EarMuffsVariants = {
  "default": EarMuffsIconDefault,
  "light": EarMuffsIconLight,
  "regular": EarMuffsIconRegular,
  "thin": EarMuffsIconThin,
};

export const EarMuffsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarMuffsVariants[variant as keyof typeof EarMuffsVariants]
      ?? EarMuffsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarMuffsIcon instead. */
export { EarMuffsIcon as EarMuffs };

const EarTriangleExclamationVariants = {
  "default": EarTriangleExclamationIconDefault,
  "light": EarTriangleExclamationIconLight,
  "regular": EarTriangleExclamationIconRegular,
  "thin": EarTriangleExclamationIconThin,
};

export const EarTriangleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarTriangleExclamationVariants[variant as keyof typeof EarTriangleExclamationVariants]
      ?? EarTriangleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarTriangleExclamationIcon instead. */
export { EarTriangleExclamationIcon as EarTriangleExclamation };

const EarWaveformVariants = {
  "default": EarWaveformIconDefault,
  "light": EarWaveformIconLight,
  "regular": EarWaveformIconRegular,
  "thin": EarWaveformIconThin,
};

export const EarWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarWaveformVariants[variant as keyof typeof EarWaveformVariants]
      ?? EarWaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarWaveformIcon instead. */
export { EarWaveformIcon as EarWaveform };

const EarthVariants = {
  "default": EarthIconDefault,
  "light": EarthIconLight,
  "regular": EarthIconRegular,
  "thin": EarthIconThin,
};

export const EarthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarthVariants[variant as keyof typeof EarthVariants]
      ?? EarthVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarthIcon instead. */
export { EarthIcon as Earth };

const EarthAfricaVariants = {
  "default": EarthAfricaIconDefault,
  "light": EarthAfricaIconLight,
  "regular": EarthAfricaIconRegular,
  "thin": EarthAfricaIconThin,
};

export const EarthAfricaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarthAfricaVariants[variant as keyof typeof EarthAfricaVariants]
      ?? EarthAfricaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarthAfricaIcon instead. */
export { EarthAfricaIcon as EarthAfrica };

const EarthAsiaVariants = {
  "default": EarthAsiaIconDefault,
  "light": EarthAsiaIconLight,
  "regular": EarthAsiaIconRegular,
  "thin": EarthAsiaIconThin,
};

export const EarthAsiaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarthAsiaVariants[variant as keyof typeof EarthAsiaVariants]
      ?? EarthAsiaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarthAsiaIcon instead. */
export { EarthAsiaIcon as EarthAsia };

const EarthEuropeVariants = {
  "default": EarthEuropeIconDefault,
  "light": EarthEuropeIconLight,
  "regular": EarthEuropeIconRegular,
  "thin": EarthEuropeIconThin,
};

export const EarthEuropeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarthEuropeVariants[variant as keyof typeof EarthEuropeVariants]
      ?? EarthEuropeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarthEuropeIcon instead. */
export { EarthEuropeIcon as EarthEurope };

const EarthOceaniaVariants = {
  "default": EarthOceaniaIconDefault,
  "light": EarthOceaniaIconLight,
  "regular": EarthOceaniaIconRegular,
  "thin": EarthOceaniaIconThin,
};

export const EarthOceaniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EarthOceaniaVariants[variant as keyof typeof EarthOceaniaVariants]
      ?? EarthOceaniaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EarthOceaniaIcon instead. */
export { EarthOceaniaIcon as EarthOceania };

const EclipseVariants = {
  "default": EclipseIconDefault,
  "light": EclipseIconLight,
  "regular": EclipseIconRegular,
  "thin": EclipseIconThin,
};

export const EclipseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EclipseVariants[variant as keyof typeof EclipseVariants]
      ?? EclipseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EclipseIcon instead. */
export { EclipseIcon as Eclipse };

const EclipseAltVariants = {
  "default": EclipseAltIconDefault,
  "light": EclipseAltIconLight,
  "regular": EclipseAltIconRegular,
  "thin": EclipseAltIconThin,
};

export const EclipseAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EclipseAltVariants[variant as keyof typeof EclipseAltVariants]
      ?? EclipseAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EclipseAltIcon instead. */
export { EclipseAltIcon as EclipseAlt };

const EditVariants = {
  "default": EditIconDefault,
  "light": EditIconLight,
  "regular": EditIconRegular,
  "thin": EditIconThin,
};

export const EditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EditVariants[variant as keyof typeof EditVariants]
      ?? EditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EditIcon instead. */
export { EditIcon as Edit };

const EggVariants = {
  "default": EggIconDefault,
  "light": EggIconLight,
  "regular": EggIconRegular,
  "thin": EggIconThin,
};

export const EggIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EggVariants[variant as keyof typeof EggVariants]
      ?? EggVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EggIcon instead. */
export { EggIcon as Egg };

const EggFriedVariants = {
  "default": EggFriedIconDefault,
  "light": EggFriedIconLight,
  "regular": EggFriedIconRegular,
  "thin": EggFriedIconThin,
};

export const EggFriedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EggFriedVariants[variant as keyof typeof EggFriedVariants]
      ?? EggFriedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EggFriedIcon instead. */
export { EggFriedIcon as EggFried };

const EggplantVariants = {
  "default": EggplantIconDefault,
  "light": EggplantIconLight,
  "regular": EggplantIconRegular,
  "thin": EggplantIconThin,
};

export const EggplantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EggplantVariants[variant as keyof typeof EggplantVariants]
      ?? EggplantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EggplantIcon instead. */
export { EggplantIcon as Eggplant };

const EjectVariants = {
  "default": EjectIconDefault,
  "light": EjectIconLight,
  "regular": EjectIconRegular,
  "thin": EjectIconThin,
};

export const EjectIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EjectVariants[variant as keyof typeof EjectVariants]
      ?? EjectVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EjectIcon instead. */
export { EjectIcon as Eject };

const ElephantVariants = {
  "default": ElephantIconDefault,
  "light": ElephantIconLight,
  "regular": ElephantIconRegular,
  "thin": ElephantIconThin,
};

export const ElephantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ElephantVariants[variant as keyof typeof ElephantVariants]
      ?? ElephantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ElephantIcon instead. */
export { ElephantIcon as Elephant };

const ElevatorVariants = {
  "default": ElevatorIconDefault,
  "light": ElevatorIconLight,
  "regular": ElevatorIconRegular,
  "thin": ElevatorIconThin,
};

export const ElevatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ElevatorVariants[variant as keyof typeof ElevatorVariants]
      ?? ElevatorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ElevatorIcon instead. */
export { ElevatorIcon as Elevator };

const EllipsisVariants = {
  "default": EllipsisIconDefault,
  "light": EllipsisIconLight,
  "regular": EllipsisIconRegular,
  "thin": EllipsisIconThin,
};

export const EllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisVariants[variant as keyof typeof EllipsisVariants]
      ?? EllipsisVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisIcon instead. */
export { EllipsisIcon as Ellipsis };

const EllipsisHAltVariants = {
  "default": EllipsisHAltIconDefault,
  "light": EllipsisHAltIconLight,
  "regular": EllipsisHAltIconRegular,
  "thin": EllipsisHAltIconThin,
};

export const EllipsisHAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisHAltVariants[variant as keyof typeof EllipsisHAltVariants]
      ?? EllipsisHAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisHAltIcon instead. */
export { EllipsisHAltIcon as EllipsisHAlt };

const EllipsisStrokeVerticalVariants = {
  "default": EllipsisStrokeVerticalIconDefault,
  "light": EllipsisStrokeVerticalIconLight,
  "regular": EllipsisStrokeVerticalIconRegular,
  "thin": EllipsisStrokeVerticalIconThin,
};

export const EllipsisStrokeVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisStrokeVerticalVariants[variant as keyof typeof EllipsisStrokeVerticalVariants]
      ?? EllipsisStrokeVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisStrokeVerticalIcon instead. */
export { EllipsisStrokeVerticalIcon as EllipsisStrokeVertical };

const EllipsisVVariants = {
  "default": EllipsisVIconDefault,
  "light": EllipsisVIconLight,
  "regular": EllipsisVIconRegular,
  "thin": EllipsisVIconThin,
};

export const EllipsisVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisVVariants[variant as keyof typeof EllipsisVVariants]
      ?? EllipsisVVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisVIcon instead. */
export { EllipsisVIcon as EllipsisV };

const EmptySetVariants = {
  "default": EmptySetIconDefault,
  "light": EmptySetIconLight,
  "regular": EmptySetIconRegular,
  "thin": EmptySetIconThin,
};

export const EmptySetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EmptySetVariants[variant as keyof typeof EmptySetVariants]
      ?? EmptySetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EmptySetIcon instead. */
export { EmptySetIcon as EmptySet };

const EngineVariants = {
  "default": EngineIconDefault,
  "light": EngineIconLight,
  "regular": EngineIconRegular,
  "thin": EngineIconThin,
};

export const EngineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EngineVariants[variant as keyof typeof EngineVariants]
      ?? EngineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EngineIcon instead. */
export { EngineIcon as Engine };

const EngineExclamationVariants = {
  "default": EngineExclamationIconDefault,
  "light": EngineExclamationIconLight,
  "regular": EngineExclamationIconRegular,
  "thin": EngineExclamationIconThin,
};

export const EngineExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EngineExclamationVariants[variant as keyof typeof EngineExclamationVariants]
      ?? EngineExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EngineExclamationIcon instead. */
export { EngineExclamationIcon as EngineExclamation };

const EnvelopeVariants = {
  "default": EnvelopeIconDefault,
  "light": EnvelopeIconLight,
  "regular": EnvelopeIconRegular,
  "thin": EnvelopeIconThin,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EnvelopeBadgeVariants = {
  "default": EnvelopeBadgeIconDefault,
  "light": EnvelopeBadgeIconLight,
  "regular": EnvelopeBadgeIconRegular,
  "thin": EnvelopeBadgeIconThin,
};

export const EnvelopeBadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeBadgeVariants[variant as keyof typeof EnvelopeBadgeVariants]
      ?? EnvelopeBadgeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeBadgeIcon instead. */
export { EnvelopeBadgeIcon as EnvelopeBadge };

const EnvelopeCertificateVariants = {
  "default": EnvelopeCertificateIconDefault,
  "light": EnvelopeCertificateIconLight,
  "regular": EnvelopeCertificateIconRegular,
  "thin": EnvelopeCertificateIconThin,
};

export const EnvelopeCertificateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeCertificateVariants[variant as keyof typeof EnvelopeCertificateVariants]
      ?? EnvelopeCertificateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeCertificateIcon instead. */
export { EnvelopeCertificateIcon as EnvelopeCertificate };

const EnvelopeCircleCheckVariants = {
  "default": EnvelopeCircleCheckIconDefault,
  "light": EnvelopeCircleCheckIconLight,
  "regular": EnvelopeCircleCheckIconRegular,
  "thin": EnvelopeCircleCheckIconThin,
};

export const EnvelopeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeCircleCheckVariants[variant as keyof typeof EnvelopeCircleCheckVariants]
      ?? EnvelopeCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeCircleCheckIcon instead. */
export { EnvelopeCircleCheckIcon as EnvelopeCircleCheck };

const EnvelopeCircleUserVariants = {
  "default": EnvelopeCircleUserIconDefault,
  "light": EnvelopeCircleUserIconLight,
  "regular": EnvelopeCircleUserIconRegular,
  "thin": EnvelopeCircleUserIconThin,
};

export const EnvelopeCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeCircleUserVariants[variant as keyof typeof EnvelopeCircleUserVariants]
      ?? EnvelopeCircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeCircleUserIcon instead. */
export { EnvelopeCircleUserIcon as EnvelopeCircleUser };

const EnvelopeHeartVariants = {
  "default": EnvelopeHeartIconDefault,
  "light": EnvelopeHeartIconLight,
  "regular": EnvelopeHeartIconRegular,
  "thin": EnvelopeHeartIconThin,
};

export const EnvelopeHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeHeartVariants[variant as keyof typeof EnvelopeHeartVariants]
      ?? EnvelopeHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeHeartIcon instead. */
export { EnvelopeHeartIcon as EnvelopeHeart };

const EnvelopeOpenVariants = {
  "default": EnvelopeOpenIconDefault,
  "light": EnvelopeOpenIconLight,
  "regular": EnvelopeOpenIconRegular,
  "thin": EnvelopeOpenIconThin,
};

export const EnvelopeOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeOpenVariants[variant as keyof typeof EnvelopeOpenVariants]
      ?? EnvelopeOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeOpenIcon instead. */
export { EnvelopeOpenIcon as EnvelopeOpen };

const EnvelopeOpenDollarVariants = {
  "default": EnvelopeOpenDollarIconDefault,
  "light": EnvelopeOpenDollarIconLight,
  "regular": EnvelopeOpenDollarIconRegular,
  "thin": EnvelopeOpenDollarIconThin,
};

export const EnvelopeOpenDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeOpenDollarVariants[variant as keyof typeof EnvelopeOpenDollarVariants]
      ?? EnvelopeOpenDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeOpenDollarIcon instead. */
export { EnvelopeOpenDollarIcon as EnvelopeOpenDollar };

const EnvelopeOpenTextVariants = {
  "default": EnvelopeOpenTextIconDefault,
  "light": EnvelopeOpenTextIconLight,
  "regular": EnvelopeOpenTextIconRegular,
  "thin": EnvelopeOpenTextIconThin,
};

export const EnvelopeOpenTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeOpenTextVariants[variant as keyof typeof EnvelopeOpenTextVariants]
      ?? EnvelopeOpenTextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeOpenTextIcon instead. */
export { EnvelopeOpenTextIcon as EnvelopeOpenText };

const EnvelopeSquareVariants = {
  "default": EnvelopeSquareIconDefault,
  "light": EnvelopeSquareIconLight,
  "regular": EnvelopeSquareIconRegular,
  "thin": EnvelopeSquareIconThin,
};

export const EnvelopeSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeSquareVariants[variant as keyof typeof EnvelopeSquareVariants]
      ?? EnvelopeSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeSquareIcon instead. */
export { EnvelopeSquareIcon as EnvelopeSquare };

const EnvelopesVariants = {
  "default": EnvelopesIconDefault,
  "light": EnvelopesIconLight,
  "regular": EnvelopesIconRegular,
  "thin": EnvelopesIconThin,
};

export const EnvelopesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopesVariants[variant as keyof typeof EnvelopesVariants]
      ?? EnvelopesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopesIcon instead. */
export { EnvelopesIcon as Envelopes };

const EnvelopesBulkVariants = {
  "default": EnvelopesBulkIconDefault,
  "light": EnvelopesBulkIconLight,
  "regular": EnvelopesBulkIconRegular,
  "thin": EnvelopesBulkIconThin,
};

export const EnvelopesBulkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopesBulkVariants[variant as keyof typeof EnvelopesBulkVariants]
      ?? EnvelopesBulkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopesBulkIcon instead. */
export { EnvelopesBulkIcon as EnvelopesBulk };

const EqualsVariants = {
  "light": EqualsIconLight,
  "regular": EqualsIconRegular,
  "thin": EqualsIconThin,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const EraserVariants = {
  "default": EraserIconDefault,
  "light": EraserIconLight,
  "regular": EraserIconRegular,
  "thin": EraserIconThin,
};

export const EraserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EraserVariants[variant as keyof typeof EraserVariants]
      ?? EraserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EraserIcon instead. */
export { EraserIcon as Eraser };

const EscalatorVariants = {
  "default": EscalatorIconDefault,
  "light": EscalatorIconLight,
  "regular": EscalatorIconRegular,
  "thin": EscalatorIconThin,
};

export const EscalatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EscalatorVariants[variant as keyof typeof EscalatorVariants]
      ?? EscalatorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EscalatorIcon instead. */
export { EscalatorIcon as Escalator };

const EthernetVariants = {
  "default": EthernetIconDefault,
  "light": EthernetIconLight,
  "regular": EthernetIconRegular,
  "thin": EthernetIconThin,
};

export const EthernetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EthernetVariants[variant as keyof typeof EthernetVariants]
      ?? EthernetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EthernetIcon instead. */
export { EthernetIcon as Ethernet };

const EurVariants = {
  "default": EurIconDefault,
  "light": EurIconLight,
  "regular": EurIconRegular,
  "thin": EurIconThin,
};

export const EurIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EurVariants[variant as keyof typeof EurVariants]
      ?? EurVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EurIcon instead. */
export { EurIcon as Eur };

const EurozoneSignVariants = {
  "default": EurozoneSignIconDefault,
  "light": EurozoneSignIconLight,
  "regular": EurozoneSignIconRegular,
  "thin": EurozoneSignIconThin,
};

export const EurozoneSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EurozoneSignVariants[variant as keyof typeof EurozoneSignVariants]
      ?? EurozoneSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EurozoneSignIcon instead. */
export { EurozoneSignIcon as EurozoneSign };

const ExcavatorVariants = {
  "default": ExcavatorIconDefault,
  "light": ExcavatorIconLight,
  "regular": ExcavatorIconRegular,
  "thin": ExcavatorIconThin,
};

export const ExcavatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExcavatorVariants[variant as keyof typeof ExcavatorVariants]
      ?? ExcavatorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExcavatorIcon instead. */
export { ExcavatorIcon as Excavator };

const ExchangeAltVariants = {
  "default": ExchangeAltIconDefault,
  "light": ExchangeAltIconLight,
  "regular": ExchangeAltIconRegular,
  "thin": ExchangeAltIconThin,
};

export const ExchangeAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExchangeAltVariants[variant as keyof typeof ExchangeAltVariants]
      ?? ExchangeAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExchangeAltIcon instead. */
export { ExchangeAltIcon as ExchangeAlt };

const ExclamationVariants = {
  "default": ExclamationIconDefault,
  "light": ExclamationIconLight,
  "regular": ExclamationIconRegular,
  "thin": ExclamationIconThin,
};

export const ExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationVariants[variant as keyof typeof ExclamationVariants]
      ?? ExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationIcon instead. */
export { ExclamationIcon as Exclamation };

const ExclamationSquareVariants = {
  "default": ExclamationSquareIconDefault,
  "light": ExclamationSquareIconLight,
  "regular": ExclamationSquareIconRegular,
  "thin": ExclamationSquareIconThin,
};

export const ExclamationSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationSquareVariants[variant as keyof typeof ExclamationSquareVariants]
      ?? ExclamationSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationSquareIcon instead. */
export { ExclamationSquareIcon as ExclamationSquare };

const ExclamationTriangleVariants = {
  "default": ExclamationTriangleIconDefault,
  "light": ExclamationTriangleIconLight,
  "regular": ExclamationTriangleIconRegular,
  "thin": ExclamationTriangleIconThin,
};

export const ExclamationTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationTriangleVariants[variant as keyof typeof ExclamationTriangleVariants]
      ?? ExclamationTriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationTriangleIcon instead. */
export { ExclamationTriangleIcon as ExclamationTriangle };

const ExpandVariants = {
  "default": ExpandIconDefault,
  "light": ExpandIconLight,
  "regular": ExpandIconRegular,
  "thin": ExpandIconThin,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const ExpandAltVariants = {
  "default": ExpandAltIconDefault,
  "light": ExpandAltIconLight,
  "regular": ExpandAltIconRegular,
  "thin": ExpandAltIconThin,
};

export const ExpandAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandAltVariants[variant as keyof typeof ExpandAltVariants]
      ?? ExpandAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandAltIcon instead. */
export { ExpandAltIcon as ExpandAlt };

const ExpandArrowsAltVariants = {
  "default": ExpandArrowsAltIconDefault,
  "light": ExpandArrowsAltIconLight,
  "regular": ExpandArrowsAltIconRegular,
  "thin": ExpandArrowsAltIconThin,
};

export const ExpandArrowsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandArrowsAltVariants[variant as keyof typeof ExpandArrowsAltVariants]
      ?? ExpandArrowsAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandArrowsAltIcon instead. */
export { ExpandArrowsAltIcon as ExpandArrowsAlt };

const ExpandWideVariants = {
  "default": ExpandWideIconDefault,
  "light": ExpandWideIconLight,
  "regular": ExpandWideIconRegular,
  "thin": ExpandWideIconThin,
};

export const ExpandWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandWideVariants[variant as keyof typeof ExpandWideVariants]
      ?? ExpandWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandWideIcon instead. */
export { ExpandWideIcon as ExpandWide };

const ExplodingHeadVariants = {
  "default": ExplodingHeadIconDefault,
  "light": ExplodingHeadIconLight,
  "regular": ExplodingHeadIconRegular,
  "thin": ExplodingHeadIconThin,
};

export const ExplodingHeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExplodingHeadVariants[variant as keyof typeof ExplodingHeadVariants]
      ?? ExplodingHeadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExplodingHeadIcon instead. */
export { ExplodingHeadIcon as ExplodingHead };

const ExplosionVariants = {
  "default": ExplosionIconDefault,
  "light": ExplosionIconLight,
  "regular": ExplosionIconRegular,
  "thin": ExplosionIconThin,
};

export const ExplosionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExplosionVariants[variant as keyof typeof ExplosionVariants]
      ?? ExplosionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExplosionIcon instead. */
export { ExplosionIcon as Explosion };

const ExternalLinkAltVariants = {
  "default": ExternalLinkAltIconDefault,
  "light": ExternalLinkAltIconLight,
  "regular": ExternalLinkAltIconRegular,
  "thin": ExternalLinkAltIconThin,
};

export const ExternalLinkAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExternalLinkAltVariants[variant as keyof typeof ExternalLinkAltVariants]
      ?? ExternalLinkAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExternalLinkAltIcon instead. */
export { ExternalLinkAltIcon as ExternalLinkAlt };

const ExternalLinkSquareVariants = {
  "default": ExternalLinkSquareIconDefault,
  "light": ExternalLinkSquareIconLight,
  "regular": ExternalLinkSquareIconRegular,
  "thin": ExternalLinkSquareIconThin,
};

export const ExternalLinkSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExternalLinkSquareVariants[variant as keyof typeof ExternalLinkSquareVariants]
      ?? ExternalLinkSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExternalLinkSquareIcon instead. */
export { ExternalLinkSquareIcon as ExternalLinkSquare };

const ExternalLinkSquareAltVariants = {
  "default": ExternalLinkSquareAltIconDefault,
  "light": ExternalLinkSquareAltIconLight,
  "regular": ExternalLinkSquareAltIconRegular,
  "thin": ExternalLinkSquareAltIconThin,
};

export const ExternalLinkSquareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExternalLinkSquareAltVariants[variant as keyof typeof ExternalLinkSquareAltVariants]
      ?? ExternalLinkSquareAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExternalLinkSquareAltIcon instead. */
export { ExternalLinkSquareAltIcon as ExternalLinkSquareAlt };

const EyeVariants = {
  "default": EyeIconDefault,
  "light": EyeIconLight,
  "regular": EyeIconRegular,
  "thin": EyeIconThin,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeClosedVariants = {
  "default": EyeClosedIconDefault,
  "light": EyeClosedIconLight,
  "regular": EyeClosedIconRegular,
  "thin": EyeClosedIconThin,
};

export const EyeClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeClosedVariants[variant as keyof typeof EyeClosedVariants]
      ?? EyeClosedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeClosedIcon instead. */
export { EyeClosedIcon as EyeClosed };

const EyeDropperVariants = {
  "default": EyeDropperIconDefault,
  "light": EyeDropperIconLight,
  "regular": EyeDropperIconRegular,
  "thin": EyeDropperIconThin,
};

export const EyeDropperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeDropperVariants[variant as keyof typeof EyeDropperVariants]
      ?? EyeDropperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeDropperIcon instead. */
export { EyeDropperIcon as EyeDropper };

const EyeDropperFullVariants = {
  "default": EyeDropperFullIconDefault,
  "light": EyeDropperFullIconLight,
  "regular": EyeDropperFullIconRegular,
  "thin": EyeDropperFullIconThin,
};

export const EyeDropperFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeDropperFullVariants[variant as keyof typeof EyeDropperFullVariants]
      ?? EyeDropperFullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeDropperFullIcon instead. */
export { EyeDropperFullIcon as EyeDropperFull };

const EyeDropperHalfVariants = {
  "default": EyeDropperHalfIconDefault,
  "light": EyeDropperHalfIconLight,
  "regular": EyeDropperHalfIconRegular,
  "thin": EyeDropperHalfIconThin,
};

export const EyeDropperHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeDropperHalfVariants[variant as keyof typeof EyeDropperHalfVariants]
      ?? EyeDropperHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeDropperHalfIcon instead. */
export { EyeDropperHalfIcon as EyeDropperHalf };

const EyeEvilVariants = {
  "default": EyeEvilIconDefault,
  "light": EyeEvilIconLight,
  "regular": EyeEvilIconRegular,
  "thin": EyeEvilIconThin,
};

export const EyeEvilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeEvilVariants[variant as keyof typeof EyeEvilVariants]
      ?? EyeEvilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeEvilIcon instead. */
export { EyeEvilIcon as EyeEvil };

const EyeLowVisionVariants = {
  "default": EyeLowVisionIconDefault,
  "light": EyeLowVisionIconLight,
  "regular": EyeLowVisionIconRegular,
  "thin": EyeLowVisionIconThin,
};

export const EyeLowVisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeLowVisionVariants[variant as keyof typeof EyeLowVisionVariants]
      ?? EyeLowVisionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeLowVisionIcon instead. */
export { EyeLowVisionIcon as EyeLowVision };

const EyeSlashVariants = {
  "default": EyeSlashIconDefault,
  "light": EyeSlashIconLight,
  "regular": EyeSlashIconRegular,
  "thin": EyeSlashIconThin,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };

const EyesVariants = {
  "default": EyesIconDefault,
  "light": EyesIconLight,
  "regular": EyesIconRegular,
  "thin": EyesIconThin,
};

export const EyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyesVariants[variant as keyof typeof EyesVariants]
      ?? EyesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyesIcon instead. */
export { EyesIcon as Eyes };

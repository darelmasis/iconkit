import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EIconLight,
  EIconRegular,
  EIconSolid,
  EIconThin,
  EarIconLight,
  EarIconRegular,
  EarIconSolid,
  EarIconThin,
  EarCircleCheckmarkIconLight,
  EarCircleCheckmarkIconRegular,
  EarCircleCheckmarkIconSolid,
  EarCircleCheckmarkIconThin,
  EarMuffsIconLight,
  EarMuffsIconRegular,
  EarMuffsIconSolid,
  EarMuffsIconThin,
  EarTriangleExclamationIconLight,
  EarTriangleExclamationIconRegular,
  EarTriangleExclamationIconSolid,
  EarTriangleExclamationIconThin,
  EarWaveformIconLight,
  EarWaveformIconRegular,
  EarWaveformIconSolid,
  EarWaveformIconThin,
  EarthIconLight,
  EarthIconRegular,
  EarthIconSolid,
  EarthIconThin,
  EarthAfricaIconLight,
  EarthAfricaIconRegular,
  EarthAfricaIconSolid,
  EarthAfricaIconThin,
  EarthAsiaIconLight,
  EarthAsiaIconRegular,
  EarthAsiaIconSolid,
  EarthAsiaIconThin,
  EarthEuropeIconLight,
  EarthEuropeIconRegular,
  EarthEuropeIconSolid,
  EarthEuropeIconThin,
  EarthOceaniaIconLight,
  EarthOceaniaIconRegular,
  EarthOceaniaIconSolid,
  EarthOceaniaIconThin,
  EclipseIconLight,
  EclipseIconRegular,
  EclipseIconSolid,
  EclipseIconThin,
  EclipseAltIconLight,
  EclipseAltIconRegular,
  EclipseAltIconSolid,
  EclipseAltIconThin,
  EditIconLight,
  EditIconRegular,
  EditIconSolid,
  EditIconThin,
  EggIconLight,
  EggIconRegular,
  EggIconSolid,
  EggIconThin,
  EggFriedIconLight,
  EggFriedIconRegular,
  EggFriedIconSolid,
  EggFriedIconThin,
  EggplantIconLight,
  EggplantIconRegular,
  EggplantIconSolid,
  EggplantIconThin,
  EjectIconLight,
  EjectIconRegular,
  EjectIconSolid,
  EjectIconThin,
  ElephantIconLight,
  ElephantIconRegular,
  ElephantIconSolid,
  ElephantIconThin,
  ElevatorIconLight,
  ElevatorIconRegular,
  ElevatorIconSolid,
  ElevatorIconThin,
  EllipsisIconLight,
  EllipsisIconRegular,
  EllipsisIconSolid,
  EllipsisIconThin,
  EllipsisHAltIconLight,
  EllipsisHAltIconRegular,
  EllipsisHAltIconSolid,
  EllipsisHAltIconThin,
  EllipsisStrokeVerticalIconLight,
  EllipsisStrokeVerticalIconRegular,
  EllipsisStrokeVerticalIconSolid,
  EllipsisStrokeVerticalIconThin,
  EllipsisVIconLight,
  EllipsisVIconRegular,
  EllipsisVIconSolid,
  EllipsisVIconThin,
  EmptySetIconLight,
  EmptySetIconRegular,
  EmptySetIconSolid,
  EmptySetIconThin,
  EngineIconLight,
  EngineIconRegular,
  EngineIconSolid,
  EngineIconThin,
  EngineExclamationIconLight,
  EngineExclamationIconRegular,
  EngineExclamationIconSolid,
  EngineExclamationIconThin,
  EnvelopeIconLight,
  EnvelopeIconRegular,
  EnvelopeIconSolid,
  EnvelopeIconThin,
  EnvelopeBadgeIconLight,
  EnvelopeBadgeIconRegular,
  EnvelopeBadgeIconSolid,
  EnvelopeBadgeIconThin,
  EnvelopeCertificateIconLight,
  EnvelopeCertificateIconRegular,
  EnvelopeCertificateIconSolid,
  EnvelopeCertificateIconThin,
  EnvelopeCircleCheckIconLight,
  EnvelopeCircleCheckIconRegular,
  EnvelopeCircleCheckIconSolid,
  EnvelopeCircleCheckIconThin,
  EnvelopeCircleUserIconLight,
  EnvelopeCircleUserIconRegular,
  EnvelopeCircleUserIconSolid,
  EnvelopeCircleUserIconThin,
  EnvelopeHeartIconLight,
  EnvelopeHeartIconRegular,
  EnvelopeHeartIconSolid,
  EnvelopeHeartIconThin,
  EnvelopeOpenIconLight,
  EnvelopeOpenIconRegular,
  EnvelopeOpenIconSolid,
  EnvelopeOpenIconThin,
  EnvelopeOpenDollarIconLight,
  EnvelopeOpenDollarIconRegular,
  EnvelopeOpenDollarIconSolid,
  EnvelopeOpenDollarIconThin,
  EnvelopeOpenTextIconLight,
  EnvelopeOpenTextIconRegular,
  EnvelopeOpenTextIconSolid,
  EnvelopeOpenTextIconThin,
  EnvelopeSquareIconLight,
  EnvelopeSquareIconRegular,
  EnvelopeSquareIconSolid,
  EnvelopeSquareIconThin,
  EnvelopesIconLight,
  EnvelopesIconRegular,
  EnvelopesIconSolid,
  EnvelopesIconThin,
  EnvelopesBulkIconLight,
  EnvelopesBulkIconRegular,
  EnvelopesBulkIconSolid,
  EnvelopesBulkIconThin,
  EqualsIconLight,
  EqualsIconRegular,
  EqualsIconSolid,
  EqualsIconThin,
  EraserIconLight,
  EraserIconRegular,
  EraserIconSolid,
  EraserIconThin,
  EscalatorIconLight,
  EscalatorIconRegular,
  EscalatorIconSolid,
  EscalatorIconThin,
  EthernetIconLight,
  EthernetIconRegular,
  EthernetIconSolid,
  EthernetIconThin,
  EurIconLight,
  EurIconRegular,
  EurIconSolid,
  EurIconThin,
  EurozoneSignIconLight,
  EurozoneSignIconRegular,
  EurozoneSignIconSolid,
  EurozoneSignIconThin,
  ExcavatorIconLight,
  ExcavatorIconRegular,
  ExcavatorIconSolid,
  ExcavatorIconThin,
  ExchangeAltIconLight,
  ExchangeAltIconRegular,
  ExchangeAltIconSolid,
  ExchangeAltIconThin,
  ExclamationIconLight,
  ExclamationIconRegular,
  ExclamationIconSolid,
  ExclamationIconThin,
  ExclamationSquareIconLight,
  ExclamationSquareIconRegular,
  ExclamationSquareIconSolid,
  ExclamationSquareIconThin,
  ExclamationTriangleIconLight,
  ExclamationTriangleIconRegular,
  ExclamationTriangleIconSolid,
  ExclamationTriangleIconThin,
  ExpandIconLight,
  ExpandIconRegular,
  ExpandIconSolid,
  ExpandIconThin,
  ExpandAltIconLight,
  ExpandAltIconRegular,
  ExpandAltIconSolid,
  ExpandAltIconThin,
  ExpandArrowsAltIconLight,
  ExpandArrowsAltIconRegular,
  ExpandArrowsAltIconSolid,
  ExpandArrowsAltIconThin,
  ExpandWideIconLight,
  ExpandWideIconRegular,
  ExpandWideIconSolid,
  ExpandWideIconThin,
  ExplodingHeadIconLight,
  ExplodingHeadIconRegular,
  ExplodingHeadIconSolid,
  ExplodingHeadIconThin,
  ExplosionIconLight,
  ExplosionIconRegular,
  ExplosionIconSolid,
  ExplosionIconThin,
  ExternalLinkAltIconLight,
  ExternalLinkAltIconRegular,
  ExternalLinkAltIconSolid,
  ExternalLinkAltIconThin,
  ExternalLinkSquareIconLight,
  ExternalLinkSquareIconRegular,
  ExternalLinkSquareIconSolid,
  ExternalLinkSquareIconThin,
  ExternalLinkSquareAltIconLight,
  ExternalLinkSquareAltIconRegular,
  ExternalLinkSquareAltIconSolid,
  ExternalLinkSquareAltIconThin,
  EyeIconLight,
  EyeIconRegular,
  EyeIconSolid,
  EyeIconThin,
  EyeClosedIconLight,
  EyeClosedIconRegular,
  EyeClosedIconSolid,
  EyeClosedIconThin,
  EyeDropperIconLight,
  EyeDropperIconRegular,
  EyeDropperIconSolid,
  EyeDropperIconThin,
  EyeDropperFullIconLight,
  EyeDropperFullIconRegular,
  EyeDropperFullIconSolid,
  EyeDropperFullIconThin,
  EyeDropperHalfIconLight,
  EyeDropperHalfIconRegular,
  EyeDropperHalfIconSolid,
  EyeDropperHalfIconThin,
  EyeEvilIconLight,
  EyeEvilIconRegular,
  EyeEvilIconSolid,
  EyeEvilIconThin,
  EyeLowVisionIconLight,
  EyeLowVisionIconRegular,
  EyeLowVisionIconSolid,
  EyeLowVisionIconThin,
  EyeSlashIconLight,
  EyeSlashIconRegular,
  EyeSlashIconSolid,
  EyeSlashIconThin,
  EyesIconLight,
  EyesIconRegular,
  EyesIconSolid,
  EyesIconThin,
} from "../../../icons/static/classic/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EVariants = {
  "light": EIconLight,
  "regular": EIconRegular,
  "solid": EIconSolid,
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
  "light": EarIconLight,
  "regular": EarIconRegular,
  "solid": EarIconSolid,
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
  "light": EarCircleCheckmarkIconLight,
  "regular": EarCircleCheckmarkIconRegular,
  "solid": EarCircleCheckmarkIconSolid,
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
  "light": EarMuffsIconLight,
  "regular": EarMuffsIconRegular,
  "solid": EarMuffsIconSolid,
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
  "light": EarTriangleExclamationIconLight,
  "regular": EarTriangleExclamationIconRegular,
  "solid": EarTriangleExclamationIconSolid,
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
  "light": EarWaveformIconLight,
  "regular": EarWaveformIconRegular,
  "solid": EarWaveformIconSolid,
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
  "light": EarthIconLight,
  "regular": EarthIconRegular,
  "solid": EarthIconSolid,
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
  "light": EarthAfricaIconLight,
  "regular": EarthAfricaIconRegular,
  "solid": EarthAfricaIconSolid,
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
  "light": EarthAsiaIconLight,
  "regular": EarthAsiaIconRegular,
  "solid": EarthAsiaIconSolid,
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
  "light": EarthEuropeIconLight,
  "regular": EarthEuropeIconRegular,
  "solid": EarthEuropeIconSolid,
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
  "light": EarthOceaniaIconLight,
  "regular": EarthOceaniaIconRegular,
  "solid": EarthOceaniaIconSolid,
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
  "light": EclipseIconLight,
  "regular": EclipseIconRegular,
  "solid": EclipseIconSolid,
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
  "light": EclipseAltIconLight,
  "regular": EclipseAltIconRegular,
  "solid": EclipseAltIconSolid,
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
  "light": EditIconLight,
  "regular": EditIconRegular,
  "solid": EditIconSolid,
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
  "light": EggIconLight,
  "regular": EggIconRegular,
  "solid": EggIconSolid,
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
  "light": EggFriedIconLight,
  "regular": EggFriedIconRegular,
  "solid": EggFriedIconSolid,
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
  "light": EggplantIconLight,
  "regular": EggplantIconRegular,
  "solid": EggplantIconSolid,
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
  "light": EjectIconLight,
  "regular": EjectIconRegular,
  "solid": EjectIconSolid,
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
  "light": ElephantIconLight,
  "regular": ElephantIconRegular,
  "solid": ElephantIconSolid,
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
  "light": ElevatorIconLight,
  "regular": ElevatorIconRegular,
  "solid": ElevatorIconSolid,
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
  "light": EllipsisIconLight,
  "regular": EllipsisIconRegular,
  "solid": EllipsisIconSolid,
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
  "light": EllipsisHAltIconLight,
  "regular": EllipsisHAltIconRegular,
  "solid": EllipsisHAltIconSolid,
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
  "light": EllipsisStrokeVerticalIconLight,
  "regular": EllipsisStrokeVerticalIconRegular,
  "solid": EllipsisStrokeVerticalIconSolid,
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
  "light": EllipsisVIconLight,
  "regular": EllipsisVIconRegular,
  "solid": EllipsisVIconSolid,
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
  "light": EmptySetIconLight,
  "regular": EmptySetIconRegular,
  "solid": EmptySetIconSolid,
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
  "light": EngineIconLight,
  "regular": EngineIconRegular,
  "solid": EngineIconSolid,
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
  "light": EngineExclamationIconLight,
  "regular": EngineExclamationIconRegular,
  "solid": EngineExclamationIconSolid,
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
  "light": EnvelopeIconLight,
  "regular": EnvelopeIconRegular,
  "solid": EnvelopeIconSolid,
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
  "light": EnvelopeBadgeIconLight,
  "regular": EnvelopeBadgeIconRegular,
  "solid": EnvelopeBadgeIconSolid,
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
  "light": EnvelopeCertificateIconLight,
  "regular": EnvelopeCertificateIconRegular,
  "solid": EnvelopeCertificateIconSolid,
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
  "light": EnvelopeCircleCheckIconLight,
  "regular": EnvelopeCircleCheckIconRegular,
  "solid": EnvelopeCircleCheckIconSolid,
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
  "light": EnvelopeCircleUserIconLight,
  "regular": EnvelopeCircleUserIconRegular,
  "solid": EnvelopeCircleUserIconSolid,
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
  "light": EnvelopeHeartIconLight,
  "regular": EnvelopeHeartIconRegular,
  "solid": EnvelopeHeartIconSolid,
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
  "light": EnvelopeOpenIconLight,
  "regular": EnvelopeOpenIconRegular,
  "solid": EnvelopeOpenIconSolid,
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
  "light": EnvelopeOpenDollarIconLight,
  "regular": EnvelopeOpenDollarIconRegular,
  "solid": EnvelopeOpenDollarIconSolid,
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
  "light": EnvelopeOpenTextIconLight,
  "regular": EnvelopeOpenTextIconRegular,
  "solid": EnvelopeOpenTextIconSolid,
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
  "light": EnvelopeSquareIconLight,
  "regular": EnvelopeSquareIconRegular,
  "solid": EnvelopeSquareIconSolid,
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
  "light": EnvelopesIconLight,
  "regular": EnvelopesIconRegular,
  "solid": EnvelopesIconSolid,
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
  "light": EnvelopesBulkIconLight,
  "regular": EnvelopesBulkIconRegular,
  "solid": EnvelopesBulkIconSolid,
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
  "solid": EqualsIconSolid,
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
  "light": EraserIconLight,
  "regular": EraserIconRegular,
  "solid": EraserIconSolid,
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
  "light": EscalatorIconLight,
  "regular": EscalatorIconRegular,
  "solid": EscalatorIconSolid,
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
  "light": EthernetIconLight,
  "regular": EthernetIconRegular,
  "solid": EthernetIconSolid,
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
  "light": EurIconLight,
  "regular": EurIconRegular,
  "solid": EurIconSolid,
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
  "light": EurozoneSignIconLight,
  "regular": EurozoneSignIconRegular,
  "solid": EurozoneSignIconSolid,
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
  "light": ExcavatorIconLight,
  "regular": ExcavatorIconRegular,
  "solid": ExcavatorIconSolid,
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
  "light": ExchangeAltIconLight,
  "regular": ExchangeAltIconRegular,
  "solid": ExchangeAltIconSolid,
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
  "light": ExclamationIconLight,
  "regular": ExclamationIconRegular,
  "solid": ExclamationIconSolid,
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
  "light": ExclamationSquareIconLight,
  "regular": ExclamationSquareIconRegular,
  "solid": ExclamationSquareIconSolid,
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
  "light": ExclamationTriangleIconLight,
  "regular": ExclamationTriangleIconRegular,
  "solid": ExclamationTriangleIconSolid,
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
  "light": ExpandIconLight,
  "regular": ExpandIconRegular,
  "solid": ExpandIconSolid,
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
  "light": ExpandAltIconLight,
  "regular": ExpandAltIconRegular,
  "solid": ExpandAltIconSolid,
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
  "light": ExpandArrowsAltIconLight,
  "regular": ExpandArrowsAltIconRegular,
  "solid": ExpandArrowsAltIconSolid,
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
  "light": ExpandWideIconLight,
  "regular": ExpandWideIconRegular,
  "solid": ExpandWideIconSolid,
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
  "light": ExplodingHeadIconLight,
  "regular": ExplodingHeadIconRegular,
  "solid": ExplodingHeadIconSolid,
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
  "light": ExplosionIconLight,
  "regular": ExplosionIconRegular,
  "solid": ExplosionIconSolid,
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
  "light": ExternalLinkAltIconLight,
  "regular": ExternalLinkAltIconRegular,
  "solid": ExternalLinkAltIconSolid,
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
  "light": ExternalLinkSquareIconLight,
  "regular": ExternalLinkSquareIconRegular,
  "solid": ExternalLinkSquareIconSolid,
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
  "light": ExternalLinkSquareAltIconLight,
  "regular": ExternalLinkSquareAltIconRegular,
  "solid": ExternalLinkSquareAltIconSolid,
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
  "light": EyeIconLight,
  "regular": EyeIconRegular,
  "solid": EyeIconSolid,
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
  "light": EyeClosedIconLight,
  "regular": EyeClosedIconRegular,
  "solid": EyeClosedIconSolid,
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
  "light": EyeDropperIconLight,
  "regular": EyeDropperIconRegular,
  "solid": EyeDropperIconSolid,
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
  "light": EyeDropperFullIconLight,
  "regular": EyeDropperFullIconRegular,
  "solid": EyeDropperFullIconSolid,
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
  "light": EyeDropperHalfIconLight,
  "regular": EyeDropperHalfIconRegular,
  "solid": EyeDropperHalfIconSolid,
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
  "light": EyeEvilIconLight,
  "regular": EyeEvilIconRegular,
  "solid": EyeEvilIconSolid,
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
  "light": EyeLowVisionIconLight,
  "regular": EyeLowVisionIconRegular,
  "solid": EyeLowVisionIconSolid,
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
  "light": EyeSlashIconLight,
  "regular": EyeSlashIconRegular,
  "solid": EyeSlashIconSolid,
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
  "light": EyesIconLight,
  "regular": EyesIconRegular,
  "solid": EyesIconSolid,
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

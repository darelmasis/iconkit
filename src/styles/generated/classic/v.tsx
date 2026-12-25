import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VIconLight,
  VIconRegular,
  VIconSolid,
  VIconThin,
  VacuumIconLight,
  VacuumIconRegular,
  VacuumIconSolid,
  VacuumIconThin,
  VacuumRobotIconLight,
  VacuumRobotIconRegular,
  VacuumRobotIconSolid,
  VacuumRobotIconThin,
  ValueAbsoluteIconLight,
  ValueAbsoluteIconRegular,
  ValueAbsoluteIconSolid,
  ValueAbsoluteIconThin,
  VanIconLight,
  VanIconRegular,
  VanIconSolid,
  VanIconThin,
  VaultIconLight,
  VaultIconRegular,
  VaultIconSolid,
  VaultIconThin,
  VentDamperIconLight,
  VentDamperIconRegular,
  VentDamperIconSolid,
  VentDamperIconThin,
  VenusIconLight,
  VenusIconRegular,
  VenusIconSolid,
  VenusIconThin,
  VenusDoubleIconLight,
  VenusDoubleIconRegular,
  VenusDoubleIconSolid,
  VenusDoubleIconThin,
  VenusMarsIconLight,
  VenusMarsIconRegular,
  VenusMarsIconSolid,
  VenusMarsIconThin,
  VestIconLight,
  VestIconRegular,
  VestIconSolid,
  VestIconThin,
  VestPatchesIconLight,
  VestPatchesIconRegular,
  VestPatchesIconSolid,
  VestPatchesIconThin,
  VialIconLight,
  VialIconRegular,
  VialIconSolid,
  VialIconThin,
  VialCircleCheckIconLight,
  VialCircleCheckIconRegular,
  VialCircleCheckIconSolid,
  VialCircleCheckIconThin,
  VialVerticalIconLight,
  VialVerticalIconRegular,
  VialVerticalIconSolid,
  VialVerticalIconThin,
  VialVirusIconLight,
  VialVirusIconRegular,
  VialVirusIconSolid,
  VialVirusIconThin,
  VialsIconLight,
  VialsIconRegular,
  VialsIconSolid,
  VialsIconThin,
  VideoIconLight,
  VideoIconRegular,
  VideoIconSolid,
  VideoIconThin,
  VideoArrowDownLeftIconLight,
  VideoArrowDownLeftIconRegular,
  VideoArrowDownLeftIconSolid,
  VideoArrowDownLeftIconThin,
  VideoArrowUpRightIconLight,
  VideoArrowUpRightIconRegular,
  VideoArrowUpRightIconSolid,
  VideoArrowUpRightIconThin,
  VideoDownToLineIconLight,
  VideoDownToLineIconRegular,
  VideoDownToLineIconSolid,
  VideoDownToLineIconThin,
  VideoPlusIconLight,
  VideoPlusIconRegular,
  VideoPlusIconSolid,
  VideoPlusIconThin,
  VideoQuestionIconLight,
  VideoQuestionIconRegular,
  VideoQuestionIconSolid,
  VideoQuestionIconThin,
  VideoSlashIconLight,
  VideoSlashIconRegular,
  VideoSlashIconSolid,
  VideoSlashIconThin,
  ViharaIconLight,
  ViharaIconRegular,
  ViharaIconSolid,
  ViharaIconThin,
  ViolinIconLight,
  ViolinIconRegular,
  ViolinIconSolid,
  ViolinIconThin,
  VirgoIconLight,
  VirgoIconRegular,
  VirgoIconSolid,
  VirgoIconThin,
  VirusIconLight,
  VirusIconRegular,
  VirusIconSolid,
  VirusIconThin,
  VirusCovidIconLight,
  VirusCovidIconRegular,
  VirusCovidIconSolid,
  VirusCovidIconThin,
  VirusCovidSlashIconLight,
  VirusCovidSlashIconRegular,
  VirusCovidSlashIconSolid,
  VirusCovidSlashIconThin,
  VirusSlashIconLight,
  VirusSlashIconRegular,
  VirusSlashIconSolid,
  VirusSlashIconThin,
  VirusesIconLight,
  VirusesIconRegular,
  VirusesIconSolid,
  VirusesIconThin,
  VoicemailIconLight,
  VoicemailIconRegular,
  VoicemailIconSolid,
  VoicemailIconThin,
  VolcanoIconLight,
  VolcanoIconRegular,
  VolcanoIconSolid,
  VolcanoIconThin,
  VolleyballIconLight,
  VolleyballIconRegular,
  VolleyballIconSolid,
  VolleyballIconThin,
  VolumeIconLight,
  VolumeIconRegular,
  VolumeIconSolid,
  VolumeIconThin,
  VolumeDownIconLight,
  VolumeDownIconRegular,
  VolumeDownIconSolid,
  VolumeDownIconThin,
  VolumeHighIconLight,
  VolumeHighIconRegular,
  VolumeHighIconSolid,
  VolumeHighIconThin,
  VolumeMuteIconLight,
  VolumeMuteIconRegular,
  VolumeMuteIconSolid,
  VolumeMuteIconThin,
  VolumeOffIconLight,
  VolumeOffIconRegular,
  VolumeOffIconSolid,
  VolumeOffIconThin,
  VolumeSlashIconLight,
  VolumeSlashIconRegular,
  VolumeSlashIconSolid,
  VolumeSlashIconThin,
  VrCardboardIconLight,
  VrCardboardIconRegular,
  VrCardboardIconSolid,
  VrCardboardIconThin,
} from "../../../icons/static/classic/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VVariants = {
  "light": VIconLight,
  "regular": VIconRegular,
  "solid": VIconSolid,
  "thin": VIconThin,
};

export const VIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VVariants[variant as keyof typeof VVariants]
      ?? VVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VIcon instead. */
export { VIcon as V };

const VacuumVariants = {
  "light": VacuumIconLight,
  "regular": VacuumIconRegular,
  "solid": VacuumIconSolid,
  "thin": VacuumIconThin,
};

export const VacuumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VacuumVariants[variant as keyof typeof VacuumVariants]
      ?? VacuumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VacuumIcon instead. */
export { VacuumIcon as Vacuum };

const VacuumRobotVariants = {
  "light": VacuumRobotIconLight,
  "regular": VacuumRobotIconRegular,
  "solid": VacuumRobotIconSolid,
  "thin": VacuumRobotIconThin,
};

export const VacuumRobotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VacuumRobotVariants[variant as keyof typeof VacuumRobotVariants]
      ?? VacuumRobotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VacuumRobotIcon instead. */
export { VacuumRobotIcon as VacuumRobot };

const ValueAbsoluteVariants = {
  "light": ValueAbsoluteIconLight,
  "regular": ValueAbsoluteIconRegular,
  "solid": ValueAbsoluteIconSolid,
  "thin": ValueAbsoluteIconThin,
};

export const ValueAbsoluteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ValueAbsoluteVariants[variant as keyof typeof ValueAbsoluteVariants]
      ?? ValueAbsoluteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ValueAbsoluteIcon instead. */
export { ValueAbsoluteIcon as ValueAbsolute };

const VanVariants = {
  "light": VanIconLight,
  "regular": VanIconRegular,
  "solid": VanIconSolid,
  "thin": VanIconThin,
};

export const VanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VanVariants[variant as keyof typeof VanVariants]
      ?? VanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VanIcon instead. */
export { VanIcon as Van };

const VaultVariants = {
  "light": VaultIconLight,
  "regular": VaultIconRegular,
  "solid": VaultIconSolid,
  "thin": VaultIconThin,
};

export const VaultIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VaultVariants[variant as keyof typeof VaultVariants]
      ?? VaultVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VaultIcon instead. */
export { VaultIcon as Vault };

const VentDamperVariants = {
  "light": VentDamperIconLight,
  "regular": VentDamperIconRegular,
  "solid": VentDamperIconSolid,
  "thin": VentDamperIconThin,
};

export const VentDamperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VentDamperVariants[variant as keyof typeof VentDamperVariants]
      ?? VentDamperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VentDamperIcon instead. */
export { VentDamperIcon as VentDamper };

const VenusVariants = {
  "light": VenusIconLight,
  "regular": VenusIconRegular,
  "solid": VenusIconSolid,
  "thin": VenusIconThin,
};

export const VenusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VenusVariants[variant as keyof typeof VenusVariants]
      ?? VenusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VenusIcon instead. */
export { VenusIcon as Venus };

const VenusDoubleVariants = {
  "light": VenusDoubleIconLight,
  "regular": VenusDoubleIconRegular,
  "solid": VenusDoubleIconSolid,
  "thin": VenusDoubleIconThin,
};

export const VenusDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VenusDoubleVariants[variant as keyof typeof VenusDoubleVariants]
      ?? VenusDoubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VenusDoubleIcon instead. */
export { VenusDoubleIcon as VenusDouble };

const VenusMarsVariants = {
  "light": VenusMarsIconLight,
  "regular": VenusMarsIconRegular,
  "solid": VenusMarsIconSolid,
  "thin": VenusMarsIconThin,
};

export const VenusMarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VenusMarsVariants[variant as keyof typeof VenusMarsVariants]
      ?? VenusMarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VenusMarsIcon instead. */
export { VenusMarsIcon as VenusMars };

const VestVariants = {
  "light": VestIconLight,
  "regular": VestIconRegular,
  "solid": VestIconSolid,
  "thin": VestIconThin,
};

export const VestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VestVariants[variant as keyof typeof VestVariants]
      ?? VestVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VestIcon instead. */
export { VestIcon as Vest };

const VestPatchesVariants = {
  "light": VestPatchesIconLight,
  "regular": VestPatchesIconRegular,
  "solid": VestPatchesIconSolid,
  "thin": VestPatchesIconThin,
};

export const VestPatchesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VestPatchesVariants[variant as keyof typeof VestPatchesVariants]
      ?? VestPatchesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VestPatchesIcon instead. */
export { VestPatchesIcon as VestPatches };

const VialVariants = {
  "light": VialIconLight,
  "regular": VialIconRegular,
  "solid": VialIconSolid,
  "thin": VialIconThin,
};

export const VialIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VialVariants[variant as keyof typeof VialVariants]
      ?? VialVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VialIcon instead. */
export { VialIcon as Vial };

const VialCircleCheckVariants = {
  "light": VialCircleCheckIconLight,
  "regular": VialCircleCheckIconRegular,
  "solid": VialCircleCheckIconSolid,
  "thin": VialCircleCheckIconThin,
};

export const VialCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VialCircleCheckVariants[variant as keyof typeof VialCircleCheckVariants]
      ?? VialCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VialCircleCheckIcon instead. */
export { VialCircleCheckIcon as VialCircleCheck };

const VialVerticalVariants = {
  "light": VialVerticalIconLight,
  "regular": VialVerticalIconRegular,
  "solid": VialVerticalIconSolid,
  "thin": VialVerticalIconThin,
};

export const VialVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VialVerticalVariants[variant as keyof typeof VialVerticalVariants]
      ?? VialVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VialVerticalIcon instead. */
export { VialVerticalIcon as VialVertical };

const VialVirusVariants = {
  "light": VialVirusIconLight,
  "regular": VialVirusIconRegular,
  "solid": VialVirusIconSolid,
  "thin": VialVirusIconThin,
};

export const VialVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VialVirusVariants[variant as keyof typeof VialVirusVariants]
      ?? VialVirusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VialVirusIcon instead. */
export { VialVirusIcon as VialVirus };

const VialsVariants = {
  "light": VialsIconLight,
  "regular": VialsIconRegular,
  "solid": VialsIconSolid,
  "thin": VialsIconThin,
};

export const VialsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VialsVariants[variant as keyof typeof VialsVariants]
      ?? VialsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VialsIcon instead. */
export { VialsIcon as Vials };

const VideoVariants = {
  "light": VideoIconLight,
  "regular": VideoIconRegular,
  "solid": VideoIconSolid,
  "thin": VideoIconThin,
};

export const VideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoVariants[variant as keyof typeof VideoVariants]
      ?? VideoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoIcon instead. */
export { VideoIcon as Video };

const VideoArrowDownLeftVariants = {
  "light": VideoArrowDownLeftIconLight,
  "regular": VideoArrowDownLeftIconRegular,
  "solid": VideoArrowDownLeftIconSolid,
  "thin": VideoArrowDownLeftIconThin,
};

export const VideoArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoArrowDownLeftVariants[variant as keyof typeof VideoArrowDownLeftVariants]
      ?? VideoArrowDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoArrowDownLeftIcon instead. */
export { VideoArrowDownLeftIcon as VideoArrowDownLeft };

const VideoArrowUpRightVariants = {
  "light": VideoArrowUpRightIconLight,
  "regular": VideoArrowUpRightIconRegular,
  "solid": VideoArrowUpRightIconSolid,
  "thin": VideoArrowUpRightIconThin,
};

export const VideoArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoArrowUpRightVariants[variant as keyof typeof VideoArrowUpRightVariants]
      ?? VideoArrowUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoArrowUpRightIcon instead. */
export { VideoArrowUpRightIcon as VideoArrowUpRight };

const VideoDownToLineVariants = {
  "light": VideoDownToLineIconLight,
  "regular": VideoDownToLineIconRegular,
  "solid": VideoDownToLineIconSolid,
  "thin": VideoDownToLineIconThin,
};

export const VideoDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoDownToLineVariants[variant as keyof typeof VideoDownToLineVariants]
      ?? VideoDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoDownToLineIcon instead. */
export { VideoDownToLineIcon as VideoDownToLine };

const VideoPlusVariants = {
  "light": VideoPlusIconLight,
  "regular": VideoPlusIconRegular,
  "solid": VideoPlusIconSolid,
  "thin": VideoPlusIconThin,
};

export const VideoPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoPlusVariants[variant as keyof typeof VideoPlusVariants]
      ?? VideoPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoPlusIcon instead. */
export { VideoPlusIcon as VideoPlus };

const VideoQuestionVariants = {
  "light": VideoQuestionIconLight,
  "regular": VideoQuestionIconRegular,
  "solid": VideoQuestionIconSolid,
  "thin": VideoQuestionIconThin,
};

export const VideoQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoQuestionVariants[variant as keyof typeof VideoQuestionVariants]
      ?? VideoQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoQuestionIcon instead. */
export { VideoQuestionIcon as VideoQuestion };

const VideoSlashVariants = {
  "light": VideoSlashIconLight,
  "regular": VideoSlashIconRegular,
  "solid": VideoSlashIconSolid,
  "thin": VideoSlashIconThin,
};

export const VideoSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoSlashVariants[variant as keyof typeof VideoSlashVariants]
      ?? VideoSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoSlashIcon instead. */
export { VideoSlashIcon as VideoSlash };

const ViharaVariants = {
  "light": ViharaIconLight,
  "regular": ViharaIconRegular,
  "solid": ViharaIconSolid,
  "thin": ViharaIconThin,
};

export const ViharaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ViharaVariants[variant as keyof typeof ViharaVariants]
      ?? ViharaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ViharaIcon instead. */
export { ViharaIcon as Vihara };

const ViolinVariants = {
  "light": ViolinIconLight,
  "regular": ViolinIconRegular,
  "solid": ViolinIconSolid,
  "thin": ViolinIconThin,
};

export const ViolinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ViolinVariants[variant as keyof typeof ViolinVariants]
      ?? ViolinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ViolinIcon instead. */
export { ViolinIcon as Violin };

const VirgoVariants = {
  "light": VirgoIconLight,
  "regular": VirgoIconRegular,
  "solid": VirgoIconSolid,
  "thin": VirgoIconThin,
};

export const VirgoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VirgoVariants[variant as keyof typeof VirgoVariants]
      ?? VirgoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VirgoIcon instead. */
export { VirgoIcon as Virgo };

const VirusVariants = {
  "light": VirusIconLight,
  "regular": VirusIconRegular,
  "solid": VirusIconSolid,
  "thin": VirusIconThin,
};

export const VirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VirusVariants[variant as keyof typeof VirusVariants]
      ?? VirusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VirusIcon instead. */
export { VirusIcon as Virus };

const VirusCovidVariants = {
  "light": VirusCovidIconLight,
  "regular": VirusCovidIconRegular,
  "solid": VirusCovidIconSolid,
  "thin": VirusCovidIconThin,
};

export const VirusCovidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VirusCovidVariants[variant as keyof typeof VirusCovidVariants]
      ?? VirusCovidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VirusCovidIcon instead. */
export { VirusCovidIcon as VirusCovid };

const VirusCovidSlashVariants = {
  "light": VirusCovidSlashIconLight,
  "regular": VirusCovidSlashIconRegular,
  "solid": VirusCovidSlashIconSolid,
  "thin": VirusCovidSlashIconThin,
};

export const VirusCovidSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VirusCovidSlashVariants[variant as keyof typeof VirusCovidSlashVariants]
      ?? VirusCovidSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VirusCovidSlashIcon instead. */
export { VirusCovidSlashIcon as VirusCovidSlash };

const VirusSlashVariants = {
  "light": VirusSlashIconLight,
  "regular": VirusSlashIconRegular,
  "solid": VirusSlashIconSolid,
  "thin": VirusSlashIconThin,
};

export const VirusSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VirusSlashVariants[variant as keyof typeof VirusSlashVariants]
      ?? VirusSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VirusSlashIcon instead. */
export { VirusSlashIcon as VirusSlash };

const VirusesVariants = {
  "light": VirusesIconLight,
  "regular": VirusesIconRegular,
  "solid": VirusesIconSolid,
  "thin": VirusesIconThin,
};

export const VirusesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VirusesVariants[variant as keyof typeof VirusesVariants]
      ?? VirusesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VirusesIcon instead. */
export { VirusesIcon as Viruses };

const VoicemailVariants = {
  "light": VoicemailIconLight,
  "regular": VoicemailIconRegular,
  "solid": VoicemailIconSolid,
  "thin": VoicemailIconThin,
};

export const VoicemailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VoicemailVariants[variant as keyof typeof VoicemailVariants]
      ?? VoicemailVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VoicemailIcon instead. */
export { VoicemailIcon as Voicemail };

const VolcanoVariants = {
  "light": VolcanoIconLight,
  "regular": VolcanoIconRegular,
  "solid": VolcanoIconSolid,
  "thin": VolcanoIconThin,
};

export const VolcanoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolcanoVariants[variant as keyof typeof VolcanoVariants]
      ?? VolcanoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolcanoIcon instead. */
export { VolcanoIcon as Volcano };

const VolleyballVariants = {
  "light": VolleyballIconLight,
  "regular": VolleyballIconRegular,
  "solid": VolleyballIconSolid,
  "thin": VolleyballIconThin,
};

export const VolleyballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolleyballVariants[variant as keyof typeof VolleyballVariants]
      ?? VolleyballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolleyballIcon instead. */
export { VolleyballIcon as Volleyball };

const VolumeVariants = {
  "light": VolumeIconLight,
  "regular": VolumeIconRegular,
  "solid": VolumeIconSolid,
  "thin": VolumeIconThin,
};

export const VolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeVariants[variant as keyof typeof VolumeVariants]
      ?? VolumeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeIcon instead. */
export { VolumeIcon as Volume };

const VolumeDownVariants = {
  "light": VolumeDownIconLight,
  "regular": VolumeDownIconRegular,
  "solid": VolumeDownIconSolid,
  "thin": VolumeDownIconThin,
};

export const VolumeDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeDownVariants[variant as keyof typeof VolumeDownVariants]
      ?? VolumeDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeDownIcon instead. */
export { VolumeDownIcon as VolumeDown };

const VolumeHighVariants = {
  "light": VolumeHighIconLight,
  "regular": VolumeHighIconRegular,
  "solid": VolumeHighIconSolid,
  "thin": VolumeHighIconThin,
};

export const VolumeHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeHighVariants[variant as keyof typeof VolumeHighVariants]
      ?? VolumeHighVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeHighIcon instead. */
export { VolumeHighIcon as VolumeHigh };

const VolumeMuteVariants = {
  "light": VolumeMuteIconLight,
  "regular": VolumeMuteIconRegular,
  "solid": VolumeMuteIconSolid,
  "thin": VolumeMuteIconThin,
};

export const VolumeMuteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeMuteVariants[variant as keyof typeof VolumeMuteVariants]
      ?? VolumeMuteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeMuteIcon instead. */
export { VolumeMuteIcon as VolumeMute };

const VolumeOffVariants = {
  "light": VolumeOffIconLight,
  "regular": VolumeOffIconRegular,
  "solid": VolumeOffIconSolid,
  "thin": VolumeOffIconThin,
};

export const VolumeOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeOffVariants[variant as keyof typeof VolumeOffVariants]
      ?? VolumeOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeOffIcon instead. */
export { VolumeOffIcon as VolumeOff };

const VolumeSlashVariants = {
  "light": VolumeSlashIconLight,
  "regular": VolumeSlashIconRegular,
  "solid": VolumeSlashIconSolid,
  "thin": VolumeSlashIconThin,
};

export const VolumeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeSlashVariants[variant as keyof typeof VolumeSlashVariants]
      ?? VolumeSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeSlashIcon instead. */
export { VolumeSlashIcon as VolumeSlash };

const VrCardboardVariants = {
  "light": VrCardboardIconLight,
  "regular": VrCardboardIconRegular,
  "solid": VrCardboardIconSolid,
  "thin": VrCardboardIconThin,
};

export const VrCardboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VrCardboardVariants[variant as keyof typeof VrCardboardVariants]
      ?? VrCardboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VrCardboardIcon instead. */
export { VrCardboardIcon as VrCardboard };

import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VIconLight,
  VIconRegular,
  VIconThin,
  VacuumIconDefault,
  VacuumIconLight,
  VacuumIconRegular,
  VacuumIconThin,
  VacuumRobotIconDefault,
  VacuumRobotIconLight,
  VacuumRobotIconRegular,
  VacuumRobotIconThin,
  ValueAbsoluteIconDefault,
  ValueAbsoluteIconLight,
  ValueAbsoluteIconRegular,
  ValueAbsoluteIconThin,
  VanIconDefault,
  VanIconLight,
  VanIconRegular,
  VanIconThin,
  VaultIconDefault,
  VaultIconLight,
  VaultIconRegular,
  VaultIconThin,
  VentDamperIconDefault,
  VentDamperIconLight,
  VentDamperIconRegular,
  VentDamperIconThin,
  VenusIconDefault,
  VenusIconLight,
  VenusIconRegular,
  VenusIconThin,
  VenusDoubleIconDefault,
  VenusDoubleIconLight,
  VenusDoubleIconRegular,
  VenusDoubleIconThin,
  VenusMarsIconDefault,
  VenusMarsIconLight,
  VenusMarsIconRegular,
  VenusMarsIconThin,
  VestIconDefault,
  VestIconLight,
  VestIconRegular,
  VestIconThin,
  VestPatchesIconDefault,
  VestPatchesIconLight,
  VestPatchesIconRegular,
  VestPatchesIconThin,
  VialIconDefault,
  VialIconLight,
  VialIconRegular,
  VialIconThin,
  VialCircleCheckIconDefault,
  VialCircleCheckIconLight,
  VialCircleCheckIconRegular,
  VialCircleCheckIconThin,
  VialVerticalIconDefault,
  VialVerticalIconLight,
  VialVerticalIconRegular,
  VialVerticalIconThin,
  VialVirusIconDefault,
  VialVirusIconLight,
  VialVirusIconRegular,
  VialVirusIconThin,
  VialsIconDefault,
  VialsIconLight,
  VialsIconRegular,
  VialsIconThin,
  VideoIconDefault,
  VideoIconLight,
  VideoIconRegular,
  VideoIconThin,
  VideoArrowDownLeftIconDefault,
  VideoArrowDownLeftIconLight,
  VideoArrowDownLeftIconRegular,
  VideoArrowDownLeftIconThin,
  VideoArrowUpRightIconDefault,
  VideoArrowUpRightIconLight,
  VideoArrowUpRightIconRegular,
  VideoArrowUpRightIconThin,
  VideoDownToLineIconDefault,
  VideoDownToLineIconLight,
  VideoDownToLineIconRegular,
  VideoDownToLineIconThin,
  VideoPlusIconDefault,
  VideoPlusIconLight,
  VideoPlusIconRegular,
  VideoPlusIconThin,
  VideoQuestionIconDefault,
  VideoQuestionIconLight,
  VideoQuestionIconRegular,
  VideoQuestionIconThin,
  VideoSlashIconDefault,
  VideoSlashIconLight,
  VideoSlashIconRegular,
  VideoSlashIconThin,
  ViharaIconDefault,
  ViharaIconLight,
  ViharaIconRegular,
  ViharaIconThin,
  ViolinIconDefault,
  ViolinIconLight,
  ViolinIconRegular,
  ViolinIconThin,
  VirgoIconLight,
  VirgoIconRegular,
  VirgoIconThin,
  VirusIconDefault,
  VirusIconLight,
  VirusIconRegular,
  VirusIconThin,
  VirusCovidIconDefault,
  VirusCovidIconLight,
  VirusCovidIconRegular,
  VirusCovidIconThin,
  VirusCovidSlashIconDefault,
  VirusCovidSlashIconLight,
  VirusCovidSlashIconRegular,
  VirusCovidSlashIconThin,
  VirusSlashIconDefault,
  VirusSlashIconLight,
  VirusSlashIconRegular,
  VirusSlashIconThin,
  VirusesIconDefault,
  VirusesIconLight,
  VirusesIconRegular,
  VirusesIconThin,
  VoicemailIconDefault,
  VoicemailIconLight,
  VoicemailIconRegular,
  VoicemailIconThin,
  VolcanoIconDefault,
  VolcanoIconLight,
  VolcanoIconRegular,
  VolcanoIconThin,
  VolleyballIconDefault,
  VolleyballIconLight,
  VolleyballIconRegular,
  VolleyballIconThin,
  VolumeIconDefault,
  VolumeIconLight,
  VolumeIconRegular,
  VolumeIconThin,
  VolumeDownIconDefault,
  VolumeDownIconLight,
  VolumeDownIconRegular,
  VolumeDownIconThin,
  VolumeHighIconDefault,
  VolumeHighIconLight,
  VolumeHighIconRegular,
  VolumeHighIconThin,
  VolumeMuteIconDefault,
  VolumeMuteIconLight,
  VolumeMuteIconRegular,
  VolumeMuteIconThin,
  VolumeOffIconLight,
  VolumeOffIconRegular,
  VolumeOffIconThin,
  VolumeSlashIconDefault,
  VolumeSlashIconLight,
  VolumeSlashIconRegular,
  VolumeSlashIconThin,
  VrCardboardIconDefault,
  VrCardboardIconLight,
  VrCardboardIconRegular,
  VrCardboardIconThin,
} from "../../../icons/static/duotone/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VVariants = {
  "light": VIconLight,
  "regular": VIconRegular,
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
  "default": VacuumIconDefault,
  "light": VacuumIconLight,
  "regular": VacuumIconRegular,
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
  "default": VacuumRobotIconDefault,
  "light": VacuumRobotIconLight,
  "regular": VacuumRobotIconRegular,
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
  "default": ValueAbsoluteIconDefault,
  "light": ValueAbsoluteIconLight,
  "regular": ValueAbsoluteIconRegular,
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
  "default": VanIconDefault,
  "light": VanIconLight,
  "regular": VanIconRegular,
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
  "default": VaultIconDefault,
  "light": VaultIconLight,
  "regular": VaultIconRegular,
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
  "default": VentDamperIconDefault,
  "light": VentDamperIconLight,
  "regular": VentDamperIconRegular,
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
  "default": VenusIconDefault,
  "light": VenusIconLight,
  "regular": VenusIconRegular,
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
  "default": VenusDoubleIconDefault,
  "light": VenusDoubleIconLight,
  "regular": VenusDoubleIconRegular,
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
  "default": VenusMarsIconDefault,
  "light": VenusMarsIconLight,
  "regular": VenusMarsIconRegular,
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
  "default": VestIconDefault,
  "light": VestIconLight,
  "regular": VestIconRegular,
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
  "default": VestPatchesIconDefault,
  "light": VestPatchesIconLight,
  "regular": VestPatchesIconRegular,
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
  "default": VialIconDefault,
  "light": VialIconLight,
  "regular": VialIconRegular,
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
  "default": VialCircleCheckIconDefault,
  "light": VialCircleCheckIconLight,
  "regular": VialCircleCheckIconRegular,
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
  "default": VialVerticalIconDefault,
  "light": VialVerticalIconLight,
  "regular": VialVerticalIconRegular,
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
  "default": VialVirusIconDefault,
  "light": VialVirusIconLight,
  "regular": VialVirusIconRegular,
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
  "default": VialsIconDefault,
  "light": VialsIconLight,
  "regular": VialsIconRegular,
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
  "default": VideoIconDefault,
  "light": VideoIconLight,
  "regular": VideoIconRegular,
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
  "default": VideoArrowDownLeftIconDefault,
  "light": VideoArrowDownLeftIconLight,
  "regular": VideoArrowDownLeftIconRegular,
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
  "default": VideoArrowUpRightIconDefault,
  "light": VideoArrowUpRightIconLight,
  "regular": VideoArrowUpRightIconRegular,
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
  "default": VideoDownToLineIconDefault,
  "light": VideoDownToLineIconLight,
  "regular": VideoDownToLineIconRegular,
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
  "default": VideoPlusIconDefault,
  "light": VideoPlusIconLight,
  "regular": VideoPlusIconRegular,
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
  "default": VideoQuestionIconDefault,
  "light": VideoQuestionIconLight,
  "regular": VideoQuestionIconRegular,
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
  "default": VideoSlashIconDefault,
  "light": VideoSlashIconLight,
  "regular": VideoSlashIconRegular,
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
  "default": ViharaIconDefault,
  "light": ViharaIconLight,
  "regular": ViharaIconRegular,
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
  "default": ViolinIconDefault,
  "light": ViolinIconLight,
  "regular": ViolinIconRegular,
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
  "default": VirusIconDefault,
  "light": VirusIconLight,
  "regular": VirusIconRegular,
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
  "default": VirusCovidIconDefault,
  "light": VirusCovidIconLight,
  "regular": VirusCovidIconRegular,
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
  "default": VirusCovidSlashIconDefault,
  "light": VirusCovidSlashIconLight,
  "regular": VirusCovidSlashIconRegular,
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
  "default": VirusSlashIconDefault,
  "light": VirusSlashIconLight,
  "regular": VirusSlashIconRegular,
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
  "default": VirusesIconDefault,
  "light": VirusesIconLight,
  "regular": VirusesIconRegular,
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
  "default": VoicemailIconDefault,
  "light": VoicemailIconLight,
  "regular": VoicemailIconRegular,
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
  "default": VolcanoIconDefault,
  "light": VolcanoIconLight,
  "regular": VolcanoIconRegular,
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
  "default": VolleyballIconDefault,
  "light": VolleyballIconLight,
  "regular": VolleyballIconRegular,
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
  "default": VolumeIconDefault,
  "light": VolumeIconLight,
  "regular": VolumeIconRegular,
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
  "default": VolumeDownIconDefault,
  "light": VolumeDownIconLight,
  "regular": VolumeDownIconRegular,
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
  "default": VolumeHighIconDefault,
  "light": VolumeHighIconLight,
  "regular": VolumeHighIconRegular,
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
  "default": VolumeMuteIconDefault,
  "light": VolumeMuteIconLight,
  "regular": VolumeMuteIconRegular,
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
  "default": VolumeSlashIconDefault,
  "light": VolumeSlashIconLight,
  "regular": VolumeSlashIconRegular,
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
  "default": VrCardboardIconDefault,
  "light": VrCardboardIconLight,
  "regular": VrCardboardIconRegular,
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

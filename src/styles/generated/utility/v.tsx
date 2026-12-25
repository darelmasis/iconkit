import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VideoIconDuoSemibold,
  VideoIconFillSemibold,
  VideoIconSemibold,
  VideoSlashIconDuoSemibold,
  VideoSlashIconFillSemibold,
  VideoSlashIconSemibold,
  VoicemailIconDuoSemibold,
  VoicemailIconFillSemibold,
  VoicemailIconSemibold,
  VolumeIconDuoSemibold,
  VolumeIconFillSemibold,
  VolumeIconSemibold,
  VolumeDownIconDuoSemibold,
  VolumeDownIconFillSemibold,
  VolumeDownIconSemibold,
  VolumeMuteIconDuoSemibold,
  VolumeMuteIconFillSemibold,
  VolumeMuteIconSemibold,
  VolumeOffIconDuoSemibold,
  VolumeOffIconFillSemibold,
  VolumeOffIconSemibold,
  VolumeSlashIconDuoSemibold,
  VolumeSlashIconFillSemibold,
  VolumeSlashIconSemibold,
} from "../../../icons/static/utility/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VideoVariants = {
  "duo-semibold": VideoIconDuoSemibold,
  "fill-semibold": VideoIconFillSemibold,
  "semibold": VideoIconSemibold,
};

export const VideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoVariants[variant as keyof typeof VideoVariants]
      ?? VideoVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoIcon instead. */
export { VideoIcon as Video };

const VideoSlashVariants = {
  "duo-semibold": VideoSlashIconDuoSemibold,
  "fill-semibold": VideoSlashIconFillSemibold,
  "semibold": VideoSlashIconSemibold,
};

export const VideoSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoSlashVariants[variant as keyof typeof VideoSlashVariants]
      ?? VideoSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoSlashIcon instead. */
export { VideoSlashIcon as VideoSlash };

const VoicemailVariants = {
  "duo-semibold": VoicemailIconDuoSemibold,
  "fill-semibold": VoicemailIconFillSemibold,
  "semibold": VoicemailIconSemibold,
};

export const VoicemailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VoicemailVariants[variant as keyof typeof VoicemailVariants]
      ?? VoicemailVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VoicemailIcon instead. */
export { VoicemailIcon as Voicemail };

const VolumeVariants = {
  "duo-semibold": VolumeIconDuoSemibold,
  "fill-semibold": VolumeIconFillSemibold,
  "semibold": VolumeIconSemibold,
};

export const VolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeVariants[variant as keyof typeof VolumeVariants]
      ?? VolumeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeIcon instead. */
export { VolumeIcon as Volume };

const VolumeDownVariants = {
  "duo-semibold": VolumeDownIconDuoSemibold,
  "fill-semibold": VolumeDownIconFillSemibold,
  "semibold": VolumeDownIconSemibold,
};

export const VolumeDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeDownVariants[variant as keyof typeof VolumeDownVariants]
      ?? VolumeDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeDownIcon instead. */
export { VolumeDownIcon as VolumeDown };

const VolumeMuteVariants = {
  "duo-semibold": VolumeMuteIconDuoSemibold,
  "fill-semibold": VolumeMuteIconFillSemibold,
  "semibold": VolumeMuteIconSemibold,
};

export const VolumeMuteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeMuteVariants[variant as keyof typeof VolumeMuteVariants]
      ?? VolumeMuteVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeMuteIcon instead. */
export { VolumeMuteIcon as VolumeMute };

const VolumeOffVariants = {
  "duo-semibold": VolumeOffIconDuoSemibold,
  "fill-semibold": VolumeOffIconFillSemibold,
  "semibold": VolumeOffIconSemibold,
};

export const VolumeOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeOffVariants[variant as keyof typeof VolumeOffVariants]
      ?? VolumeOffVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeOffIcon instead. */
export { VolumeOffIcon as VolumeOff };

const VolumeSlashVariants = {
  "duo-semibold": VolumeSlashIconDuoSemibold,
  "fill-semibold": VolumeSlashIconFillSemibold,
  "semibold": VolumeSlashIconSemibold,
};

export const VolumeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeSlashVariants[variant as keyof typeof VolumeSlashVariants]
      ?? VolumeSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeSlashIcon instead. */
export { VolumeSlashIcon as VolumeSlash };

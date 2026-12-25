import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VideoIconSemibold,
  VideoSlashIconSemibold,
  VoicemailIconSemibold,
  VolumeIconSemibold,
  VolumeDownIconSemibold,
  VolumeMuteIconSemibold,
  VolumeOffIconSemibold,
  VolumeSlashIconSemibold,
} from "../../../icons/static/whiteboard/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VideoVariants = {
  "semibold": VideoIconSemibold,
};

export const VideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoVariants[variant as keyof typeof VideoVariants]
      ?? VideoVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoIcon instead. */
export { VideoIcon as Video };

const VideoSlashVariants = {
  "semibold": VideoSlashIconSemibold,
};

export const VideoSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoSlashVariants[variant as keyof typeof VideoSlashVariants]
      ?? VideoSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoSlashIcon instead. */
export { VideoSlashIcon as VideoSlash };

const VoicemailVariants = {
  "semibold": VoicemailIconSemibold,
};

export const VoicemailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VoicemailVariants[variant as keyof typeof VoicemailVariants]
      ?? VoicemailVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VoicemailIcon instead. */
export { VoicemailIcon as Voicemail };

const VolumeVariants = {
  "semibold": VolumeIconSemibold,
};

export const VolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeVariants[variant as keyof typeof VolumeVariants]
      ?? VolumeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeIcon instead. */
export { VolumeIcon as Volume };

const VolumeDownVariants = {
  "semibold": VolumeDownIconSemibold,
};

export const VolumeDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeDownVariants[variant as keyof typeof VolumeDownVariants]
      ?? VolumeDownVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeDownIcon instead. */
export { VolumeDownIcon as VolumeDown };

const VolumeMuteVariants = {
  "semibold": VolumeMuteIconSemibold,
};

export const VolumeMuteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeMuteVariants[variant as keyof typeof VolumeMuteVariants]
      ?? VolumeMuteVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeMuteIcon instead. */
export { VolumeMuteIcon as VolumeMute };

const VolumeOffVariants = {
  "semibold": VolumeOffIconSemibold,
};

export const VolumeOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeOffVariants[variant as keyof typeof VolumeOffVariants]
      ?? VolumeOffVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeOffIcon instead. */
export { VolumeOffIcon as VolumeOff };

const VolumeSlashVariants = {
  "semibold": VolumeSlashIconSemibold,
};

export const VolumeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeSlashVariants[variant as keyof typeof VolumeSlashVariants]
      ?? VolumeSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeSlashIcon instead. */
export { VolumeSlashIcon as VolumeSlash };

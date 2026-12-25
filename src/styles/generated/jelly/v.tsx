import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VideoIconDuoRegular,
  VideoIconFillRegular,
  VideoIconRegular,
  VideoSlashIconDuoRegular,
  VideoSlashIconFillRegular,
  VideoSlashIconRegular,
  VolumeIconDuoRegular,
  VolumeIconFillRegular,
  VolumeIconRegular,
  VolumeDownIconDuoRegular,
  VolumeDownIconFillRegular,
  VolumeDownIconRegular,
  VolumeMuteIconDuoRegular,
  VolumeMuteIconFillRegular,
  VolumeMuteIconRegular,
  VolumeOffIconDuoRegular,
  VolumeOffIconFillRegular,
  VolumeOffIconRegular,
  VolumeSlashIconDuoRegular,
  VolumeSlashIconFillRegular,
  VolumeSlashIconRegular,
} from "../../../icons/static/jelly/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VideoVariants = {
  "duo-regular": VideoIconDuoRegular,
  "fill-regular": VideoIconFillRegular,
  "regular": VideoIconRegular,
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

const VideoSlashVariants = {
  "duo-regular": VideoSlashIconDuoRegular,
  "fill-regular": VideoSlashIconFillRegular,
  "regular": VideoSlashIconRegular,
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

const VolumeVariants = {
  "duo-regular": VolumeIconDuoRegular,
  "fill-regular": VolumeIconFillRegular,
  "regular": VolumeIconRegular,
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
  "duo-regular": VolumeDownIconDuoRegular,
  "fill-regular": VolumeDownIconFillRegular,
  "regular": VolumeDownIconRegular,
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

const VolumeMuteVariants = {
  "duo-regular": VolumeMuteIconDuoRegular,
  "fill-regular": VolumeMuteIconFillRegular,
  "regular": VolumeMuteIconRegular,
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
  "duo-regular": VolumeOffIconDuoRegular,
  "fill-regular": VolumeOffIconFillRegular,
  "regular": VolumeOffIconRegular,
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
  "duo-regular": VolumeSlashIconDuoRegular,
  "fill-regular": VolumeSlashIconFillRegular,
  "regular": VolumeSlashIconRegular,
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

import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VideoIconDuoRegular,
  VideoIconPressDuoRegular,
  VideoIconPressRegular,
  VideoIconRegular,
  VideoSlashIconDuoRegular,
  VideoSlashIconPressDuoRegular,
  VideoSlashIconPressRegular,
  VideoSlashIconRegular,
  VolumeIconDuoRegular,
  VolumeIconPressDuoRegular,
  VolumeIconPressRegular,
  VolumeIconRegular,
  VolumeSlashIconDuoRegular,
  VolumeSlashIconPressDuoRegular,
  VolumeSlashIconPressRegular,
  VolumeSlashIconRegular,
} from "../../../icons/static/slab/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VideoVariants = {
  "duo-regular": VideoIconDuoRegular,
  "press-duo-regular": VideoIconPressDuoRegular,
  "press-regular": VideoIconPressRegular,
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
  "press-duo-regular": VideoSlashIconPressDuoRegular,
  "press-regular": VideoSlashIconPressRegular,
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
  "press-duo-regular": VolumeIconPressDuoRegular,
  "press-regular": VolumeIconPressRegular,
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

const VolumeSlashVariants = {
  "duo-regular": VolumeSlashIconDuoRegular,
  "press-duo-regular": VolumeSlashIconPressDuoRegular,
  "press-regular": VolumeSlashIconPressRegular,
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

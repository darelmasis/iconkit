import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  VideoIconDuoSolid,
  VideoIconSolid,
  VideoSlashIconDuoSolid,
  VideoSlashIconSolid,
  VolumeIconDuoSolid,
  VolumeIconSolid,
  VolumeSlashIconDuoSolid,
  VolumeSlashIconSolid,
} from "../../../icons/static/notdog/v.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const VideoVariants = {
  "duo-solid": VideoIconDuoSolid,
  "solid": VideoIconSolid,
};

export const VideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoVariants[variant as keyof typeof VideoVariants]
      ?? VideoVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoIcon instead. */
export { VideoIcon as Video };

const VideoSlashVariants = {
  "duo-solid": VideoSlashIconDuoSolid,
  "solid": VideoSlashIconSolid,
};

export const VideoSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VideoSlashVariants[variant as keyof typeof VideoSlashVariants]
      ?? VideoSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VideoSlashIcon instead. */
export { VideoSlashIcon as VideoSlash };

const VolumeVariants = {
  "duo-solid": VolumeIconDuoSolid,
  "solid": VolumeIconSolid,
};

export const VolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeVariants[variant as keyof typeof VolumeVariants]
      ?? VolumeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeIcon instead. */
export { VolumeIcon as Volume };

const VolumeSlashVariants = {
  "duo-solid": VolumeSlashIconDuoSolid,
  "solid": VolumeSlashIconSolid,
};

export const VolumeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = VolumeSlashVariants[variant as keyof typeof VolumeSlashVariants]
      ?? VolumeSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use VolumeSlashIcon instead. */
export { VolumeSlashIcon as VolumeSlash };

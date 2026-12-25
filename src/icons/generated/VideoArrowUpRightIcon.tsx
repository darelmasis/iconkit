import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoArrowUpRightIconLight as VideoArrowUpRightIconLightClassic, VideoArrowUpRightIconRegular as VideoArrowUpRightIconRegularClassic, VideoArrowUpRightIconSolid as VideoArrowUpRightIconSolidClassic, VideoArrowUpRightIconThin as VideoArrowUpRightIconThinClassic } from "../static/classic/v.js";
import { VideoArrowUpRightIconDefault as VideoArrowUpRightIconDefaultDuotone, VideoArrowUpRightIconLight as VideoArrowUpRightIconLightDuotone, VideoArrowUpRightIconRegular as VideoArrowUpRightIconRegularDuotone, VideoArrowUpRightIconThin as VideoArrowUpRightIconThinDuotone } from "../static/duotone/v.js";
import { VideoArrowUpRightIconLight as VideoArrowUpRightIconLightSharp, VideoArrowUpRightIconRegular as VideoArrowUpRightIconRegularSharp, VideoArrowUpRightIconSolid as VideoArrowUpRightIconSolidSharp, VideoArrowUpRightIconThin as VideoArrowUpRightIconThinSharp } from "../static/sharp/v.js";
import { VideoArrowUpRightIconLight as VideoArrowUpRightIconLightSharpDuotone, VideoArrowUpRightIconRegular as VideoArrowUpRightIconRegularSharpDuotone, VideoArrowUpRightIconSolid as VideoArrowUpRightIconSolidSharpDuotone, VideoArrowUpRightIconThin as VideoArrowUpRightIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VideoArrowUpRightIconLightClassic,
    "regular": VideoArrowUpRightIconRegularClassic,
    "solid": VideoArrowUpRightIconSolidClassic,
    "thin": VideoArrowUpRightIconThinClassic,
  },
  "duotone": {
    "default": VideoArrowUpRightIconDefaultDuotone,
    "light": VideoArrowUpRightIconLightDuotone,
    "regular": VideoArrowUpRightIconRegularDuotone,
    "thin": VideoArrowUpRightIconThinDuotone,
  },
  "sharp": {
    "light": VideoArrowUpRightIconLightSharp,
    "regular": VideoArrowUpRightIconRegularSharp,
    "solid": VideoArrowUpRightIconSolidSharp,
    "thin": VideoArrowUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoArrowUpRightIconLightSharpDuotone,
    "regular": VideoArrowUpRightIconRegularSharpDuotone,
    "solid": VideoArrowUpRightIconSolidSharpDuotone,
    "thin": VideoArrowUpRightIconThinSharpDuotone,
  },
};

export const VideoArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

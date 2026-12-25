import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoArrowDownLeftIconLight as VideoArrowDownLeftIconLightClassic, VideoArrowDownLeftIconRegular as VideoArrowDownLeftIconRegularClassic, VideoArrowDownLeftIconSolid as VideoArrowDownLeftIconSolidClassic, VideoArrowDownLeftIconThin as VideoArrowDownLeftIconThinClassic } from "../static/classic/v.js";
import { VideoArrowDownLeftIconDefault as VideoArrowDownLeftIconDefaultDuotone, VideoArrowDownLeftIconLight as VideoArrowDownLeftIconLightDuotone, VideoArrowDownLeftIconRegular as VideoArrowDownLeftIconRegularDuotone, VideoArrowDownLeftIconThin as VideoArrowDownLeftIconThinDuotone } from "../static/duotone/v.js";
import { VideoArrowDownLeftIconLight as VideoArrowDownLeftIconLightSharp, VideoArrowDownLeftIconRegular as VideoArrowDownLeftIconRegularSharp, VideoArrowDownLeftIconSolid as VideoArrowDownLeftIconSolidSharp, VideoArrowDownLeftIconThin as VideoArrowDownLeftIconThinSharp } from "../static/sharp/v.js";
import { VideoArrowDownLeftIconLight as VideoArrowDownLeftIconLightSharpDuotone, VideoArrowDownLeftIconRegular as VideoArrowDownLeftIconRegularSharpDuotone, VideoArrowDownLeftIconSolid as VideoArrowDownLeftIconSolidSharpDuotone, VideoArrowDownLeftIconThin as VideoArrowDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VideoArrowDownLeftIconLightClassic,
    "regular": VideoArrowDownLeftIconRegularClassic,
    "solid": VideoArrowDownLeftIconSolidClassic,
    "thin": VideoArrowDownLeftIconThinClassic,
  },
  "duotone": {
    "default": VideoArrowDownLeftIconDefaultDuotone,
    "light": VideoArrowDownLeftIconLightDuotone,
    "regular": VideoArrowDownLeftIconRegularDuotone,
    "thin": VideoArrowDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": VideoArrowDownLeftIconLightSharp,
    "regular": VideoArrowDownLeftIconRegularSharp,
    "solid": VideoArrowDownLeftIconSolidSharp,
    "thin": VideoArrowDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoArrowDownLeftIconLightSharpDuotone,
    "regular": VideoArrowDownLeftIconRegularSharpDuotone,
    "solid": VideoArrowDownLeftIconSolidSharpDuotone,
    "thin": VideoArrowDownLeftIconThinSharpDuotone,
  },
};

export const VideoArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

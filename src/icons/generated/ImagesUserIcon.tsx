import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImagesUserIconLight as ImagesUserIconLightClassic, ImagesUserIconRegular as ImagesUserIconRegularClassic, ImagesUserIconSolid as ImagesUserIconSolidClassic, ImagesUserIconThin as ImagesUserIconThinClassic } from "../static/classic/i.js";
import { ImagesUserIconDefault as ImagesUserIconDefaultDuotone, ImagesUserIconLight as ImagesUserIconLightDuotone, ImagesUserIconRegular as ImagesUserIconRegularDuotone, ImagesUserIconThin as ImagesUserIconThinDuotone } from "../static/duotone/i.js";
import { ImagesUserIconLight as ImagesUserIconLightSharp, ImagesUserIconRegular as ImagesUserIconRegularSharp, ImagesUserIconSolid as ImagesUserIconSolidSharp, ImagesUserIconThin as ImagesUserIconThinSharp } from "../static/sharp/i.js";
import { ImagesUserIconLight as ImagesUserIconLightSharpDuotone, ImagesUserIconRegular as ImagesUserIconRegularSharpDuotone, ImagesUserIconSolid as ImagesUserIconSolidSharpDuotone, ImagesUserIconThin as ImagesUserIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ImagesUserIconLightClassic,
    "regular": ImagesUserIconRegularClassic,
    "solid": ImagesUserIconSolidClassic,
    "thin": ImagesUserIconThinClassic,
  },
  "duotone": {
    "default": ImagesUserIconDefaultDuotone,
    "light": ImagesUserIconLightDuotone,
    "regular": ImagesUserIconRegularDuotone,
    "thin": ImagesUserIconThinDuotone,
  },
  "sharp": {
    "light": ImagesUserIconLightSharp,
    "regular": ImagesUserIconRegularSharp,
    "solid": ImagesUserIconSolidSharp,
    "thin": ImagesUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImagesUserIconLightSharpDuotone,
    "regular": ImagesUserIconRegularSharpDuotone,
    "solid": ImagesUserIconSolidSharpDuotone,
    "thin": ImagesUserIconThinSharpDuotone,
  },
};

export const ImagesUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
